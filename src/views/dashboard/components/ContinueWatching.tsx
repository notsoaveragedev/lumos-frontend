import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuPlay } from "react-icons/lu";
import f1 from "../../../assets/images/avatars/f1.jpg";
import f2 from "../../../assets/images/avatars/f2.jpg";
import m2 from "../../../assets/images/avatars/m2.jpg";
import m3 from "../../../assets/images/avatars/m3.jpg";
import m4 from "../../../assets/images/avatars/m4.jpg";
import { ease } from "../../../lib/motion";

const courses = [
  { id: "1", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=480&h=300&fit=crop", name: "UI Design Fundamentals", progress: 65, lesson: "Lesson 8 of 12", left: "18 min left", mentor: "Sarah Johnson", avatar: f1 },
  { id: "2", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=480&h=300&fit=crop", name: "Advanced React Patterns", progress: 42, lesson: "Lesson 5 of 14", left: "24 min left", mentor: "Mike Chen", avatar: m2 },
  { id: "3", image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=480&h=300&fit=crop", name: "Node.js Masterclass", progress: 30, lesson: "Lesson 4 of 16", left: "31 min left", mentor: "Alex Rivera", avatar: m3 },
  { id: "4", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=480&h=300&fit=crop", name: "Data Visualization", progress: 80, lesson: "Lesson 9 of 10", left: "9 min left", mentor: "Priya Patel", avatar: f2 },
  { id: "5", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=480&h=300&fit=crop", name: "Machine Learning Basics", progress: 18, lesson: "Lesson 2 of 11", left: "40 min left", mentor: "David Kim", avatar: m4 },
];

const arrowClass =
  "flex h-8 w-8 items-center justify-center rounded-full bg-white text-text-secondary ring-1 ring-lightborder transition hover:text-primary hover:ring-primary/30 active:scale-95";

const ContinueWatching = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scroll = (dir: 1 | -1) => scrollRef.current?.scrollBy({ left: dir * 264, behavior: "smooth" });

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-text-primary">Continue watching</h2>
        <div className="flex gap-2">
          <button type="button" aria-label="Scroll left" onClick={() => scroll(-1)} className={arrowClass}>
            <LuChevronLeft />
          </button>
          <button type="button" aria-label="Scroll right" onClick={() => scroll(1)} className={arrowClass}>
            <LuChevronRight />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="scrollbar-hide -mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-3 pt-1 [mask-image:linear-gradient(to_right,#000_92%,transparent)]"
      >
        {courses.map((course, i) => (
          <motion.button
            type="button"
            key={course.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: ease.out }}
            onClick={() => navigate(`/lesson/watch/${course.id}-1`)}
            className="group w-[248px] shrink-0 snap-start overflow-hidden rounded-2xl bg-white text-left ring-1 ring-lightborder transition-shadow duration-300 hover:shadow-[0_16px_34px_-18px_rgba(107,102,222,.55)]"
          >
            <div className="relative h-[140px] overflow-hidden">
              <img
                src={course.image}
                alt=""
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-primary/80 via-black-primary/10 to-transparent" />
              <span className="absolute left-3 top-3 rounded-md bg-black-primary/45 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                {course.lesson}
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-11 w-11 scale-75 items-center justify-center rounded-full bg-white text-primary opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <LuPlay className="ml-0.5" />
                </span>
              </span>
              <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white">{course.left}</span>
              <span className="absolute bottom-3 right-3 text-[11px] font-semibold text-white tabular-nums">
                {course.progress}%
              </span>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, delay: 0.4 + i * 0.06, ease: ease.out }}
                />
              </div>
            </div>
            <div className="p-4">
              <p className="truncate text-sm font-semibold text-text-primary">{course.name}</p>
              <p className="mt-2 flex items-center gap-2 text-xs text-text-muted">
                <img src={course.avatar} alt="" className="h-5 w-5 rounded-full object-cover" />
                {course.mentor}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
};

export default ContinueWatching;
