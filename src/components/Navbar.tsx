import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuBell, LuChevronDown, LuFlame, LuMenu, LuSearch, LuShoppingCart } from "react-icons/lu";
import avatarImg from "../assets/images/avatars/m1.jpg";
import NotificationsDropdown from "./NotificationsDropdown";
import CartDropdown from "./CartDropdown";
import CommandPalette from "./search/CommandPalette";
import { useCart } from "../context/useCart";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent);

const iconButton = (active: boolean) =>
  `relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
    active ? "bg-primary-light text-primary" : "text-text-secondary hover:bg-bg-grey hover:text-black-primary"
  }`;

interface NavbarProps {
  onMenuClick?: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const { state } = useCart();

  // Cmd/Ctrl + K opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setShowSearch((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="relative z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-lightborder bg-white/85 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <button type="button" aria-label="Open menu" onClick={onMenuClick} className={`${iconButton(false)} lg:hidden`}>
          <LuMenu size={20} />
        </button>

        <button
          type="button"
          onClick={() => setShowSearch(true)}
          className="group hidden h-10 w-full max-w-sm items-center gap-2.5 rounded-xl bg-bg-grey px-3 text-sm text-text-muted ring-1 ring-transparent transition hover:bg-white hover:ring-lightborder sm:flex"
        >
          <LuSearch size={16} className="transition-colors group-hover:text-primary" />
          <span className="flex-1 text-left">Search courses, people…</span>
          <kbd className="rounded-md border border-border bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium">
            {isMac ? "⌘ K" : "Ctrl K"}
          </kbd>
        </button>
        <button type="button" aria-label="Search" onClick={() => setShowSearch(true)} className={`${iconButton(false)} sm:hidden`}>
          <LuSearch size={20} />
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <Link
          to="/dashboard"
          className="mr-1.5 hidden items-center gap-1 rounded-full bg-warning-bg px-2.5 py-1 text-xs font-semibold text-warning md:flex"
          title="Current streak"
        >
          <LuFlame /> 7
        </Link>

        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              setShowNotifications((p) => !p);
              setShowCart(false);
            }}
            className={iconButton(showNotifications)}
          >
            <LuBell size={19} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-error ring-2 ring-white" />
          </button>
          <NotificationsDropdown open={showNotifications} onClose={() => setShowNotifications(false)} />
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Cart"
            onClick={() => {
              setShowCart((p) => !p);
              setShowNotifications(false);
            }}
            className={iconButton(showCart)}
          >
            <LuShoppingCart size={19} />
            {state.items.length > 0 && (
              <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {state.items.length}
              </span>
            )}
          </button>
          <CartDropdown open={showCart} onClose={() => setShowCart(false)} />
        </div>

        <span className="mx-2 hidden h-6 w-px bg-lightborder sm:block" />

        <Link
          to="/settings"
          className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-2 transition-colors hover:bg-bg-grey"
        >
          <img src={avatarImg} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-primary-light" />
          <span className="hidden md:block">
            <span className="block text-sm font-medium leading-tight text-black-primary">Aarav Kapoor</span>
            <span className="block text-xs leading-tight text-text-muted">Level 7 · Student</span>
          </span>
          <LuChevronDown className="hidden text-sm text-text-muted md:block" />
        </Link>
      </div>

      <CommandPalette open={showSearch} onClose={() => setShowSearch(false)} />
    </header>
  );
};

export default Navbar;
