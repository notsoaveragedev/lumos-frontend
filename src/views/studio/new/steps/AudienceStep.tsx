import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCornerDownLeft, LuPlus, LuX } from "react-icons/lu";
import { levels, outcomeIdeas, type StepProps } from "../draft";
import { FieldBlock, StepHeader, input } from "./ui";

const MAX_OUTCOMES = 6;

const AudienceStep = ({ draft, update, onFocusField }: StepProps) => {
  const [text, setText] = useState("");
  const full = draft.outcomes.length >= MAX_OUTCOMES;
  const ideas = (outcomeIdeas[draft.category] ?? outcomeIdeas.Design).filter(
    (o) => !draft.outcomes.includes(o),
  );

  const add = (value: string) => {
    const v = value.trim();
    if (!v || full || draft.outcomes.includes(v)) return;
    update({ outcomes: [...draft.outcomes, v] });
    setText("");
  };
  const remove = (value: string) =>
    update({ outcomes: draft.outcomes.filter((o) => o !== value) });

  return (
    <div className="grid gap-8">
      <StepHeader
        title="Who is this for?"
        text="Setting the level honestly is the best way to avoid refunds. Outcomes are the first thing learners read after the title."
      />

      <FieldBlock label="Level">
        <div
          role="radiogroup"
          aria-label="Level"
          className="grid gap-3 sm:grid-cols-3"
          onFocus={() => onFocusField("meta")}
          onBlur={() => onFocusField()}
        >
          {levels.map((l, li) => {
            const on = draft.level === l.id;
            return (
              <button
                key={l.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => update({ level: l.id })}
                className={`relative rounded-2xl p-4 text-left transition ${on ? "" : "bg-white ring-1 ring-lightborder hover:ring-primary/30"}`}
              >
                {on && (
                  <motion.span
                    layoutId="level-card"
                    className="absolute inset-0 rounded-2xl bg-primary-light ring-2 ring-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative block">
                  <span aria-hidden className="flex h-4 items-end gap-0.5">
                    {[0, 1, 2].map((b) => (
                      <span
                        key={b}
                        className={`w-1 rounded-full transition-colors ${b <= li ? (on ? "bg-primary" : "bg-text-muted") : "bg-lightborder"}`}
                        style={{ height: 6 + b * 5 }}
                      />
                    ))}
                  </span>
                  <span className="mt-3 block text-sm font-semibold text-text-primary">
                    {l.id}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-text-secondary">
                    {l.text}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </FieldBlock>

      <FieldBlock
        label="By the end, learners can"
        htmlFor="outcome"
        aside={
          <span className="text-xs tabular-nums text-text-muted">
            {draft.outcomes.length} of {MAX_OUTCOMES}
          </span>
        }
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            add(text);
          }}
          className="relative"
        >
          <input
            id="outcome"
            value={text}
            disabled={full}
            placeholder={
              full
                ? "That is plenty. Remove one to add another."
                : "Plan a usability test with five people"
            }
            onFocus={() => onFocusField("outcomes")}
            onBlur={() => onFocusField()}
            onChange={(e) => setText(e.target.value)}
            className={`${input} h-12 pr-24 disabled:bg-bg-grey`}
          />
          <button
            type="submit"
            disabled={!text.trim() || full}
            className="absolute right-2 top-2 flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white transition hover:bg-primary-hover disabled:bg-bg-grey disabled:text-text-muted"
          >
            Add <LuCornerDownLeft size={12} />
          </button>
        </form>

        <ol className="grid gap-2">
          <AnimatePresence initial={false}>
            {draft.outcomes.map((o, i) => (
              <motion.li
                key={o}
                layout
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 16, transition: { duration: 0.15 } }}
                className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-lightborder"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light text-[11px] font-semibold text-primary">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1 text-sm text-text-primary">
                  {o}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${o}`}
                  onClick={() => remove(o)}
                  className="rounded-lg p-1.5 text-text-muted transition hover:bg-error-bg hover:text-error"
                >
                  <LuX size={14} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>

        {ideas.length > 0 && !full && (
          <div className="mt-1">
            <p className="mb-2 text-xs text-text-muted">
              Other {draft.category.toLowerCase()} teachers often promise
            </p>
            <div className="flex flex-wrap gap-2">
              {ideas.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => add(o)}
                  className="flex items-center gap-1.5 rounded-full border border-dashed border-primary/30 px-3 py-1.5 text-xs text-text-secondary transition hover:border-primary hover:bg-primary-light hover:text-primary"
                >
                  <LuPlus size={12} /> {o}
                </button>
              ))}
            </div>
          </div>
        )}
      </FieldBlock>
    </div>
  );
};

export default AudienceStep;
