'use client';

// Tab Từ vựng (`WordsTab.swift`): a deck per lesson done; `?deck=<lesson id>` turns its cards,
// "Đã nhớ" or "Ôn lại", each mark saved at once.
import { secondVoice, utterance } from '@science-kids/lesson-engine';
import type { VocabTerm } from '@science-kids/content-schema';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { assetsOf, type Assets } from '../../content/assets.ts';
import { NotFound } from '../../content/gate.tsx';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { useProgressStore } from '../../services.tsx';
import { ContentPicture, cx, ListenButton, PaperButton, PaperCard, PaperIcon, Seal } from '../../ui/index.ts';
import { createGuard } from '../play/guard.ts';
import { FlipCard } from '../reward/flip-card.tsx';
import { reviewOrder, wordCount, wordDecks, type WordDeck } from './logic.ts';
import { collectionKeys, entriesOf, Header, Invite, Reading, type Read, useCollectionSpeech } from './parts.tsx';
import s from './collection.module.css';

export function Words() {
  const deck = useSearchParams().get('deck');
  const lesson = (read: Parameters<typeof collectionKeys>[0]) => entriesOf(read).find((t) => t.lessons.some((l) => l.id === deck))?.key;
  return deck ? (
    <Reading key={deck} keys={(index) => [lesson(index)].filter((k) => k !== undefined)}>
      {(read) => <Deck read={read} lessonId={deck} />}
    </Reading>
  ) : (
    <Reading keys={collectionKeys}>{(read) => <Decks read={read} />}</Reading>
  );
}

/** The words the child knows; `undefined` until read. */
function useKnown(childId: string) {
  const store = useProgressStore();
  const [known, setKnown] = useState<ReadonlySet<string>>();
  useEffect(() => {
    let live = true;
    const read = () => store.knownWords(childId).then((ids) => live && setKnown(new Set(ids)), (error) => console.warn('words:', error));
    read();
    const stop = store.subscribe(read);
    return () => {
      live = false;
      stop();
    };
  }, [store, childId]);
  return known;
}

