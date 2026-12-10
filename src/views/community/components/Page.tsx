import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

// Scrolling page body shared by every community tab.
const Page = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-[1180px] p-4 sm:p-6">{children}</div>
    </div>
  </MotionConfig>
);

export default Page;
