'use client';

// `single_choice`, `multi_choice`, `true_false`: cards that are real radios or checkboxes.
import { isExplorer, shownOptions, triesOf } from '@science-kids/lesson-engine';
import type { QuizItem } from '@science-kids/content-schema';
import { useEffect, useState, type ReactNode } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { Art, ContentPicture, cx, PaperIcon } from '../../ui/index.ts';
import type { LessonContext, QuestionBodyProps } from '../lesson/registry.ts';
import { AnswerCard } from './card.tsx';
import { useQuestion } from './context.ts';
import { useRoving } from './keys.ts';
import { cardLook, explorerTap, multiLook, RECHECK_MS, sameSet, triedKeys, wrongPicked } from './logic.ts';
import s from './quiz.module.css';

type Option = Extract<QuizItem, { format: 'single_choice' }>['options'][number];

/** The photo of a card, or its name when it has none. */
function CardContent({ ctx, option, showName }: { ctx: LessonContext; option: Option; showName: boolean }) {
  const name = spoken(option.label, ctx.languageMode).text;
  const asset = ctx.assets.image(option.image?.asset);
  if (!option.image) return <span className={cx('sk-type-item-title', s.cardText)}>{name}</span>;
  return (
    <>
      <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={136} className={s.cardPicture} eager />
      {/* A missing photo still shows which card is which (web-layout-spec 3.5). */}
      {(showName || !asset) && <span className={cx('sk-type-body-strong', s.cardName, 'sk-motion-lay')}>{name}</span>}
    </>
  );
}

export function SingleChoice({ item, status, disabled, onTry, ctx }: QuestionBodyProps<'single_choice'>) {
  const { phase, naming, hint, goOn, sayName } = useQuestion();
  const t = useT();
  const explorer = isExplorer(ctx.session);
  const options = shownOptions(ctx.session, item) as Option[];
  const tried = triedKeys(triesOf(ctx.session, phase, item));
  const tap = (o: Option) => {
    if (naming !== null) return 'none';
    const kind = explorerTap(o.correct, tried.includes(o.key), status);
    // Out of tries, only Explorer taps a card again (to go on, or to hear its name).
    return !explorer && disabled ? 'none' : kind;
  };
  const roving = useRoving(options.filter((o) => tap(o) !== 'none').map((o) => o.key));
  return (
    <div
      className={cx(s.choices, options.every((o) => !o.image) && s.texts)}
      role="radiogroup"
      aria-label={t('lesson.explorer.choices')}
      data-count={options.length}
    >
      {options.map((o, i) => {
        const look = cardLook(o.key, tried, o.correct, status, naming);
        const answered = status.kind === 'done' || tried.includes(o.key);
        const kind = tap(o);
        // SK-054: Explorer hears the photo's description until the card is answered.
        const label = explorer && !answered && o.image?.alt ? o.image.alt : o.label;
        return (
          <AnswerCard
            key={o.key}
            role="radio"
            checked={tried[tried.length - 1] === o.key}
            number={i + 1}
            look={look}
            hint={o.correct ? hint : 'off'}
            retry={status.kind === 'retry'}
            locked={kind === 'none'}
            label={spoken(label, ctx.languageMode).text}
            data-option={o.key}
            {...roving(o.key)}
            onClick={() => {
              if (kind === 'answer') onTry({ selected: o.key });
              else if (kind === 'goOn') goOn();
              else if (kind === 'nameOnly') sayName(o.key);
            }}
          >
            <CardContent ctx={ctx} option={o} showName={!explorer && (look === 'right' || look === 'answer')} />
          </AnswerCard>
        );
      })}
    </div>
  );
}

