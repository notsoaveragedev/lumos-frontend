import { useId, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import type { IconType } from "react-icons";
import Logo from "../Logo";

export interface ConsoleNavItem {
  label: string;
  path: string;
  icon: IconType;
  badge?: number;
  end?: boolean;
}

export interface ConsoleNavSection {
  label: string;
  items: ConsoleNavItem[];
}

interface ConsoleSidebarProps {
  area: string;
  sections: ConsoleNavSection[];
  footer?: ReactNode;
  onNavigate?: () => void;
  className?: string;
}

const ConsoleSidebar = ({
  area,
  sections,
  footer,
  onNavigate,
  className = "flex",
}: ConsoleSidebarProps) => {
  const groupId = useId();

  return (
    <aside
      className={`h-screen w-60 shrink-0 flex-col bg-black-primary text-white ${className}`}
    >
      <div className="flex items-center gap-2 px-6 py-5">
        <Logo tone="light" />
        <span className="mt-1 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-white/70">
          {area}
        </span>
      </div>

      <LayoutGroup id={groupId}>
        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 pt-2">
          {sections.map((section) => (
            <div key={section.label}>
              <p className="px-3 pb-2 text-[11px] font-medium text-white/35">
                {section.label}
              </p>
              <div className="flex flex-col gap-0.5">
                {section.items.map(
                  ({ label, path, icon: Icon, badge, end }) => (
                    <NavLink
                      key={path}
                      to={path}
                      end={end}
                      onClick={onNavigate}
                      className="rounded-xl"
                    >
                      {({ isActive }) => (
                        <span
                          className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                            isActive
                              ? "font-semibold text-white"
                              : "font-medium text-white/55 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="console-active"
                              className="absolute inset-0 rounded-xl bg-primary shadow-[0_10px_24px_-12px_rgba(107,102,222,0.9)]"
                              transition={{
                                type: "spring",
                                bounce: 0.15,
                                duration: 0.45,
                              }}
                            />
                          )}
                          <Icon size={18} className="relative" />
                          <span className="relative flex-1">{label}</span>
                          <AnimatePresence initial={false} mode="popLayout">
                            {badge ? (
                              <motion.span
                                key={badge}
                                initial={{ scale: 0.4, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.4, opacity: 0 }}
                                transition={{
                                  type: "spring",
                                  bounce: 0.5,
                                  duration: 0.4,
                                }}
                                className={`relative rounded-md px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                                  isActive
                                    ? "bg-white text-primary"
                                    : "bg-white/10 text-white"
                                }`}
                              >
                                {badge}
                              </motion.span>
                            ) : null}
                          </AnimatePresence>
                        </span>
                      )}
                    </NavLink>
                  ),
                )}
              </div>
            </div>
          ))}
        </nav>
      </LayoutGroup>

      {footer && <div className="px-3 pb-5 pt-3">{footer}</div>}
    </aside>
  );
};

export default ConsoleSidebar;
