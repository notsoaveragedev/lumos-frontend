import { motion } from "framer-motion";
import { LuStar } from "react-icons/lu";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import type { CourseDetail } from "../data";

const Stars = ({ value, size = "text-sm" }: { value: number; size?: string }) => (
  <span className={`flex gap-0.5 ${size}`} aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((s) => (
      <LuStar key={s} className={s <= Math.round(value) ? "fill-warning text-warning" : "text-lightborder"} />
    ))}
  </span>
);

// Rating summary with bars that grow in, then a few written reviews.
const Reviews = ({ detail }: { detail: CourseDetail }) => (
  <section>
    <h2 className="text-lg font-semibold tracking-tight text-text-primary">What learners say</h2>

    <div className="mt-4 grid gap-6 rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:grid-cols-[160px_minmax(0,1fr)] sm:p-6">
      <div className="flex flex-col items-center justify-center text-center">
        <span className="text-5xl font-semibold tracking-tight text-text-primary tabular-nums">{detail.course.rating}</span>
        <Stars value={detail.course.rating} size="mt-2 text-base" />
        <span className="mt-1 text-xs text-text-muted">{detail.reviewCount.toLocaleString()} reviews</span>
      </div>
      <ul className="space-y-2">
        {detail.stars.map((share, i) => (
          <li key={i} className="flex items-center gap-3 text-xs text-text-secondary">
            <span className="w-12 shrink-0 whitespace-nowrap tabular-nums">{5 - i} stars</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-bg-grey">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: share / 100 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="block h-full origin-left rounded-full bg-warning"
              />
            </span>
            <span className="w-9 shrink-0 text-right tabular-nums">{share}%</span>
          </li>
        ))}
      </ul>
    </div>

    <ul className="mt-4 grid gap-4 md:grid-cols-3">
      {detail.reviews.map((r, i) => (
        <motion.li
          key={r.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="flex flex-col rounded-[22px] bg-white p-5 ring-1 ring-lightborder"
        >
          <Stars value={r.stars} />
          <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">{r.text}</p>
          <div className="mt-4 flex items-center gap-2.5">
            <PeepAvatar seed={r.name} size={32} />
            <div>
              <p className="text-xs font-semibold text-text-primary">{r.name}</p>
              <p className="text-[11px] text-text-muted">{r.when}</p>
            </div>
          </div>
        </motion.li>
      ))}
    </ul>
  </section>
);

export default Reviews;
