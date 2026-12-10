import { useId } from "react";

interface LumosMarkProps {
  size?: number;
  className?: string;
  title?: string;
}

/**
 * The Lumos mark: a lantern beam. A light source at the top of a rounded
 * square casts a cone of light downward. Hovering a parent with the `group`
 * class brightens the cone.
 */
const LumosMark = ({ size = 28, className = "", title = "Lumos" }: LumosMarkProps) => {
  const id = useId();
  const coneId = `lumos-cone-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <defs>
        <linearGradient id={coneId} x1="14" y1="10" x2="14" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="28" height="28" rx="8" fill="#6b66de" />
      <path
        d="M11.6 11.2h4.8L21.5 23H6.5l5.1-11.8Z"
        fill={`url(#${coneId})`}
        className="opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      />
      <circle cx="14" cy="8.5" r="2.5" fill="#ffffff" />
    </svg>
  );
};

export default LumosMark;
