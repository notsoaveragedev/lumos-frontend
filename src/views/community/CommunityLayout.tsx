import { NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { LuBookmark, LuCompass, LuTrendingUp, LuUsers } from "react-icons/lu";
import { ease } from "../../lib/motion";

const links = [
  { label: "Home", path: "/community", icon: LuCompass, exact: true },
  { label: "Groups", path: "/community/groups", icon: LuUsers },
  { label: "Trending", path: "/community/trending", icon: LuTrendingUp },
  { label: "Saved", path: "/community/saved", icon: LuBookmark },
];

// Side nav on desktop, swipeable tabs on smaller screens.
const CommunityLayout = () => (
  <div className="flex h-full flex-col bg-bg-grey lg:flex-row">
    <nav className="flex shrink-0 gap-1 overflow-x-auto border-b border-lightborder bg-white px-3 py-2 scrollbar-hide lg:w-52 lg:flex-col lg:border-b-0 lg:border-r lg:py-5">
      {links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.exact}
          className={({ isActive }) =>
            `relative flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive ? "text-primary" : "text-text-secondary hover:text-text-primary"
            }`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span layoutId="community-nav" className="absolute inset-0 rounded-xl bg-primary-light" transition={{ duration: 0.35, ease: ease.out }} />
              )}
              <link.icon className="relative text-lg" />
              <span className="relative">{link.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>

    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <Outlet />
    </div>
  </div>
);

export default CommunityLayout;
