'use client';

// Thưởng (`RewardStep.swift`, `ExplorerRewardStep.swift`, canvas `*-Reward`): praise, the stars of
// `computeStars`, the lesson's collectible, and the ways on. Read only: the attempt was written on
// the way into Tổng kết. Explorer: a sticker to stick in, no XP and no count of right answers.
import { autoplayUtterance, rewardUtterance, secondVoice, type AttemptRecord, type Utterance } from '@science-kids/lesson-engine';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { loadIndex, useContent } from '../../content/index.ts';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { useProgressStore } from '../../services.tsx';
import {
  Art, ContentPicture, cx, IconButton, ListenButton, PaperButton, PaperIcon, PaperTag, Seal,
} from '../../ui/index.ts';
import type { LessonContext } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';
import { useSettling } from '../quiz/keys.ts';
import { Confetti } from './confetti.tsx';
import { FlipCard } from './flip-card.tsx';
import { nextLesson, starsHint, streakWith } from './logic.ts';
import s from './reward.module.css';

export function Reward({ ctx }: { ctx: LessonContext }) {
  const { session, speechContext, ageGroup } = ctx;
  const t = useT();
  const router = useRouter();
  const index = useContent('index', loadIndex);
  const settling = useSettling();
  const left = useRef(false);
  const summary = session.summary;
  const explorer = session.presentation === 'explorer';
  useOpeningSpeech(ctx, autoplayUtterance(session, speechContext), 'reward');

  /** One way out only: a second tap of a double one finds the door already closed. */
  const leave = (href: string) => {
    if (settling || left.current) return;
    left.current = true;
    ctx.speech.stop();
    router.replace(href);
  };

  const next = index.data ? nextLesson(index.data, ctx.topic.key, session.lesson.id) : null;
  const card = session.lesson.reward.collectible;
  const stars = summary?.stars.stars ?? 0;
  // Explorer's header has no heading of its own; the older ones' has the lesson's title.
  const Title = explorer ? 'h1' : 'h2';
  const hint = starsHint(stars as 0 | 1 | 2 | 3, session.rules.mastery_gap_days);

  return (
    <div
      className={cx(s.reward, explorer && s.explorer)}
      data-fill="screen"
      data-testid="reward"
      // A held Enter must not choose a way out.
      onKeyDownCapture={(e) => e.key === 'Enter' && e.repeat && e.preventDefault()}
    >
      {!ctx.reducedMotion && <Confetti />}
      <div className={s.body}>
        <div className={s.praise}>
          <Art name="ArtMascotHappy" size={96} className={s.mascot} />
          <div className={s.words}>
            <Title className={cx('sk-type-title-xl', s.title)} data-testid="reward-title">
              {t(explorer ? 'lesson.explorer.reward.title' : 'lesson.reward.praise')}
            </Title>
            <p className={cx('sk-type-body-strong', s.soft, s.lesson)}>{spoken(session.lesson.title, ctx.languageMode, 'name').text}</p>
            <div className={s.stars} role="img" aria-label={t('lesson.reward.stars_a11y', [stars])} data-testid="reward-stars" data-stars={stars}>
              {[0, 1, 2].map((i) => (
                <span key={i} className={cx(s.star, i < stars && 'sk-motion-stamp')} data-filled={i < stars || undefined} style={{ '--sk-i': i + 2 } as CSSProperties}>
                  <PaperIcon name="star" size={explorer ? 64 : 48} color={`var(--sk-color-role-${i < stars ? 'state-current' : 'surface-inactive'})`} />
                </span>
              ))}
            </div>
            {explorer && summary && <p className={cx('sk-type-caption', s.soft)} data-testid="reward-hint">{t(hint.key, hint.params)}</p>}
          </div>
        </div>
        {!explorer && summary && <Stats ctx={ctx} record={summary.record} correct={summary.score.correct} max={summary.score.max} xp={summary.xp.total} />}
        {card && (explorer ? <Sticker ctx={ctx} /> : <NewCard ctx={ctx} />)}
      </div>
      <div className={s.foot}>
        <div className={s.others}>
          <PaperButton variant="secondary" leadingIcon icon="cards" onClick={() => leave(`/cards/?new=${session.lesson.id}`)} data-testid="reward-cards">
            {t('lesson.reward.cards')}
          </PaperButton>
          {next && (
            <PaperButton variant="secondary" leadingIcon icon="journey" onClick={() => leave('/home/')} data-testid="reward-home">
              {t('lesson.reward.home')}
            </PaperButton>
          )}
        </div>
        {next ? (
          <PaperButton
            icon="arrowForward" className={s.main} data-testid="lesson-next" data-next={next.id}
            aria-description={spoken(next.title, ctx.languageMode, 'name').text}
            onClick={() => leave(`/lesson/?id=${next.id}`)}
          >
            {t('home.continue')}
          </PaperButton>
        ) : (
          <PaperButton icon="arrowForward" className={s.main} data-testid={index.status === 'loading' ? undefined : 'lesson-next'} onClick={() => leave('/home/')}>
            {t('lesson.reward.home')}
          </PaperButton>
        )}
      </div>
    </div>
  );
}

