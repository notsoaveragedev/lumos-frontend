import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuStar } from "react-icons/lu";
import Card from "../../../components/console/Card";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { ease } from "../../../lib/motion";
import { average, distribution, reviews, totalReviews } from "../reviews/data";

const latest = [
  reviews.find((r) => r.rating >= 5)!,
  reviews.find((r) => r.rating <= 2 && !r.reply)!,
];

const Stars = ({ n }: { n: number }) => (
  <span className="flex gap-0.5" aria-label={`${n} of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <LuStar
        key={i}
        size={11}
        className={
          i < n ? "fill-warning text-warning" : "fill-border text-border"
        }
      />
    ))}
  </span>
);

const ReviewsPreview = () => (
  <Card
    title="Latest reviews"
    subtitle={`${totalReviews.toLocaleString("en-US")} reviews across your courses`}
    action={
      <Link
        to="/studio/reviews"
        className="text-xs font-semibold text-primary hover:text-primary-hover"
      >
        Open all
      </Link>
    }
  >
    <div className="flex items-center gap-5">
      <div className="text-center">
        <p className="text-[40px] font-semibold leading-none tracking-tight text-text-primary">
          {average.toFixed(1)}
        </p>
        <div className="mt-2 flex justify-center">
          <Stars n={5} />
        </div>
      </div>
      <ul className="grid flex-1 gap-1.5">
        {distribution.map((d, i) => (
          <li
            key={d.stars}
            className="grid grid-cols-[14px_minmax(0,1fr)_36px] items-center gap-2 text-xs"
          >
            <span className="text-text-muted">{d.stars}</span>
            <span className="h-1.5 overflow-hidden rounded-full">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: ease.out }}
                style={{
                  width: `${Math.max(2, (d.count / distribution[0].count) * 100)}%`,
                  originX: 0,
                }}
                className={`block h-full rounded-full ${d.stars >= 4 ? "bg-warning" : "bg-warning/40"}`}
              />
            </span>
            <span className="text-right tabular-nums text-text-muted">
              {Math.round((d.count / totalReviews) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>

    <ul className="mt-5 grid gap-2.5">
      {latest.map((r) => (
        <li key={r.id} className="flex gap-3 rounded-2xl bg-bg-grey p-3.5">
          <PeepAvatar seed={r.name} size={32} />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-sm">
              <span className="font-medium text-text-primary">{r.name}</span>
              <Stars n={r.rating} />
              <span className="ml-auto shrink-0 text-[11px] text-text-muted">
                {r.date}
              </span>
            </p>
            <p className="mt-1 line-clamp-2 text-sm text-text-secondary">
              {r.text}
            </p>
            {r.rating <= 2 && (
              <Link
                to="/studio/reviews"
                className="mt-2 inline-block rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-primary ring-1 ring-lightborder"
              >
                Reply
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Card>
);

export default ReviewsPreview;
