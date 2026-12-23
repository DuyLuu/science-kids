'use client';

// Học as a picture book (`ExplorerLearnStep.swift`): one `explore_groups` group per page, the
// scene pages of SK-211 after their group, then "Từ mới". Explorer and Discoverer turn forward
// only once the page was heard (the engine's listen gate).
import {
  firstVoice, gateTimedOut, groupUtterance, handleSpeechEnd, isGateLocked, isListenGateOn, learnComplete,
  newListenGate, openGatePage, openUnheldPage, sceneOpens, showsLearnFact, utterance,
  type ExploreGroup, type LearnPage, type ListenGate, type Utterance,
} from '@science-kids/lesson-engine';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { LOAD_TIMEOUT_MS } from '../../audio/player.ts';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { useSpeechState } from '../../services.tsx';
import { ContentPicture, cx, IconButton, PaperIcon, PaperTag, SecondVoiceButton } from '../../ui/index.ts';
import { Companion, FactNote, NextButton, PageDots } from '../lesson/parts.tsx';
import type { LessonContext } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';
import { carryFocus } from '../quiz/keys.ts';
import { drawnPages, openingPage, swipeDirection } from './pages.ts';
import s from './learn.module.css';

/** Pages heard in an attempt stay open when the child comes back from Chơi (not saved). */
const gates = new Map<string, ListenGate>();

const paint = (color: string) => `var(--sk-color-palette-${color.replace(/_/g, '-')})`;
const inkOn = (color: string) => `var(--sk-color-role-text-on-content-${color.replace(/_/g, '-')})`;
const pageColor = (page: LearnPage) =>
  page.kind === 'group' ? paint(page.group.color) : page.kind === 'scene' ? paint('cham') : 'var(--sk-color-role-action-primary)';

function useListenGate(ctx: LessonContext) {
  const id = ctx.session.progress.attempt_id;
  const gate = useRef<ListenGate>(undefined);
  gate.current ??= gates.get(id) ?? newListenGate();
  const [, render] = useState(0);
  const update = useCallback(
    (change: (gate: ListenGate) => ListenGate) => {
      const next = change(gate.current!);
      if (next === gate.current) return;
      gate.current = next;
      gates.set(id, next);
      render((n) => n + 1);
    },
    [id],
  );
  const { speech } = ctx;
  useEffect(() => speech.onEnd((end) => update((g) => handleSpeechEnd(g, end))), [speech, update]);
  // The safety delay: the arrow opens anyway.
  const page = gate.current.page;
  const waiting = page && page.opening === null ? page : null;
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => update((g) => gateTimedOut(g, waiting.serial)), waiting.safetyDelay * 1000);
    return () => clearTimeout(timer);
    // One timer per opening of a page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waiting?.serial, update]);
  return { gate: gate.current, update };
}

