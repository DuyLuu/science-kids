// The arithmetic of `LearnListenGate.swift`: when the arrow of a Học page opens. Pure: the app
// feeds it the player's ends and runs the safety timer.

/** Why a page's arrow is open. */
export type GateOpening =
  | "off"
  | "alreadyListened"
  | "noPlayer"
  | "emptyUtterance"
  /** iOS: VoiceOver on. Web: "Tự đọc" off. */
  | "autoplayOff"
  | "finished"
  | "stoppedOutside"
  | "endedWhileAway"
  | "safetyTimeout";

export interface GatePage {
  key: string;
  utteranceId: string;
  clipCount: number;
  /** Which opening this is: a timer of an earlier one does nothing. */
  serial: number;
  /** Seconds from the opening after which the arrow opens anyway. */
  safetyDelay: number;
  /** `null` while held. */
  opening: GateOpening | null;
}

export interface ListenGate {
  page: GatePage | null;
  /** Pages heard or let through in this attempt (not saved). */
  listened: string[];
  serial: number;
}

/** How a play ended. `next` is the id that replaced it, `null` for a plain stop. */
export type SpeechEnd = { id: string; outcome: "finished" } | { id: string; outcome: "interrupted"; next: string | null };

export interface GateUtterance {
  id: string;
  clips: readonly { text: string }[];
}

export const LISTEN_SAFETY_MARGIN = 3;
export const LISTEN_SAFETY_CAP = 25;

/** Explorer and Discoverer wait; Scientist does not. */
export function isListenGateOn(ageGroup: string): boolean {
  return ageGroup === "explorer" || ageGroup === "discoverer";
}

export const newListenGate = (): ListenGate => ({ page: null, listened: [], serial: 0 });

export function estimatedDuration(utterance: GateUtterance): number {
  const words = utterance.clips.reduce((n, c) => n + c.text.split(/\s+/).filter(Boolean).length, 0);
  return words * 0.5 + utterance.clips.length;
}

/** `min(length + 3 s, 25 s)`; the length is estimated from the words when not known. */
export function safetyDelay(utterance: GateUtterance, knownDuration?: number | null): number {
  return Math.min((knownDuration ?? estimatedDuration(utterance)) + LISTEN_SAFETY_MARGIN, LISTEN_SAFETY_CAP);
}

export const isGateLocked = (gate: ListenGate): boolean => gate.page !== null && gate.page.opening === null;

const ownsId = (page: GatePage, id: string) => id === page.utteranceId || id === `${page.utteranceId}.second`;

const addListened = (gate: ListenGate, key: string) => (gate.listened.includes(key) ? gate.listened : [...gate.listened, key]);

export interface GatePageOptions {
  key: string;
  /** What plays by itself on the page: the first voice only. */
  utterance: GateUtterance;
  gated: boolean;
  /** Sound can play now (unlocked, a player). */
  canPlay: boolean;
  autoplayOff?: boolean;
  knownDuration?: number | null;
}

export function openGatePage(gate: ListenGate, options: GatePageOptions): ListenGate {
  const serial = gate.serial + 1;
  const opening: GateOpening | null = !options.gated
    ? "off"
    : gate.listened.includes(options.key)
      ? "alreadyListened"
      : !options.canPlay
        ? "noPlayer"
        : options.utterance.clips.length === 0
          ? "emptyUtterance"
          : options.autoplayOff
            ? "autoplayOff"
            : null;
  const page: GatePage = {
    key: options.key,
    utteranceId: options.utterance.id,
    clipCount: options.utterance.clips.length,
    serial,
    safetyDelay: safetyDelay(options.utterance, options.knownDuration),
    opening,
  };
  return { page, serial, listened: opening !== null && opening !== "off" ? addListened(gate, options.key) : gate.listened };
}

/** A page that does not wait ("Từ mới", a scene page). */
export function openUnheldPage(gate: ListenGate): ListenGate {
  return { ...gate, serial: gate.serial + 1, page: null };
}

function unlock(gate: ListenGate, opening: GateOpening): ListenGate {
  const page = gate.page;
  if (!page) return gate;
  return { ...gate, page: { ...page, opening }, listened: addListened(gate, page.key) };
}

export function handleSpeechEnd(gate: ListenGate, end: SpeechEnd): ListenGate {
  const page = gate.page;
  if (!page || page.opening !== null || !ownsId(page, end.id)) return gate;
  if (end.outcome === "finished") return unlock(gate, "finished");
  // Stopped with nothing in its place opens; replaced by anything else stays held.
  return end.next === null ? unlock(gate, "stoppedOutside") : gate;
}

/** The step shows again after being away: still playing → held (re-arm the timer), else open. */
export function resumeGate(gate: ListenGate, speaking: string | null): ListenGate {
  const page = gate.page;
  if (!page || page.opening !== null || (speaking !== null && ownsId(page, speaking))) return gate;
  return unlock(gate, "endedWhileAway");
}

export function gateTimedOut(gate: ListenGate, serial: number): ListenGate {
  const page = gate.page;
  return page && page.serial === serial && page.opening === null ? unlock(gate, "safetyTimeout") : gate;
}
