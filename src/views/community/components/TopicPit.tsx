import { useEffect, useRef } from "react";
import Matter from "matter-js";
import { useReducedMotion } from "framer-motion";

interface TopicPitProps {
  topics: { tag: string; count: number }[];
  active: string | null;
  onPick: (tag: string) => void;
}

const COLORS = [
  "bg-primary text-white",
  "bg-black-primary text-white",
  "bg-white text-text-primary ring-1 ring-lightborder",
  "bg-primary-light text-primary",
];

// Bigger pills for busier topics.
const sizeFor = (share: number) =>
  share > 0.7 ? "px-5 py-3 text-base" : share > 0.35 ? "px-4 py-2.5 text-sm" : "px-3.5 py-2 text-xs";

// Topic pills that fall into a box and can be thrown around (Matter.js, MIT).
// Tap a pill to pick it. With reduced motion the pills simply sit in rows.
const TopicPit = ({ topics, active, onPick }: TopicPitProps) => {
  const box = useRef<HTMLDivElement>(null);
  const pills = useRef<HTMLButtonElement[]>([]);
  const downAt = useRef({ x: 0, y: 0 });
  const still = useReducedMotion();
  const max = Math.max(...topics.map((t) => t.count));

  useEffect(() => {
    const el = box.current;
    if (!el || still) return;
    const { Engine, Bodies, Composite, Mouse, MouseConstraint } = Matter;
    const w = el.clientWidth;
    const h = el.clientHeight;
    const engine = Engine.create();

    // Floor and side walls, just outside the box.
    Composite.add(engine.world, [
      Bodies.rectangle(w / 2, h + 30, w * 2, 60, { isStatic: true }),
      Bodies.rectangle(-30, h / 2, 60, h * 4, { isStatic: true }),
      Bodies.rectangle(w + 30, h / 2, 60, h * 4, { isStatic: true }),
    ]);

    // One body per pill, dropped from above in a loose stagger.
    const bodies = pills.current.map((p, i) =>
      Bodies.rectangle(60 + ((i * 131) % Math.max(1, w - 120)), -80 - i * 55, p.offsetWidth, p.offsetHeight, {
        chamfer: { radius: p.offsetHeight / 2 },
        restitution: 0.45,
        friction: 0.2,
        angle: (i % 2 ? 1 : -1) * 0.25,
      }),
    );
    Composite.add(engine.world, bodies);

    // Grab and throw with a mouse. Touch keeps normal scrolling, so pills are tap-only there.
    const mouse = Mouse.create(el);
    Composite.add(engine.world, MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2 } }));
    const handlers = mouse as unknown as Record<string, EventListener>;
    const detach: [string, EventListener][] = [
      ["wheel", handlers.mousewheel],
      ["touchmove", handlers.mousemove],
      ["touchstart", handlers.mousedown],
      ["touchend", handlers.mouseup],
    ];
    detach.forEach(([type, fn]) => el.removeEventListener(type, fn));

    let frame = 0;
    const tick = () => {
      Engine.update(engine, 1000 / 60);
      bodies.forEach((b, i) => {
        const p = pills.current[i];
        p.style.transform = `translate(${b.position.x - p.offsetWidth / 2}px, ${b.position.y - p.offsetHeight / 2}px) rotate(${b.angle}rad)`;
      });
      frame = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      ["mousemove", "mousedown", "mouseup"].forEach((type) => el.removeEventListener(type, handlers[type]));
      Engine.clear(engine);
    };
  }, [still]);

  return (
    <div
      ref={box}
      className={`relative h-64 overflow-hidden rounded-[18px] bg-bg-grey bg-[radial-gradient(rgba(107,102,222,0.16)_1px,transparent_1px)] bg-size-[16px_16px] sm:h-[300px] ${
        still ? "flex flex-wrap content-end gap-2 p-4" : "cursor-grab active:cursor-grabbing"
      }`}
    >
      {topics.map((t, i) => (
        <button
          key={t.tag}
          ref={(node) => {
            if (node) pills.current[i] = node;
          }}
          type="button"
          onPointerDown={(e) => (downAt.current = { x: e.clientX, y: e.clientY })}
          onClick={(e) => {
            // Only a tap picks a topic, not the end of a throw.
            if (Math.hypot(e.clientX - downAt.current.x, e.clientY - downAt.current.y) < 6) onPick(t.tag);
          }}
          style={still ? undefined : { transform: "translateY(-200px)" }}
          className={`${still ? "" : "absolute left-0 top-0"} select-none whitespace-nowrap rounded-full font-semibold shadow-sm ${sizeFor(t.count / max)} ${
            active === t.tag ? "bg-success text-white" : COLORS[i % COLORS.length]
          }`}
        >
          #{t.tag} <span className="ml-1 font-medium opacity-60">{t.count}</span>
        </button>
      ))}
    </div>
  );
};

export default TopicPit;
