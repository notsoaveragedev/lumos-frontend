import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuBrain, LuCalendar, LuChartBar, LuCheck, LuCode, LuPalette, LuSearch, LuServer, LuSmartphone } from "react-icons/lu";
import type { IconType } from "react-icons";
import Page from "./components/Page";
import Faces from "./components/Faces";
import LumenRays from "../../components/fx/LumenRays";
import Owl from "../../components/fx/Owl";
import { circles, liveRooms, TOPICS, type CircleIcon } from "./data";
import { ease } from "../../lib/motion";

const ICONS: Record<CircleIcon, IconType> = {
  design: LuPalette,
  code: LuCode,
  server: LuServer,
  data: LuChartBar,
  brain: LuBrain,
  mobile: LuSmartphone,
};

const Groups = () => {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");
  const [joined, setJoined] = useState<string[]>(["c2"]);
  const [inRoom, setInRoom] = useState<string | null>(null);

  const toggle = (id: string) => setJoined((j) => (j.includes(id) ? j.filter((x) => x !== id) : [...j, id]));
  const q = query.trim().toLowerCase();
  const shown = circles.filter((c) => (topic === "All" || c.topic === topic) && c.name.toLowerCase().includes(q));

  return (
    <Page>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-text-primary">Study circles</h1>
          <p className="mt-1 text-sm text-text-secondary">Small groups that learn together. Join one and show up each week.</p>
        </div>
        <label className="flex h-10 items-center gap-2.5 rounded-xl bg-white px-3.5 text-sm ring-1 ring-lightborder focus-within:ring-2 focus-within:ring-primary/40 sm:w-72">
          <LuSearch className="text-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a circle"
            className="flex-1 bg-transparent text-text-primary outline-none placeholder:text-text-muted"
          />
        </label>
      </div>

      {/* Live rooms */}
      <h2 className="mt-7 flex items-center gap-2 text-sm font-semibold text-text-primary">
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-error opacity-60 motion-reduce:animate-none" />
          <span className="relative h-2 w-2 rounded-full bg-error" />
        </span>
        Live rooms
      </h2>
      <div className="-mx-4 mt-3 flex snap-x gap-4 overflow-x-auto px-4 pb-1 scrollbar-hide sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
        {liveRooms.map((room, i) => {
          const here = inRoom === room.id;
          return (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: ease.out }}
              className="relative isolate w-[82%] shrink-0 snap-start overflow-hidden rounded-[22px] bg-black-primary p-5 text-white sm:w-[46%] lg:w-auto"
            >
              <LumenRays tone="light" className="-z-10 right-0 top-0 h-full w-2/3" intensity={0.45} />
              <div className="flex items-center justify-between text-[11px] font-medium">
                <span className="rounded-md bg-error px-2 py-0.5">LIVE</span>
                <span className="text-white/60">Started {room.startedMin} min ago</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{room.title}</h3>
              <p className="text-xs text-white/60">
                {room.circle}, hosted by {room.host}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <Faces names={room.faces} extra={room.inRoom - room.faces.length + (here ? 1 : 0)} ring="ring-black-primary" />
                <button
                  type="button"
                  onClick={() => setInRoom(here ? null : room.id)}
                  className={`h-9 rounded-xl px-4 text-sm font-medium transition active:scale-[0.97] ${
                    here ? "bg-success text-white" : "bg-white text-black-primary hover:bg-primary-light"
                  }`}
                >
                  {here ? "You're in" : "Join room"}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* All circles */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-text-primary">All circles</h2>
        <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                topic === t ? "bg-black-primary text-white" : "bg-white text-text-secondary ring-1 ring-lightborder hover:text-text-primary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((c) => {
            const Icon = ICONS[c.icon];
            const isIn = joined.includes(c.id);
            return (
              <motion.article
                key={c.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: ease.out }}
                className="group flex flex-col rounded-[22px] bg-white p-2 ring-1 ring-lightborder transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(107,102,222,0.45)]"
              >
                {/* Cover: tinted dot grid with the circle's icon */}
                <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-2xl bg-primary-light bg-[radial-gradient(rgba(107,102,222,0.22)_1px,transparent_1px)] bg-size-[14px_14px]">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-primary shadow-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon />
                  </span>
                  <span className="absolute left-3 top-3 rounded-lg bg-white/80 px-2 py-0.5 text-[11px] font-medium text-text-secondary">
                    {c.topic}
                  </span>
                  <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg bg-white/80 px-2 py-0.5 text-[11px] font-medium text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" /> {c.online} online
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
                  <h3 className="font-semibold text-text-primary">{c.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{c.about}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-text-muted">
                    <LuCalendar /> Meets {c.meets}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center gap-2">
                      <Faces names={c.faces} size={26} />
                      <span className="text-xs text-text-muted tabular-nums">
                        {(c.members + (isIn ? 1 : 0)).toLocaleString("en-US")} members
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggle(c.id)}
                      className={`flex h-9 items-center gap-1.5 rounded-xl px-4 text-sm font-medium transition active:scale-[0.97] ${
                        isIn ? "bg-primary-light text-primary" : "bg-black-primary text-white hover:bg-black-primary/85"
                      }`}
                    >
                      {isIn && <LuCheck />} {isIn ? "Joined" : "Join"}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {shown.length === 0 && (
        <div className="mt-4 flex flex-col items-center rounded-[22px] bg-white py-10 text-center ring-1 ring-lightborder">
          <Owl size={84} />
          <p className="mt-2 text-sm font-medium text-text-primary">No circle by that name yet</p>
          <p className="mt-1 text-xs text-text-muted">Try another topic, or ask in the feed.</p>
        </div>
      )}

      <p className="mt-8 text-center text-xs text-text-muted">
        Circle chats live in your{" "}
        <Link to="/inbox" className="font-medium text-primary hover:underline">
          Inbox
        </Link>
        .
      </p>
    </Page>
  );
};

export default Groups;
