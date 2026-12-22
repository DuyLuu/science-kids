'use client';

// Đọc (`ScientistReadStep.swift`): one paragraph per page, Dừng lại nghĩ between two of them, then
// Từ vựng. Nothing reads by itself and nothing is held: the child reads at their own pace.
// Nothing here is scored or saved; a reload starts at the first paragraph.
import type { ReadPassage, VocabTerm } from '@science-kids/content-schema';
import { readPages, vocabTerm, type ReadPage } from '@science-kids/lesson-engine';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useT } from '../../i18n/react.tsx';
import { lessonLang, spoken } from '../../i18n/spoken.ts';
import { ContentPicture, cx, IconButton, PaperIcon, PaperTag } from '../../ui/index.ts';
import type { LearnProps, LessonContext } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';
import { line, otherLine, pieces } from './logic.ts';
import { Choices, clipsOf, Folder, Line, Listen, MainButton, Page, useMove, useSubtitles, ViButton } from './parts.tsx';
import s from './scientist.module.css';

type ReadParagraph = ReadPassage['paragraphs'][number];

/** The slip open at the bottom: a word, or the paragraph's "Did you know?". */
type Slip = { word: string; from: HTMLElement } | { fact: ReadParagraph; from: HTMLElement };

export function Read({ block, ctx }: LearnProps<'read_passage'>) {
  const { session, speech, languageMode } = ctx;
  const t = useT();
  const pages = readPages(session);
  const [at, setAt] = useState(0);
  const index = Math.min(at, pages.length - 1);
  const page = pages[index]!;
  const [vi, toggleVi] = useSubtitles(ctx);
  const [slip, setSlip] = useState<Slip>();
  const [think, setThink] = useState(session.thinkChoice);
  const move = useMove();
  useOpeningSpeech(ctx, null, 'read');

  const turn = useCallback((to: number) => {
    speech.stop();
    setSlip(undefined);
    setAt(to);
  }, [speech]);
  const last = index === pages.length - 1;
  const forward = () => (last ? void ctx.dispatch({ type: 'advance' }) : turn(index + 1));

  // Left and right arrows turn the page.
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.target as HTMLElement).closest('input, select, textarea, dialog')) return;
      if (event.key === 'ArrowLeft' && index > 0) turn(index - 1);
      else if (event.key === 'ArrowRight' && !last) turn(index + 1);
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [index, last, turn]);

  // "Page before" is gone on the first page: the focus goes on to the way forward, not to nowhere.
  const root = useRef<HTMLDivElement>(null);
  const shown = useRef(index);
  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    if (document.activeElement === document.body) {
      root.current?.querySelector<HTMLElement>('[data-testid="lesson-next"]')?.focus({ preventScroll: true });
    }
  }, [index]);

  const next: ReadPage | undefined = pages[index + 1];
  const arrow = page.kind === 'paragraph' && !!next && next.kind !== 'words';
  const words = page.kind === 'stop' ? t('lesson.read.read_on') : next?.kind === 'words' ? t('lesson.read.to_words') : t('lesson.read.done');
  const paragraphs = block.paragraphs.length;
  const stopAfter = block.stop_and_think?.after_paragraph ?? 0;
  const caption = page.kind === 'paragraph' ? t('lesson.read.paragraph_caption', [page.index + 1, paragraphs])
    : page.kind === 'stop' ? t('lesson.read.stop_caption') : t('lesson.read.words_caption');
  const read = page.kind === 'paragraph' ? t('lesson.read.paragraph_a11y', [page.index + 1, paragraphs])
    : page.kind === 'stop' ? t('lesson.read.stop_a11y', [stopAfter]) : t('lesson.read.words_caption');
  const viButton = <ViButton on={vi} toggle={toggleVi} />;
  const stop = block.stop_and_think;
  const before = stop && block.paragraphs[stop.after_paragraph - 1];

  return (
    <div ref={root} className={s.contents}>
      <Page
        kind="read"
        bodyKey={String(index)}
        className={page.kind === 'paragraph' && block.paragraphs[page.index]?.image ? s.reading : page.kind === 'stop' && before?.image ? s.stopping : undefined}
        bottom={
          <>
            {index > 0 && (
              <IconButton
                icon="arrowBack" label={t('lesson.read.prev')} data-testid="read-prev"
                onClick={(e) => (e.detail > 1 ? undefined : turn(index - 1))}
              />
            )}
            <div className={s.indicator} role="status" data-testid="read-indicator">
              <span className={s.bars} aria-hidden="true">
                {pages.map((p, i) => p.kind !== 'words' && (
                  <span key={i} className={cx(p.kind === 'stop' ? s.diamond : s.bar, i < index && s.done, i === index && s.now)} />
                ))}
              </span>
              <span className="sk-type-caption-s" aria-hidden="true">{caption}</span>
              <span className="sk-visually-hidden">{read}</span>
            </div>
            <MainButton
              arrow={arrow}
              label={arrow ? (next!.kind === 'paragraph' ? t('lesson.read.next_a11y', [next!.index + 1]) : t('lesson.read.next_stop_a11y')) : undefined}
              onPress={() => move(forward)}
            >
              {arrow ? null : words}
            </MainButton>
          </>
        }
      >
        {page.kind === 'paragraph' && (
          <Paragraph
            ctx={ctx} paragraph={block.paragraphs[page.index]!} number={page.index + 1} count={paragraphs} vi={vi} viButton={viButton}
            open={slip && 'word' in slip ? slip.word : undefined}
            factOpen={!!slip && 'fact' in slip}
            onWord={(word, from) => setSlip({ word, from })}
            onFact={(fact, from) => setSlip({ fact, from })}
          />
        )}
        {page.kind === 'stop' && stop && (
          <>
            {before?.image && <Picture ctx={ctx} image={before.image} className={s.stopPicture} whole />}
            <Folder tab={t('lesson.read.stop_tab')} aside={viButton} className={s.textCard} testid="read-stop">
              <Line ctx={ctx} value={stop.question} second={vi} said={clipsOf(ctx, 'read.stop', stop.question)} />
              <Choices
                ctx={ctx} options={stop.options} chosen={think} second={vi} label={t('lesson.read.stop_group')}
                onPick={(option) => {
                  ctx.dispatch({ type: 'think_choose', option: option.key });
                  setThink(option.key);
                  speech.play(clipsOf(ctx, `read.think.${option.key}`, option.label));
                }}
              />
              <p className={cx('sk-type-caption', s.secondary)}>{t('lesson.read.stop_note')}</p>
            </Folder>
          </>
        )}
        {page.kind === 'words' && (
          <Folder tab={t('lesson.read.words_tab')} aside={viButton} testid="read-words">
            <ul className={s.words}>
              {(session.content.wordList?.term_keys ?? []).flatMap((key) => vocabTerm(session, key) ?? []).map((term) => (
                <WordRow key={term.key} ctx={ctx} term={term} />
              ))}
            </ul>
          </Folder>
        )}
      </Page>
      {slip && <SlipSheet ctx={ctx} slip={slip} vi={vi} onClose={() => setSlip(undefined)} />}
    </div>
  );
}

