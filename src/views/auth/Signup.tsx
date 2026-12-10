import { useState } from "react";
import { Button } from "antd";
import { Link, useNavigate } from "react-router-dom";
import type { Dayjs } from "dayjs";
import CustomInput from "../../components/CustomInput";
import CustomPassword from "../../components/CustomPassword";
import CustomSelect from "../../components/CustomSelect";
import CustomDatePicker from "../../components/CustomDatePicker";
import AuthHeader from "./components/AuthHeader";
import PasswordStrength from "./components/PasswordStrength";
import { scorePassword } from "./components/passwordScore";
import { Stagger, StaggerItem } from "./components/Stagger";
import { useDemoSubmit } from "./components/useDemoSubmit";

type Errors = Partial<Record<"name" | "email" | "password", string>>;

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState<string | undefined>(undefined);
  const [dob, setDob] = useState<Dayjs | null>(null);
  const [gender, setGender] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState<Errors>({});
  const { loading, submit } = useDemoSubmit(900);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {
      name: name.trim() ? undefined : "Tell us your name.",
      email: /\S+@\S+\.\S+/.test(email) ? undefined : "Enter a valid email address.",
      password: scorePassword(password) >= 2 ? undefined : "Choose a stronger password.",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    submit(() => navigate("/dashboard"));
  };

  return (
    <Stagger>
      <AuthHeader title="Create your account" subtitle="It takes a minute. Your first lesson is waiting." />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <StaggerItem>
          <CustomInput
            label="Full name"
            autoComplete="name"
            placeholder="Aarav Kapoor"
            value={name}
            error={errors.name}
            onChange={(e) => setName(e.target.value)}
          />
        </StaggerItem>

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
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            error={errors.password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordStrength password={password} />
        </StaggerItem>

        <StaggerItem className="grid gap-5 sm:grid-cols-2 sm:gap-4">
          <CustomInput
            label="Phone (optional)"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <CustomSelect
            label="Country"
            placeholder="Select country"
            value={country}
            onChange={(val) => setCountry(val)}
            options={[
              { value: "us", label: "United States" },
              { value: "uk", label: "United Kingdom" },
              { value: "in", label: "India" },
              { value: "ca", label: "Canada" },
              { value: "au", label: "Australia" },
              { value: "de", label: "Germany" },
              { value: "fr", label: "France" },
            ]}
          />
        </StaggerItem>

        <StaggerItem className="grid gap-5 sm:grid-cols-2 sm:gap-4">
          <CustomDatePicker
            label="Date of birth"
            className="w-full"
            placeholder="Select date"
            value={dob}
            onChange={(date) => setDob(date)}
          />
          <CustomSelect
            label="Gender"
            placeholder="Select"
            value={gender}
            onChange={(val) => setGender(val)}
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
              { value: "other", label: "Other" },
              { value: "none", label: "Prefer not to say" },
            ]}
          />
        </StaggerItem>

        <StaggerItem>
          <Button type="primary" htmlType="submit" block loading={loading} className="mt-1">
            Create account
          </Button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-text-muted">
            By creating an account you agree to the Terms and Privacy Policy.
          </p>
        </StaggerItem>
      </form>

      <StaggerItem>
        <p className="mt-6 text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link to="/auth/login" className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </StaggerItem>
    </Stagger>
  );
};

export default Signup;
