import { LuBell, LuSearch, LuShoppingCart } from "react-icons/lu";
import Sidebar from "../../../components/Sidebar";
import WelcomeBanner from "../../dashboard/components/WelcomeBanner";
import StatsCards from "../../dashboard/components/StatsCards";
import TopSkills from "../../dashboard/components/TopSkills";
import ContinueWatching from "../../dashboard/components/ContinueWatching";
import ProfileCard from "../../dashboard/components/ProfileCard";
import LearningActivityChart from "../../dashboard/components/LearningActivityChart";
import Leaderboard from "../../dashboard/components/Leaderboard";

export const PREVIEW_WIDTH = 1280;
export const PREVIEW_HEIGHT = 800;

/**
 * The real Lumos dashboard, rendered from the app's own components.
 * It is shown inside the landing product frame, scaled down and inert.
 */
const ProductPreview = () => {
  return (
    <div
      className="flex bg-bg-grey text-left [&>aside]:h-full"
      style={{ width: PREVIEW_WIDTH, height: PREVIEW_HEIGHT }}
    >
      <Sidebar forceActivePath="/dashboard" />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mirrors the app Navbar, which needs the cart provider. */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-lightborder bg-white px-6">
          <div className="flex h-10 w-72 items-center gap-2 rounded-lg bg-bg-muted px-3 text-sm text-text-muted">
            <LuSearch size={16} />
            Search...
          </div>
          <div className="flex items-center gap-4 text-text-secondary">
            <span className="relative p-2">
              <LuBell size={20} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-error" />
            </span>
            <span className="p-2">
              <LuShoppingCart size={20} />
            </span>
            <span className="h-6 w-px bg-lightborder" />
            <span className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-xs font-semibold text-primary">
                AK
              </span>
              <span>
                <span className="block text-sm font-medium leading-tight text-black-primary">Aarav Kapoor</span>
                <span className="block text-xs leading-tight text-text-muted">Student</span>
              </span>
            </span>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 gap-6 overflow-hidden p-6">
          <div className="flex min-w-0 flex-[4.5] flex-col gap-6 [&>*]:shrink-0">
            <WelcomeBanner />
            <StatsCards />
            <TopSkills />
            <ContinueWatching />
          </div>
          <div className="flex min-w-0 flex-[1.5] flex-col gap-5 [&>*]:shrink-0">
            <ProfileCard />
            <LearningActivityChart />
            <Leaderboard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPreview;
