// The pure part of Học: which pages are drawn, and what a key or a swipe does.
import { learnPages, type LearnPage, type SessionState } from '@science-kids/lesson-engine';

/** Scene pages only with a renderer for them (SK-211). */
export function drawnPages(session: SessionState, scenes: boolean): LearnPage[] {
  return learnPages(session).filter((p) => scenes || p.kind !== 'scene');
}

/** The page of the group last opened: "Từ mới" and scene pages are not saved (as iOS). */
export function openingPage(session: SessionState, pages: readonly LearnPage[]): number {
  return Math.max(pages.findIndex((p) => p.kind === 'group' && p.group.key === session.progress.explore_selected), 0);
}

/** A mostly horizontal drag: to the left is forward. */
export function swipeDirection(dx: number, dy: number, least = 40): 1 | -1 | null {
  if (Math.abs(dx) < least || Math.abs(dx) <= Math.abs(dy)) return null;
  return dx < 0 ? 1 : -1;
}
