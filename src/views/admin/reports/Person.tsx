import PeepAvatar from "../../../components/fx/PeepAvatar";
import Face from "../instructors/Face";
import { teachers } from "../instructors/data";

const Person = ({
  name,
  size,
  className = "",
}: {
  name: string;
  size: number;
  className?: string;
}) => {
  const t = teachers.find((x) => x.name === name);
  return (
    <span className={`inline-flex shrink-0 rounded-full ${className}`}>
      {t ? <Face t={t} size={size} /> : <PeepAvatar seed={name} size={size} />}
    </span>
  );
};

export default Person;
