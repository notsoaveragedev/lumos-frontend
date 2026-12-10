import { useSyncExternalStore } from "react";
import { admin, queue } from "./data";
import { issues, type Fix } from "./payouts/data";
import { reports } from "./reports/data";
import {
  initialRules,
  pastLog,
  type LogEntry,
  type Rules,
} from "./settings/data";

export type Decision = "approved" | "sent-back";
export type Verdict = "approved" | "declined" | "asked";

interface AdminState {
  reviewers: Record<string, string | undefined>;
  decisions: Record<string, Decision>;
  verdicts: Record<string, Verdict>;
  released: string[];
  resolved: Record<string, string>;
  fixes: Record<string, Fix>;
  runApproved: boolean;
  rules: Rules;
  log: LogEntry[];
}

let state: AdminState = {
  reviewers: Object.fromEntries(queue.map((s) => [s.id, s.reviewer])),
  decisions: {},
  verdicts: {},
  released: [],
  resolved: {},
  fixes: {},
  runApproved: false,
  rules: initialRules,
  log: pastLog,
};

const listeners = new Set<() => void>();

const update = (patch: Partial<AdminState>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useAdmin = () => useSyncExternalStore(subscribe, () => state);

export const openQueue = (s: AdminState) =>
  queue.filter((q) => !s.decisions[q.id]);

export const takenByMe = (s: AdminState) =>
  queue.filter(
    (q) =>
      !q.reviewer && s.reviewers[q.id] === admin.name && !s.decisions[q.id],
  ).length;

export const pendingApplications = (s: AdminState, total: number) =>
  total - Object.keys(s.verdicts).length;

export const openReports = (s: AdminState) =>
  reports.filter((r) => !s.resolved[r.id]);

export const issueState = (s: AdminState, id: string): Fix | undefined =>
  s.fixes[id] ?? (s.released.includes(id) ? "paid" : undefined);

export const openIssues = (s: AdminState) =>
  issues.filter((i) => !issueState(s, i.id));

export const failedPayouts = (s: AdminState) =>
  openIssues(s).filter((i) => i.kind === "failed");

export const adminStore = {
  saveRules: (rules: Rules, entries: LogEntry[]) =>
    update({ rules, log: [...entries, ...state.log] }),
  fix: (id: string, fix: Fix) =>
    update({ fixes: { ...state.fixes, [id]: fix } }),
  unfix: (id: string) => {
    const fixes = { ...state.fixes };
    delete fixes[id];
    update({
      fixes,
      released: state.released.filter((r) => r !== id),
      runApproved: false,
    });
  },
  approveRun: (runApproved: boolean) => update({ runApproved }),
  resolve: (id: string, outcome: string) =>
    update({ resolved: { ...state.resolved, [id]: outcome } }),
  reopen: (id: string) => {
    const resolved = { ...state.resolved };
    delete resolved[id];
    update({ resolved });
  },
  judge: (id: string, verdict: Verdict) =>
    update({ verdicts: { ...state.verdicts, [id]: verdict } }),
  unjudge: (id: string) => {
    const verdicts = { ...state.verdicts };
    delete verdicts[id];
    update({ verdicts });
  },
  release: (id: string) => update({ released: [...state.released, id] }),
  take: (id: string) =>
    update({ reviewers: { ...state.reviewers, [id]: admin.name } }),
  decide: (id: string, decision: Decision) =>
    update({ decisions: { ...state.decisions, [id]: decision } }),
  undo: (id: string) => {
    const decisions = { ...state.decisions };
    delete decisions[id];
    update({ decisions });
  },
};
