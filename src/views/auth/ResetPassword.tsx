import { useState } from "react";
import { Button } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowLeft } from "react-icons/lu";
import CustomPassword from "../../components/CustomPassword";
import AuthHeader from "./components/AuthHeader";
import FlowSteps from "./components/FlowSteps";
import PasswordStrength from "./components/PasswordStrength";
import { scorePassword } from "./components/passwordScore";
import { Stagger, StaggerItem } from "./components/Stagger";
import { useDemoSubmit } from "./components/useDemoSubmit";
import { ease } from "../../lib/motion";

/** A check mark that draws itself inside a soft primary ring. */
const DoneMark = () => (
  <motion.svg
    width="64"
    height="64"
    viewBox="0 0 64 64"
    initial={{ scale: 0.6, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ type: "spring", stiffness: 260, damping: 18 }}
    className="mb-6"
    aria-hidden
  >
    <circle cx="32" cy="32" r="30" fill="#ebebfb" />
    <circle cx="32" cy="32" r="22" fill="#6b66de" />
    <motion.path
      d="M22 32.5l7 7 13-14"
      fill="none"
      stroke="#fff"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.25, ease: ease.out }}
    />
  </motion.svg>
);

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [done, setDone] = useState(false);
  const { loading, submit } = useDemoSubmit();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      password: scorePassword(password) >= 2 ? undefined : "Choose a stronger password.",
      confirm: confirmPassword === password ? undefined : "Passwords do not match.",
    };
    setErrors(next);
    if (next.password || next.confirm) return;
    submit(() => setDone(true));
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {done ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: ease.out }}
        >
          <DoneMark />
          <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-black-primary">
            Password updated
          </h1>
          <p className="mb-8 mt-2 text-sm leading-relaxed text-text-secondary">
            You are all set. Log in with your new password to continue learning.
          </p>
          <Button type="primary" block onClick={() => navigate("/auth/login")}>
            Back to log in
          </Button>
        </motion.div>
      ) : (
        <motion.div key="form" exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          <Stagger>
            <FlowSteps current={2} />
            <AuthHeader title="Set a new password" subtitle="Make it something you have not used here before." />

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <StaggerItem>
                <CustomPassword
                  label="New password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={password}
                  error={errors.password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <PasswordStrength password={password} />
              </StaggerItem>

              <StaggerItem>
                <CustomPassword
                  label="Confirm password"
                  autoComplete="new-password"
                  placeholder="Type it again"
                  value={confirmPassword}
                  error={errors.confirm}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </StaggerItem>

              <StaggerItem>
                <Button type="primary" htmlType="submit" block loading={loading}>
                  Update password
                </Button>
              </StaggerItem>
            </form>

            <StaggerItem>
              <Link
                to="/auth/login"
                className="mt-7 flex items-center justify-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
              >
                <LuArrowLeft size={15} />
                Back to log in
              </Link>
            </StaggerItem>
          </Stagger>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResetPassword;
