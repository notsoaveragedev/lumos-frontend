import type { IconType } from "react-icons";
import {
  LuBookmark,
  LuFlame,
  LuPlay,
  LuSettings,
  LuShoppingBag,
} from "react-icons/lu";
import { friends, navItems } from "../navItems";

export interface SearchItem {
  group: string;
  label: string;
  hint?: string;
  path: string;
  icon?: IconType;
  avatar?: string;
  state?: Record<string, string>;
}

const courses = [
  { id: "1", name: "UI Design Fundamentals", mentor: "Sarah Johnson" },
  { id: "2", name: "Advanced React Patterns", mentor: "Mike Chen" },
  { id: "3", name: "Node.js Masterclass", mentor: "Alex Rivera" },
  { id: "4", name: "Data Visualization", mentor: "Priya Patel" },
  { id: "5", name: "Machine Learning Basics", mentor: "David Kim" },
];

export const searchItems: SearchItem[] = [
  ...navItems.map((n) => ({
    group: "Pages" as const,
    label: n.label,
    path: n.path,
    icon: n.icon,
  })),
  {
    group: "Pages",
    label: "Trending posts",
    path: "/community/trending",
    icon: LuFlame,
  },
  {
    group: "Pages",
    label: "Saved posts",
    path: "/community/saved",
    icon: LuBookmark,
  },
  {
    group: "Pages",
    label: "Browse courses",
    path: "/courses",
    icon: LuShoppingBag,
  },
  { group: "Pages", label: "Settings", path: "/settings", icon: LuSettings },
  ...courses.map((c) => ({
    group: "Courses" as const,
    label: c.name,
    hint: c.mentor,
    path: `/lesson/watch/${c.id}-1`,
    icon: LuPlay,
  })),
  ...friends.map((f) => ({
    group: "People" as const,
    label: f.name,
    hint: f.online ? "Online" : "Offline",
    path: "/inbox",
    avatar: f.avatar,
  })),
];

export const filterItems = (query: string, items = searchItems) => {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter((i) =>
    `${i.label} ${i.hint ?? ""}`.toLowerCase().includes(q),
  );
};
