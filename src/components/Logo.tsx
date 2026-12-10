import LumosMark from "./brand/LumosMark";

interface LogoProps {
  className?: string;
  iconSize?: number;
  /** "light" renders a white wordmark for dark backgrounds. */
  tone?: "dark" | "light";
}

const Logo = ({ className = "", iconSize = 28, tone = "dark" }: LogoProps) => {
  return (
    <div className={`group flex items-center gap-2 ${className}`}>
      <LumosMark size={iconSize} />
      <span
        className={`text-2xl m-0 ${tone === "light" ? "text-white" : "text-black-primary"} leading-none tracking-wide font-normal`}
        style={{ fontFamily: "'Pacifico', cursive", marginTop: "-4px" }}
      >
        Lumos
      </span>
    </div>
  );
};

export default Logo;
