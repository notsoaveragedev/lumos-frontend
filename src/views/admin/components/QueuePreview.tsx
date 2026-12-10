import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuCheck, LuRotateCcw, LuSparkles } from "react-icons/lu";
import Card from "../../../components/console/Card";
import ProgressRing from "../../../components/fx/ProgressRing";
import { SLA_HOURS, admin, flagLabel, queue, team } from "../data";

const ring = (left: number) =>
  left < 12 ? "stroke-error" : left < 24 ? "stroke-warning" : "stroke-primary";

interface Props {
  taken: string[];
  onTake: (id: string) => void;
}

const QueuePreview = ({ taken, onTake }: Props) => {
  const assigned: Record<string, string> = Object.fromEntries([
    ...queue.filter((s) => s.reviewer).map((s) => [s.id, s.reviewer!]),
    ...taken.map((id) => [id, admin.name]),
  ]);
  const mine = Object.values(assigned).filter((r) => r === admin.name).length;

  return (
    <Card
      title="Waiting for review"
      subtitle={`${queue.length} courses, oldest first. ${mine} are with you.`}
      action={
        <Link
          to="/admin/queue"
          className="text-xs font-semibold text-primary hover:text-primary-hover"
        >
          Open queue
        </Link>
      }
    >
      <ul className="-mx-2 grid grid-cols-[minmax(0,1fr)]">
        {[...queue]
          .sort((a, b) => b.waited - a.waited)
          .map((s) => {
            const reviewer = team.find((t) => t.name === assigned[s.id]);
            const left = SLA_HOURS - s.waited;
            return (
              <li
                key={s.id}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl px-2 py-3 transition-colors hover:bg-bg-grey sm:flex-nowrap"
              >
                <ProgressRing
                  progress={s.waited / SLA_HOURS}
                  size={42}
                  stroke={4}
                  barClassName={ring(left)}
                >
                  <span className="text-[11px] font-semibold tabular-nums text-text-primary">
                    {s.waited}h
                  </span>
                </ProgressRing>
                <img
                  src={s.image}
                  alt=""
                  className="hidden h-11 w-16 shrink-0 rounded-xl object-cover sm:block"
                />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 truncate text-sm font-medium text-text-primary">
                    <span className="truncate">{s.title}</span>
                    {s.resubmitted && (
                      <span className="flex shrink-0 items-center gap-1 rounded-md bg-primary-light px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                        <LuRotateCcw size={10} /> Resubmitted
                      </span>
                    )}
                    {s.first && (
                      <span className="flex shrink-0 items-center gap-1 rounded-md bg-warning-bg px-1.5 py-0.5 text-[10px] font-semibold text-warning">
                        <LuSparkles size={10} /> First course
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-text-muted">
                    <img
                      src={s.avatar}
                      alt=""
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    {s.instructor}, {s.lessons} lessons
                  </p>
                </div>
                <div className="flex w-full items-center justify-between gap-3 pl-[58px] sm:contents">
                  <div className="flex flex-wrap gap-1.5 sm:w-64 sm:justify-end">
                    {s.flags.length ? (
                      s.flags.map((f) => (
                        <span
                          key={f}
                          className="rounded-md bg-error-bg px-2 py-1 text-[11px] font-medium text-error"
                        >
                          {flagLabel[f]}
                        </span>
                      ))
                    ) : (
                      <span className="flex items-center gap-1 rounded-md bg-success-bg px-2 py-1 text-[11px] font-medium text-success">
                        <LuCheck size={11} /> Checks passed
                      </span>
                    )}
                  </div>
                  <div className="flex shrink-0 justify-end sm:w-36">
                    <AnimatePresence mode="wait" initial={false}>
                      {reviewer ? (
                        <motion.span
                          key="who"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-2 text-xs text-text-secondary"
                        >
                          <img
                            src={reviewer.avatar}
                            alt=""
                            className="h-6 w-6 rounded-full object-cover"
                          />
                          {reviewer.name === admin.name
                            ? "You"
                            : reviewer.name.split(" ")[0]}
                        </motion.span>
                      ) : (
                        <motion.button
                          key="take"
                          type="button"
                          exit={{ opacity: 0, scale: 0.9 }}
                          onClick={() => onTake(s.id)}
                          className="h-8 rounded-lg bg-black-primary px-3 text-xs font-semibold text-white transition hover:bg-primary active:scale-[0.97]"
                        >
                          Take it
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </li>
            );
          })}
      </ul>
    </Card>
  );
};

export default QueuePreview;
