import { useEffect, useRef, useState } from "react";
import { animate, motion } from "framer-motion";
import { LuCheck, LuUpload } from "react-icons/lu";
import { ease } from "../../../../lib/motion";
import {
  FIRST_YEAR_LEARNERS,
  MARKET,
  SHARE,
  covers,
  type StepProps,
} from "../draft";
import { FieldBlock, StepHeader } from "./ui";

const thumb = [
  "absolute inset-x-0 -top-2 h-6 w-full cursor-pointer appearance-none bg-transparent outline-none",
  "[&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[5px] [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_4px_14px_rgba(107,102,222,0.5)] [&::-webkit-slider-thumb]:transition-transform active:[&::-webkit-slider-thumb]:scale-110",
  "[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[5px] [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-white",
  "focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-primary/30",
].join(" ");

const pct = (v: number) => ((v - MARKET.min) / (MARKET.max - MARKET.min)) * 100;

const money = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

const Rolling = ({ value }: { value: number }) => {
  const [initial] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(value);

  useEffect(() => {
    const controls = animate(from.current, value, {
      duration: 0.6,
      ease: ease.out,
      onUpdate: (v) => {
        from.current = v;
        if (ref.current) ref.current.textContent = money(v);
      },
    });
    return () => controls.stop();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {money(initial)}
    </span>
  );
};

const LookStep = ({ draft, update, onFocusField }: StepProps) => {
  const inBand = draft.price >= MARKET.low && draft.price <= MARKET.high;
  const custom =
    draft.cover && !covers.includes(draft.cover) ? draft.cover : undefined;

  return (
    <div className="grid gap-9">
      <StepHeader
        title="Make it look worth it"
        text="Covers with one clear subject get clicked most. You can change the price any time without another review."
      />

      <FieldBlock label="Cover image">
        <div
          role="radiogroup"
          aria-label="Cover image"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3"
          onFocus={() => onFocusField("cover")}
          onBlur={() => onFocusField()}
          onPointerEnter={() => onFocusField("cover")}
          onPointerLeave={() => onFocusField()}
        >
          <label className="flex aspect-[16/10] cursor-pointer flex-col items-center justify-center gap-1.5 overflow-hidden rounded-2xl border border-dashed border-primary/40 bg-primary-light/50 text-xs font-semibold text-primary transition hover:bg-primary-light focus-within:ring-2 focus-within:ring-primary/40">
            {custom ? (
              <img
                src={custom}
                alt="Your uploaded cover"
                className="h-full w-full object-cover"
              />
            ) : (
              <>
                <LuUpload size={16} /> Upload your own
                <span className="font-normal text-text-muted">
                  1280 by 720 works best
                </span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) update({ cover: URL.createObjectURL(file) });
              }}
            />
          </label>
          {covers.map((src, i) => {
            const on = draft.cover === src;
            return (
              <motion.button
                key={src}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={`Cover ${i + 1}`}
                whileTap={{ scale: 0.97 }}
                onClick={() => update({ cover: src })}
                className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-bg-grey outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                {on && (
                  <motion.span
                    layoutId="cover-ring"
                    className="absolute inset-0 rounded-2xl ring-[3px] ring-inset ring-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  >
                    <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white shadow">
                      <LuCheck size={13} strokeWidth={3} />
                    </span>
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>
      </FieldBlock>

      <FieldBlock label="Price" htmlFor="price">
        <div
          className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6"
          onFocus={() => onFocusField("price")}
          onBlur={() => onFocusField()}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="text-5xl font-semibold tabular-nums tracking-tight text-text-primary">
              ${draft.price}
            </p>
            <p
              className={`text-xs font-medium ${inBand ? "text-success" : "text-warning"}`}
            >
              {inBand
                ? "Right where most courses like this sell"
                : draft.price < MARKET.low
                  ? "Lower than similar courses. Learners may doubt the depth."
                  : "Higher than similar courses. Strong reviews will matter."}
            </p>
          </div>

          <div className="relative mt-6">
            <div className="relative h-2 rounded-full bg-bg-grey">
              <span
                className="absolute inset-y-0 rounded-full bg-primary-light"
                style={{
                  left: `${pct(MARKET.low)}%`,
                  right: `${100 - pct(MARKET.high)}%`,
                }}
              />
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-primary"
                style={{ width: `${pct(draft.price)}%` }}
              />
            </div>
            <input
              id="price"
              type="range"
              min={MARKET.min}
              max={MARKET.max}
              value={draft.price}
              onChange={(e) => update({ price: Number(e.target.value) })}
              className={thumb}
            />
            <div className="relative mt-2 h-4 text-[11px] tabular-nums text-text-muted">
              <span className="absolute left-0">${MARKET.min}</span>
              <span
                className="absolute -translate-x-1/2 whitespace-nowrap font-medium text-primary"
                style={{ left: `${(pct(MARKET.low) + pct(MARKET.high)) / 2}%` }}
              >
                Most sell for ${MARKET.low} to ${MARKET.high}
              </span>
              <span className="absolute right-0">${MARKET.max}</span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-bg-grey/70 p-4">
              <p className="text-xs text-text-muted">You keep per sale</p>
              <p className="mt-1 text-xl font-semibold text-text-primary">
                <Rolling value={draft.price * SHARE} />
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-black-primary p-4 text-white">
              <span
                aria-hidden
                className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-primary/40 blur-2xl"
              />
              <p className="relative text-xs text-white/60">
                First year, at your usual {FIRST_YEAR_LEARNERS} learners
              </p>
              <p className="relative mt-1 text-xl font-semibold">
                <Rolling value={draft.price * SHARE * FIRST_YEAR_LEARNERS} />
              </p>
            </div>
          </div>
        </div>
      </FieldBlock>
    </div>
  );
};

export default LookStep;
