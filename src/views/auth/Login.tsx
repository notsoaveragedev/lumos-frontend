import { useState } from "react";
import { Button, Checkbox } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { LuArrowRight, LuSparkles } from "react-icons/lu";
import CustomInput from "../../components/CustomInput";
import CustomPassword from "../../components/CustomPassword";
import AuthHeader from "./components/AuthHeader";
import { Stagger, StaggerItem } from "./components/Stagger";
import { useDemoSubmit } from "./components/useDemoSubmit";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const { loading, submit } = useDemoSubmit();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      email: /\S+@\S+\.\S+/.test(email) ? undefined : "Enter a valid email address.",
      password: password ? undefined : "Enter your password.",
    };
    setErrors(next);
    if (next.email || next.password) return;
    submit(() => navigate("/dashboard"));
  };

  return (
    <Stagger>
      <AuthHeader title="Welcome back" subtitle="Sign in to pick up exactly where you left off." />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <StaggerItem>
          <CustomInput
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            error={errors.email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </StaggerItem>

        <StaggerItem>
          <CustomPassword
            label="Password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            error={errors.password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </StaggerItem>

        <StaggerItem className="-mt-1 flex items-center justify-between">
          <Checkbox defaultChecked className="text-xs text-text-secondary">
            Remember me
          </Checkbox>
          <Link to="/auth/forgot-password" className="text-xs font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </StaggerItem>

        <StaggerItem>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Log in
          </Button>
        </StaggerItem>
      </form>

      <StaggerItem className="my-6 flex items-center gap-3 text-xs text-text-muted">
        <span className="h-px flex-1 bg-lightborder" />
        or
        <span className="h-px flex-1 bg-lightborder" />
      </StaggerItem>

      <StaggerItem>
        <Button block onClick={() => navigate("/dashboard")} className="group">
          <span className="inline-flex items-center gap-2">
            Continue as guest
            <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </Button>
      </StaggerItem>

      <StaggerItem className="mt-5 flex items-start gap-2.5 rounded-xl bg-primary-light/70 px-3.5 py-3 text-xs leading-relaxed text-primary">
        <LuSparkles className="mt-0.5 shrink-0" />
        <span>Demo mode: any email and password will sign you in.</span>
      </StaggerItem>

      <StaggerItem>
        <p className="mt-7 text-center text-sm text-text-secondary">
          New to Lumos?{" "}
          <Link to="/auth/signup" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </StaggerItem>
    </Stagger>
  );
};

export default Login;
