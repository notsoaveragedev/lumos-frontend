import { useSyncExternalStore } from "react";
import { questions } from "./data";

export interface Answer {
  text: string;
  pinned: boolean;
}

interface StudioState {
  answers: Record<number, Answer>;
  typographyStage: 0 | 1 | 2;
  readNotes: string[];
}

let state: StudioState = {
  answers: Object.fromEntries(
    questions
      .filter((q) => q.answer)
      .map((q) => [q.id, { text: q.answer!, pinned: !!q.pinned }]),
  ),
  typographyStage: 0,
  readNotes: ["payout", "glowing", "milestone"],
};

const listeners = new Set<() => void>();

const update = (patch: Partial<StudioState>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useStudio = () => useSyncExternalStore(subscribe, () => state);

export const waitingCount = (s: StudioState) =>
  questions.filter((q) => !s.answers[q.id]).length;

export const studio = {
  answer: (ids: number[], answer: Answer) =>
    update({
      answers: {
        ...state.answers,
        ...Object.fromEntries(ids.map((id) => [id, answer])),
      },
    }),
  resubmit: () => {
    update({ typographyStage: 1 });
    setTimeout(() => update({ typographyStage: 2 }), 3000);
  },
  read: (ids: string[]) =>
    update({ readNotes: [...new Set([...state.readNotes, ...ids])] }),
};
