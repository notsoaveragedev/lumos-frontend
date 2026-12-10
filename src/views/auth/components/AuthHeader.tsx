import type { ReactNode } from "react";
import { StaggerItem } from "./Stagger";

interface AuthHeaderProps {
  title: string;
  subtitle: ReactNode;
}

const AuthHeader = ({ title, subtitle }: AuthHeaderProps) => (
  <StaggerItem className="mb-8">
    <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-black-primary">{title}</h1>
    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{subtitle}</p>
  </StaggerItem>
);

export default AuthHeader;
