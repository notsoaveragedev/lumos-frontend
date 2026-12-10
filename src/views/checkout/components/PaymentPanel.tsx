import { useEffect, useState, type InputHTMLAttributes } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCheck, LuCreditCard, LuLoader, LuSmartphone } from "react-icons/lu";
import { FaApple, FaGoogle } from "react-icons/fa";
import CardPreview from "./CardPreview";
import { BRAND_NAMES, cardLength, cvcLength, detectBrand, digits, expiryValid, formatExpiry, formatNumber, luhn } from "../card";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  valid?: boolean;
}

// A labelled input that shows its error only after you leave it, and a tick once it's right.
const Field = ({ label, error, valid, className = "", ...input }: FieldProps) => (
  <label className={`block ${className}`}>
    <span className="mb-1.5 block text-xs font-medium text-text-secondary">{label}</span>
    <span className="relative block">
      <input
        {...input}
        aria-invalid={!!error}
        className={`h-11 w-full rounded-xl bg-bg-grey px-3.5 pr-9 text-sm text-text-primary ring-1 transition outline-none placeholder:text-text-muted focus:bg-white ${
          error ? "ring-error/60 focus:ring-error" : "ring-transparent hover:ring-lightborder focus:ring-primary"
        }`}
      />
      <AnimatePresence>
        {valid && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute right-3 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-success text-[10px] text-white"
          >
            <LuCheck />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
    {error && <span className="mt-1 block text-xs text-error">{error}</span>}
  </label>
);

interface PaymentPanelProps {
  onReady: (paidWith: string | null) => void; // null until the details are complete
  onExpress: (wallet: string) => void;
  paying: boolean;
}

const PaymentPanel = ({ onReady, onExpress, paying }: PaymentPanelProps) => {
  const [wallet, setWallet] = useState<string | null>(null);
  const [method, setMethod] = useState<"card" | "upi">("card");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cvcFocus, setCvcFocus] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [upi, setUpi] = useState("");
  const [upiState, setUpiState] = useState<"idle" | "checking" | "ok">("idle");

  const brand = detectBrand(number);
  const ok = {
    name: name.trim().length > 1,
    number: digits(number).length === cardLength(brand) && luhn(number),
    expiry: expiryValid(expiry),
    cvc: cvc.length === cvcLength(brand),
  };
  const errors = {
    name: touched.name && !ok.name ? "Enter the name on the card." : undefined,
    number: touched.number && !ok.number ? "That card number doesn't look right." : undefined,
    expiry: touched.expiry && !ok.expiry ? "Use a future date, like 08/29." : undefined,
    cvc: touched.cvc && !ok.cvc ? `${cvcLength(brand)} digits, on the back.` : undefined,
  };
  const ready = method === "card" ? ok.name && ok.number && ok.expiry && ok.cvc : upiState === "ok";

  const paidWith = !ready ? null : method === "card" ? `${BRAND_NAMES[brand] || "Card"} •••• ${digits(number).slice(-4)}` : `UPI ${upi}`;
  useEffect(() => onReady(paidWith), [paidWith, onReady]);

  const blur = (key: string) => () => setTouched((t) => ({ ...t, [key]: true }));

  const verifyUpi = () => {
    setUpiState("checking");
    setTimeout(() => setUpiState("ok"), 900);
  };

  return (
    <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <h2 className="text-base font-semibold text-text-primary">Payment</h2>

      {/* Express checkout */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Apple Pay", icon: FaApple, dark: true },
          { label: "Google Pay", icon: FaGoogle, dark: false },
          { label: "UPI", icon: LuSmartphone, dark: false },
        ].map((x) => (
          <button
            key={x.label}
            type="button"
            disabled={paying}
            onClick={() => {
              if (x.label === "UPI") return setMethod("upi");
              setWallet(x.label);
              onExpress(x.label);
            }}
            className={`flex h-11 items-center justify-center gap-1.5 rounded-xl text-sm font-medium transition enabled:active:scale-[0.97] disabled:opacity-60 ${
              x.dark ? "bg-black-primary text-white hover:bg-black-primary/85" : "bg-white text-text-primary ring-1 ring-lightborder hover:bg-bg-grey"
            }`}
          >
            {/* The tapped wallet spins while the payment runs */}
            {paying && wallet === x.label ? <LuLoader className="animate-spin" aria-hidden /> : <x.icon aria-hidden />}
            <span aria-hidden>{x.label === "UPI" ? "UPI" : "Pay"}</span>
            <span className="sr-only">{x.label}</span>
          </button>
        ))}
      </div>

      <div className="my-5 flex items-center gap-3 text-xs text-text-muted">
        <span className="h-px flex-1 bg-lightborder" />
        or pay another way
        <span className="h-px flex-1 bg-lightborder" />
      </div>

      {/* Method tabs */}
      <div className="flex w-full rounded-2xl bg-bg-grey p-1 sm:w-fit">
        {[
          { id: "card", label: "Card", icon: LuCreditCard },
          { id: "upi", label: "UPI", icon: LuSmartphone },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMethod(m.id as "card" | "upi")}
            className={`relative flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2 text-sm font-medium transition-colors sm:flex-none ${method === m.id ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`}
          >
            {method === m.id && <motion.span layoutId="pay-method" className="absolute inset-0 rounded-xl bg-white shadow-sm" transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />}
            <m.icon className="relative" />
            <span className="relative">{m.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {method === "card" ? (
          <motion.div key="card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-6 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <CardPreview number={number} name={name} expiry={expiry} cvc={cvc} brand={brand} flipped={cvcFocus} />

            <div className="space-y-4">
              <Field
                label="Card number"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="4242 4242 4242 4242"
                value={number}
                onChange={(e) => setNumber(formatNumber(e.target.value))}
                onBlur={blur("number")}
                error={errors.number}
                valid={ok.number}
              />
              <Field
                label="Name on card"
                autoComplete="cc-name"
                placeholder="Aarav Kapoor"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={blur("name")}
                error={errors.name}
                valid={ok.name}
              />
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label="Expiry"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  onBlur={blur("expiry")}
                  error={errors.expiry}
                  valid={ok.expiry}
                />
                <Field
                  label="Security code"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder={brand === "amex" ? "1234" : "123"}
                  value={cvc}
                  onChange={(e) => setCvc(digits(e.target.value).slice(0, cvcLength(brand)))}
                  onFocus={() => setCvcFocus(true)}
                  onBlur={() => {
                    setCvcFocus(false);
                    blur("cvc")();
                  }}
                  error={errors.cvc}
                  valid={ok.cvc}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="upi" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-6 max-w-md">
            <p className="text-sm text-text-secondary">Pay from any UPI app. We'll send a request you approve on your phone.</p>
            <div className="mt-4 flex items-end gap-2">
              <Field
                label="UPI ID"
                placeholder="aarav@okbank"
                className="flex-1"
                value={upi}
                onChange={(e) => {
                  setUpi(e.target.value.trim());
                  setUpiState("idle");
                }}
                valid={upiState === "ok"}
              />
              <button
                type="button"
                disabled={!/^[\w.-]{2,}@[a-z]{2,}$/i.test(upi) || upiState !== "idle"}
                onClick={verifyUpi}
                className="flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-primary ring-1 ring-primary/30 transition enabled:hover:bg-primary-light disabled:opacity-40"
              >
                {upiState === "checking" && <LuLoader className="animate-spin" />}
                Verify
              </button>
            </div>
            <AnimatePresence>
              {upiState === "ok" && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-2 text-xs text-success">
                  Verified: Aarav Kapoor
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PaymentPanel;
