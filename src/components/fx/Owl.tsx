import { Mascot } from "page-mascot";

// Ollie, the Lumos study owl (page-mascot, MIT). Follows the cursor; click to boop.
// The wrapper takes className, since the mascot sets its own inline position.
const Owl = ({ size = 96, className = "" }: { size?: number; className?: string }) => (
  <div className={className}>
    <Mascot directions="/mascots/owl-directions.webp" reactions="/mascots/owl-reactions.webp" size={size} label="Ollie the owl" />
  </div>
);

export default Owl;
