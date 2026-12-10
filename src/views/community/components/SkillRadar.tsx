import { motion } from "framer-motion";
import { ease } from "../../../lib/motion";

const SKILLS = [
  { label: "Design", now: 0.82, before: 0.7 },
  { label: "CSS", now: 0.9, before: 0.78 },
  { label: "React", now: 0.7, before: 0.52 },
  { label: "Node", now: 0.38, before: 0.3 },
  { label: "Data", now: 0.45, before: 0.42 },
  { label: "Writing", now: 0.66, before: 0.5 },
];

const SIZE = 280;
const C = SIZE / 2;
const R = 92;

// Point on the chart for skill i at a share (0 to 1) of the radius.
const at = (i: number, share: number) => {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / SKILLS.length;
  return [C + Math.cos(angle) * R * share, C + Math.sin(angle) * R * share];
};
const shape = (values: number[]) => values.map((v, i) => at(i, v).join(",")).join(" ");

// Six skills now (filled) against last month (dashed).
const SkillRadar = () => (
  <div>
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto w-full max-w-[280px]" role="img" aria-label="Skill chart">
      {[0.25, 0.5, 0.75, 1].map((ring) => (
        <polygon key={ring} points={shape(SKILLS.map(() => ring))} className="fill-none stroke-lightborder" />
      ))}
      {SKILLS.map((_, i) => {
        const [x, y] = at(i, 1);
        return <line key={i} x1={C} y1={C} x2={x} y2={y} className="stroke-lightborder" />;
      })}

      <polygon points={shape(SKILLS.map((s) => s.before))} className="fill-none stroke-text-muted" strokeDasharray="4 4" />
      <motion.polygon
        points={shape(SKILLS.map((s) => s.now))}
        initial={{ opacity: 0, scale: 0.2 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: ease.out }}
        className="fill-primary/20 stroke-primary"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {SKILLS.map((s, i) => {
        const [px, py] = at(i, s.now);
        const [lx, ly] = at(i, 1.22);
        return (
          <g key={s.label}>
            <circle cx={px} cy={py} r={3.5} className="fill-primary stroke-white" strokeWidth={2} />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="fill-text-secondary text-[11px] font-medium">
              {s.label}
              <tspan className="fill-primary"> {Math.round(s.now * 100)}</tspan>
            </text>
          </g>
        );
      })}
    </svg>
    <div className="mt-1 flex justify-center gap-4 text-[11px] text-text-muted">
      <span className="flex items-center gap-1.5">
        <span className="h-2 w-3 rounded-sm bg-primary/40 ring-1 ring-primary" /> Now
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-3 border-t border-dashed border-text-muted" /> Last month
      </span>
    </div>
  </div>
);

export default SkillRadar;
