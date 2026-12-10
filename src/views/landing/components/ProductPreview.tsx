import { LuBell, LuChevronDown, LuFlame, LuSearch, LuShoppingCart } from "react-icons/lu";
import avatarImg from "../../../assets/images/avatars/m1.jpg";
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
          <div className="flex h-10 w-full max-w-sm items-center gap-2.5 rounded-xl bg-bg-grey px-3 text-sm text-text-muted">
            <LuSearch size={16} />
            <span className="flex-1">Search courses, people…</span>
            <kbd className="rounded-md border border-border bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium">⌘ K</kbd>
          </div>
          <div className="flex items-center gap-1.5 text-text-secondary">
            <span className="mr-1.5 flex items-center gap-1 rounded-full bg-warning-bg px-2.5 py-1 text-xs font-semibold text-warning">
              <LuFlame /> 7
            </span>
            <span className="relative flex h-10 w-10 items-center justify-center">
              <LuBell size={19} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-error ring-2 ring-white" />
            </span>
            <span className="flex h-10 w-10 items-center justify-center">
              <LuShoppingCart size={19} />
            </span>
            <span className="mx-2 h-6 w-px bg-lightborder" />
            <span className="flex items-center gap-2.5">
              <img src={avatarImg} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-primary-light" />
              <span>
                <span className="block text-sm font-medium leading-tight text-black-primary">Aarav Kapoor</span>
                <span className="block text-xs leading-tight text-text-muted">Level 7 · Student</span>
              </span>
              <LuChevronDown className="text-sm text-text-muted" />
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
