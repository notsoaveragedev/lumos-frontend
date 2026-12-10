import { motion } from "framer-motion";
import { categories, titleChecks, type StepProps } from "../draft";
import { Counter, FieldBlock, Hint, StepHeader, input } from "./ui";

const IdeaStep = ({ draft, update, onFocusField }: StepProps) => {
  const checks = titleChecks(draft.title);
  const over = draft.title.length > 60;

  return (
    <div className="grid gap-7">
      <StepHeader
        title="What are you teaching?"
        text="Learners decide in a few seconds. A plain title and one honest promise beat a clever tagline every time."
      />

      <FieldBlock
        label="Course title"
        htmlFor="title"
        aside={<Counter value={draft.title.length} max={60} />}
      >
        <div className="relative">
          <input
            id="title"
            value={draft.title}
            maxLength={80}
            autoFocus
            autoComplete="off"
            placeholder="Typography for Product Designers"
            onFocus={() => onFocusField("title")}
            onBlur={() => onFocusField()}
            onChange={(e) => update({ title: e.target.value })}
            className="peer h-14 w-full bg-transparent text-xl font-semibold tracking-tight text-text-primary outline-none placeholder:font-medium placeholder:text-text-muted/50 focus-visible:outline-none sm:text-[28px]"
          />
          <span className="absolute inset-x-0 bottom-0 h-px bg-border" />
          <motion.span
            className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full ${over ? "bg-error" : "bg-primary"}`}
            initial={false}
            animate={{ scaleX: Math.min(draft.title.length / 60, 1) }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          />
          <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-primary/30 transition-transform duration-500 peer-focus:scale-x-100" />
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          {checks.map((c) => (
            <Hint key={c.label} ok={c.ok}>
              {c.label}
            </Hint>
          ))}
        </ul>
      </FieldBlock>

      <FieldBlock
        label="The promise"
        htmlFor="promise"
        aside={<Counter value={draft.promise.length} max={140} />}
        help={
          <p className="text-xs text-text-muted">
            Finish the sentence: by the end, learners can...
          </p>
        }
      >
        <textarea
          id="promise"
          rows={3}
          value={draft.promise}
          maxLength={180}
          placeholder="Choose, pair and size type so every screen reads clearly, without guessing."
          onFocus={() => onFocusField("promise")}
          onBlur={() => onFocusField()}
          onChange={(e) => update({ promise: e.target.value })}
          className={`${input} resize-none py-3 leading-relaxed`}
        />
      </FieldBlock>

      <FieldBlock label="Category">
        <div
          role="radiogroup"
          aria-label="Category"
          className="flex flex-wrap gap-2"
          onFocus={() => onFocusField("meta")}
          onBlur={() => onFocusField()}
        >
          {categories.map((c) => {
            const on = draft.category === c;
            return (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => update({ category: c })}
                className={`relative h-10 rounded-xl px-4 text-sm font-medium transition-colors ${
                  on
                    ? "text-white"
                    : "bg-white text-text-secondary ring-1 ring-lightborder hover:text-primary"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="category-pill"
                    className="absolute inset-0 rounded-xl bg-black-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            );
          })}
        </div>
      </FieldBlock>
    </div>
  );
};

export default IdeaStep;
