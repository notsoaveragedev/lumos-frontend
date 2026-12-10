import { useId, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LayoutGroup, motion } from "framer-motion";
import {
  LuFlame,
  LuLogOut,
  LuPresentation,
  LuSettings,
  LuShieldCheck,
} from "react-icons/lu";
import Logo from "./Logo";
import ConfirmDialog from "./ConfirmDialog";
import LumenRays from "./fx/LumenRays";
import { friends, navItems } from "./navItems";

interface SidebarProps {
  /** Force a nav item to look active (used by the landing page preview). */
  forceActivePath?: string;
  /** Called after any link is clicked, used to close the mobile drawer. */
  onNavigate?: () => void;
  className?: string;
}

const sectionLabel =
  "px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted";

const Sidebar = ({
  forceActivePath,
  onNavigate,
  className = "flex",
}: SidebarProps) => {
  const navigate = useNavigate();
  const groupId = useId();
  const [confirmLogout, setConfirmLogout] = useState(false);

  const handleLogout = () => {
    setConfirmLogout(false);
    onNavigate?.();
    navigate("/auth/login");
  };

  const renderLink = (
    label: string,
    path: string,
    Icon: typeof LuSettings,
    badge?: number,
  ) => (
    <NavLink
      key={path}
      to={path}
      onClick={onNavigate}
      className="relative block rounded-xl"
    >
      {({ isActive }) => {
        const active = isActive || path === forceActivePath;
        return (
          <span
            className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
              active
                ? "font-semibold text-primary"
                : "font-medium text-text-secondary hover:bg-bg-grey hover:text-black-primary"
            }`}
          >
            {active && (
              <motion.span
                layoutId="sidebar-active"
                className="absolute inset-0 rounded-xl bg-primary-light"
                transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
              />
            )}
            <Icon size={18} className="relative" />
            <span className="relative flex-1">{label}</span>
            {badge ? (
              <span className="relative rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">
                {badge}
              </span>
            ) : null}
          </span>
        );
      }}
    </NavLink>
  );

  return (
    <aside
      className={`h-screen w-60 shrink-0 flex-col border-r border-lightborder bg-white ${className}`}
    >
      <div className="px-6 py-5">
        <Logo />
      </div>

      <LayoutGroup id={groupId}>
        <nav className="flex flex-1 flex-col overflow-y-auto px-3">
          <p className={sectionLabel}>Overview</p>
          <div className="flex flex-col gap-0.5">
            {navItems.map((item) =>
              renderLink(item.label, item.path, item.icon, item.badge),
            )}
          </div>

          <p className={`${sectionLabel} mt-6`}>Friends</p>
          <div className="flex flex-col gap-0.5">
            {friends.map((friend) => (
              <Link
                key={friend.name}
                to="/inbox"
                onClick={onNavigate}
                className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-grey hover:text-black-primary"
              >
                <span className="relative shrink-0">
                  <img
                    src={friend.avatar}
                    alt=""
                    className="h-7 w-7 rounded-full object-cover"
                  />
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${
                      friend.online ? "bg-success" : "bg-border-dark"
                    }`}
                  />
                </span>
                <span className="flex-1 truncate">{friend.name}</span>
                <span className="text-[11px] text-text-muted opacity-0 transition-opacity group-hover:opacity-100">
                  Chat
                </span>
              </Link>
            ))}
          </div>
        </nav>

        <div className="flex flex-col gap-3 px-3 pb-5 pt-3">
          {/* Streak card */}
          <Link
            to="/lesson"
            onClick={onNavigate}
            className="relative mx-1 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-[#8a86e8] p-4 text-white transition hover:shadow-[0_12px_26px_-14px_rgba(107,102,222,.9)]"
          >
            <LumenRays
              tone="light"
              className="right-0 top-0 h-full w-2/3"
              spread={40}
              intensity={0.55}
              showSource={false}
            />
            <span className="relative flex items-center gap-1.5 text-xs font-semibold">
              <LuFlame className="text-sm" /> 7 day streak
            </span>
            <span className="relative mt-1 block text-[11px] text-white/75">
              13 min left to keep it going
            </span>
            <span className="relative mt-3 block h-1 overflow-hidden rounded-full bg-white/25">
              <span className="block h-full w-[71%] rounded-full bg-white" />
            </span>
          </Link>

          <div className="flex flex-col gap-0.5">
            {renderLink("Lumos Studio", "/studio", LuPresentation)}
            {renderLink("Lumos Admin", "/admin", LuShieldCheck)}
            {renderLink("Settings", "/settings", LuSettings)}
            <button
              type="button"
              onClick={() => setConfirmLogout(true)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-text-secondary transition-colors hover:bg-error-bg hover:text-error"
            >
              <LuLogOut size={18} />
              Log out
            </button>
          </div>
        </div>
      </LayoutGroup>

      <ConfirmDialog
        open={confirmLogout}
        title="Leaving already?"
        body="Your 7 day streak is safe until midnight. See you tomorrow."
        confirmLabel="Log out"
        onConfirm={handleLogout}
        onClose={() => setConfirmLogout(false)}
      />
    </aside>
  );
};

export default Sidebar;
