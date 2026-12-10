import { LuGraduationCap, LuInbox, LuLayoutDashboard, LuSquareCheck, LuUsers } from "react-icons/lu";
import m1 from "../assets/images/avatars/m1.jpg";
import f1 from "../assets/images/avatars/f1.jpg";
import m2 from "../assets/images/avatars/m2.jpg";

export const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LuLayoutDashboard },
  { label: "Inbox", path: "/inbox", icon: LuInbox, badge: 3 },
  { label: "Lessons", path: "/lesson", icon: LuGraduationCap },
  { label: "Tasks", path: "/tasks", icon: LuSquareCheck },
  { label: "Community", path: "/community", icon: LuUsers },
];

export const friends = [
  { name: "Bagas Mahpie", avatar: m1, online: true },
  { name: "Sir Dandy", avatar: f1, online: true },
  { name: "Jhon Tosan", avatar: m2, online: false },
];
