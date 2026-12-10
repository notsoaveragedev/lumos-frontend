import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuBookmark, LuClock } from "react-icons/lu";
import Page from "./components/Page";
import PeepAvatar from "../../components/fx/PeepAvatar";
import Owl from "../../components/fx/Owl";
import { savedItems, TOPICS } from "./data";
import { ease } from "../../lib/motion";

const Saved = () => {
  const [items, setItems] = useState(savedItems);
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");
  const shown = items.filter((s) => topic === "All" || s.topic === topic);
  const remove = (id: string) => setItems((all) => all.filter((s) => s.id !== id));

  return (
    <Page>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-text-primary">Saved</h1>
          <p className="mt-1 text-sm text-text-secondary">
            {items.length} {items.length === 1 ? "thing" : "things"} to come back to.
          </p>
        </div>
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

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((s, i) => (
            <motion.article
              key={s.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: -2 }}
              transition={{ duration: 0.4, delay: i * 0.03, ease: ease.out }}
              className="group flex flex-col rounded-[22px] bg-white p-2 ring-1 ring-lightborder transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(107,102,222,0.45)]"
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
                <p className="text-xs font-medium text-primary">{s.course}</p>
                <h2 className="mt-1 font-semibold leading-snug text-text-primary">{s.title}</h2>
                <div className="mt-3 flex items-center gap-2 text-xs text-text-muted">
                  <PeepAvatar seed={s.author} size={22} />
                  <span className="text-text-secondary">{s.author}</span>
                  <span className="flex items-center gap-1">
                    <LuClock /> {s.read}
                  </span>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4 text-xs text-text-muted">
                  Saved {s.savedAgo}
                  <button
                    type="button"
                    aria-label={`Remove ${s.title} from saved`}
                    onClick={() => remove(s.id)}
                    className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 font-medium text-primary transition-colors hover:bg-primary-light"
                  >
                    <LuBookmark className="fill-current" /> Saved
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {shown.length === 0 && (
        <div className="flex flex-col items-center rounded-[22px] bg-white py-12 text-center ring-1 ring-lightborder">
          <Owl size={90} />
          <p className="mt-2 text-sm font-medium text-text-primary">Nothing saved here yet</p>
          <p className="mt-1 text-xs text-text-muted">Tap the bookmark on any post to keep it for later.</p>
          <Link to="/community" className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover">
            Browse the feed
          </Link>
        </div>
      )}
    </Page>
  );
};

export default Saved;
