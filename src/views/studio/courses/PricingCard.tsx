import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCheck, LuMinus, LuPlus } from "react-icons/lu";
import Card from "../../../components/console/Card";

const SHARE = 0.85;
const STEP = 5;
const money = (n: number) => `$${n.toFixed(2)}`;

const PricingCard = ({ initial }: { initial: number }) => {
  const [saved, setSaved] = useState(initial);
  const [price, setPrice] = useState(initial);
  const [justSaved, setJustSaved] = useState(false);

  const nudge = (dir: 1 | -1) =>
    setPrice((p) =>
      Math.min(199.99, Math.max(4.99, +(p + dir * STEP).toFixed(2))),
    );
  const save = () => {
    setSaved(price);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  const stepButton =
    "flex h-10 w-10 items-center justify-center rounded-xl bg-bg-grey text-text-secondary transition hover:bg-primary-light hover:text-primary disabled:opacity-40";

  return (
    <Card title="Price" subtitle="Changing it never needs another review">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Lower price"
          onClick={() => nudge(-1)}
          disabled={price <= 4.99}
          className={stepButton}
        >
          <LuMinus />
        </button>
        <span className="flex-1 text-center text-3xl font-semibold tabular-nums tracking-tight text-text-primary">
          {money(price)}
        </span>
        <button
          type="button"
          aria-label="Raise price"
          onClick={() => nudge(1)}
          disabled={price >= 199.99}
          className={stepButton}
        >
          <LuPlus />
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-text-secondary">
        You keep{" "}
        <span className="font-semibold text-text-primary">
          {money(price * SHARE)}
        </span>{" "}
        per sale after the 15% platform share
      </p>

      <AnimatePresence initial={false}>
        {(price !== saved || justSaved) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="flex gap-2 pt-4">
              {justSaved ? (
                <p className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-success-bg text-sm font-semibold text-success">
                  <LuCheck /> New price is live
                </p>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setPrice(saved)}
                    className="h-10 flex-1 rounded-xl text-sm font-medium text-text-secondary ring-1 ring-lightborder hover:text-text-primary"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={save}
                    className="h-10 flex-1 rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
                  >
                    Save price
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

export default PricingCard;
