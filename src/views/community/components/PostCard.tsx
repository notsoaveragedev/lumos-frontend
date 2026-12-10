import { useState } from "react";
import { motion } from "framer-motion";
import { LuBookmark, LuBookOpen, LuHeart, LuMessageCircle } from "react-icons/lu";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import Poll from "./Poll";
import { KIND_ICONS, KIND_LABELS } from "./kindIcons";
import type { Post } from "../data";

const KindTag = ({ kind }: { kind: NonNullable<Post["kind"]> }) => {
  const Icon = KIND_ICONS[kind];
  return (
    <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg bg-bg-grey px-2 py-0.5 text-[11px] font-medium text-text-secondary">
      <Icon className="text-primary" /> {KIND_LABELS[kind]}
    </span>
  );
};

const PostCard = ({ post }: { post: Post }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const others = post.likes - 1 + (liked ? 1 : 0);

  return (
    <article className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
      <header className="flex items-center gap-3">
        {post.avatar ? (
          <img src={post.avatar} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
        ) : (
          <PeepAvatar seed={post.author} size={44} />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-text-primary">{post.author}</p>
          <p className="text-xs text-text-muted">
            {post.role}, {post.time}
          </p>
        </div>
        {post.course && (
          <span className="hidden items-center gap-1.5 rounded-lg bg-primary-light px-2.5 py-1 text-[11px] font-medium text-primary sm:flex">
            <LuBookOpen /> {post.course}
          </span>
        )}
      </header>

      {post.kind && <KindTag kind={post.kind} />}
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-text-primary [text-wrap:pretty]">{post.text}</p>
      {post.poll && <Poll options={post.poll.options} votes={post.poll.votes} />}
      {post.image && (
        <img src={post.image} alt={`Shared by ${post.author}`} className="mt-4 aspect-[16/8] w-full rounded-2xl object-cover" />
      )}

      {/* Who liked it */}
      {post.likedBy.length > 0 && (
        <div className="mt-4 flex items-center gap-2 text-xs text-text-muted">
          <div className="flex -space-x-2">
            {post.likedBy.map((name) => (
              <PeepAvatar key={name} seed={name} size={24} className="ring-2 ring-white" />
            ))}
          </div>
          <span>
            Liked by <span className="font-medium text-text-secondary">{post.likedBy[0]}</span> and{" "}
            <span className="tabular-nums">{others}</span> others
          </span>
        </div>
      )}

      <footer className="mt-3 flex items-center gap-1 border-t border-lightborder pt-2">
        <button
          type="button"
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
          className={`flex h-9 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors hover:bg-bg-grey ${liked ? "text-error" : "text-text-secondary"}`}
        >
          <motion.span animate={{ scale: liked ? [1, 1.4, 1] : 1 }} transition={{ duration: 0.35 }} className="flex">
            <LuHeart className={liked ? "fill-current" : ""} />
          </motion.span>
          <span className="tabular-nums">{post.likes + (liked ? 1 : 0)}</span>
        </button>
        <button
          type="button"
          className="flex h-9 items-center gap-2 rounded-xl px-3 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-grey"
        >
          <LuMessageCircle /> <span className="tabular-nums">{post.comments}</span>
        </button>
        <button
          type="button"
          aria-label={saved ? "Remove from saved" : "Save post"}
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={`ml-auto flex h-9 w-9 items-center justify-center rounded-xl transition-colors hover:bg-bg-grey ${saved ? "text-primary" : "text-text-secondary"}`}
        >
          <LuBookmark className={saved ? "fill-current" : ""} />
        </button>
      </footer>
    </article>
  );
};

export default PostCard;
