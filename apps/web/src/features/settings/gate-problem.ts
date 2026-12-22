// The parent gate's question (ParentGateScreen.swift): two numbers a young child cannot multiply.
export interface Problem {
  left: number;
  right: number;
}

const between = (from: number, to: number, random: () => number) => from + Math.floor(random() * (to - from + 1));

/** Always another one than `previous`. */
export function newProblem(previous?: Problem, random: () => number = Math.random): Problem {
  const next = { left: between(11, 19, random), right: between(3, 9, random) };
  if (previous && previous.left === next.left && previous.right === next.right) {
    return { ...next, right: next.right === 9 ? 3 : next.right + 1 };
  }
  return next;
}

export const digitsOnly = (text: string) => text.replace(/\D/g, '').slice(0, 4);
export const solves = (problem: Problem, answer: string) => Number(answer) === problem.left * problem.right;
