import { AnimatePresence, motion } from "framer-motion";
import Tilt from "../../../components/fx/Tilt";
import LumenRays from "../../../components/fx/LumenRays";
import { BRAND_NAMES, cardLength, digits, type Brand } from "../card";

interface CardPreviewProps {
  number: string;
  name: string;
  expiry: string;
  cvc: string;
  brand: Brand;
  flipped: boolean;
}

// The card number with bullets for the digits still to come. Each new digit drops into place.
const NumberLine = ({ number, brand }: { number: string; brand: Brand }) => {
  const typed = digits(number);
  const groups = brand === "amex" ? [4, 6, 5] : [4, 4, 4, 4];
  let i = 0;

  return (
    <div className="flex gap-3 font-mono text-[17px] tracking-[0.12em] sm:text-xl">
      {groups.map((size, g) => (
        <span key={g} className="flex">
          {Array.from({ length: size }, () => {
            const index = i++;
            const ch = typed[index];
            return (
              <span key={index} className="relative inline-block w-[0.68em] overflow-hidden text-center">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={ch ?? "dot"}
                    initial={{ y: -14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 14, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className={`inline-block ${ch ? "text-white" : "text-white/35"}`}
                  >
                    {ch ?? "•"}
                  </motion.span>
                </AnimatePresence>
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
};

// A dark Lumos card that fills in as you type and flips over for the security code.
const CardPreview = ({ number, name, expiry, cvc, brand, flipped }: CardPreviewProps) => {
  const complete = digits(number).length === cardLength(brand);

  return (
    <Tilt max={10} className="mx-auto w-full max-w-[360px] perspective-distant">
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
        className="relative aspect-[1.586] w-full transform-3d"
      >
        {/* Front */}
        <div className="absolute inset-0 isolate flex flex-col overflow-hidden rounded-[20px] bg-black-primary p-5 text-white shadow-[0_30px_60px_-25px_rgba(107,102,222,0.75)] backface-hidden">
          <LumenRays tone="light" className="-z-10 right-0 top-0 h-full w-3/4" intensity={0.55} />
          <span className="absolute -bottom-24 -left-14 -z-10 h-56 w-56 rounded-full bg-primary/70 blur-3xl" />

          <div className="flex items-start justify-between">
            <span className="text-sm font-semibold">Lumos</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={brand}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="text-sm font-bold italic tracking-wide"
              >
                {BRAND_NAMES[brand]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Chip */}
          <span className="mt-4 grid h-8 w-11 grid-cols-3 gap-px overflow-hidden rounded-md bg-linear-to-br from-primary-light to-primary/60 p-[3px] opacity-90">
            {Array.from({ length: 6 }, (_, k) => (
              <span key={k} className="rounded-[2px] bg-black-primary/15" />
            ))}
          </span>

          <div className="mt-auto">
            <NumberLine number={number} brand={brand} />
            <div className="mt-3 flex items-end justify-between gap-4 text-[10px] uppercase tracking-wider text-white/50">
              <div className="min-w-0">
                Card holder
                <p className="truncate text-sm normal-case tracking-normal text-white">{name || "Your name"}</p>
              </div>
              <div className="shrink-0 text-right">
                Expires
                <p className="font-mono text-sm tracking-normal text-white">{expiry || "MM/YY"}</p>
              </div>
            </div>
          </div>

          {/* A sheen passes over once the number is complete */}
          {complete && (
            <motion.span
              initial={{ x: "-120%" }}
              animate={{ x: "120%" }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.25)_50%,transparent_65%)]"
            />
          )}
        </div>

        {/* Back */}
        <div className="absolute inset-0 flex rotate-y-180 flex-col overflow-hidden rounded-[20px] bg-black-primary text-white backface-hidden">
          <span className="mt-6 h-10 w-full bg-white/10" />
          <div className="mx-5 mt-5 flex items-center gap-3">
            <span className="h-9 flex-1 rounded-md bg-[repeating-linear-gradient(-45deg,#f6f7fb,#f6f7fb_6px,#ebebfb_6px,#ebebfb_12px)]" />
            <span className="flex h-9 w-16 items-center justify-center rounded-md bg-white font-mono text-sm tracking-widest text-black-primary">
              {cvc || "•••"}
            </span>
          </div>
          <p className="mx-5 mt-auto mb-5 text-[10px] text-white/45">The 3 or 4 digits on the back. We never store them.</p>
        </div>
      </motion.div>
    </Tilt>
  );
};

export default CardPreview;
