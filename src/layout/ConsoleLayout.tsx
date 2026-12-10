import { useState, type ReactNode } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowLeftRight, LuBell, LuMenu } from "react-icons/lu";
import ConsoleSidebar, {
  type ConsoleNavSection,
} from "../components/console/ConsoleSidebar";

interface ConsoleLayoutProps {
  area: string;
  sections: ConsoleNavSection[];
  sidebarFooter?: ReactNode;
  user: { name: string; role: string; avatar: string };
  switchTo: { label: string; path: string };
  crumbs?: { label: string; path: string }[];
}

const ConsoleLayout = ({
  area,
  sections,
  sidebarFooter,
  user,
  switchTo,
  crumbs = [],
}: ConsoleLayoutProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const current = [...sections.flatMap((s) => s.items), ...crumbs]
    .filter((item) =>
      "end" in item && item.end
        ? pathname === item.path
        : pathname.startsWith(item.path),
    )
    .sort((a, b) => b.path.length - a.path.length)[0];

  const sidebar = (props: { className?: string; onNavigate?: () => void }) => (
    <ConsoleSidebar
      area={area}
      sections={sections}
      footer={sidebarFooter}
      {...props}
    />
  );

  return (
    <div className="flex h-screen bg-bg-grey">
      {sidebar({ className: "hidden lg:flex" })}

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-black-primary/40 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="absolute inset-y-0 left-0 shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            >
              {sidebar({ onNavigate: () => setMenuOpen(false) })}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-lightborder bg-white/85 px-4 backdrop-blur-md sm:px-6">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-text-secondary hover:bg-bg-grey lg:hidden"
          >
            <LuMenu size={20} />
          </button>
          <p className="min-w-0 flex-1 truncate text-sm">
            <span className="text-text-muted">{area}</span>
            {current && (
              <span className="font-medium text-text-primary">
                {" "}
                / {current.label}
              </span>
            )}
          </p>

          <Link
            to={switchTo.path}
            aria-label={switchTo.label}
            className="flex h-9 items-center gap-2 rounded-xl px-2.5 text-sm font-medium text-text-secondary ring-1 ring-lightborder transition hover:text-primary hover:ring-primary/30 sm:px-3"
          >
            <LuArrowLeftRight size={15} />
            <span className="hidden sm:inline">{switchTo.label}</span>
          </Link>
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-bg-grey hover:text-black-primary"
          >
            <LuBell size={19} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-error ring-2 ring-white" />
          </button>
          <span className="flex items-center gap-2.5 pl-1">
            <img
              src={user.avatar}
              alt=""
              className="h-8 w-8 rounded-full object-cover ring-2 ring-primary-light"
            />
            <span className="hidden md:block">
              <span className="block text-sm font-medium leading-tight text-black-primary">
                {user.name}
              </span>
              <span className="block text-xs leading-tight text-text-muted">
                {user.role}
              </span>
            </span>
          </span>
        </header>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ConsoleLayout;
