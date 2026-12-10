import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Matter from "matter-js";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { LuArrowLeft, LuClapperboard, LuRotateCcw } from "react-icons/lu";
import Logo from "../../components/Logo";
import LumenRays from "../../components/fx/LumenRays";
import Owl from "../../components/fx/Owl";
import RotatingText from "../../components/fx/RotatingText";
import { courses } from "./data";

const scenes = courses
  .filter((c) => c.status === "live" && c.image)
  .slice(0, 5);

const digits = [
  { glyph: "4", className: "bg-white text-black-primary" },
  { glyph: "0", className: "bg-primary text-white" },
  { glyph: "4", className: "bg-white text-black-primary" },
];

const lines = [
  "The page you wanted is on the cutting room floor.",
  "Our editor swears it was here a minute ago.",
  "Throw the pieces around while you decide.",
];

const Clapper = ({ take }: { take: number }) => (
  <div className="w-60 select-none" aria-hidden>
    <motion.div
      key={take}
      initial={{ rotate: -28 }}
      animate={{ rotate: 0 }}
      transition={{ type: "spring", stiffness: 700, damping: 18, delay: 0.25 }}
      className="h-8 origin-bottom-left rounded-t-md bg-[repeating-linear-gradient(-55deg,#fff_0_16px,#141414_16px_32px)] ring-2 ring-white"
    />
    <div className="mt-1 rounded-b-xl bg-[#26252f] p-4 font-mono text-[11px] uppercase tracking-wider text-white/70 ring-2 ring-white">
      <p className="border-b border-white/15 pb-2">Lumos Studio</p>
      <div className="grid grid-cols-2 gap-3 pt-2">
        <p>
          Scene
          <span className="block text-2xl font-semibold text-white">404</span>
        </p>
        <p>
          Take
          <motion.span
            key={take}
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="block text-2xl font-semibold text-primary-light"
          >
            {take}
          </motion.span>
        </p>
      </div>
    </div>
  </div>
);

const CuttingFloor = ({ take }: { take: number }) => {
  const box = useRef<HTMLDivElement>(null);
  const pieces = useRef<HTMLElement[]>([]);
  const downAt = useRef({ x: 0, y: 0 });
  const navigate = useNavigate();
  const still = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || still) return;
    const { Engine, Bodies, Composite, Mouse, MouseConstraint } = Matter;
    const w = el.clientWidth;
    const h = el.clientHeight;
    const engine = Engine.create();

    Composite.add(engine.world, [
      Bodies.rectangle(w / 2, h + 30, w * 2, 60, { isStatic: true }),
      Bodies.rectangle(-30, h / 2, 60, h * 4, { isStatic: true }),
      Bodies.rectangle(w + 30, h / 2, 60, h * 4, { isStatic: true }),
    ]);

    const bodies = pieces.current.map((p, i) =>
      Bodies.rectangle(
        p.offsetWidth / 2 + ((i * 173) % Math.max(1, w - p.offsetWidth)),
        -p.offsetHeight - i * 70,
        p.offsetWidth,
        p.offsetHeight,
        {
          chamfer: { radius: 14 },
          restitution: 0.35,
          friction: 0.3,
          angle: (i % 2 ? 1 : -1) * (0.15 + (i % 3) * 0.1),
        },
      ),
    );
    Composite.add(engine.world, bodies);

    const mouse = Mouse.create(el);
    Composite.add(
      engine.world,
      MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2 } }),
    );
    const handlers = mouse as unknown as Record<string, EventListener>;
    (
      [
        ["wheel", handlers.mousewheel],
        ["touchmove", handlers.mousemove],
        ["touchstart", handlers.mousedown],
        ["touchend", handlers.mouseup],
      ] as const
    ).forEach(([type, fn]) => el.removeEventListener(type, fn));

    let frame = 0;
    const tick = () => {
      Engine.update(engine, 1000 / 60);
      bodies.forEach((b, i) => {
        const p = pieces.current[i];
        p.style.transform = `translate(${b.position.x - p.offsetWidth / 2}px, ${b.position.y - p.offsetHeight / 2}px) rotate(${b.angle}rad)`;
      });
      frame = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      ["mousemove", "mousedown", "mouseup"].forEach((type) =>
        el.removeEventListener(type, handlers[type]),
      );
      Engine.clear(engine);
    };
  }, [still, take]);

  const place = (i: number) => (node: HTMLElement | null) => {
    if (node) pieces.current[i] = node;
  };
  const piece = still ? "relative" : "absolute left-0 top-0";
  const hidden = still ? undefined : { transform: "translateY(-400px)" };

  return (
    <div
      ref={box}
      className={`relative h-96 overflow-hidden rounded-[22px] bg-white/[0.04] ring-1 ring-white/10 sm:h-[min(64dvh,560px)] ${
        still
          ? "flex flex-wrap content-end gap-3 p-4"
          : "cursor-grab active:cursor-grabbing"
      }`}
    >
      {digits.map((d, i) => (
        <span
          key={`digit-${i}`}
          ref={place(i)}
          style={hidden}
          className={`${piece} flex h-24 w-20 select-none items-center justify-center rounded-[20px] text-6xl font-semibold tracking-tighter shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] sm:h-32 sm:w-24 sm:text-8xl ${d.className}`}
        >
          {d.glyph}
        </span>
      ))}
      {scenes.map((c, i) => (
        <button
          key={c.id}
          ref={place(digits.length + i)}
          type="button"
          style={hidden}
          onPointerDown={(e) =>
            (downAt.current = { x: e.clientX, y: e.clientY })
          }
          onClick={(e) => {
            const moved = Math.hypot(
              e.clientX - downAt.current.x,
              e.clientY - downAt.current.y,
            );
            if (moved < 6) navigate(`/studio/courses/${c.id}`);
          }}
          className={`${piece} w-32 select-none overflow-hidden rounded-2xl bg-white text-left shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] sm:w-40`}
        >
          <img
            src={c.image}
            alt=""
            draggable={false}
            className="pointer-events-none aspect-[16/9] w-full object-cover"
          />
          <span className="block truncate px-3 py-2 text-xs font-semibold text-text-primary">
            {c.title}
          </span>
        </button>
      ))}
    </div>
  );
};

