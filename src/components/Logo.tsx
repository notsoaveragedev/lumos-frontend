import LumosMark from "./brand/LumosMark";

interface LogoProps {
  className?: string;
  iconSize?: number;
}

const Logo = ({ className = "", iconSize = 28 }: LogoProps) => {
  return (
    <div className={`group flex items-center gap-2 ${className}`}>
      <LumosMark size={iconSize} />
      <span
        className="text-2xl text-black-primary m-0 leading-none tracking-wide font-normal"
        style={{ fontFamily: "'Pacifico', cursive", marginTop: "-4px" }}
      >
        Lumos
      </span>
    </div>
  );
};

export default Logo;