export function MultiChoice({ item, status, disabled, onTry, ctx }: QuestionBodyProps<'multi_choice'>) {
  const { phase, sayWord, touch } = useQuestion();
  const t = useT();
  const options = shownOptions(ctx.session, item) as Option[];
  const tries = triesOf(ctx.session, phase, item);
  const right = new Set(item.options.filter((o) => o.correct).map((o) => o.key));
  const wrong = wrongPicked(tries, right);
  // After a reload with a try left, the right picks of the last try are still chosen.
  const keptRight = () => {
    const last = tries[tries.length - 1];
    return last && 'selected' in last && Array.isArray(last.selected) ? last.selected.filter((k) => right.has(k)) : [];
  };
  const [chosen, setChosen] = useState<string[]>(keptRight);
  useEffect(() => {
    setChosen((now) => now.filter((k) => right.has(k)));
    // `right` is remade on every render; a new try is what matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tries.length]);
  const open = options.filter((o) => !disabled && !wrong.has(o.key)).map((o) => o.key);
  const roving = useRoving(open);
  // After a wrong try: the very same cards would be wrong again, so the button waits for another
  // choice; a set already changed (the wrong card taken out) waits only past a double tap.
  // Neither says whether the set is now complete.
  const last = tries[tries.length - 1];
  const same = !!last && 'selected' in last && Array.isArray(last.selected) && sameSet(chosen, last.selected);
  const [cooling, setCooling] = useState(false);
  useEffect(() => {
    if (!cooling) return;
    const timer = setTimeout(() => setCooling(false), RECHECK_MS);
    return () => clearTimeout(timer);
  }, [cooling]);
  const blocked = disabled || same || cooling || chosen.length === 0;
  const check = () => {
    if (blocked) return;
    setCooling(true);
    onTry({ selected: chosen });
  };
  // The words the voice reads (SK-214): some say that there may be only one right answer.
  const instruction = item.instruction ? spoken(item.instruction, ctx.languageMode).text : t('lesson.multi.instruction');
  const why = tries.length > 0 && (same || cooling) && !disabled ? `${t('lesson.mark.wrong')}. ${instruction}` : undefined;
  return (
    <>
      {status.kind !== 'done' && <p className={cx('sk-type-body', s.instruction)}>{instruction}</p>}
      <div className={cx(s.choices, s.multi, options.every((o) => !o.image) && s.texts)} role="group" aria-label={t('lesson.explorer.choices')} data-count={options.length}>
        {options.map((o, i) => {
          const look = multiLook(o.key, o.correct, chosen, wrong, status);
          const locked = !open.includes(o.key);
          const on = chosen.includes(o.key) || look === 'right';
          return (
            <AnswerCard
              key={o.key}
              role="checkbox"
              checked={on}
              number={i + 1}
              look={look}
              locked={locked}
              label={spoken(o.label, ctx.languageMode).text}
              data-option={o.key}
              {...roving(o.key)}
              onClick={() => {
                if (locked) return;
                touch();
                if (chosen.includes(o.key)) setChosen(chosen.filter((k) => k !== o.key));
                else {
                  setChosen([...chosen, o.key]);
                  sayWord(o.key);
                }
              }}
              // Space chooses, Enter answers.
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return;
                e.preventDefault();
                check();
              }}
              corner={look !== 'tried' && look !== 'right' && (
                <span className={cx(s.checkBox, on && s.checkOn)} aria-hidden="true">
                  {on && <PaperIcon name="tick" size={20} />}
                </span>
              )}
            >
              <CardContent ctx={ctx} option={o} showName={look === 'right' || look === 'answer'} />
            </AnswerCard>
          );
        })}
      </div>
      {status.kind !== 'done' && (
        <CheckButton label={t('lesson.check')} off={blocked} why={why} onClick={check} />
      )}
    </>
  );
}

/** `aria-disabled`, not `disabled`: the keyboard stays on it and hears why it waits. */
function CheckButton({ label, off, why, onClick }: { label: string; off: boolean; why?: string; onClick(): void }): ReactNode {
  return (
    // On a phone the bar keeps the button at the foot of what is in sight.
    <div className={s.checkBar}>
      <button type="button" className={s.check} aria-label={label} aria-disabled={off || undefined} aria-description={why} data-testid="question-check" onClick={onClick}>
        <PaperIcon name="arrowForward" size={32} />
      </button>
    </div>
  );
}

export function TrueFalse({ item, status, disabled, onTry, ctx }: QuestionBodyProps<'true_false'>) {
  const { phase, naming, hint, goOn, sayName } = useQuestion();
  const t = useT();
  const explorer = isExplorer(ctx.session);
  const tried = triedKeys(triesOf(ctx.session, phase, item));
  const kindOf = (value: boolean) => {
    if (naming !== null || (!explorer && disabled)) return 'none';
    return explorerTap(value === item.answer, tried.includes(String(value)), status);
  };
  const roving = useRoving([true, false].filter((v) => kindOf(v) !== 'none').map(String));
  const word = (value: boolean) => {
    if (item.labels) return spoken(value ? item.labels.true : item.labels.false, ctx.languageMode).text;
    return explorer ? t(value ? 'lesson.explorer.true' : 'lesson.explorer.false') : t(`lesson.tf.${value}.${ctx.languageMode === 'vi_first' ? 'vi' : 'en'}`);
  };
  return (
    <div className={s.trueFalse} role="radiogroup" aria-label={t('lesson.explorer.true_false')}>
      {[true, false].map((value, i) => {
        const key = String(value);
        const kind = kindOf(value);
        return (
          <AnswerCard
            key={key}
            role="radio"
            checked={tried[tried.length - 1] === key}
            number={i + 1}
            look={cardLook(key, tried, value === item.answer, status, naming)}
            hint={value === item.answer ? hint : 'off'}
            fitted
            retry={status.kind === 'retry'}
            locked={kind === 'none'}
            label={word(value)}
            data-option={key}
            {...roving(key)}
            onClick={() => {
              if (kind === 'answer') onTry({ value });
              else if (kind === 'goOn') goOn();
              else if (kind === 'nameOnly') sayName(key);
            }}
          >
            <span className={s.thumb}>
              <Art name={value ? 'ArtExplorerThumbUp' : 'ArtExplorerThumbDown'} size={104} />
              {!explorer && <span className="sk-type-title-s">{word(value)}</span>}
            </span>
          </AnswerCard>
        );
      })}
    </div>
  );
}
