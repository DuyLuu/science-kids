'use client';

// A basket of paper (`SortBasket.swift`): its mouth, the body in the group's colour with the
// sample photo and the name, the cards already in it as discs behind the rim.
import type { SortIntoGroups } from '@science-kids/content-schema';
import type { LanguageMode } from '@science-kids/lesson-engine';
import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { spoken } from '../../i18n/spoken.ts';
import type { Assets } from '../../content/assets.ts';
import { ContentPicture, cx, PaperIcon, Seal } from '../../ui/index.ts';
import s from './play.module.css';

export type Group = SortIntoGroups['groups'][number];
export type Card = SortIntoGroups['items'][number];

/** The words on the basket, in their order: one language, or both in "Cả hai". */
export function basketName(group: Group, mode: LanguageMode, kind: 'sentence' | 'name' = 'sentence') {
  const { text, second } = spoken(group.label, mode, kind);
  return second ? `${text} ${second.text}` : text;
}

export function Basket({
  group, cards, assets, mode, size, nameKind = 'sentence', lit, dim, over, closed, slip, label, onClick, className, children, ...rest
}: {
  group: Group;
  cards?: readonly Card[];
  assets: Assets;
  mode: LanguageMode;
  /** `mini`: photo only. */
  size: 'open' | 'mini' | 'row';
  /** Explorer prints the name language, the others the sentence language. */
  nameKind?: 'sentence' | 'name';
  lit?: boolean;
  dim?: boolean;
  over?: boolean;
  /** Full: the lid and the seal. */
  closed?: boolean;
  /** "1/3" over its top. */
  slip?: string;
  /** Read by a screen reader; holds `basketName`, which voice control finds it by. */
  label: string;
  onClick?(event: MouseEvent): void;
  className?: string;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, 'onClick'>) {
  const color = group.color.replace('_', '-');
  const name = spoken(group.label, mode, nameKind);
  const asset = assets.image(group.image?.asset);
  const Root = onClick ? 'button' : 'div';
  const deep = color === 'nau-dat' ? 'var(--sk-color-palette-than-tre)' : `var(--sk-color-palette-${color}-deep)`;
  return (
    <Root
      {...(onClick ? { type: 'button' as const, onClick } : { role: 'img' as const })}
      className={cx(s.basket, s[`basket-${size}`], className)}
      aria-label={label}
      data-lit={lit || undefined}
      data-dim={dim || undefined}
      data-over={over || undefined}
      data-closed={closed || undefined}
      {...rest}
    >
      <svg className={s.basketPaper} viewBox="0 0 190 300" preserveAspectRatio="none" aria-hidden="true">
        <ellipse className={s.mouth} cx="95" cy="16" rx="95" ry="16" />
        <path fill={`var(--sk-color-palette-${color})`} d="M0 16C0 25 42 32 95 32S190 25 190 16V278Q190 300 168 300H22Q0 300 0 278Z" />
        <path fill={deep} d="M0 16C0 25 42 32 95 32S190 25 190 16V26C190 35 148 42 95 42S0 35 0 26Z" />
        <rect fill="var(--sk-color-palette-than-tre)" opacity="0.08" x="0" y="262" width="190" height="24" />
      </svg>
      {!!cards?.length && (
        <span className={s.discs} aria-hidden="true">
          {cards.map((card) => (
            <span key={card.key} className={cx(s.disc, 'sk-motion-pop')} data-disc={card.key}>
              <ContentPicture src={assets.image(card.image?.asset)?.url} alt={null} box="fill" size={40} className={s.discPicture} eager />
            </span>
          ))}
        </span>
      )}
      <span className={s.basketFace} aria-hidden="true">
        <span className={s.photo}>
          <ContentPicture src={asset?.url} alt={group.image?.alt ?? null} box="fill" size={60} className={s.photoPicture} eager />
        </span>
        {size !== 'mini' && (
          <span className={s.basketName} style={{ color: `var(--sk-color-role-text-on-content-${color})` }}>
            <span className={s.basketMain} data-fit>{name.text}</span>{' '}
            {name.second && <span className={s.basketSecond} data-fit lang={name.second.lang}>{name.second.text}</span>}
          </span>
        )}
      </span>
      {closed && (
        <span className={s.lid} aria-hidden="true">
          <span className={cx(s.lidPaper, 'sk-motion-lay')} />
          <span className={s.lidSeal}><Seal tone="correct" size="medium" icon="check" /></span>
        </span>
      )}
      {/* Printed by the style sheet: "Basket 1 of 3" is already in the name. */}
      {slip && <span className={cx('sk-type-label', s.slip)} data-slip={slip} aria-hidden="true" />}
      {over && <span className={s.overMark} aria-hidden="true"><PaperIcon name="check" size={18} /></span>}
      {children}
    </Root>
  );
}
