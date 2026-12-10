import { LuChartBar, LuCircleHelp, LuLink, LuTrophy } from "react-icons/lu";
import type { IconType } from "react-icons";
import type { PostKind } from "../data";

export const KIND_ICONS: Record<PostKind, IconType> = {
  win: LuTrophy,
  question: LuCircleHelp,
  resource: LuLink,
  poll: LuChartBar,
};

export const KIND_LABELS: Record<PostKind, string> = {
  win: "Win",
  question: "Question",
  resource: "Resource",
  poll: "Poll",
};
