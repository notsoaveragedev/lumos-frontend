import { useState } from "react";
import Globe from "../../../components/fx/Globe";
import CountUp from "../../../components/fx/CountUp";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { globeArcs, globeMarkers, liveGroups, topContributors } from "../data";

const card = "rounded-[22px] bg-white p-5 ring-1 ring-lightborder";

const CommunityRail = () => {
  const [joined, setJoined] = useState<string[]>([]);
  const toggle = (name: string) =>
    setJoined((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));

  return (
    <div className="space-y-4">
      {/* Learners worldwide */}
      <section className={`${card} overflow-hidden`}>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-text-primary">Learners worldwide</h2>
          <span className="flex items-center gap-1.5 rounded-lg bg-success-bg px-2 py-1 text-[11px] font-medium text-success">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            <CountUp value={2418} /> online
          </span>
        </div>
        <p className="mt-1 text-xs text-text-muted">Arcs link study partners. Drag to spin.</p>
        <Globe markers={globeMarkers} arcs={globeArcs} className="mx-auto mt-2 max-w-[290px]" />
      </section>

      {/* Study groups in session */}
      <section className={card}>
        <h2 className="text-sm font-semibold text-text-primary">Study groups live now</h2>
        <ul className="mt-3 space-y-3">
          {liveGroups.map((g) => {
            const isIn = joined.includes(g.name);
            return (
              <li key={g.name} className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {g.members.map((m) => (
                    <PeepAvatar key={m} seed={m} size={30} className="ring-2 ring-white" />
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-text-primary">{g.name}</p>
                  <p className="text-xs text-text-muted">{g.inSession + (isIn ? 1 : 0)} in session</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(g.name)}
                  className={`h-8 rounded-lg px-3 text-xs font-medium transition active:scale-[0.97] ${
                    isIn ? "bg-primary-light text-primary" : "bg-black-primary text-white hover:bg-black-primary/85"
                  }`}
                >
                  {isIn ? "Joined" : "Join"}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Top contributors */}
      <section className={card}>
        <h2 className="text-sm font-semibold text-text-primary">Top helpers this week</h2>
        <ol className="mt-3 space-y-3">
          {topContributors.map((p, i) => (
            <li key={p.name} className="flex items-center gap-3">
              <span className="w-4 text-xs font-semibold text-text-muted tabular-nums">{i + 1}</span>
              <PeepAvatar seed={p.name} size={34} />
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-text-primary">{p.name}</span>
              <span className="text-xs font-medium text-primary tabular-nums">{p.xp.toLocaleString("en-US")} XP</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

export default CommunityRail;
