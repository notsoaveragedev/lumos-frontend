import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const TEXT =
  "Most learning tools scatter your progress across tabs, chats and spreadsheets. Lumos keeps lessons, plans and people in one place, so the next step is always lit.";

const Word = ({
  word,
  progress,
  range,
  highlight,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight: boolean;
}) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className={highlight ? "text-primary" : undefined}>
      {word}{" "}
    </motion.span>
  );
};

/** A statement that lights up word by word as it scrolls through the viewport. */
const Statement = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = TEXT.split(" ");

  return (
    <section id="why" className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-36">
      <p
        ref={ref}
        className="text-[1.75rem] font-semibold leading-[1.25] tracking-[-0.025em] text-black-primary md:text-[2.75rem]"
      >
        {reduce
          ? TEXT
          : words.map((w, i) => (
              <Word
                key={i}
                word={w}
                progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
                highlight={w === "lit."}
              />
            ))}
      </p>
    </section>
  );
};

export default Statement;
