import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowLeft, LuBookOpen, LuImagePlus, LuPlus, LuSend, LuX } from "react-icons/lu";
import avatarImg from "../../assets/images/avatars/m1.jpg";
import Page from "./components/Page";
import PostCard from "./components/PostCard";
import { KIND_ICONS } from "./components/kindIcons";
import Owl from "../../components/fx/Owl";
import ProgressRing from "../../components/fx/ProgressRing";
import { POST_COURSES, POST_KINDS, type Post, type PostKind } from "./data";
import { myCourses } from "../lesson/data";
import { ease } from "../../lib/motion";

const MAX = 500;
const covers = myCourses.slice(0, 4);

const OWL_TIPS: Record<PostKind, string> = {
  win: "Share one thing that clicked. Short is fine.",
  question: "Say what you tried so far. People help faster that way.",
  resource: "Tell people why it helped, not just the link.",
  poll: "Keep options short. Two to four works best.",
};

const CreatePost = () => {
  const navigate = useNavigate();
  const textRef = useRef<HTMLTextAreaElement>(null);
  const [kind, setKind] = useState<PostKind>("win");
  const [text, setText] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [course, setCourse] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const meta = POST_KINDS.find((k) => k.id === kind)!;
  const filled = options.filter((o) => o.trim());
  const ready = text.trim().length >= 10 && (kind !== "poll" || filled.length >= 2);
  const left = MAX - text.length;

  // Ollie's tip follows what is missing from the draft.
  const tip = !text.trim()
    ? OWL_TIPS[kind]
    : text.trim().length < 10
      ? "Keep going. A sentence or two is perfect."
      : kind === "poll" && filled.length < 2
        ? "Add at least two options to vote on."
        : !course
          ? "Tag a course so classmates can find it."
          : "Looks great. Publish it, or press ⌘ + Enter.";

  const draft: Post = {
    id: "draft",
    author: "Aarav Kapoor",
    avatar: avatarImg,
    role: "Student",
    time: "Just now",
    course,
    topic: POST_COURSES.find((c) => c.course === course)?.topic ?? "Frontend",
    kind,
    text: text || "Your post shows up here as you type.",
    image: image ?? undefined,
    poll: kind === "poll" ? { options, votes: options.map(() => 0) } : undefined,
    likes: 0,
    comments: 0,
    likedBy: [],
  };

  const publish = () => {
    if (!ready) return;
    const poll = kind === "poll" ? { options: filled, votes: filled.map(() => 0) } : undefined;
    navigate("/community", { state: { newPost: { ...draft, id: `p-${Date.now()}`, poll } } });
  };

  // Starters add a sentence opening and put the cursor after it.
  const addStarter = (starter: string) => {
    setText((t) => (t ? `${t.trimEnd()} ${starter}` : starter));
    requestAnimationFrame(() => {
      const el = textRef.current;
      el?.focus();
      el?.setSelectionRange(el.value.length, el.value.length);
    });
  };

  const pickFile = (file?: File) => {
    if (file?.type.startsWith("image/")) setImage(URL.createObjectURL(file));
  };

  return (
    <Page>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-text-secondary ring-1 ring-lightborder transition hover:text-text-primary"
        >
          <LuArrowLeft />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-text-primary">New post</h1>
          <p className="hidden text-sm text-text-secondary sm:block">2,418 learners are online right now.</p>
        </div>
        <button
          type="button"
          onClick={publish}
          disabled={!ready}
          className="flex h-10 shrink-0 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-white transition hover:bg-primary-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-primary/40"
        >
          <LuSend /> Publish
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="min-w-0 space-y-4">
          {/* What kind of post */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {POST_KINDS.map((k) => {
              const Icon = KIND_ICONS[k.id];
              const on = k.id === kind;
              return (
                <button
                  key={k.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setKind(k.id)}
                  className={`group relative flex flex-col items-start rounded-2xl bg-white p-3.5 text-left ring-1 transition ${
                    on ? "ring-primary/40" : "ring-lightborder hover:ring-primary/30"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="post-kind"
                      className="absolute inset-0 rounded-2xl bg-primary-light"
                      transition={{ duration: 0.35, ease: ease.out }}
                    />
                  )}
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                      on ? "bg-primary text-white" : "bg-bg-grey text-text-secondary group-hover:text-primary"
                    }`}
                  >
                    <Icon />
                  </span>
                  <span className="relative mt-3 block text-sm font-semibold text-text-primary">{k.label}</span>
                  <span className="relative mt-0.5 block text-xs text-text-muted">{k.hint}</span>
                </button>
              );
            })}
          </div>

          {/* Editor */}
          <div className="rounded-[22px] bg-white ring-1 ring-lightborder transition focus-within:ring-2 focus-within:ring-primary/30">
            <div className="p-5 pb-4">
              <textarea
                ref={textRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") publish();
                }}
                rows={5}
                maxLength={MAX}
                autoFocus
                aria-label="Post text"
                placeholder={meta.prompt}
                className="w-full resize-none bg-transparent text-base leading-relaxed text-text-primary outline-none placeholder:text-text-muted"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {meta.starters.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => addStarter(s)}
                    className="rounded-lg bg-bg-grey px-2.5 py-1 text-xs text-text-secondary transition-colors hover:bg-primary-light hover:text-primary"
                  >
                    {s.trim()}…
                  </button>
                ))}
              </div>
            </div>

            {/* Poll options */}
            <AnimatePresence initial={false}>
              {kind === "poll" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: ease.out }}
                  className="overflow-hidden"
                >
                  <div className="space-y-2 border-t border-lightborder p-5">
                    {options.map((o, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-4 text-xs text-text-muted tabular-nums">{i + 1}</span>
                        <input
                          value={o}
                          maxLength={40}
                          onChange={(e) => setOptions((all) => all.map((x, j) => (j === i ? e.target.value : x)))}
                          placeholder={`Option ${i + 1}`}
                          className="h-10 min-w-0 flex-1 rounded-xl bg-bg-grey px-3.5 text-sm text-text-primary outline-none placeholder:text-text-muted focus:ring-2 focus:ring-primary/30"
                        />
                        {options.length > 2 && (
                          <button
                            type="button"
                            aria-label={`Remove option ${i + 1}`}
                            onClick={() => setOptions((all) => all.filter((_, j) => j !== i))}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-bg-grey hover:text-error"
                          >
                            <LuX />
                          </button>
                        )}
                      </div>
                    ))}
                    {options.length < 4 && (
                      <button
                        type="button"
                        onClick={() => setOptions((all) => [...all, ""])}
                        className="ml-6 flex items-center gap-1.5 text-sm font-medium text-primary"
                      >
                        <LuPlus /> Add option
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Cover image */}
            <div className="border-t border-lightborder p-5">
              {image ? (
                <div className="relative">
                  <img src={image} alt="Post cover" className="aspect-[16/7] w-full rounded-2xl object-cover" />
                  <button
                    type="button"
                    aria-label="Remove image"
                    onClick={() => setImage(null)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black-primary/70 text-white transition hover:bg-black-primary"
                  >
                    <LuX />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOver(false);
                      pickFile(e.dataTransfer.files[0]);
                    }}
                    className={`flex h-16 flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed text-sm transition-colors ${
                      dragOver ? "border-primary bg-primary-light text-primary" : "border-lightborder text-text-muted hover:border-primary/40"
                    }`}
                  >
                    <LuImagePlus className="text-lg" /> Drop an image or <span className="font-medium text-primary">browse</span>
                    <input type="file" accept="image/*" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-text-muted">or</span>
                    {covers.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={`Use the ${c.name} cover`}
                        onClick={() => setImage(c.image)}
                        className="h-12 w-12 overflow-hidden rounded-xl ring-1 ring-lightborder transition hover:-translate-y-0.5 hover:ring-2 hover:ring-primary"
                      >
                        <img src={c.image} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Course tag and length */}
            <div className="flex items-center gap-3 border-t border-lightborder px-5 py-3">
              <LuBookOpen className="shrink-0 text-text-muted" />
              <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto scrollbar-hide">
                {POST_COURSES.map((c) => (
                  <button
                    key={c.course}
                    type="button"
                    aria-pressed={course === c.course}
                    onClick={() => setCourse((cur) => (cur === c.course ? "" : c.course))}
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      course === c.course ? "bg-primary text-white" : "bg-bg-grey text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {c.course}
                  </button>
                ))}
              </div>
              <ProgressRing
                progress={text.length / MAX}
                size={30}
                stroke={3}
                trackClassName="stroke-lightborder"
                barClassName={left < 50 ? "stroke-warning" : "stroke-primary"}
              >
                {left < 50 && <span className="text-[9px] font-semibold text-warning tabular-nums">{left}</span>}
              </ProgressRing>
            </div>
          </div>
        </div>

        {/* Ollie and the live preview */}
        <aside className="space-y-3 lg:sticky lg:top-0 lg:self-start">
          <div className="flex items-end gap-1">
            <Owl size={80} className="shrink-0" />
            <AnimatePresence mode="wait">
              <motion.p
                key={tip}
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="mb-5 rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm text-text-primary shadow-sm ring-1 ring-lightborder"
              >
                {tip}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="px-1 text-xs font-medium text-text-muted">Preview in the feed</p>
          <motion.div layout transition={{ duration: 0.3, ease: ease.out }}>
            <PostCard post={draft} />
          </motion.div>
        </aside>
      </div>
    </Page>
  );
};

export default CreatePost;
