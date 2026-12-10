import { LuImagePlus } from "react-icons/lu";

interface CourseCoverProps {
  src?: string;
  className?: string;
}

const CourseCover = ({ src, className = "" }: CourseCoverProps) =>
  src ? (
    <img src={src} alt="" className={`object-cover ${className}`} />
  ) : (
    <span
      className={`flex items-center justify-center bg-gradient-to-br from-primary-light to-bg-grey text-primary/50 ${className}`}
    >
      <LuImagePlus size={18} />
    </span>
  );

export default CourseCover;
