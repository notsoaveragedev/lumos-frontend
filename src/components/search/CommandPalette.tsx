import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuCornerDownLeft, LuSearch } from "react-icons/lu";
import { filterItems, type SearchItem } from "./searchItems";

interface PaletteProps {
  onClose: () => void;
  items?: SearchItem[];
  placeholder?: string;
}

interface CommandPaletteProps extends PaletteProps {
  open: boolean;
}

const Kbd = ({ children }: { children: React.ReactNode }) => (
  <kbd className="rounded-md border border-border bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-text-muted">
    {children}
  </kbd>
);

// The panel content; it mounts fresh on every open so the query resets.
const Palette = ({
  onClose,
  items,
  placeholder = "Search pages, courses and people",
}: PaletteProps) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const results = filterItems(query, items);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (index: number) => {
    const item = results[index];
    if (!item) return;
    navigate(item.path, { state: item.state });
    onClose();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      go(active);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-label="Search"
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-20px_rgba(20,20,20,.35)] ring-1 ring-lightborder"
    >
      <div className="flex items-center gap-3 border-b border-lightborder px-4">
        <LuSearch className="shrink-0 text-lg text-text-muted" />
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          className="h-14 flex-1 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted"
        />
        <Kbd>Esc</Kbd>
      </div>

      <div ref={listRef} className="max-h-[360px] overflow-y-auto p-2">
        {results.length === 0 && (
          <p className="px-3 py-10 text-center text-sm text-text-muted">
            No results for{" "}
            <span className="font-medium text-text-primary">"{query}"</span>
          </p>
        )}

        {results.map((item, i) => {
          const Icon = item.icon;
          const showHeader = i === 0 || results[i - 1].group !== item.group;
          return (
            <div key={`${item.group}-${item.label}`}>
              {showHeader && (
                <p className="px-3 pb-1.5 pt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                  {item.group}
                </p>
              )}
              <button
                type="button"
                data-index={i}
                onMouseMove={() => setActive(i)}
                onClick={() => go(i)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                  active === i
                    ? "bg-primary-light text-primary"
                    : "text-text-primary"
                }`}
              >
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt=""
                    className="h-7 w-7 rounded-full object-cover"
                  />
                ) : (
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                      active === i
                        ? "bg-white text-primary"
                        : "bg-bg-grey text-text-secondary"
                    }`}
                  >
                    {Icon && <Icon className="text-sm" />}
                  </span>
                )}
                <span className="flex-1 truncate font-medium">
                  {item.label}
                </span>
                {item.hint && (
                  <span className="text-xs text-text-muted">{item.hint}</span>
                )}
                {active === i && <LuCornerDownLeft className="text-sm" />}
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-4 border-t border-lightborder bg-bg-secondary px-4 py-2.5 text-[11px] text-text-muted">
        <span className="flex items-center gap-1.5">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd> to move
        </span>
        <span className="flex items-center gap-1.5">
          <Kbd>Enter</Kbd> to open
        </span>
      </div>
    </motion.div>
  );
};

const CommandPalette = ({ open, ...props }: CommandPaletteProps) =>
  createPortal(
    <AnimatePresence>
      {open && (
        <div
          key="palette"
          className="fixed inset-0 z-[1000] flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            className="absolute inset-0 bg-black-primary/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={props.onClose}
          />
          <Palette {...props} />
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );

export default CommandPalette;