function Picture({ ctx, image, className, whole }: { ctx: LessonContext; image: NonNullable<ReadParagraph['image']>; className?: string; whole?: boolean }) {
  const asset = ctx.assets.image(image.asset);
  return (
    <figure
      className={cx(s.figure, whole && s.whole, className)}
      style={{ '--ratio': asset?.w && asset.h ? asset.w / asset.h : 1.5 } as CSSProperties}
    >
      <ContentPicture src={asset?.url} alt={image.alt} width={asset?.w} height={asset?.h} box="fill" size={150} eager />
    </figure>
  );
}

function Paragraph({
  ctx, paragraph, number, count, vi, viButton, open, factOpen, onWord, onFact,
}: {
  ctx: LessonContext;
  paragraph: ReadParagraph;
  number: number;
  count: number;
  vi: boolean;
  viButton: ReactNode;
  open: string | undefined;
  factOpen: boolean;
  onWord(key: string, from: HTMLElement): void;
  onFact(paragraph: ReadParagraph, from: HTMLElement): void;
}) {
  const t = useT();
  const { languageMode, session } = ctx;
  const fact = paragraph.fact;
  const other = fact && otherLine(fact, languageMode);
  return (
    <>
      {paragraph.image && <Picture ctx={ctx} image={paragraph.image} className={s.sidePicture} />}
      <Folder
        tab={t('lesson.read.paragraph_tab', [number, count])}
        label={t('lesson.read.paragraph_a11y', [number, count])}
        testid={`read-paragraph-${number}`}
        className={s.textCard}
        aside={
          <>
            {fact && (
              <button
                type="button" className={cx('sk-type-eyebrow', s.factTag)} aria-label={t('lesson.read.fact_open_a11y')}
                aria-haspopup="dialog" aria-expanded={factOpen}
                onClick={(e) => onFact(paragraph, e.currentTarget)}
              >
                <span>{t('lesson.read.fact_tag')}</span>
              </button>
            )}
            {viButton}
          </>
        }
      >
        {paragraph.image && <Picture ctx={ctx} image={paragraph.image} className={s.cardPicture} />}
        <div className={s.line}>
          <Listen ctx={ctx} said={clipsOf(ctx, `read.${paragraph.key}`, paragraph.text)} label={t('lesson.read.listen')} className={s.floated} />
          {/* The passage is read in English in every mode: its bold words are English. */}
          <p className="sk-type-reading" lang="en" data-testid="read-text">
            {pieces(paragraph.text.en, paragraph.terms).map((piece, i) =>
              piece.term && vocabTerm(session, piece.term) ? (
                // A span, not a <button>: a word of two words wraps with its line, and the full
                // stop after it stays beside it.
                <span
                  key={i} role="button" tabIndex={0} className={cx(s.term, open === piece.term && s.open)} data-term={piece.term}
                  aria-haspopup="dialog" aria-expanded={open === piece.term}
                  onClick={(e) => onWord(piece.term!, e.currentTarget)}
                  onKeyDown={(e) => {
                    if (e.key !== 'Enter' && e.key !== ' ') return;
                    e.preventDefault();
                    if (!e.repeat) onWord(piece.term!, e.currentTarget);
                  }}
                >
                  {piece.text}
                </span>
              ) : (
                <span key={i}>{piece.text}</span>
              ),
            )}
          </p>
        </div>
        {vi && <p className={cx('sk-type-reading-vi', s.secondary)} lang="vi" data-testid="read-vi">{spoken(paragraph.text, 'vi_first').text}</p>}
        {fact && (
          <div className={s.factNote} role="note" data-testid="read-fact">
            <PaperTag fill="var(--sk-color-palette-vang-hoe)" ink="var(--sk-color-role-text-primary)" variant="eyebrow">{t('lesson.read.fact_tag')}</PaperTag>
            <Line ctx={ctx} value={fact} second={vi && !!other} said={clipsOf(ctx, `read.fact.${paragraph.key}`, fact)} listenLabel={t('lesson.read.fact_listen')} className="sk-type-body-strong" />
          </div>
        )}
      </Folder>
    </>
  );
}

