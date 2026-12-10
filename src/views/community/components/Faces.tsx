import PeepAvatar from "../../../components/fx/PeepAvatar";

interface FacesProps {
  names: string[];
  extra?: number;
  size?: number;
  ring?: string;
}

// Overlapping faces with an optional "+n" chip.
const Faces = ({ names, extra = 0, size = 28, ring = "ring-white" }: FacesProps) => (
  <div className="flex items-center -space-x-2">
    {names.map((n) => (
      <PeepAvatar key={n} seed={n} size={size} className={`ring-2 ${ring}`} />
    ))}
    {extra > 0 && (
      <span
        style={{ width: size, height: size }}
        className={`flex items-center justify-center rounded-full bg-primary-light text-[10px] font-semibold text-primary ring-2 ${ring}`}
      >
        +{extra}
      </span>
    )}
  </div>
);

export default Faces;