function Decks({ read }: { read: Read }) {
  const t = useT();
  const { index, child, snapshot, files } = read;
  const known = useKnown(child.profile.id);
  const decks = useMemo(() => wordDecks(files, entriesOf(index), snapshot), [files, index, snapshot]);
  if (!known) return null;
  const count = wordCount(decks, known);
  const mode = child.profile.language_mode;
  return (
    <>
      <Header
        title={t('words.title')} caption={t('words.subtitle')} testid="words-count"
        count={`${count.known}/${count.total}`} unit={t('words.unit')} label={t('words.count_a11y', [count.known, count.total])}
        icon={<PaperIcon name="book" size={20} color="var(--sk-color-role-action-primary)" />}
      />
      {decks.length === 0 && <Invite message="words.empty" read={read} />}
      <ul className={s.decks}>
        {decks.map((deck) => {
          const title = spoken(deck.title, mode, 'name');
          const topic = spoken(deck.topic, mode, 'name');
          const have = deck.words.filter((w) => known.has(w.id)).length;
          return (
            <li key={deck.lessonId}>
              <Link
                href={`/words/?deck=${deck.lessonId}`} className={s.deckRow} data-testid="deck" data-lesson={deck.lessonId}
              >
                <span className={cx('sk-type-title', s.number)}>{deck.number}</span>
                <span className={s.deckText}>
                  <span className={cx('sk-type-caption-s', s.soft)} lang={topic.lang}>{topic.text}</span>
                  <span className="sk-type-item-title" lang={title.lang}>{title.text}</span>
                  <span className={cx('sk-type-caption', s.status)} data-state={have === deck.words.length ? 'done' : 'started'}>
                    {t('words.deck.known', [have, deck.words.length])}
                  </span>
                </span>
                <span className={s.playDisc} aria-hidden="true"><PaperIcon name="play" size={16} /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Deck({ read, lessonId }: { read: Read; lessonId: string }) {
  const { index, child, files } = read;
  const known = useKnown(child.profile.id);
  const router = useRouter();
  // Only the deck of a lesson done: an address typed or kept does not show words still to come.
  const deck = useMemo(
    () => wordDecks(files, entriesOf(index), read.snapshot).find((d) => d.lessonId === lessonId),
    [files, index, read.snapshot, lessonId],
  );
  const exists = entriesOf(index).some((topic) => topic.lessons.some((l) => l.id === lessonId));
  useEffect(() => {
    if (!deck && exists) router.replace('/words/');
  }, [deck, exists, router]);
  if (!deck) return exists ? null : <NotFound backHref="/words/" />;
  return known ? <Pass read={read} deck={deck} known={known} /> : null;
}

function Pass({ read, deck, known }: { read: Read; deck: WordDeck; known: ReadonlySet<string> }) {
  const t = useT();
  const store = useProgressStore();
  const { index, child, files } = read;
  const { id: childId, language_mode: mode, voice_mode: voice } = child.profile;
  const speech = useCollectionSpeech(index, child, files);
  const assets = useMemo(() => assetsOf(files[0]!.assets, index.ui_voice), [files, index]);
  const [words, setWords] = useState(() => reviewOrder(deck.words, known));
  const [marks, setMarks] = useState<('known' | 'again')[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [failed, setFailed] = useState(false);
  const [guard] = useState(() => createGuard(() => performance.now()));
  const word = words[marks.length];
  const total = words.length;
  const have = words.filter((w) => known.has(w.id)).length;
  const position = Math.min(marks.length + 1, total);

  const mark = (as: 'known' | 'again', term: VocabTerm) => {
    if (guard.held('mark')) return;
    guard.hold('mark');
    speech.stop();
    setFailed(false);
    store.setWordKnown(childId, term.id, as === 'known').catch((error) => {
      console.warn('words: not saved', error);
      setFailed(true);
    });
    setFlipped(false);
    setMarks((m) => [...m, as]);
  };

  const topic = spoken(deck.topic, mode, 'name');
  return (
    <>
      <header className={s.header}>
        <Link href="/words/" className={s.back} aria-label={t('words.back')}>
          <PaperIcon name="arrowBack" size={24} />
        </Link>
        <div className={s.heading}>
          <h1 className="sk-type-title">{t('words.title')}</h1>
          <p className={cx('sk-type-caption', s.soft)}>{t('words.deck.caption', [topic.text, deck.number])}</p>
        </div>
      </header>
      <div className={s.pass} data-testid="deck-pass" onKeyDownCapture={(e) => e.key === 'Enter' && e.repeat && e.preventDefault()}>
        <p className="sk-visually-hidden" data-testid="words-progress">{t('words.progress_a11y', [have, position, total])}</p>
        <div className={s.progress} aria-hidden="true">
          <span className="sk-type-button-s">{t('words.progress.known')} {have}/{total}</span>
          <span className={cx('sk-type-caption', s.soft)}>{t('words.position', [position, total])}</span>
          <span className={s.segments}>
            {words.map((w, i) => (
              <span key={w.id} data-mark={marks[i] ?? (i === marks.length ? 'current' : undefined)} />
            ))}
          </span>
        </div>
        {word ? (
          <>
            <WordCard key={word.id} word={word} assets={assets} flipped={flipped} flip={() => setFlipped((f) => !f)} mode={mode} position={[position, total]} />
            <div className={s.under}>
              <WordListen word={word} flipped={flipped} voice={voice} mode={mode} speech={speech} />
              <span className={cx('sk-type-caption', s.soft)} aria-hidden="true">{t('words.hint')}</span>
            </div>
            <div className={s.marks}>
              <PaperButton variant="secondary" icon="retry" leadingIcon data-testid="word-again" onClick={() => mark('again', word)}>
                {t('words.again')}
              </PaperButton>
              <PaperButton icon="check" leadingIcon data-testid="word-known" onClick={() => mark('known', word)}>
                {t('words.known')}
              </PaperButton>
            </div>
          </>
        ) : (
          <>
            <PaperCard className={s.done} data-testid="deck-done">
              <span aria-hidden="true"><Seal tone="mark">{t('words.done.stamp')}</Seal></span>
              <h2 className="sk-type-title-l">{t('words.done.title', [total])}</h2>
              <p className={s.soft}>{t('words.done.body', [have, total])}</p>
              {marks.includes('again') && <p className="sk-type-caption">{t('words.done.next', [marks.filter((m) => m === 'again').length])}</p>}
            </PaperCard>
            <div className={s.marks}>
              <PaperButton
                variant="secondary"
                onClick={() => {
                  guard.hold('mark');
                  setFailed(false);
                  setWords(reviewOrder(deck.words, known));
                  setMarks([]);
                }}
              >
                {t('words.done.restart')}
              </PaperButton>
              <Link href="/home/" className={cx('sk-type-button', s.primaryLink)}>{t('words.done.home')}</Link>
            </div>
          </>
        )}
        {failed && <p className={cx('sk-type-caption', s.failed)} role="status">{t('words.save_failed')}</p>}
      </div>
    </>
  );
}

function WordCard({ word, assets, flipped, flip, mode, position }: {
  word: VocabTerm;
  assets: Assets;
  flipped: boolean;
  flip(): void;
  mode: Read['child']['profile']['language_mode'];
  position: [number, number];
}) {
  const t = useT();
  const asset = assets.image(word.image?.asset);
  return (
    <div className={cx(s.stack, 'sk-motion-slide')}>
      <FlipCard
        flipped={flipped}
        onFlip={flip}
        testid="word-card"
        hint={t('words.hint')}
        said={{ front: t('words.card.front_a11y', [word.term.en]), back: t('words.card.back_a11y', [spoken(word.term, 'vi_first').text]) }}
        front={
          <>
            <span className={cx('sk-type-label', s.soft, s.position)}>{t('words.position', position)}</span>
            <ContentPicture src={asset?.url} alt={word.image?.alt ?? null} width={asset?.w} height={asset?.h} box="square" size={200} className={s.wordArt} eager />
            <span className={cx('sk-type-title-xl', s.term)} lang="en">{word.term.en}</span>
          </>
        }
        back={
          <>
            <span className={cx('sk-type-body-strong', s.soft)}>{t('words.meaning', [word.term.en])}</span>
            <span className={cx('sk-type-title-xl', s.meaning)} lang="vi">{spoken(word.term, 'vi_first').text}</span>
            <span className={s.example}>
              <span className="sk-type-sentence" lang="en">{word.example.en}</span>
              <span className={cx('sk-type-body-s', s.soft)} lang="vi">{spoken(word.example, 'vi_first').text}</span>
            </span>
          </>
        }
      />
    </div>
  );
}

/** The front is the English word being learnt, so its English clip whatever the voice. */
function WordListen({ word, flipped, voice, mode, speech }: {
  word: VocabTerm;
  flipped: boolean;
  voice: Read['child']['profile']['voice_mode'];
  mode: Read['child']['profile']['language_mode'];
  speech: ReturnType<typeof useCollectionSpeech>;
}) {
  const t = useT();
  const said = flipped
    ? utterance(`words.example.${word.key}`, [word.term, word.example], voice)
    : utterance(`words.word.${word.key}`, [word.term], 'en');
  if (!said.clips.length) return null;
  const play = (second: boolean) => () => {
    speech.unlock();
    if (second) speech.playSecond(said);
    else speech.play(said);
  };
  return (
    <ListenButton
      label={t(flipped ? 'words.listen.example' : 'words.listen.word')}
      disc="paper"
      onClick={play(false)}
      second={secondVoice(said, mode) ? { label: t('lesson.listen.vi'), onClick: play(true) } : undefined}
    />
  );
}
