import { LuCrown, LuFlame } from "react-icons/lu";
import f3 from "../../../assets/images/avatars/f3.jpg";
import f4 from "../../../assets/images/avatars/f4.jpg";
import m1 from "../../../assets/images/avatars/m1.jpg";
import m2 from "../../../assets/images/avatars/m2.jpg";
import m3 from "../../../assets/images/avatars/m3.jpg";
import Panel from "./Panel";

const players = [
  { name: "Priya Sharma", streak: 45, avatar: f3 },
  { name: "Alex Rivera", streak: 38, avatar: m3 },
  { name: "Sarah Johnson", streak: 32, avatar: f4 },
  { name: "Mike Chen", streak: 28, avatar: m2 },
  { name: "You", streak: 13, avatar: m1, me: true },
];

const top = players[0].streak;
const gapToNext = players[3].streak - players[4].streak + 1;

const Leaderboard = () => (
  <Panel title="Leaderboard" action={<span className="text-[11px] text-text-muted">Streak, this week</span>}>
    <ol className="flex flex-col gap-1">
      {players.map((p, i) => (
        <li
          key={p.name}
          className={`flex items-center gap-3 rounded-xl px-2.5 py-2 ${p.me ? "bg-primary-light" : "transition-colors hover:bg-bg-grey"}`}
        >
          <span className={`w-4 text-center text-xs font-semibold tabular-nums ${p.me ? "text-primary" : "text-text-muted"}`}>
            {i + 1}
          </span>
          <span className="relative shrink-0">
            <img src={p.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
            {i === 0 && <LuCrown className="absolute -right-1 -top-1.5 rotate-12 text-xs text-warning" />}
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block truncate text-xs font-medium ${p.me ? "text-primary" : "text-text-primary"}`}>{p.name}</span>
            <span className="mt-1 block h-1 overflow-hidden rounded-full bg-bg-muted">
              <span className="block h-full rounded-full bg-primary/70" style={{ width: `${(p.streak / top) * 100}%` }} />
            </span>
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-text-primary tabular-nums">
            <LuFlame className="text-warning" />
            {p.streak}
          </span>
        </li>
      ))}
    </ol>
    <p className="mt-3 text-[11px] text-text-muted">
      {gapToNext} more days to pass <span className="font-medium text-text-secondary">{players[3].name}</span>.
    </p>
  </Panel>
);

export default Leaderboard;
