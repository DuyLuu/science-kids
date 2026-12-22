'use client';

// The shell's header: back, topic and lesson, the step squares. Explorer has no words here (the
// child does not read them; `ExplorerStepHeader`).
import { lessonPartIndex, lessonParts } from '@science-kids/lesson-engine';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { cx, IconButton, ProgressSquares } from '../../ui/index.ts';
import type { LessonContext } from './registry.ts';
import s from './lesson.module.css';

export interface Position {
  number: number;
  count: number;
}

export function LessonHeader({
  ctx, position, backLabel, onBack,
}: { ctx: LessonContext; position: Position; backLabel: string; onBack(): void }) {
  const t = useT();
  const { session, languageMode, ageGroup } = ctx;
  const step = session.progress.step.name;
  // Tổng kết and Thưởng come after the steps: no strip there.
  const after = step === 'recap' || step === 'reward';
  const parts = lessonParts(session);
  const part = lessonPartIndex(session);
  const labels = parts.map((p) => t(`lesson.step.${p}`));
  const explorer = ageGroup === 'explorer';
  return (
    <header className={cx(s.header, explorer && s.explorer)}>
      <IconButton icon="arrowBack" label={backLabel} onClick={onBack} />
      {!explorer && (
        <div className={s.titles}>
          <h1 className="sk-type-title-s">{spoken(session.lesson.title, languageMode, 'name').text}</h1>
          <p className="sk-type-caption">
            {t('lesson.caption', [spoken(ctx.topic.title, languageMode, 'name').text, position.number, position.count])}
          </p>
        </div>
      )}
      {!after && (
        <div className={s.steps}>
          <ProgressSquares
            count={parts.length}
            current={part}
            labels={explorer ? undefined : labels}
            label={t('lesson.step_a11y', [part + 1, parts.length, labels[part]!])}
          />
          {explorer && <span className="sk-type-caption-s">{t('lesson.step_caption', [part + 1, labels[part]!])}</span>}
        </div>
      )}
    </header>
  );
}