const NotFound = () => {
  const [take, setTake] = useState(1);
  const reshoot = () => setTake((t) => t + 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea");
      if (e.key.toLowerCase() === "r" && !typing && !e.metaKey && !e.ctrlKey)
        setTake((t) => t + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-black-primary text-white">
        <LumenRays
          tone="light"
          spread={56}
          intensity={0.8}
          className="-z-10 left-[55%] top-0 h-full w-[70%] -translate-x-1/2"
        />
        <span
          aria-hidden
          className="absolute -bottom-32 left-1/3 -z-10 h-72 w-[60%] rounded-full bg-primary/30 blur-3xl"
        />

        <header className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link
            to="/studio"
            className="flex items-center gap-2"
            aria-label="Lumos Studio"
          >
            <Logo tone="light" />
            <span className="mt-1 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-white/70">
              Studio
            </span>
          </Link>
          <Link
            to="/dashboard"
            className="text-sm font-medium text-white/60 transition hover:text-white"
          >
            Learner view
          </Link>
        </header>

        <div className="mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-10 px-5 pb-8 pt-6 sm:px-8 lg:pt-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pb-12">
          <div>
            <div className="flex items-end gap-4">
              <motion.div
                initial={{ opacity: 0, y: -30, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ type: "spring", stiffness: 160, damping: 14 }}
              >
                <Clapper take={take} />
              </motion.div>
              <Owl size={76} className="hidden sm:block" />
            </div>

            <h1 className="mt-8 text-3xl font-semibold leading-[1.1] tracking-tight [text-wrap:balance] sm:text-[42px]">
              This scene didn't make the final cut.
            </h1>
            <RotatingText
              items={lines}
              interval={4.5}
              className="mt-3 min-h-12 max-w-md text-sm leading-relaxed text-white/70 sm:text-base"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/studio"
                className="flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-black-primary transition hover:bg-primary-light active:scale-[0.98]"
              >
                <LuClapperboard size={15} /> Back to the studio
              </Link>
              <button
                type="button"
                onClick={reshoot}
                className="flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10 active:scale-[0.98]"
              >
                <LuRotateCcw size={15} /> Reshoot
              </button>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-white/60 transition hover:text-white"
              >
                <LuArrowLeft size={15} /> Go back
              </button>
            </div>
            <p className="mt-5 hidden text-xs text-white/40 sm:block">
              Press R to reshoot. Tap a course on the floor to open it.
            </p>
          </div>

          <CuttingFloor take={take} />
        </div>
      </main>
    </MotionConfig>
  );
};

export default NotFound;
