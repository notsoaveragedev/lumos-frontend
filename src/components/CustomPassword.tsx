import { useId } from "react";
import { Input } from "antd";
import type { PasswordProps } from "antd/es/input";

interface CustomPasswordProps extends PasswordProps {
  label: string;
  containerClass?: string;
  /** Inline validation message shown under the field. */
  error?: string;
}

const CustomPassword = ({
  label,
  containerClass,
  error,
  ...props
}: CustomPasswordProps) => {
  const autoId = useId();
  const id = props.id ?? autoId;
  return (
    <div className={`flex flex-col gap-1.5 ${containerClass ?? ""}`}>
      <label htmlFor={id} className="text-xs font-medium text-text-secondary">{label}</label>
      <Input.Password id={id} status={error ? "error" : undefined} {...props} />
      {error && <p className="text-[11px] font-medium text-error">{error}</p>}
    </div>
  );
};

export default CustomPassword;
