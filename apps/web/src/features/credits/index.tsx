'use client';

// `/credits` (ImageCreditsScreen.swift): the credit of every picture in the published content, one
// card per source picture. Addresses are plain text, never links: a child can reach this.
import { useRouter } from 'next/navigation';
import { memo, useEffect, useMemo, useState } from 'react';
import { ContentGate } from '../../content/gate.tsx';
import { loadCredits, useContent } from '../../content/index.ts';
import { useT } from '../../i18n/react.tsx';
import { cx, IconButton, PaperCard, PaperFrame } from '../../ui/index.ts';
import { creditCards, type CreditCard, type CreditLines } from './lines.ts';
import s from './credits.module.css';

export function Credits() {
  const t = useT();
  const router = useRouter();
  const credits = useContent('credits', loadCredits);
  const cards = useMemo(() => credits.data && creditCards(credits.data.credits), [credits.data]);
  return (
    <PaperFrame>
      <header className={s.header}>
        <IconButton icon="arrowBack" label={t('credits.back')} onClick={() => router.push('/home/')} />
        <div>
          <h1 className="sk-type-title">{t('credits.title')}</h1>
          {cards && <p className={cx('sk-type-caption', s.soft)}>{t('credits.count', [cards.length])}</p>}
        </div>
      </header>
      <p className={s.soft}>{t('credits.intro')}</p>
      <ContentGate content={credits}>{() => cards && <Cards cards={cards} />}</ContentGate>
    </PaperFrame>
  );
}

/** The first screenful at once, the rest in slices: thousands of cards in one go freeze a phone. */
const FIRST = 30;
const SLICE = 250;

function Cards({ cards }: { cards: CreditCard[] }) {
  const [shown, setShown] = useState(FIRST);
  useEffect(() => {
    if (shown >= cards.length) return;
    const timer = setTimeout(() => setShown((n) => n + SLICE));
    return () => clearTimeout(timer);
  }, [shown, cards.length]);
  return (
    <ul className={s.list} aria-busy={shown < cards.length}>
      {cards.slice(0, shown).map((card) => <Card key={card.id} lines={card.lines} />)}
    </ul>
  );
}

const Card = memo(function Card({ lines }: { lines: CreditLines }) {
  const t = useT();
  return (
    <li className={s.item}>
      <PaperCard className={s.card}>
        <Fields lines={lines} />
        {lines.parts.length > 0 && (
          <PaperCard variant="sunken" className={s.card}>
            <h3 className={cx('sk-type-caption-s', s.soft)}>{t('credits.parts')}</h3>
            {lines.parts.map((part, i) => <Fields key={i} lines={part} small />)}
          </PaperCard>
        )}
      </PaperCard>
    </li>
  );
});

function Fields({ lines, small }: { lines: CreditLines; small?: boolean }) {
  const t = useT();
  const line = small ? 'sk-type-caption-s' : 'sk-type-caption';
  return (
    <div className={s.fields}>
      <p className={small ? 'sk-type-caption' : 'sk-type-body-strong'}>{lines.title ?? t('credits.untitled')}</p>
      {lines.author && <p className={line}>{t('credits.author', [lines.author])}</p>}
      {lines.license && <p className={line}>{t('credits.license', [lines.license])}</p>}
      {lines.source && <p className={line}>{t('credits.source', [lines.source])}</p>}
      {lines.changes.length > 0 && <p className={line}>{lines.changes.map((key) => t(key)).join(' · ')}</p>}
      {lines.page && <p className={cx('sk-type-caption-s', s.soft)}>{t('credits.page', [lines.page])}</p>}
      {lines.licensePage && <p className={cx('sk-type-caption-s', s.soft)}>{t('credits.license_page', [lines.licensePage])}</p>}
    </div>
  );
}
