'use client';

// Tab Thẻ (`CardsTab.swift`): one set per topic. A card won shows its front and opens to turn
// over; a card not won lies face down with the lesson that gives it, and nothing else of it
// anywhere on the page.
import { secondVoice, utterance } from '@science-kids/lesson-engine';
import type { Collectible } from '@science-kids/content-schema';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { assetsOf, type Assets } from '../../content/assets.ts';
import { catalog } from '../../i18n/index.ts';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { ContentPicture, cx, IconButton, ListenButton, PaperIcon, PaperTag } from '../../ui/index.ts';
import { FlipCard } from '../reward/flip-card.tsx';
import { cardSets, type CardSet } from './logic.ts';
import { collectionKeys, entriesOf, Header, Invite, Reading, type Read, useCollectionSpeech } from './parts.tsx';
import s from './collection.module.css';

/** Sets drawn at first and with each step towards the end. */
const STEP = 3;

export const Cards = () => <Reading keys={collectionKeys}>{(read) => <CardList read={read} />}</Reading>;

const setName = (set: string) => (`collectible.set.${set}` in catalog ? `collectible.set.${set}` : 'collectible.set_generic');

function CardList({ read }: { read: Read }) {
  const t = useT();
  const { index, child, snapshot, files } = read;
  const mode = child.profile.language_mode;
  const sets = useMemo(() => cardSets(files, entriesOf(index), snapshot), [files, index, snapshot]);
  const assets = useMemo(() => new Map(files.map((f) => [f.key, assetsOf(f.assets, index.ui_voice)])), [files, index]);
  const earned = sets.reduce((n, set) => n + set.earned, 0);
  const total = sets.reduce((n, set) => n + set.cards.length, 0);
  const speech = useCollectionSpeech(index, child, files);
  const [opened, setOpened] = useState<{ card: Collectible; key: string }>();
  /** The lesson whose card was just won (Thưởng → Thẻ): the page opens at that card. */
  const fresh = useSearchParams().get('new');
  const [shown, setShown] = useState(() => Math.max(STEP, 1 + sets.findIndex((set) => set.cards.some((c) => c.card && c.lessonId === fresh))));
  const end = useRef<HTMLDivElement>(null);
  const more = shown < sets.length;
  useEffect(() => {
    if (!more || !end.current) return;
    const seen = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setShown((n) => n + STEP));
    seen.observe(end.current);
    return () => seen.disconnect();
  }, [more, shown]);

  return (
    <>
      <Header
        title={t('cards.title')} caption={t('cards.subtitle')} testid="cards-count"
        count={`${earned}/${total}`} unit={t('cards.unit')} label={t('cards.count_a11y', [earned, total])}
        icon={<PaperIcon name="cards" size={20} color="var(--sk-color-role-action-primary)" />}
      />
      {earned === 0 && <Invite message="cards.empty" read={read} />}
      {sets.slice(0, shown).map((set) => (
        <Set
          key={set.key} set={set} assets={assets.get(set.key)!} mode={mode} fresh={fresh}
          open={(card) => {
            speech.unlock();
            setOpened({ card, key: set.key });
          }}
        />
      ))}
      {more && <div ref={end} className={s.end} data-testid="cards-more" />}
      {opened && (
        <Detail
          card={opened.card} assets={assets.get(opened.key)!} read={read}
          close={() => {
            speech.stop();
            setOpened(undefined);
          }}
        />
      )}
    </>
  );
}

