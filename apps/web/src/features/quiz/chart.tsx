'use client';

// `picture_bar_chart` (`barChart` of `DiscovererQuestionStep`): bar i is the answer of
// `options[i]`; whole values up to 10 are stacks of blocks to count. Bars are not shuffled; no
// number and no scale on screen (a table holds the numbers for a screen reader).
import { triesOf } from '@science-kids/lesson-engine';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { ContentPicture, cx, Seal } from '../../ui/index.ts';
import type { QuestionBodyProps } from '../lesson/registry.ts';
import { useQuestion } from './context.ts';
import { useRoving } from './keys.ts';
import { cardLook, triedKeys, usesBlocks } from './logic.ts';
import s from './quiz.module.css';

export function BarChart({ item, status, disabled, onTry, ctx }: QuestionBodyProps<'picture_bar_chart'>) {
  const { phase, naming } = useQuestion();
  const t = useT();
  const { bars, unit, title } = item.chart;
  const text = (v: { en: string; vi: string }) => spoken(v, ctx.languageMode).text;
  const tried = triedKeys(triesOf(ctx.session, phase, item));
  const top = Math.max(...bars.map((b) => b.value), 1);
  const blocks = usesBlocks(bars.map((b) => b.value));
  const columns = bars.flatMap((bar, i) => (item.options[i] ? [{ bar, option: item.options[i] }] : []));
  const locked = (key: string) => disabled || tried.includes(key);
  const roving = useRoving(columns.filter((c) => !locked(c.option.key)).map((c) => c.option.key));
  const amount = (value: number) => `${value}${unit ? ` ${text(unit)}` : ''}`;
  return (
    <figure className={s.chart} data-testid="chart">
      {title && <figcaption className="sk-type-body-strong">{text(title)}</figcaption>}
      <div className={s.bars} role="radiogroup" aria-label={title ? text(title) : t('lesson.explorer.choices')}>
        {columns.map(({ bar, option }, i) => {
          const look = cardLook(option.key, tried, option.correct, status, naming);
          const answer = () => !locked(option.key) && onTry({ selected: option.key });
          return (
            <div key={bar.key} className={s.column}>
              <button
                type="button"
                role="radio"
                aria-checked={tried[tried.length - 1] === option.key}
                aria-disabled={locked(option.key) || undefined}
                aria-label={`${text(bar.label)}, ${amount(bar.value)}`}
                className={s.bar}
                data-choice=""
                data-number={i + 1}
                data-look={look}
                data-option={option.key}
                {...roving(option.key)}
                onClick={answer}
              >
                <span className={s.stack} data-value={bar.value}>
                  {blocks
                    ? Array.from({ length: bar.value }, (_, n) => <span key={n} className={s.block} style={{ maxHeight: 28 }} />)
                    : <span className={s.solid} style={{ height: `${(100 * bar.value) / top}%` }} />}
                  {look === 'right' && <span className={s.barSeal}><Seal tone="correct" icon="check" size="medium" /></span>}
                </span>
                <span className={cx('sk-type-label', s.key)} aria-hidden="true">{i + 1}</span>
              </button>
              {/* The name answers as its bar does; a screen reader hears it on the bar. */}
              <button type="button" className={cx('sk-type-body-strong', s.barName)} tabIndex={-1} aria-hidden="true" onClick={answer}>
                {bar.image?.asset && <BarPicture ctx={ctx} sha={bar.image.asset} />}
                {text(bar.label)}
              </button>
            </div>
          );
        })}
      </div>
      <div className="sk-visually-hidden">
      <table>
        <caption>{t('web.quiz.chart_table')}</caption>
        <thead><tr><th scope="col">{t('web.quiz.chart_name')}</th><th scope="col">{t('web.quiz.chart_value')}</th></tr></thead>
        <tbody>{bars.map((b) => <tr key={b.key}><th scope="row">{text(b.label)}</th><td>{amount(b.value)}</td></tr>)}</tbody>
      </table>
      </div>
    </figure>
  );
}

function BarPicture({ ctx, sha }: { ctx: QuestionBodyProps['ctx']; sha: string }) {
  const asset = ctx.assets.image(sha);
  return <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="square" size={44} />;
}