/** A word of Từ vựng: the whole row says it. */
function WordRow({ ctx, term }: { ctx: LessonContext; term: VocabTerm }) {
  const asset = ctx.assets.image(term.image?.asset);
  const said = clipsOf(ctx, `word.${term.key}`, term.term);
  return (
    <li className={s.wordItem}>
      <button type="button" className={s.word} data-word={term.key} onClick={() => ctx.speech.play(said)}>
        {term.image && <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={48} className={s.wordPicture} />}
        <span className={s.choiceText}>
          <span className="sk-type-body-strong" lang="en">{term.term.en}</span>
          {ctx.languageMode !== 'en_first' && <span className={cx('sk-type-caption', s.secondary)} lang="vi">{spoken(term.term, 'vi_first').text}</span>}
        </span>
        <PaperIcon name="speaker" size={22} />
      </button>
    </li>
  );
}

/** The slip that slides up at the bottom, over the page. Esc, "close" or a tap outside closes it. */
function SlipSheet({ ctx, slip, vi, onClose }: { ctx: LessonContext; slip: Slip; vi: boolean; onClose(): void }) {
  const t = useT();
  const { languageMode, session } = ctx;
  const dialog = useRef<HTMLDialogElement>(null);
  const from = useRef(slip.from);
  useEffect(() => {
    const opener = from.current;
    dialog.current?.showModal();
    return () => {
      ctx.speech.stop();
      // Back to the word, if its page is still there.
      setTimeout(() => opener.isConnected && opener.focus({ preventScroll: true }), 0);
    };
    // Once per slip.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const word = 'word' in slip ? vocabTerm(session, slip.word) : null;
  const fact = 'fact' in slip ? slip.fact : null;
  if (!word && !fact) return null;
  const label = word ? t('lesson.read.slip_a11y', [word.term.en]) : t('lesson.read.fact_tag');
  const close = (
    <IconButton icon="close" label={word ? t('lesson.read.slip.close') : t('lesson.read.fact_close')} disc="screen" data-testid="slip-close" onClick={onClose} />
  );
  return (
    <dialog
      ref={dialog} className={s.slip} aria-label={label} data-testid="read-slip"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      // A held Enter that opened the slip must not press what is in it.
      onKeyDownCapture={(e) => (e.key === 'Enter' || e.key === ' ') && e.repeat && e.preventDefault()}
    >
      <div className={cx(s.slipSheet, 'sk-motion-rise')}>
        {word && (
          <>
            <div className={s.slipHead}>
              <div className={s.choiceText}>
                <span className="sk-type-title-l" lang="en">{word.term.en}</span>
                {languageMode !== 'en_first' && <span className={cx('sk-type-body-strong', s.secondary)} lang="vi">{spoken(word.term, 'vi_first').text}</span>}
              </div>
              <Listen ctx={ctx} said={clipsOf(ctx, `word.${word.key}`, word.term, word.example)} label={t('lesson.read.slip.listen')} />
              {close}
            </div>
            <p className="sk-type-body" lang="en">{word.example.en}</p>
            {(vi || languageMode === 'vi_first') && <p className={cx('sk-type-body-s', s.secondary)} lang="vi">{spoken(word.example, 'vi_first').text}</p>}
          </>
        )}
        {fact?.fact && (
          <>
            <div className={s.slipHead}>
              <span className={s.choiceText}>
                <PaperTag fill="var(--sk-color-palette-vang-hoe)" ink="var(--sk-color-role-text-primary)" variant="eyebrow">{t('lesson.read.fact_tag')}</PaperTag>
              </span>
              <Listen ctx={ctx} said={clipsOf(ctx, `read.fact.${fact.key}`, fact.fact)} label={t('lesson.read.fact_listen')} />
              {close}
            </div>
            <p className="sk-type-item-title" lang={lessonLang(languageMode)}>{line(fact.fact, languageMode)}</p>
            {vi && <p className={cx('sk-type-body-s', s.secondary)} lang={otherLine(fact.fact, languageMode).lang}>{otherLine(fact.fact, languageMode).text}</p>}
          </>
        )}
      </div>
    </dialog>
  );
}