function Set({ set, assets, mode, fresh, open }: {
  set: CardSet; assets: Assets; mode: Read['child']['profile']['language_mode']; fresh: string | null; open(card: Collectible): void;
}) {
  const t = useT();
  const won = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    won.current?.scrollIntoView({ block: 'center' });
    won.current?.focus({ preventScroll: true });
  }, []);
  const topic = spoken(set.title, mode, 'name');
  return (
    <section className={s.set} data-testid="card-set" data-topic={set.key}>
      <div className={s.setHead}>
        <div>
          <h2 className="sk-type-title">{t(setName(set.set))}</h2>
          <p className={cx('sk-type-caption', s.soft)} lang={topic.lang}>{topic.text}</p>
        </div>
        <p className={cx('sk-type-caption', s.soft)}>
          <span aria-hidden="true">{t('cards.set.count', [set.earned, set.cards.length])}</span>
          <span className="sk-visually-hidden">{t('cards.count_a11y', [set.earned, set.cards.length])}</span>
        </p>
      </div>
      <ul className={s.grid}>
        {set.cards.map((slot, i) => {
          if (!slot.card) {
            return (
              <li key={slot.lessonId} className={s.hidden} data-testid="card-hidden" data-lesson={slot.number}>
                <span className={cx('sk-type-title-xl', s.soft)} aria-hidden="true">?</span>
                <span className={cx('sk-type-caption-s', s.soft)} aria-hidden="true">{t('cards.hidden', [slot.number])}</span>
                <span className="sk-visually-hidden">{t('cards.hidden_a11y', [slot.number])}</span>
              </li>
            );
          }
          const card = slot.card;
          const name = spoken(card.name, mode, 'name');
          const asset = assets.image(card.image.asset);
          return (
            <li key={slot.lessonId} className={s.earned} data-odd={i % 2 === 1 || undefined}>
              <button
                type="button" className={s.tile} data-testid="card-earned" data-lesson={slot.number} onClick={() => open(card)}
                ref={slot.lessonId === fresh ? won : undefined} data-fresh={slot.lessonId === fresh || undefined}
              >
                <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={72} className={s.tileArt} />
                <span className="sk-type-body-strong" lang={name.lang}>{name.text}</span>
                {name.second && <span className={cx('sk-type-caption-s', s.soft)} lang={name.second.lang}>{name.second.text}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** A card won, over the tab: front, "Em có biết?" on the back, and the voice of the side shown. */
function Detail({ card, assets, read, close }: { card: Collectible; assets: Assets; read: Read; close(): void }) {
  const t = useT();
  const { language_mode: mode, voice_mode: voice } = read.child.profile;
  const speech = useCollectionSpeech(read.index, read.child, read.files);
  const dialog = useRef<HTMLDialogElement>(null);
  const [flipped, setFlipped] = useState(false);
  /** The press began on the dark around the box, not inside it. */
  const outside = useRef(false);
  useEffect(() => {
    const box = dialog.current;
    if (box && !box.open) box.showModal();
  }, []);
  const name = spoken(card.name, mode, 'name');
  const fact = spoken(card.fact, mode);
  const tag = card.tag && spoken(card.tag, mode, 'name');
  const asset = assets.image(card.image.asset);
  const said = flipped ? utterance('cards.fact', [card.fact], voice) : utterance('cards.card', [card.name, card.tag], voice);
  return (
    <dialog ref={dialog} className={s.dialog} onClose={close} aria-label={t(setName(card.set))} data-testid="card-detail"
      // A press on the backdrop is a press on the dialog itself, outside its box.
      onPointerDown={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        outside.current = e.target === e.currentTarget
          && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom);
      }}
      onClick={(e) => {
        if (outside.current && e.target === e.currentTarget) e.currentTarget.close();
        outside.current = false;
      }}
    >
      <div className={s.dialogBody}>
        <div className={s.dialogHead}>
          <h2 className="sk-type-title">{t(setName(card.set))}</h2>
          <IconButton icon="close" label={t('cards.detail.close')} onClick={() => dialog.current?.close()} />
        </div>
        <FlipCard
          className={s.big}
          flipped={flipped}
          onFlip={() => setFlipped((f) => !f)}
          testid="card-flip"
          hint={t('cards.detail.hint')}
          said={{ front: t('cards.detail.front_a11y', [name.text]), back: t('cards.detail.back_a11y', [name.text]) }}
          front={
            <>
              {tag && <PaperTag variant="chip" dot="var(--sk-color-palette-cham)">{tag.text}</PaperTag>}
              <ContentPicture src={asset?.url} alt={card.image.alt} width={asset?.w} height={asset?.h} box="fill" size={220} className={s.bigArt} eager />
              <span className="sk-type-title-xl" lang={name.lang}>{name.text}</span>
              {name.second && <span className={cx('sk-type-item-title', s.soft)} lang={name.second.lang}>{name.second.text}</span>}
              <span className={cx('sk-type-caption-s', s.soft, s.side)}>{t(setName(card.set))} · {t('cards.detail.front')}</span>
            </>
          }
          back={
            <>
              <span className={cx('sk-type-eyebrow', s.factTag)}>{t('lesson.reward.fact')}</span>
              <span className={s.backName}>
                <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="square" size={72} radius={999} />
                <span>
                  <span className="sk-type-title-l" lang={name.lang}>{name.text}</span>
                  {name.second && <span className={cx('sk-type-caption', s.soft, s.block)} lang={name.second.lang}>{name.second.text}</span>}
                </span>
              </span>
              <span className="sk-type-sentence" lang={fact.lang}>{fact.text}</span>
              {fact.second && <span className={cx('sk-type-body', s.soft)} lang={fact.second.lang}>{fact.second.text}</span>}
            </>
          }
        />
        <div className={s.under}>
          {said.clips.length > 0 && (
            <ListenButton
              label={t(flipped ? 'lesson.listen.fact' : 'lesson.listen.card')}
              disc="paper"
              onClick={() => speech.play(said)}
              second={secondVoice(said, mode) ? { label: t('lesson.listen.vi'), onClick: () => speech.playSecond(said) } : undefined}
            />
          )}
          <span className={cx('sk-type-body-strong', s.soft)} aria-hidden="true">{t('cards.detail.hint')}</span>
        </div>
      </div>
    </dialog>
  );
}
