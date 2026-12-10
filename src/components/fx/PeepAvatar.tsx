import { useMemo } from "react";
import { createAvatar } from "@dicebear/core";
import * as openPeeps from "@dicebear/open-peeps";

interface PeepAvatarProps {
  seed: string;
  size?: number;
  alt?: string;
  className?: string;
}

// Open Peeps illustration (CC0) made from a seed, so the same name always gets the same face.
const PeepAvatar = ({ seed, size = 40, alt = "", className = "" }: PeepAvatarProps) => {
  const src = useMemo(
    () => createAvatar(openPeeps, { seed, backgroundColor: ["ebebfb", "e0dffa", "edf0ff"] }).toDataUri(),
    [seed],
  );

  return (
    <img
      src={src}
      alt={alt}
      style={{ width: size, height: size }}
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  );
};

export default PeepAvatar;
