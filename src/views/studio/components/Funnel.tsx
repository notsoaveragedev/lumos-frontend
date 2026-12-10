import { motion } from "framer-motion";
import { LuLightbulb } from "react-icons/lu";
import Card from "../../../components/console/Card";
import { ease } from "../../../lib/motion";
import { funnel } from "../data";

const Funnel = () => {
  const top = funnel.steps[0].value;

  return (
    <Card title="Where learners drop off" subtitle={funnel.course}>
      <ol className="space-y-3">
        {funnel.steps.map((step, i) => {
          const share = step.value / top;
          const lost =
            i > 0
              ? Math.round((1 - step.value / funnel.steps[i - 1].value) * 100)
              : 0;
          return (
            <li key={step.label}>
              <div className="mb-1.5 flex items-baseline justify-between text-xs">
                <span className="font-medium text-text-primary">
                  {step.label}
                </span>
                <span className="tabular-nums text-text-muted">
                  {step.value.toLocaleString("en-US")}
                  {lost > 0 && (
                    <span
                      className={`ml-2 ${lost > 25 ? "font-semibold text-error" : ""}`}
                    >
                      -{lost}%
                    </span>
                  )}
                </span>
              </div>
              <div className="h-8 overflow-hidden rounded-lg bg-bg-grey">
                <motion.div
                  className="h-full rounded-lg bg-primary"
                  style={{ opacity: 0.4 + share * 0.6 }}
                  initial={{ width: 0 }}
                  animate={{ width: `${share * 100}%` }}
                  transition={{
                    delay: 0.2 + i * 0.12,
                    duration: 0.9,
                    ease: ease.out,
                  }}
                />
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-5 flex gap-2.5 rounded-2xl bg-primary-light/60 p-3.5 text-xs leading-relaxed text-text-secondary">
        <LuLightbulb className="mt-0.5 shrink-0 text-primary" size={15} />
        {funnel.insight}
      </p>
    </Card>
  );
};

export default Funnel;
