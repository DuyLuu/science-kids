// Keyboard of a radio group drawn with buttons (`role="radio"`): one Tab stop, arrows move and choose.
import type { KeyboardEvent } from 'react';

export function onRadioKeys(event: KeyboardEvent<HTMLElement>) {
  const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  if (!by) return;
  const all = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)')];
  const at = all.indexOf(document.activeElement as HTMLButtonElement);
  if (at < 0) return;
  event.preventDefault();
  const next = all[(at + by + all.length) % all.length]!;
  next.focus();
  next.click();
}

/** The Tab stop of the group: the chosen one, the first when nothing is chosen. */
export const radioTab = (checked: boolean, anyChecked: boolean, index: number) =>
  checked || (!anyChecked && index === 0) ? 0 : -1;
