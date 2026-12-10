import { AnimatePresence, motion } from "framer-motion";
import { team } from "../data";
import { useAdmin } from "../store";
import { labels } from "./data";

const ChangeLog = () => {
  const { log } = useAdmin();
  return (
    <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <h2 className="text-base font-semibold tracking-tight text-text-primary">
        Every rule change, and who made it
      </h2>
      <p className="mt-1 text-sm text-text-secondary">
        Kept for 7 years. Instructors can ask for this record in a dispute.
      </p>
      <ol className="relative mt-6 grid gap-5 before:absolute before:bottom-3 before:left-[17px] before:top-3 before:w-px before:bg-lightborder">
        <AnimatePresence initial={false}>
          {log.map((e, i) => {
            const who = team.find((t) => t.name === e.who);
            return (
              <motion.li
                key={`${e.key}-${e.when}-${log.length - i}`}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative flex items-start gap-4"
              >
                <img
                  src={who?.avatar}
                  alt=""
                  className="relative h-9 w-9 shrink-0 rounded-full object-cover ring-4 ring-white"
                />
                <div className="min-w-0 flex-1 pt-1">
                  <p className="text-sm text-text-secondary">
                    <span className="font-medium text-text-primary">
                      {e.who}
                    </span>{" "}
                    changed{" "}
                    <span className="font-medium text-text-primary">
                      {labels[e.key].toLowerCase()}
                    </span>
                  </p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-bg-grey px-2 py-1 text-text-muted line-through">
                      {e.from}
                    </span>
                    <span className="text-text-muted">to</span>
                    <span className="rounded-md bg-primary-light px-2 py-1 font-semibold text-primary">
                      {e.to}
                    </span>
                  </p>
                </div>
                <span
                  className={`shrink-0 pt-1 text-xs ${e.when === "Just now" ? "font-semibold text-success" : "text-text-muted"}`}
                >
                  {e.when}
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
    </section>
  );
};

export default ChangeLog;