function Stats({ ctx, record, correct, max, xp }: { ctx: LessonContext; record: AttemptRecord; correct: number; max: number; xp: number }) {
  const t = useT();
  const store = useProgressStore();
  const [history, setHistory] = useState<AttemptRecord[]>();
  useEffect(() => {
    let live = true;
    store.history(record.child_id).then((h) => live && setHistory(h), (error) => console.warn('reward:', error));
    return () => {
      live = false;
    };
  }, [store, record.child_id]);
  const { session } = ctx;
  const streak = history ? streakWith(history, record, session.rules, session.timeZone, Date.now()) : null;
  const tile = (testid: string, label: string, value: ReactNode, caption: string, i: number) => (
    <li className={cx(s.tile, 'sk-motion-pop')} style={{ '--sk-i': i } as CSSProperties} data-testid={testid}>
      <span className="sk-visually-hidden">{label}</span>
      <span className={cx('sk-type-title-l', s.value)} aria-hidden="true">{value}</span>
      <span className={cx('sk-type-caption', s.soft)} aria-hidden="true">{caption}</span>
    </li>
  );
  return (
    <ul className={s.stats}>
      {tile('reward-score', t('lesson.reward.score_a11y', [correct, max]), t('lesson.reward.score', [correct, max]), t('lesson.reward.score_caption'), 3)}
      {tile('reward-xp', t('lesson.xp_plus', [xp]), t('lesson.reward.xp', [xp]), 'XP', 4)}
      {streak !== null && tile(
        'reward-streak', t('badges.streak', [streak]),
        <><PaperIcon name="flame" size={22} color="var(--sk-color-role-action-primary)" /> {streak}</>,
        t('report.sum.streak'), 5,
      )}
    </ul>
  );
}

function Listen({ ctx, utterance }: { ctx: LessonContext; utterance: Utterance | null }) {
  const t = useT();
  if (!utterance?.clips.length) return null;
  return (
    <ListenButton
      label={t('lesson.listen.card')}
      disc="paper"
      onClick={() => ctx.speech.play(utterance)}
      second={secondVoice(utterance, ctx.languageMode) ? { label: t('lesson.listen.vi'), onClick: () => ctx.speech.playSecond(utterance) } : undefined}
    />
  );
}

/** The card of the older ones: its picture and name, the fact on the back. */
function NewCard({ ctx }: { ctx: LessonContext }) {
  const t = useT();
  const [flipped, setFlipped] = useState(false);
  const card = ctx.session.lesson.reward.collectible!;
  const asset = ctx.assets.image(card.image.asset);
  const name = spoken(card.name, ctx.languageMode);
  const fact = spoken(card.fact, ctx.languageMode);
  return (
    <div className={s.cardZone}>
      <PaperTag variant="eyebrow">{t('lesson.reward.new_card')}</PaperTag>
      <FlipCard
        className={s.card}
        testid="reward-card"
        flipped={flipped}
        onFlip={() => setFlipped((f) => !f)}
        hint={t('cards.detail.hint')}
        said={{ front: t('cards.detail.front_a11y', [name.text]), back: t('cards.detail.back_a11y', [name.text]) }}
        front={
          <>
            <ContentPicture src={asset?.url} alt={card.image.alt} width={asset?.w} height={asset?.h} box="fill" size={180} className={s.picture} eager />
            <span className="sk-type-title" lang={name.lang}>{name.text}</span>
            {name.second && <span className={cx('sk-type-body-strong', s.soft)} lang={name.second.lang}>{name.second.text}</span>}
          </>
        }
        back={
          <>
            <span className={cx('sk-type-eyebrow', s.factTag)}>{t('lesson.reward.fact')}</span>
            <span className="sk-type-sentence" lang={fact.lang}>{fact.text}</span>
            {fact.second && <span className={cx('sk-type-body', s.soft)} lang={fact.second.lang}>{fact.second.text}</span>}
          </>
        }
      />
      <div className={s.under}>
        <Listen ctx={ctx} utterance={rewardUtterance(ctx.session, ctx.speechContext)} />
        <span className={cx('sk-type-body-strong', s.soft)} aria-hidden="true">{t('cards.detail.hint')}</span>
      </div>
    </div>
  );
}

/** Explorer: the sticker on its paper disc; a tap sticks it in and the mascot names it again. */
function Sticker({ ctx }: { ctx: LessonContext }) {
  const t = useT();
  const [stuck, setStuck] = useState(false);
  const card = ctx.session.lesson.reward.collectible!;
  const asset = ctx.assets.image(card.image.asset);
  const name = spoken(card.name, ctx.languageMode);
  const utterance = rewardUtterance(ctx.session, ctx.speechContext);
  return (
    <div className={s.cardZone}>
      <button
        type="button"
        className={cx(s.sticker, 'sk-motion-pop')}
        aria-label={t('lesson.explorer.reward.sticker_a11y', [name.text])}
        aria-pressed={stuck}
        data-testid="reward-sticker"
        onClick={() => {
          setStuck(true);
          if (utterance) ctx.speech.play(utterance);
        }}
      >
        <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="square" size={240} className={s.stickerArt} eager />
        {stuck && <span className={s.stuck}><Seal tone="mark" size="large" icon="check" /></span>}
      </button>
      <p className="sk-type-title-l" lang={name.lang} aria-hidden="true">{name.text}</p>
      {name.second && <p className={cx('sk-type-body-strong', s.soft)} lang={name.second.lang} aria-hidden="true">{name.second.text}</p>}
      <span className="sk-visually-hidden" aria-live="polite">{stuck ? t('lesson.explorer.reward.stuck') : ''}</span>
      {utterance && secondVoice(utterance, ctx.languageMode) && (
        <IconButton icon="speaker" label={t('lesson.listen.vi')} onClick={() => ctx.speech.playSecond(utterance)} />
      )}
    </div>
  );
}
