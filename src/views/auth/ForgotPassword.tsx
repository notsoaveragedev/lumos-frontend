import { useState } from "react";
import { Button } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";
import CustomInput from "../../components/CustomInput";
import AuthHeader from "./components/AuthHeader";
import FlowSteps from "./components/FlowSteps";
import { Stagger, StaggerItem } from "./components/Stagger";
import { useDemoSubmit } from "./components/useDemoSubmit";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const { loading, submit } = useDemoSubmit();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter the email you signed up with.");
      return;
    }
    setError(undefined);
    submit(() => navigate("/auth/verify-otp", { state: { email } }));
  };

  return (
    <Stagger>
      <FlowSteps current={0} />
      <AuthHeader title="Forgot your password?" subtitle="No problem. Enter your email and we will send you a 6-digit code." />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <StaggerItem>
          <CustomInput
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            error={error}
            onChange={(e) => setEmail(e.target.value)}
          />
        </StaggerItem>
        <StaggerItem>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Send code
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
  );
};

export default ForgotPassword;
