import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuMessageSquare, LuQuote, LuStar, LuThumbsUp } from "react-icons/lu";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { getStudioCourse, teacher } from "../data";
import { replyIdeas, toneStyle, topics, type Review } from "./data";

export const Stars = ({
  value,
  size = 14,
}: {
  value: number;
  size?: number;
}) => (
  <span className="relative inline-flex" aria-label={`${value} out of 5`}>
    <span className="flex text-border">
      {Array.from({ length: 5 }, (_, i) => (
        <LuStar key={i} size={size} className="fill-current" />
      ))}
    </span>
    <span
      className="absolute inset-y-0 left-0 flex overflow-hidden text-warning"
      style={{ width: `${(value / 5) * 100}%` }}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <LuStar key={i} size={size} className="shrink-0 fill-current" />
      ))}
    </span>
  </span>
);

const Highlighted = ({ review }: { review: Review }) => {
  const tone = topics.find((t) => t.id === review.topic)?.tone ?? "good";
  const [before, after] = review.text.split(review.highlight);
  if (after === undefined) return <>{review.text}</>;
  return (
    <>
      {before}
      <mark className={`rounded-md px-1 py-0.5 ring-1 ${toneStyle[tone]}`}>
        {review.highlight}
      </mark>
      {after}
    </>
  );
};

interface ReviewCardProps {
  review: Review;
  reply?: string;
  pinned: boolean;
  onReply: (text: string) => void;
  onPin: () => void;
}

const ReviewCard = ({
  review,
  reply,
  pinned,
  onReply,
  onPin,
}: ReviewCardProps) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => replyIdeas(review));
  const course = getStudioCourse(review.courseId)!;
  const waiting = !reply && review.rating <= 3;

  return (
    <article
      className={`rounded-[22px] bg-white p-5 ring-1 transition-shadow sm:p-6 ${
        pinned
          ? "ring-warning/40 shadow-[0_18px_40px_-26px_rgba(245,158,11,0.7)]"
          : "ring-lightborder"
      }`}
    >
      <header className="flex items-start gap-3">
        <PeepAvatar seed={review.name} size={42} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 text-sm">
            <span className="font-semibold text-text-primary">
              {review.name}
            </span>
            <span className="text-xs text-text-muted">{review.city}</span>
          </p>
          <p className="truncate text-xs text-text-muted">{course.title}</p>
        </div>
        <div className="text-right">
          <Stars value={review.rating} />
          <p className="mt-0.5 text-[11px] text-text-muted">{review.date}</p>
        </div>
      </header>

      <p className="mt-4 text-[15px] leading-relaxed text-text-primary">
        <Highlighted review={review} />
      </p>

      <AnimatePresence initial={false}>
        {reply && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="overflow-hidden"
          >
            <div className="mt-4 flex gap-3 rounded-2xl bg-bg-grey p-3.5">
              <img
                src={teacher.avatar}
                alt=""
                className="h-7 w-7 shrink-0 rounded-full object-cover"
              />
              <p className="text-sm leading-relaxed text-text-secondary">
                <span className="block text-xs font-semibold text-text-primary">
                  Your reply
                </span>
                {reply}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {open && !reply && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="-mx-1.5 overflow-hidden px-1.5 pb-1.5"
          >
            <div className="mt-4 rounded-2xl bg-white ring-1 ring-border/70 focus-within:shadow-[0_0_0_4px_rgba(107,102,222,0.12)] focus-within:ring-primary/60">
              <textarea
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label={`Reply to ${review.name}`}
                className="block w-full resize-none rounded-2xl bg-transparent px-4 pt-3 text-sm leading-relaxed text-text-primary outline-none"
              />
              <div className="flex items-center justify-between gap-3 px-3 pb-3">
                <p className="text-xs text-text-muted">
                  Shows publicly under the review.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="h-9 rounded-xl px-3 text-xs font-semibold text-text-secondary hover:text-text-primary"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={!draft.trim()}
                    onClick={() => onReply(draft.trim())}
                    className="h-9 rounded-xl bg-black-primary px-4 text-xs font-semibold text-white transition hover:bg-primary active:scale-[0.98] disabled:opacity-30"
                  >
                    Post reply
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-auto flex items-center gap-1.5 text-xs text-text-muted">
          <LuThumbsUp size={13} /> {review.helpful} found this helpful
        </span>
        {waiting && !open && (
          <span className="rounded-md bg-error-bg px-2 py-1 text-[11px] font-semibold text-error">
            Waiting on you
          </span>
        )}
        <button
          type="button"
          aria-pressed={pinned}
          onClick={onPin}
          className={`flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition active:scale-[0.97] ${
            pinned
              ? "bg-warning-bg text-warning"
              : "text-text-secondary ring-1 ring-lightborder hover:text-text-primary"
          }`}
        >
          <motion.span
            key={String(pinned)}
            initial={{ rotate: pinned ? -30 : 0, scale: pinned ? 1.4 : 1 }}
            animate={{ rotate: 0, scale: 1 }}
          >
            <LuQuote size={13} />
          </motion.span>
          {pinned ? "On course page" : "Feature it"}
        </button>
        {!reply && !open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3 text-xs font-semibold text-white transition hover:bg-primary-hover active:scale-[0.97]"
          >
            <LuMessageSquare size={13} /> Reply
          </button>
        )}
      </footer>
    </article>
  );
};

export default ReviewCard;
