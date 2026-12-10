import { useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { LuInfinity, LuLock, LuShieldCheck, LuTag, LuX } from "react-icons/lu";
import RollingNumber from "./RollingNumber";
import { CODES, totals } from "../pricing";

const STEPS = ["Securing the connection", "Checking with your bank", "Unlocking your courses"];

interface OrderSummaryProps {
  count: number;
  subtotal: number;
  code: string | null;
  onCode: (code: string | null) => void;
  ready: boolean;
  paying: boolean;
  onPay: () => void;
}

// Totals on a receipt with a torn bottom edge, the promo code field and the pay button.
const OrderSummary = ({ count, subtotal, code, onCode, ready, paying, onPay }: OrderSummaryProps) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(false);
  const [step, setStep] = useState(0);
  const shake = useAnimationControls();

  const { discount, tax, total } = totals(subtotal, code);

  // Walk through the payment steps while paying.
  useEffect(() => {
    if (!paying) return;
    const timers = STEPS.map((_, i) => setTimeout(() => setStep(i), i * 900));
    return () => {
      timers.forEach(clearTimeout);
      setStep(0);
    };
  }, [paying]);

  const apply = () => {
    const c = draft.trim().toUpperCase();
    if (CODES[c]) {
      onCode(c);
      setOpen(false);
      setDraft("");
      setError(false);
    } else {
      setError(true);
      shake.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.4 } });
    }
  };

  return (
    <div className="lg:sticky lg:top-6">
      <section className="relative bg-white px-5 pb-8 pt-6 ring-1 ring-lightborder [mask:linear-gradient(#000,#000)_top/100%_calc(100%-10px)_no-repeat,radial-gradient(circle_at_8px_100%,transparent_6px,#000_6.5px)_bottom/16px_10px_repeat-x] rounded-t-[22px] sm:px-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-semibold text-text-primary">Order summary</h2>
          <span className="text-xs text-text-muted">
            {count} {count === 1 ? "course" : "courses"}
          </span>
        </div>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-text-secondary">Subtotal</dt>
            <dd className="text-text-primary">
              <RollingNumber value={subtotal} />
            </dd>
          </div>

          <AnimatePresence initial={false}>
            {code && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-text-secondary">
                    <span className="flex items-center gap-1 rounded-md bg-success-bg px-1.5 py-0.5 font-mono text-[11px] font-medium text-success">
                      <LuTag /> {code}
                    </span>
                    <button type="button" aria-label="Remove code" onClick={() => onCode(null)} className="text-text-muted hover:text-error">
                      <LuX />
                    </button>
                  </dt>
                  <dd className="text-success">
                    -<RollingNumber value={discount} />
                  </dd>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between">
            <dt className="text-text-secondary">Tax (10%)</dt>
            <dd className="text-text-primary">
              <RollingNumber value={tax} />
            </dd>
          </div>
        </dl>

        {/* Promo code */}
        {!code && (
          <div className="mt-4">
            {open ? (
              <motion.div animate={shake}>
                <div className="flex gap-2">
                  <input
                    autoFocus
                    value={draft}
                    placeholder="Try LUMOS20"
                    aria-label="Promo code"
                    onChange={(e) => {
                      setDraft(e.target.value);
                      setError(false);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && apply()}
                    className={`h-10 min-w-0 flex-1 rounded-xl bg-bg-grey px-3 font-mono text-sm uppercase ring-1 outline-none placeholder:normal-case placeholder:font-sans focus:bg-white ${error ? "ring-error/60" : "ring-transparent focus:ring-primary"}`}
                  />
                  <button type="button" onClick={apply} className="rounded-xl px-4 text-sm font-medium text-primary ring-1 ring-primary/30 transition hover:bg-primary-light">
                    Apply
                  </button>
                </div>
                {error && <p className="mt-1.5 text-xs text-error">That code isn't valid.</p>}
              </motion.div>
            ) : (
              <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                <LuTag /> Add a promo code
              </button>
            )}
          </div>
        )}

        <div className="mt-5 flex items-end justify-between border-t border-dashed border-lightborder pt-4">
          <span className="text-sm font-medium text-text-primary">Total</span>
          <RollingNumber value={total} className="text-3xl font-semibold tracking-tight text-text-primary" />
        </div>
        <AnimatePresence>
          {discount > 0 && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1 text-right text-xs font-medium text-success">
              You save ${discount.toFixed(2)}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Pay button: shows the exact amount, then the steps while paying */}
        <button
          type="button"
          disabled={!ready || paying}
          onClick={onPay}
          className="relative mt-5 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary text-sm font-semibold text-white transition enabled:hover:bg-primary-hover enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-primary/40"
        >
          {paying && (
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: STEPS.length * 0.9, ease: "linear" }}
              className="absolute inset-0 origin-left bg-primary-hover"
            />
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={paying ? step : "idle"}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative flex items-center gap-2"
            >
              {paying ? (
                `${STEPS[step]}...`
              ) : (
                <>
                  <LuLock /> Pay ${total.toFixed(2)}
                </>
              )}
            </motion.span>
          </AnimatePresence>
        </button>
        {!ready && !paying && <p className="mt-2 text-center text-xs text-text-muted">Fill in your payment details to continue.</p>}
      </section>

      <ul className="mt-4 space-y-2 px-2 text-xs text-text-secondary">
        <li className="flex items-center gap-2">
          <LuShieldCheck className="text-success" /> 30 day money back, no questions asked
        </li>
        <li className="flex items-center gap-2">
          <LuInfinity className="text-primary" /> Lifetime access, including future updates
        </li>
        <li className="flex items-center gap-2">
          <LuLock className="text-text-muted" /> Encrypted payment. We never see your full card number.
        </li>
      </ul>
    </div>
  );
};

export default OrderSummary;
