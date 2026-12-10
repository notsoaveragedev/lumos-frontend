import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCheck,
  LuCloud,
  LuLoader,
  LuSend,
} from "react-icons/lu";
import { ease } from "../../../lib/motion";
import StepRail from "./StepRail";
import LivePreview from "./LivePreview";
import Submitted from "./Submitted";
import IdeaStep from "./steps/IdeaStep";
import AudienceStep from "./steps/AudienceStep";
import CurriculumStep from "./steps/CurriculumStep";
import LookStep from "./steps/LookStep";
import VideosStep from "./steps/VideosStep";
import { useUploads } from "./useUploads";
import ReviewStep from "./steps/ReviewStep";
import {
  allLessons,
  emptyDraft,
  readiness,
  steps,
  videoCount,
  type Draft,
  type DraftLesson,
  type DraftModule,
  type Field,
} from "./draft";

const STORAGE_KEY = "lumos-studio-draft";

const load = (): { draft: Draft; step: number } => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "");
    const draft = { ...emptyDraft, ...saved.draft };
    if (draft.cover?.startsWith("blob:")) draft.cover = undefined;
    draft.modules = draft.modules.map((m: DraftModule) => ({
      ...m,
      lessons: m.lessons.map((l: DraftLesson) => ({
        ...l,
        preview: l.preview ?? false,
        resources: l.resources ?? [],
        error: undefined,
        video: l.video?.progress === 1 ? l.video : undefined,
      })),
    }));
    return { draft, step: saved.step ?? 0 };
  } catch {
    return { draft: emptyDraft, step: 0 };
  }
};

const stepDone = (draft: Draft) => {
  const checks = readiness(draft);
  const lessons = allLessons(draft).length;
  return [
    checks[0].ok && checks[1].ok,
    checks[2].ok,
    checks[3].ok,
    lessons > 0 && videoCount(draft) === lessons,
    checks[4].ok,
    checks.every((c) => c.ok),
  ];
};

const SaveState = ({ saving }: { saving: boolean }) => (
  <AnimatePresence mode="wait" initial={false}>
    <motion.span
      key={saving ? "saving" : "saved"}
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.15 }}
      className="flex items-center gap-1.5 text-xs text-text-muted"
    >
      {saving ? (
        <LuLoader className="animate-spin" size={13} />
      ) : (
        <LuCloud size={13} />
      )}
      {saving ? "Saving" : "Draft saved"}
    </motion.span>
  </AnimatePresence>
);

const NewCourse = () => {
  const [initial] = useState(load);
  const [draft, setDraft] = useState(initial.draft);
  const [step, setStep] = useState(initial.step);
  const [direction, setDirection] = useState(1);
  const [field, setField] = useState<Field>();
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const uploads = useUploads(setDraft);

  const done = stepDone(draft);
  const ready = done[5];
  const last = step === steps.length - 1;

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ draft, step }));
      setSaving(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [draft, step]);

  const update = (patch: Partial<Draft>) => {
    setSaving(true);
    setDraft((d) => ({ ...d, ...patch }));
  };

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(Math.max(0, Math.min(steps.length - 1, next)));
    setField(undefined);
    document.querySelector("main")?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSubmitted(true);
  };

  const restart = () => {
    setDraft(emptyDraft);
    setStep(0);
    setSubmitted(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || !(e.metaKey || e.ctrlKey) || submitted) return;
      e.preventDefault();
      if (!last) goTo(step + 1);
      else if (ready) submit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const stepProps = { draft, update, onFocusField: setField };
  const preview = <LivePreview draft={draft} field={field} />;
  const body =
    step === 0 ? (
      <IdeaStep {...stepProps} />
    ) : step === 1 ? (
      <AudienceStep {...stepProps} />
    ) : step === 2 ? (
      <CurriculumStep {...stepProps} />
    ) : step === 3 ? (
      <VideosStep {...stepProps} uploads={uploads} goTo={goTo} />
    ) : step === 4 ? (
      <LookStep {...stepProps} />
    ) : (
      <ReviewStep draft={draft} goTo={goTo} preview={preview} />
    );

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-[1240px] p-4 pb-28 sm:p-6 sm:pb-28">
        {submitted ? (
          <Submitted draft={draft} onRestart={restart} />
        ) : (
          <>
            <header className="mb-8 flex items-center justify-between gap-4">
              <div>
                <Link
                  to="/studio/courses"
                  className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-text-muted transition hover:text-primary"
                >
                  <LuArrowLeft size={13} /> Courses
                </Link>
                <h1 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                  {draft.title.trim() || "A new course"}
                </h1>
              </div>
              <SaveState saving={saving} />
            </header>

            <StepRail current={step} done={done} onSelect={goTo} />

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-14">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: d * 28 }),
                    center: { opacity: 1, x: 0 },
                    exit: (d: number) => ({ opacity: 0, x: d * -28 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: ease.out }}
                >
                  {body}
                </motion.div>
              </AnimatePresence>

              <aside className="hidden lg:block">
                <div className="sticky top-6">{preview}</div>
              </aside>
            </div>
          </>
        )}
      </div>

      {!submitted && (
        <div className="pointer-events-none sticky bottom-0 z-20 -mt-20 px-4 pb-4 sm:px-6">
          <div className="pointer-events-auto mx-auto flex max-w-[1240px] items-center justify-between gap-3 rounded-2xl bg-white/85 p-2.5 ring-1 ring-lightborder shadow-[0_20px_50px_-20px_rgba(107,102,222,0.45)] backdrop-blur-md">
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              disabled={step === 0}
              className="flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-text-secondary transition hover:bg-bg-grey hover:text-text-primary disabled:opacity-0"
            >
              <LuArrowLeft size={15} /> Back
            </button>

            <p className="hidden text-xs text-text-muted sm:block">
              Step {step + 1} of {steps.length}
              <span className="ml-3 rounded-md bg-bg-grey px-1.5 py-0.5 font-mono text-[10px]">
                Ctrl or ⌘ Enter
              </span>
            </p>

            {last ? (
              <motion.button
                type="button"
                onClick={submit}
                disabled={!ready}
                whileTap={{ scale: 0.97 }}
                className="flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(107,102,222,0.9)] transition hover:bg-primary-hover disabled:bg-bg-grey disabled:text-text-muted disabled:shadow-none"
              >
                <LuSend size={15} /> Send for review
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={() => goTo(step + 1)}
                whileTap={{ scale: 0.97 }}
                className="flex h-11 items-center gap-2 rounded-xl bg-black-primary px-5 text-sm font-semibold text-white transition hover:bg-primary"
              >
                {done[step] && <LuCheck size={15} />}
                {steps[step + 1].label}
                <LuArrowRight size={15} />
              </motion.button>
            )}
          </div>
        </div>
      )}
    </MotionConfig>
  );
};

export default NewCourse;
