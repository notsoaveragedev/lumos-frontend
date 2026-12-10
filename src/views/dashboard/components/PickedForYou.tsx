import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight, LuSparkles, LuStar } from "react-icons/lu";
import { ease } from "../../../lib/motion";
import { shopCourses } from "../../lesson/data";

const picks = [
  { id: "n1", why: "Next step after Advanced React Patterns" },
  { id: "n10", why: "Lifts your Database skill, now level 2" },
  { id: "n12", why: "Taken next by 64% of UI Design grads" },
].map((p) => ({ ...p, course: shopCourses.find((c) => c.id === p.id)! }));

const PickedForYou = () => (
  <section>
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-semibold text-text-primary">
        Picked for you
      </h2>
      <Link
        to="/courses"
        className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
      >
        Browse all <LuArrowRight size={12} />
      </Link>
    </div>
    <div className="grid gap-4 sm:grid-cols-3">
      {picks.map(({ id, why, course }, i) => (
        <motion.div
          key={id}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.6, ease: ease.out }}
        >
          <Link
            to={`/courses/${id}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-lightborder transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(107,102,222,0.55)] hover:ring-primary/30"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={course.image}
                alt=""
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-2.5 top-2.5 rounded-lg bg-white/90 px-2 py-1 text-[11px] font-semibold text-text-primary backdrop-blur">
                {course.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="flex items-start gap-1.5 text-[11px] font-medium text-primary">
                <LuSparkles size={12} className="mt-px shrink-0" /> {why}
              </p>
              <p className="mt-2 text-sm font-semibold text-text-primary">
                {course.name}
              </p>
              <p className="mt-0.5 text-xs text-text-muted">
                {course.instructor}, {course.lessons} lessons
              </p>
              <p className="mt-auto flex items-center justify-between pt-3 text-xs">
                <span className="flex items-center gap-1 font-semibold text-text-primary">
                  <LuStar size={12} className="fill-warning text-warning" />{" "}
                  {course.rating}
                  <span className="font-normal text-text-muted">
                    ({course.students.toLocaleString("en-US")})
                  </span>
                </span>
                <span className="text-sm font-semibold tabular-nums text-text-primary">
                  ${course.price}
                </span>
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

export default PickedForYou;
