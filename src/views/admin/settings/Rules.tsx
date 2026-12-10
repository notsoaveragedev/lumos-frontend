import { motion } from "framer-motion";
import { queue } from "../data";
import { Card, Segmented, Toggle } from "./controls";
import {
  november,
  refundScale,
  underMinimum,
  type Rules as RulesT,
} from "./data";

interface Props {
  draft: RulesT;
  saved: RulesT;
  set: (patch: Partial<RulesT>) => void;
}

const usd = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
const cents = (v: number) =>
  `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const payoutAt = (share: number) =>
  (november.sales - november.refunds - november.fees) * (share / 100) -
  november.tax;

const Num = ({ children }: { children: string }) => (
  <motion.strong
    key={children}
    initial={{ opacity: 0.3, y: -3 }}
    animate={{ opacity: 1, y: 0 }}
    className="inline-block font-semibold tabular-nums text-text-primary"
  >
    {children}
  </motion.strong>
);

const PRICE = 49;

const Rules = ({ draft, saved, set }: Props) => {
  const now = payoutAt(draft.share);
  const delta = now - payoutAt(saved.share);
  const scale =
    refundScale.days[draft.refundDays] *
    refundScale.watched[draft.refundWatched];
  const late = queue.filter((q) => q.waited > draft.sla).length;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <Card
        title="Revenue share"
        sub="What instructors keep from every sale, after refunds and card fees."
        impact={
          <>
            In November instructors would have got <Num>{usd(now)}</Num>
            {Math.abs(delta) > 1 && (
              <>
                , <Num>{`${delta > 0 ? "+" : "-"}${usd(Math.abs(delta))}`}</Num>{" "}
                on what they actually got
              </>
            )}
            .
          </>
        }
      >
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={50}
            max={85}
            value={draft.share}
            onChange={(e) => set({ share: Number(e.target.value) })}
            aria-label="Instructor share"
            className="h-2 flex-1 cursor-pointer accent-primary"
          />
          <span className="w-14 text-right text-2xl font-semibold tabular-nums tracking-tight text-text-primary">
            {draft.share}%
          </span>
        </div>
        <p className="mt-5 text-xs font-medium text-text-muted">
          On a {usd(PRICE)} course
        </p>
        <div className="mt-2 flex h-9 gap-0.5 overflow-hidden rounded-xl text-xs font-semibold">
          <motion.div
            animate={{ width: `${draft.share}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="flex items-center whitespace-nowrap bg-primary px-3 text-white"
          >
            Instructor {cents((PRICE * draft.share) / 100)}
          </motion.div>
          <div className="flex flex-1 items-center justify-end whitespace-nowrap bg-primary-light px-3 text-primary">
            Lumos {cents((PRICE * (100 - draft.share)) / 100)}
          </div>
        </div>
      </Card>

      <Card
        title="Refunds"
        sub="When learners get their money back without anyone stepping in."
        impact={
          <>
            November would have had about{" "}
            <Num>{String(Math.round(november.refundOrders * scale))}</Num>{" "}
            automatic refunds, worth <Num>{usd(november.refunds * scale)}</Num>.
          </>
        }
      >
        <p className="text-[15px] leading-relaxed text-text-primary">
          Learners get their money back automatically within{" "}
          <span className="font-semibold text-primary">
            {draft.refundDays} days
          </span>{" "}
          if they have watched less than{" "}
          <span className="font-semibold text-primary">
            {draft.refundWatched}%
          </span>{" "}
          of the course. After that, the team decides.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          <div>
            <p className="mb-2 text-xs font-medium text-text-muted">Window</p>
            <Segmented
              id="refund-days"
              label="Refund window"
              value={draft.refundDays}
              options={[7, 14, 30] as const}
              format={(v) => `${v} days`}
              onChange={(refundDays) => set({ refundDays })}
            />
          </div>
          <div>
            <p className="mb-2 text-xs font-medium text-text-muted">
              Watched under
            </p>
            <Segmented
              id="refund-watched"
              label="Watched under"
              value={draft.refundWatched}
              options={[20, 30, 50] as const}
              format={(v) => `${v}%`}
              onChange={(refundWatched) => set({ refundWatched })}
            />
          </div>
        </div>
      </Card>

      <Card
        title="Course review"
        sub="What instructors are promised when they submit a course."
        impact={
          late ? (
            <>
              <Num>{`${late} of ${queue.length}`}</Num> courses in the queue
              right now would already be past this promise.
            </>
          ) : (
            <>
              Every course in the queue right now is inside a{" "}
              <Num>{`${draft.sla} hour`}</Num> promise.
            </>
          )
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-text-secondary">A decision within</span>
          <Segmented
            id="sla"
            label="Review promise"
            value={draft.sla}
            options={[24, 48, 72] as const}
            format={(v) => `${v}h`}
            onChange={(sla) => set({ sla })}
          />
        </div>
        <div className="mt-3 divide-y divide-lightborder">
          <Toggle
            label="Captions on every lesson"
            hint="Courses without them are sent back automatically"
            on={draft.captions}
            onChange={(captions) => set({ captions })}
          />
          <Toggle
            label="Audio loudness check"
            hint="Flags lessons quieter than -23 LUFS"
            on={draft.loudness}
            onChange={(loudness) => set({ loudness })}
          />
          <Toggle
            label="Duplicate content scan"
            hint="Compares lessons with YouTube and other courses"
            on={draft.duplicates}
            onChange={(duplicates) => set({ duplicates })}
          />
          <Toggle
            label="Second reviewer for first courses"
            hint="Adds about 6 hours for new instructors"
            on={draft.secondReviewer}
            onChange={(secondReviewer) => set({ secondReviewer })}
          />
        </div>
      </Card>

      <Card
        title="Payouts"
        sub="When and how instructors get paid."
        impact={
          <>
            <Num>{String(underMinimum[draft.minimum])}</Num> of{" "}
            {november.instructors.toLocaleString("en-US")} instructors earned
            under {usd(draft.minimum)} in November and would roll over to the
            next run.
          </>
        }
      >
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div>
            <p className="mb-2 text-xs font-medium text-text-muted">Schedule</p>
            <Segmented
              id="schedule"
              label="Payout schedule"
              value={draft.schedule}
              options={["Twice a month", "Monthly"] as const}
              onChange={(schedule) => set({ schedule })}
            />
          </div>
          <div>
            <p className="mb-2 text-xs font-medium text-text-muted">Minimum</p>
            <Segmented
              id="minimum"
              label="Minimum payout"
              value={draft.minimum}
              options={[25, 50, 100] as const}
              format={(v) => `$${v}`}
              onChange={(minimum) => set({ minimum })}
            />
          </div>
        </div>
        <div className="mt-3 border-t border-lightborder">
          <Toggle
            label="Hold a new instructor's first payout for 30 days"
            hint="Gives time for refunds and chargebacks to land"
            on={draft.holdFirst}
            onChange={(holdFirst) => set({ holdFirst })}
          />
        </div>
      </Card>
    </div>
  );
};

export default Rules;
