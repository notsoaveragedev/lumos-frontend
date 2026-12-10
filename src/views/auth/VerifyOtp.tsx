import { useEffect, useState } from "react";
import { Button } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAnimate } from "framer-motion";
import { LuArrowLeft, LuSparkles } from "react-icons/lu";
import CustomOtpInput from "../../components/CustomOtpInput";
import AuthHeader from "./components/AuthHeader";
import FlowSteps from "./components/FlowSteps";
import { Stagger, StaggerItem } from "./components/Stagger";
import { useDemoSubmit } from "./components/useDemoSubmit";

const RESEND_SECONDS = 30;

const VerifyOtp = () => {
  const navigate = useNavigate();
  const email = (useLocation().state as { email?: string } | null)?.email;
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string>();
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [resent, setResent] = useState(false);
  const [scope, animate] = useAnimate();
  const { loading, submit } = useDemoSubmit();

  // Resend countdown.
  useEffect(() => {
    if (seconds <= 0) return;
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [seconds]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) {
      setError("Enter all 6 digits.");
      animate(scope.current, { x: [0, -10, 10, -7, 7, -3, 0] }, { duration: 0.45 });
      return;
    }
    setError(undefined);
    submit(() => navigate("/auth/reset-password"));
  };

  const resend = () => {
    setSeconds(RESEND_SECONDS);
    setResent(true);
  };

  return (
    <Stagger>
      <FlowSteps current={1} />
      <AuthHeader
        title="Check your inbox"
        subtitle={
          <>
            We sent a 6-digit code to{" "}
            <span className="font-semibold text-black-primary">{email || "your email"}</span>.
          </>
        }
      />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <StaggerItem>
          <div ref={scope}>
            <CustomOtpInput
              label="Verification code"
              length={6}
              size="large"
              containerClass="[&_.ant-otp]:flex [&_.ant-otp]:w-full [&_.ant-otp]:justify-between [&_.ant-otp-input-wrapper]:w-[15%] [&_.ant-otp-input]:w-full [&_.ant-otp-input]:font-semibold"
              value={otp}
              status={error ? "error" : undefined}
              onChange={(val) => {
                setOtp(val);
                setError(undefined);
              }}
            />
          </div>
          {error && <p className="mt-1.5 text-[11px] font-medium text-error">{error}</p>}
        </StaggerItem>

        <StaggerItem>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Verify code
          </Button>
        </StaggerItem>
      </form>

      <StaggerItem className="mt-5 text-center text-sm text-text-secondary">
        {seconds > 0 ? (
          <span>
            {resent ? "New code sent. " : "Didn't get it? "}
            Resend in <span className="font-semibold tabular-nums text-black-primary">0:{String(seconds).padStart(2, "0")}</span>
          </span>
        ) : (
          <button type="button" onClick={resend} className="cursor-pointer font-semibold text-primary hover:underline">
            Resend code
          </button>
        )}
      </StaggerItem>

      <StaggerItem className="mt-5 flex items-start gap-2.5 rounded-xl bg-primary-light/70 px-3.5 py-3 text-xs leading-relaxed text-primary">
        <LuSparkles className="mt-0.5 shrink-0" />
        <span>Demo mode: any 6 digits will work.</span>
      </StaggerItem>

      <StaggerItem>
        <Link
          to="/auth/forgot-password"
          className="mt-7 flex items-center justify-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
        >
          <LuArrowLeft size={15} />
          Use a different email
        </Link>
      </StaggerItem>
    </Stagger>
  );
};

export default VerifyOtp;