export function Learn({ ctx }: { ctx: LessonContext }) {
  const { session, speech, ageGroup, languageMode } = ctx;
  const t = useT();
  const { unlocked } = useSpeechState();
  const Scene = ctx.registry.learn.motion_scene;
  const pages = drawnPages(session, !!Scene);
  const [turn, setTurn] = useState(() => ({ index: openingPage(session, pages), by: 1 }));
  const index = Math.min(turn.index, pages.length - 1);
  const page = pages[index]!;
  const explorer = ageGroup === 'explorer';
  const gated = isListenGateOn(ageGroup);
  const { gate, update } = useListenGate(ctx);

  const group = page.kind === 'group' ? page.group : null;
  const opening = group ? groupUtterance(session, group, ctx.speechContext) : null;

  // The gate first, then the page's voice (`useOpeningSpeech` plays a moment later), so that its
  // end is never missed.
  useEffect(() => {
    if (!group) {
      update(openUnheldPage);
      // A scene reads itself a moment later; the page before must not come in between.
      if (page.kind === 'scene') speech.stop();
      return;
    }
    ctx.dispatch({ type: 'select_group', key: group.key });
    const first = firstVoice(opening!, languageMode);
    update((g) => openGatePage(g, {
      key: group.key,
      utterance: first,
      gated,
      canPlay: speech.unlocked,
      autoplayOff: !speech.autoRead,
      // Its files may still be on the way: the player waits for them this long at most.
      knownDuration: (first.clips.reduce((sum, c) => sum + (ctx.assets.clip(c.hash)?.ms ?? 0), 0) + LOAD_TIMEOUT_MS) / 1000,
    }));
    // Once per page shown.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, unlocked]);
  // A scene page reads itself (its renderer); "Từ mới" is silent.
  useOpeningSpeech(ctx, page.kind === 'scene' ? undefined : opening, `learn:${index}`);

  // The pictures of the next page, so that turning (or a lost connection) finds them there.
  const ahead = useRef<HTMLImageElement[]>([]);
  useEffect(() => {
    const after = pages[index + 1];
    const refs =
      after?.kind === 'group'
        ? [after.group.image?.asset]
        : after?.kind === 'words'
          ? after.list.term_keys.map((key) => session.lesson.vocab.find((v) => v.key === key)?.image?.asset)
          : [];
    ahead.current = refs.flatMap((ref) => {
      const url = ctx.assets.image(ref)?.url;
      if (!url) return [];
      const image = new Image();
      image.src = url;
      return [image];
    });
    // Once per page shown.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const held =
    page.kind === 'scene'
      ? !sceneOpens(session, page.scene)
      : !!group && (gate.page?.key === group.key
        ? isGateLocked(gate)
        // Before the effect above has run.
        : gated && !gate.listened.includes(group.key) && unlocked && speech.autoRead);

  const last = index === pages.length - 1;
  const complete = learnComplete(session);
  // A page of another kind draws its own way on.
  useEffect(carryFocus, [index]);
  const go = useCallback((to: number) => setTurn((now) => ({ index: to, by: to > now.index ? 1 : -1 })), []);
  const forward = () => {
    if (!last) return go(index + 1);
    if (complete) return void ctx.dispatch({ type: 'advance' });
    // A group never opened (a lesson resumed past it): back to it.
    go(pages.findIndex((p) => p.kind === 'group' && !session.progress.explore_seen.includes(p.group.key)));
  };
  const nextLabel = !last
    ? t('lesson.learn.next_page')
    : t(session.content.sort || session.content.arrange ? 'lesson.explorer.learn.next' : 'lesson.explorer.play.next');

  // Left and right arrows turn the page; right on a held page presses the held button.
  const button = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.target as HTMLElement).closest('input, select, textarea, [role="slider"]')) return;
      if (event.key === 'ArrowLeft' && index > 0) go(index - 1);
      else if (event.key === 'ArrowRight' && !last) button.current?.querySelector('button')?.click();
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [index, last, go]);

  const down = useRef<{ x: number; y: number }>(undefined);
  const swipe = {
    onPointerDown: (e: PointerEvent) => {
      down.current = e.pointerType === 'mouse' || page.kind === 'scene' ? undefined : { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: PointerEvent) => {
      const from = down.current;
      down.current = undefined;
      const by = from && swipeDirection(e.clientX - from.x, e.clientY - from.y);
      if (by === -1 && index > 0) go(index - 1);
      else if (by === 1 && !last) button.current?.querySelector('button')?.click();
    },
  };

  const prev = index > 0 && <IconButton icon="arrowBack" label={t('lesson.learn.prev_page')} onClick={() => go(index - 1)} />;
  const dots = <PageDots colors={pages.map(pageColor)} current={index} />;
  const next = (
    <NextButton
      ctx={ctx} label={nextLabel} held={held} reason={page.kind === 'scene' ? 'scene' : 'listening'}
      listening={opening && firstVoice(opening, languageMode)} onClick={forward}
    />
  );
  const slide = cx(s.slide, turn.by < 0 && s.back);

  return (
    <div
      className={s.learn} data-fill="screen" data-page={page.kind} {...swipe}
      // Holding a key turns one page.
      onKeyDownCapture={(e) => e.key === 'Enter' && e.repeat && e.preventDefault()}
    >
      {page.kind === 'scene' && Scene ? (
        <div className={cx(s.scene, slide)} key={index}>
          <Scene
            block={page.scene}
            ctx={ctx}
            footer={<div className={s.sceneNav} ref={button}><div className={s.pager}>{prev}{dots}</div>{next}</div>}
          />
        </div>
      ) : (
        <>
          <div className={s.body}>
            {group && <GroupPage key={index} ctx={ctx} group={group} utterance={opening!} className={slide} />}
            {page.kind === 'words' && <WordsPage key={index} ctx={ctx} keys={page.list.term_keys} explorer={explorer} className={slide} />}
          </div>
          <div className={s.pager}>{prev}{dots}</div>
          <div className={cx(s.way, index > 0 && s.withPrev)} ref={button}>{next}</div>
        </>
      )}
    </div>
  );
}

function GroupPage({
  ctx, group, utterance: said, className,
}: { ctx: LessonContext; group: ExploreGroup; utterance: Utterance; className: string }) {
  const { languageMode, ageGroup } = ctx;
  const t = useT();
  const explorer = ageGroup === 'explorer';
  const sentence = spoken(group.sentence, languageMode);
  // SK-042: "Cả hai" prints both only for Explorer; the VI voice stays on its button.
  const second = explorer ? sentence.second?.text : null;
  const fact = showsLearnFact(ageGroup) && group.fact ? spoken(group.fact, languageMode) : null;
  const name = spoken(group.label, languageMode, explorer ? 'name' : 'sentence').text;
  const asset = ctx.assets.image(group.image?.asset);
  return (
    <div className={cx(s.page, !explorer && s.pictureFirst, className)}>
      <div className={s.lead}>
        <Companion ctx={ctx} utterance={said} main={sentence.text} second={second} bare={!explorer} className={s.said} />
        {fact && (
          <FactNote
            tag={t('lesson.learn.fact_tag')}
            a11y={t('lesson.learn.fact_a11y', [explorer && fact.second ? `${fact.text} ${fact.second.text}` : fact.text])}
            className={s.fact}
          >
            <p className="sk-type-item-title">{fact.text}</p>
            {explorer && fact.second && <p className={cx('sk-type-body-s', s.secondary)}>{fact.second.text}</p>}
          </FactNote>
        )}
      </div>
      <figure className={s.stage} style={{ '--group': paint(group.color) } as CSSProperties}>
        <h2 className={s.name}>
          <PaperTag fill={paint(group.color)} ink={inkOn(group.color)}>{name}</PaperTag>
        </h2>
        <button type="button" className={s.picture} onClick={() => ctx.speech.play(said)}>
          <ContentPicture src={asset?.url} alt={group.image?.alt ?? null} width={asset?.w} height={asset?.h} box="fill" size={320} className={s.photo} eager />
          <span className="sk-visually-hidden">{t('lesson.listen')}</span>
        </button>
      </figure>
    </div>
  );
}

function WordsPage({ ctx, keys, explorer, className }: { ctx: LessonContext; keys: readonly string[]; explorer: boolean; className: string }) {
  const { session, languageMode, speech } = ctx;
  const t = useT();
  const terms = keys.flatMap((key) => session.lesson.vocab.find((v) => v.key === key) ?? []);
  return (
    <div className={cx(s.words, explorer && s.cards, className)}>
      <div className={s.lead}>
        <Companion ctx={ctx} utterance={null} main={t('lesson.explorer.learn.words_intro')} className={cx(s.intro, !explorer && s.wide)} />
        {!explorer && (
          <h2 className={s.wordsTag}><PaperTag variant="eyebrow">{t('lesson.learn.words_tag')}</PaperTag></h2>
        )}
      </div>
      <ul className={s.list}>
        {terms.map((term) => {
          const said = utterance(`word.${term.key}`, [term.term], ctx.speechContext.voice);
          const asset = ctx.assets.image(term.image?.asset);
          return (
            <li key={term.key} className={s.word}>
              <button type="button" className={cx(s.card, 'sk-type-item-title')} onClick={() => speech.play(said)}>
                <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={96} className={s.wordPicture} />
                <span className={s.wordText}>
                  <span className={s.term} lang="en">{term.term.en}</span>
                  {languageMode !== 'en_first' && <span className={cx('sk-type-body-strong', s.meaning)} lang="vi">{spoken(term.term, 'vi_first').text}</span>}
                </span>
                <span className={s.mark}><PaperIcon name="speaker" size={22} /></span>
              </button>
              {languageMode === 'bilingual' && said.clips.length > 1 && (
                <SecondVoiceButton label={t('lesson.listen.vi')} onClick={() => speech.playSecond(said)} />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
