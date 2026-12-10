import PeepAvatar from "../../../components/fx/PeepAvatar";
import type { Teacher } from "./data";

const Face = ({ t, size }: { t: Teacher; size: number }) =>
  t.avatar ? (
    <img
      src={t.avatar}
      alt=""
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full object-cover"
    />
  ) : (
    <PeepAvatar seed={t.name} size={size} />
  );

export default Face;
