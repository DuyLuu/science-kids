'use client';

// `fill_blank_bank` (`FillBlankSentence.swift`, the bank of `DiscovererQuestionStep`): one blank
// is answered by a tap; with several, each tap fills the next one and the last one checks.
import { shownBank, triesOf, type QuestionPhase, type QuestionStatus } from '@science-kids/lesson-engine';
import type { QuizItem } from '@science-kids/content-schema';
import { useEffect, useState } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken, lessonLang } from '../../i18n/spoken.ts';
import { ContentPicture, cx } from '../../ui/index.ts';
import type { LessonContext, QuestionBodyProps } from '../lesson/registry.ts';
import { AnswerCard } from './card.tsx';
import { useQuestion } from './context.ts';
import { useRoving } from './keys.ts';
import { bankLook, blankKeys, wrongBankKeys } from './logic.ts';
import s from './quiz.module.css';

type Fill = Extract<QuizItem, { format: 'fill_blank_bank' }>;

/** The words being placed live in the body; the sentence (in the question's bubble) reads them here. */
const drafts = new Map<string, readonly string[]>();
const listeners = new Set<() => void>();
const setDraft = (id: string, words: readonly string[]) => {
  drafts.set(id, words);
  listeners.forEach((l) => l());
};
function useDraft(id: string): readonly string[] {
  const [, render] = useState(0);
  useEffect(() => {
    const listener = () => render((n) => n + 1);
    listeners.add(listener);
    return () => void listeners.delete(listener);
  }, []);
  return drafts.get(id) ?? [];
}

const lastFilled = (ctx: LessonContext, item: Fill, phase: QuestionPhase): string[] => {
  const last = triesOf(ctx.session, phase, item).at(-1);
  return last && 'filled' in last ? last.filled : [];
};

function Sentence({ ctx, item, phase, status, naming }: { ctx: LessonContext; item: Fill; phase: QuestionPhase; status: QuestionStatus; naming: boolean }) {
  const lang = lessonLang(ctx.languageMode);
  const draft = useDraft(`${ctx.session.progress.attempt_id}/${phase}/${item.key}`);
  const words = blankKeys(draft, lastFilled(ctx, item, phase), item.answers, status, naming);
  const state = !naming && status.kind === 'done' ? (status.correct ? 'right' : 'missed') : 'choosing';
  const sentence = spoken(item.sentence, ctx.languageMode).text;
  // "{1}", "{2}": the blanks, numbered from 1.
  return (
    <>
      {sentence.split(/\{(\d+)\}/).map((part, i) => {
        if (i % 2 === 0) return part;
        const word = item.bank.find((w) => w.key === words[Number(part) - 1]);
        if (!word) return <span key={i} className={s.blank}> ? </span>;
        return <span key={i} className={cx(s.filled, s[`filled-${state}`])} data-testid="blank">{word.label[lang]}</span>;
      })}
    </>
  );
}

export const blankSentence = (ctx: LessonContext, item: Fill, phase: QuestionPhase, status: QuestionStatus, naming: string | null) => (
  <Sentence ctx={ctx} item={item} phase={phase} status={status} naming={naming !== null} />
);

export function FillBlank({ item, status, disabled, onTry, ctx }: QuestionBodyProps<'fill_blank_bank'>) {
  const { phase, naming, sayWord, touch } = useQuestion();
  const t = useT();
  const tries = triesOf(ctx.session, phase, item);
  const [placed, setPlaced] = useState<string[]>([]);
  const id = `${ctx.session.progress.attempt_id}/${phase}/${item.key}`;
  useEffect(() => setDraft(id, placed), [id, placed]);
  // A try was made: the next one starts from empty blanks.
  useEffect(() => setPlaced([]), [tries.length]);
  const words = shownBank(ctx.session, item) as Fill['bank'];
  // While the try is named its result does not show yet.
  const wrong = wrongBankKeys(naming === null ? tries : tries.slice(0, -1), item.answers);
  const last = lastFilled(ctx, item, phase);
  const locked = (key: string) => disabled || wrong.has(key);
  const roving = useRoving(words.filter((w) => !locked(w.key)).map((w) => w.key));
  return (
    <div className={s.bank} role={item.answers.length === 1 ? 'radiogroup' : 'group'} aria-label={t('lesson.explorer.choices')} data-count={words.length}>
      {words.map((word, i) => {
        const asset = ctx.assets.image(word.image?.asset);
        const name = spoken(word.label, ctx.languageMode).text;
        const on = placed.includes(word.key);
        return (
          <AnswerCard
            key={word.key}
            role={item.answers.length === 1 ? 'radio' : undefined}
            checked={on || last.includes(word.key)}
            aria-pressed={item.answers.length > 1 ? on : undefined}
            number={i + 1}
            look={bankLook(word.key, placed, last, wrong, item.answers, status, naming !== null)}
            retry={status.kind === 'retry'}
            locked={locked(word.key)}
            label={name}
            className={s.bankCard}
            data-option={word.key}
            {...roving(word.key)}
            onClick={() => {
              if (locked(word.key)) return;
              touch();
              if (on) return setPlaced(placed.filter((k) => k !== word.key));
              if (placed.length >= item.answers.length) return;
              const next = [...placed, word.key];
              setPlaced(next);
              if (next.length === item.answers.length) onTry({ filled: next });
              else sayWord(word.key);
            }}
          >
            {word.image && (
              <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={96} className={s.bankPicture} eager />
            )}
            <span className={cx('sk-type-title-s', s.bankWord)}>{name}</span>
          </AnswerCard>
        );
      })}
    </div>
  );
}
