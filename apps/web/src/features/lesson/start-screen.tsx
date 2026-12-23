'use client';

// The one tap that opens sound (web-layout-spec 4; `Web-Start-*`): a picture book on a table,
// the Scientist one a case folder.
import { useEffect, useRef } from 'react';
import { translate, type Lang } from '../../i18n/index.ts';
import { useT } from '../../i18n/react.tsx';
import { spoken, type SpokenText } from '../../i18n/spoken.ts';
import { Art, ContentPicture, cx, IconButton, PaperIcon } from '../../ui/index.ts';
import type { AgeGroup, LanguageMode } from '@science-kids/lesson-engine';
import type { Position } from './header.tsx';
import s from './start.module.css';

const LEAF = 'M6 64 Q8 18 62 6 Q58 56 6 64 Z';

function Leaves() {
  return (
    <div className={s.leaves} aria-hidden="true">
      {(['a', 'b', 'c'] as const).map((name) => (
        <svg key={name} className={s[name]} viewBox="0 0 70 70">
          <path d={LEAF} />
          <path className={s.vein} d="M8 62 Q28 40 54 16 L56 18 Q32 42 11 64 Z" />
        </svg>
      ))}
    </div>
  );
}

export function StartScreen({
  ageGroup, languageMode, autoRead, resume, title, topic, position, cover, backLabel, onBack, onStart,
}: {
  ageGroup: AgeGroup;
  languageMode: LanguageMode;
  autoRead: boolean;
  resume: boolean;
  title: SpokenText;
  topic: SpokenText;
  position: Position;
  cover: string | undefined;
  backLabel: string;
  onBack(): void;
  onStart(): void;
}) {
  const t = useT();
  const button = useRef<HTMLButtonElement>(null);
  // A keyboard user finds the button ready.
  useEffect(() => {
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) button.current?.focus();
  }, []);
  const name = spoken(title, languageMode);
  // The child's words follow the profile; "Cả hai" prints both.
  const other: Lang = 'vi';
  const both = languageMode === 'bilingual';
  const word = resume ? 'web.start.resume' : 'web.start.button';
  const scientist = ageGroup === 'scientist';
  return (
    <div className={s.start} data-testid="lesson-start" data-fill="screen">
      <div className={s.desk} aria-hidden="true" />
      <Leaves />
      <header className={s.header}>
        <IconButton icon="arrowBack" label={backLabel} onClick={onBack} />
      </header>
      <div className={cx(s.book, scientist && s.folder)}>
        {scientist && <span className={cx('sk-type-label', s.tab)}>{t('web.start.dossier {0}', [position.number])}</span>}
        <div className={s.cover}>
          <ContentPicture src={cover} alt={null} box="fill" size={320} className={s.picture} eager />
        </div>
        <div className={s.page}>
          {!scientist && <Art name="ArtMascotHappy" size={110} className={s.mascot} />}
          <div className={s.titles}>
            <p className={cx('sk-type-caption', s.eyebrow)}>
              {t('lesson.caption', [spoken(topic, languageMode, 'name').text, position.number, position.count])}
            </p>
            <h1 className={cx('sk-type-title-xl', s.title)} lang={name.lang}>{name.text}</h1>
            {name.second && <p className={cx('sk-type-item-title', s.subtitle)} lang={name.second.lang}>{name.second.text}</p>}
          </div>
          <div className={s.action}>
            <button
              ref={button}
              type="button"
              className={cx(s.button, 'sk-motion-nudge')}
              // The word shown first: voice control finds the button by it.
              aria-label={`${t(word)}${both ? ` ${translate(word, other)}` : ''}. ${t('web.start.a11y {0}', [name.text])}`}
              onClick={onStart}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5 20.5 12 6 20.5z" fill="currentColor" /></svg>
              <span className={s.label}>
                <span>{t(word)}</span>{' '}
                {both && <span className={s.labelSecond} lang={other}>{translate(word, other)}</span>}
              </span>
            </button>
            {autoRead && (
              <p className={cx('sk-type-caption', s.sound)}>
                <PaperIcon name="speaker" size={20} />
                <span>
                  {t('web.start.sound')}
                  {both && <> · <span lang={other}>{translate('web.start.sound', other)}</span></>}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
