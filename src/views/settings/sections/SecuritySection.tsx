import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCheck, LuShieldCheck } from "react-icons/lu";
import HoldButton from "../components/HoldButton";
import PasswordMeter from "../components/PasswordMeter";
import { RULES, strength } from "../components/password";
import QrCode from "../components/QrCode";
import { Field, Panel } from "../components/ui";
import Toggle from "../../../components/Toggle";

interface SecurityProps {
  twoFactor: boolean;
  setTwoFactor: (on: boolean) => void;
  onPasswordChanged: () => void;
}

const SecuritySection = ({ twoFactor, setTwoFactor, onPasswordChanged }: SecurityProps) => {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);
  const [deleteRequested, setDeleteRequested] = useState(false);

  const mismatch = confirm.length > 0 && confirm !== next;
  const ready = current.length > 0 && strength(next) === RULES.length && confirm === next;

  const update = () => {
    setDone(true);
    setCurrent("");
    setNext("");
    setConfirm("");
    onPasswordChanged();
    setTimeout(() => setDone(false), 2400);
  };

  return (
    <div className="space-y-6">
      <Panel title="Password" hint="Use something you don't use anywhere else.">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <Field label="Current password" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} />
            <Field label="New password" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} />
            <div>
              <Field label="Confirm new password" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
              {mismatch && <p className="mt-1.5 text-xs text-error">The passwords don't match yet.</p>}
            </div>
          </div>
          <div className="flex flex-col rounded-2xl bg-bg-grey p-4">
            <PasswordMeter value={next} />
            <button
              type="button"
              disabled={!ready}
              onClick={update}
              className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-medium text-white transition enabled:hover:bg-primary-hover enabled:active:scale-[0.98] disabled:opacity-40 max-md:mt-5"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={String(done)} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="flex items-center gap-2">
                  {done ? (
                    <>
                      <LuCheck /> Password updated
                    </>
                  ) : (
                    "Update password"
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </Panel>

      <Panel title="Two-factor sign in">
        <div className="flex items-center gap-4">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl transition-colors ${twoFactor ? "bg-success-bg text-success" : "bg-bg-grey text-text-muted"}`}>
            <LuShieldCheck />
          </span>
          <p className="flex-1 text-sm text-text-secondary">
            {twoFactor ? "On. You'll enter a code from your authenticator app when you sign in." : "Ask for a code from your phone each time you sign in on a new device."}
          </p>
          <Toggle label="Two-factor sign in" on={twoFactor} onChange={setTwoFactor} />
        </div>
        <AnimatePresence initial={false}>
          {twoFactor && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="mt-5 flex flex-col items-center gap-5 rounded-2xl bg-bg-grey p-5 sm:flex-row">
                <div className="w-40 shrink-0">
                  <QrCode />
                </div>
                <div className="text-sm text-text-secondary">
                  <p className="font-medium text-text-primary">Scan with your authenticator app</p>
                  <p className="mt-1">Google Authenticator, 1Password and Authy all work. Can't scan? Enter this key:</p>
                  <p className="mt-3 w-fit rounded-lg bg-white px-3 py-1.5 font-mono text-xs tracking-widest text-text-primary ring-1 ring-lightborder">JBSW Y3DP EHPK 3PXP</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Panel>

      <section className="rounded-[22px] p-5 ring-1 ring-error/20 sm:p-6">
        <h2 className="text-base font-semibold text-text-primary">Delete account</h2>
        <p className="mt-0.5 text-sm text-text-muted">Your posts, streak and certificates go with it. Hold the button to confirm.</p>
        <div className="mt-5">
          {deleteRequested ? (
            <p className="text-sm text-text-secondary">Request received. You have 14 days to change your mind from the email we sent.</p>
          ) : (
            <HoldButton label="Hold to delete account" onDone={() => setDeleteRequested(true)} />
          )}
        </div>
      </section>
    </div>
  );
};

export default SecuritySection;
