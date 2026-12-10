import { useEffect, useState } from "react";
import {
  LuBookOpen,
  LuMegaphone,
  LuPlus,
  LuSearch,
  LuUser,
} from "react-icons/lu";
import type { ConsoleNavSection } from "../../../components/console/ConsoleSidebar";
import CommandPalette from "../../../components/search/CommandPalette";
import type { SearchItem } from "../../../components/search/searchItems";
import { courses } from "../data";
import { courseOf, students } from "../students/data";

const isMac =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.userAgent);

const StudioSearch = ({ sections }: { sections: ConsoleNavSection[] }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items: SearchItem[] = [
    {
      group: "Actions",
      label: "Start a new course",
      path: "/studio/new",
      icon: LuPlus,
    },
    {
      group: "Actions",
      label: "Write an announcement",
      path: "/studio/announcements",
      icon: LuMegaphone,
    },
    ...sections.flatMap((s) =>
      s.items.map((i) => ({
        group: "Pages",
        label: i.label,
        path: i.path,
        icon: i.icon,
      })),
    ),
    ...courses.map((c) => ({
      group: "Courses",
      label: c.title,
      hint:
        c.status === "live"
          ? `${c.students.toLocaleString("en-US")} learners`
          : c.status === "draft"
            ? "Draft"
            : "In review",
      path: c.status === "draft" ? "/studio/new" : `/studio/courses/${c.id}`,
      icon: LuBookOpen,
    })),
    ...students.map((s) => ({
      group: "Students",
      label: s.name,
      hint: courseOf(s).title,
      path: "/studio/students",
      icon: LuUser,
      state: { student: s.id },
    })),
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group hidden h-10 w-full max-w-xs items-center gap-2.5 rounded-xl bg-bg-grey px-3 text-sm text-text-muted ring-1 ring-transparent transition hover:bg-white hover:ring-lightborder md:flex"
      >
        <LuSearch
          size={16}
          className="transition-colors group-hover:text-primary"
        />
        <span className="flex-1 text-left">Search courses, students</span>
        <kbd className="rounded-md border border-border bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium">
          {isMac ? "⌘ K" : "Ctrl K"}
        </kbd>
      </button>
      <button
        type="button"
        aria-label="Search"
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-bg-grey hover:text-black-primary md:hidden"
      >
        <LuSearch size={19} />
      </button>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        placeholder="Search courses, students and pages"
      />
    </>
  );
};

export default StudioSearch;
