import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { LuImage } from "react-icons/lu";
import avatarImg from "../../assets/images/avatars/m1.jpg";
import PostCard from "./components/PostCard";
import CommunityRail from "./components/CommunityRail";
import Owl from "../../components/fx/Owl";
import { posts, TOPICS, type Post } from "./data";
import { ease } from "../../lib/motion";

const Home = () => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");
  // A post just published from the editor shows up first.
  const created = (useLocation().state as { newPost?: Post } | null)?.newPost;
  const feed = created ? [created, ...posts] : posts;
  const visible = feed.filter((p) => topic === "All" || p.topic === topic);
  const write = () => navigate("/community/create-post");

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-full overflow-y-auto">
        <div className="mx-auto grid max-w-[1180px] gap-6 p-4 sm:p-6 xl:grid-cols-[minmax(0,1fr)_330px]">
          <div className="min-w-0 space-y-4">
            {/* Composer */}
            <div className="flex items-center gap-3 rounded-[22px] bg-white p-3 ring-1 ring-lightborder">
              <img src={avatarImg} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
              <button
                type="button"
                onClick={write}
                className="h-11 min-w-0 flex-1 truncate rounded-xl bg-bg-grey px-4 text-left text-sm text-text-muted transition-colors hover:bg-primary-light/60"
              >
                Share what you learned today, Aarav
              </button>
              <button
                type="button"
                onClick={write}
                aria-label="Add a photo"
                className="hidden h-11 w-11 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-bg-grey sm:flex"
              >
                <LuImage />
              </button>
              <button
                type="button"
                onClick={write}
                className="h-11 rounded-xl bg-primary px-5 text-sm font-medium text-white transition hover:bg-primary-hover active:scale-[0.98]"
              >
                Post
              </button>
            </div>

            {/* Topic filter */}
            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`relative shrink-0 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    topic === t ? "text-white" : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {topic === t && (
                    <motion.span layoutId="community-topic" className="absolute inset-0 rounded-xl bg-black-primary" transition={{ duration: 0.35, ease: ease.out }} />
                  )}
                  <span className="relative">{t === "All" ? "All posts" : t}</span>
                </button>
              ))}
            </div>

            {/* Feed */}
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((post, i) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, delay: i * 0.04, ease: ease.out }}
                >
                  <PostCard post={post} />
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="flex flex-col items-center py-6 text-center">
              <Owl size={76} />
              <p className="mt-1 text-sm font-medium text-text-primary">You're all caught up</p>
              <p className="text-xs text-text-muted">Ollie will wake you when there's more.</p>
            </div>
          </div>

          <aside className="hidden xl:sticky xl:top-6 xl:block xl:self-start">
            <CommunityRail />
          </aside>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Home;
