import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuArrowLeft,
  LuCheck,
  LuClock,
  LuPin,
  LuPlay,
  LuSend,
  LuUsers,
} from "react-icons/lu";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { getStudioCourse, teacher, type Question } from "../data";

export interface Answer {
  text: string;
  pinned: boolean;
}

interface ThreadProps {
  question: Question;
  answer?: Answer;
  peers: Question[];
  onSend: (ids: number[], answer: Answer) => void;
  onBack: () => void;
}

const seconds = (clock: string) => {
  const [m, s] = clock.split(":").map(Number);
  return m * 60 + s;
};

const Bubble = ({
  mine,
  children,
}: {
  mine?: boolean;
  children: React.ReactNode;
}) => (
  <p
    className={`max-w-[56ch] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
      mine
        ? "rounded-br-md bg-primary text-white"
        : "rounded-bl-md bg-bg-grey text-text-primary"
    }`}
  >
    {children}
  </p>
);

const Composer = ({
  question,
  peers,
  onSend,
}: Pick<ThreadProps, "question" | "peers" | "onSend">) => {
  const [text, setText] = useState("");
  const [pinned, setPinned] = useState(peers.length > 0);
  const [everyone, setEveryone] = useState(true);
  const ids = [question.id, ...(everyone ? peers.map((p) => p.id) : [])];
  const send = () => text.trim() && onSend(ids, { text: text.trim(), pinned });
  const box = useRef<HTMLTextAreaElement>(null);
  const add = (snippet: string) => {
    setText((t) => (t ? `${t.trimEnd()} ${snippet} ` : `${snippet} `));
    box.current?.focus();
  };

  return (
    <div className="grid gap-3">
      {peers.length > 0 && (
        <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-primary-light/60 p-3 ring-1 ring-primary/15">
          <input
            type="checkbox"
            checked={everyone}
            onChange={(e) => setEveryone(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          <span className="flex -space-x-2">
            {[question, ...peers].map((q) => (
              <PeepAvatar
                key={q.id}
                seed={q.name}
                size={26}
                className="ring-2 ring-white"
              />
            ))}
          </span>
          <span className="text-sm text-text-primary">
            Send this answer to all {peers.length + 1}
          </span>
        </label>
      )}

      <div className="rounded-2xl bg-white ring-1 ring-border/70 transition focus-within:shadow-[0_0_0_4px_rgba(107,102,222,0.12)] focus-within:ring-primary/60">
        <textarea
          ref={box}
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send();
          }}
          placeholder={`Reply to ${question.name.split(" ")[0]}...`}
          aria-label="Your answer"
          className="block w-full resize-none rounded-2xl bg-transparent px-4 pt-3 text-[15px] leading-relaxed text-text-primary outline-none placeholder:text-text-muted"
        />
        <div className="flex flex-wrap items-center gap-2 px-3 pb-3 pt-1">
          <button
            type="button"
            onClick={() =>
              add(`At ${question.at} in lesson ${question.lesson},`)
            }
            className="flex h-8 items-center gap-1.5 rounded-lg bg-bg-grey px-2.5 text-xs font-medium text-text-secondary transition hover:bg-primary-light hover:text-primary"
          >
            <LuClock size={12} /> {question.at}
          </button>
          <button
            type="button"
            onClick={() =>
              add(`Lesson ${question.lesson + 1} goes deeper on this.`)
            }
            className="flex h-8 items-center gap-1.5 rounded-lg bg-bg-grey px-2.5 text-xs font-medium text-text-secondary transition hover:bg-primary-light hover:text-primary"
          >
            <LuPlay size={12} /> Lesson {question.lesson + 1}
          </button>
          <button
            type="button"
            role="switch"
            aria-checked={pinned}
            onClick={() => setPinned((p) => !p)}
            className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition ${
              pinned
                ? "bg-warning-bg text-warning"
                : "bg-bg-grey text-text-secondary hover:text-text-primary"
            }`}
          >
            <LuPin size={12} /> {pinned ? "Pinned to lesson" : "Pin to lesson"}
          </button>
          <button
            type="button"
            onClick={send}
            disabled={!text.trim()}
            className="ml-auto flex h-9 items-center gap-2 rounded-xl bg-black-primary px-4 text-sm font-semibold text-white transition hover:bg-primary active:scale-[0.98] disabled:opacity-30"
          >
            <LuSend size={14} /> Send
          </button>
        </div>
      </div>
      <p className="text-xs text-text-muted">
        {pinned
          ? `Pinned answers show under lesson ${question.lesson} for every future learner.`
          : "Ctrl or ⌘ Enter to send."}
      </p>
    </div>
  );
};

const Thread = ({ question, answer, peers, onSend, onBack }: ThreadProps) => {
  const course = getStudioCourse(question.courseId)!;
  const mark = seconds(question.at) / seconds(question.length);

  return (
    <div className="flex min-h-full flex-col gap-6 p-5 sm:p-6">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to questions"
          className="flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-lightborder md:hidden"
        >
          <LuArrowLeft />
        </button>
        <PeepAvatar seed={question.name} size={44} />
        <div className="min-w-0">
          <p className="truncate font-semibold text-text-primary">
            {question.name}
          </p>
          <p className="truncate text-xs text-text-muted">
            {question.city}, asked {question.asked.toLowerCase()}
          </p>
        </div>
      </header>

      <Link
        to={`/studio/courses/${course.id}`}
        className="group flex items-center gap-4 rounded-2xl p-2 pr-4 ring-1 ring-lightborder transition hover:ring-primary/30"
      >
        <span className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-primary sm:w-40">
          {course.image && (
            <img
              src={course.image}
              alt=""
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          )}
          <span className="absolute inset-0 bg-black-primary/35" />
          <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary">
            <LuPlay size={13} className="ml-0.5" />
          </span>
          <span className="absolute bottom-1.5 left-1.5 rounded-md bg-black-primary/80 px-1.5 text-[10px] font-semibold tabular-nums text-white">
            {question.at}
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs text-text-muted">
            {course.title}
          </span>
          <span className="block truncate text-sm font-semibold text-text-primary">
            Lesson {question.lesson}, {question.lessonTitle}
          </span>
          <span className="relative mt-3 block h-1 rounded-full bg-bg-grey">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: mark }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 origin-left rounded-full bg-primary/40"
            />
            <motion.span
              initial={{ left: 0 }}
              animate={{ left: `${mark * 100}%` }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-white"
            />
          </span>
          <span className="mt-1.5 flex justify-between text-[10px] tabular-nums text-text-muted">
            <span>Asked at {question.at}</span>
            <span>{question.length}</span>
          </span>
        </span>
      </Link>

      <div className="grid gap-3">
        <Bubble>{question.text}</Bubble>
        {!answer && peers.length > 0 && (
          <div className="rounded-2xl border border-dashed border-border p-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-text-secondary">
              <LuUsers size={13} /> {peers.length} others asked about{" "}
              {question.topic?.toLowerCase()} in this lesson
            </p>
            <ul className="mt-3 grid gap-2.5">
              {peers.map((p) => (
                <li key={p.id} className="flex items-start gap-2.5 text-sm">
                  <PeepAvatar seed={p.name} size={24} />
                  <span className="text-text-secondary">
                    <b className="font-medium text-text-primary">
                      {p.name.split(" ")[0]}:
                    </b>{" "}
                    {p.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <AnimatePresence>
          {answer && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="flex flex-col items-end gap-2"
            >
              <div className="flex items-end gap-2">
                <Bubble mine>{answer.text}</Bubble>
                <img
                  src={teacher.avatar}
                  alt=""
                  className="h-7 w-7 shrink-0 rounded-full object-cover"
                />
              </div>
              <p className="mr-9 flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 font-medium text-success">
                  <LuCheck size={12} /> Answered
                </span>
                {answer.pinned && (
                  <span className="flex items-center gap-1 font-medium text-warning">
                    <LuPin size={12} /> Pinned to lesson {question.lesson}
                  </span>
                )}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!answer && (
        <div className="mt-auto">
          <Composer
            key={question.id}
            question={question}
            peers={peers}
            onSend={onSend}
          />
        </div>
      )}
    </div>
  );
};

export default Thread;
