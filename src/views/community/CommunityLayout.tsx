import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { LuBookmark, LuCompass, LuPenLine, LuTrendingUp, LuUser, LuUsers } from "react-icons/lu";
import { ease } from "../../lib/motion";

const tabs = [
  { label: "Feed", path: "/community", icon: LuCompass, exact: true },
  { label: "Study circles", path: "/community/groups", icon: LuUsers },
  { label: "Trending", path: "/community/trending", icon: LuTrendingUp },
  { label: "Saved", path: "/community/saved", icon: LuBookmark },
  { label: "Profile", path: "/community/profile", icon: LuUser },
];

// One tab bar for every community page, so the content gets the full width.
const CommunityLayout = () => {
  const writing = useLocation().pathname.endsWith("create-post");

  return (
    <div className="flex h-full flex-col bg-bg-grey">
      <header className="shrink-0 border-b border-lightborder bg-white px-4 sm:px-6">
        <div className="mx-auto flex max-w-[1180px] items-center gap-3 py-2.5">
          <nav className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto px-1 scrollbar-hide">
            {tabs.map((tab) => (
              <NavLink
                key={tab.path}
                to={tab.path}
                end={tab.exact}
                className={({ isActive }) =>
                  `relative flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-primary" : "text-text-secondary hover:text-text-primary"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="community-tab"
                        className="absolute inset-0 rounded-xl bg-primary-light"
                        transition={{ duration: 0.35, ease: ease.out }}
                      />
                    )}
                    <tab.icon className="relative" />
                    <span className="relative">{tab.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          {!writing && (
          <Link
            to="/community/create-post"
            className="hidden h-9 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-primary-hover active:scale-[0.98] sm:flex"
          >
            <LuPenLine /> New post
          </Link>
          )}
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default CommunityLayout;
