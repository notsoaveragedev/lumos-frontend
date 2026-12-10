import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { LuBookOpen, LuCheck, LuClock, LuSearch, LuShoppingCart, LuStar } from "react-icons/lu";
import GlowCard from "../../../components/fx/GlowCard";
import Tilt from "../../../components/fx/Tilt";
import RotatingText from "../../../components/fx/RotatingText";
import { useCart } from "../../../context/useCart";
import { ease } from "../../../lib/motion";
import { CATEGORIES, type Category, type ShopCourse } from "../data";

const SORTS = ["Popular", "Top rated", "Newest"] as const;
type Sort = (typeof SORTS)[number];

const sorters: Record<Sort, (a: ShopCourse, b: ShopCourse) => number> = {
  Popular: (a, b) => b.students - a.students,
  "Top rated": (a, b) => b.rating - a.rating,
  Newest: (a, b) => Number(!!b.isNew) - Number(!!a.isNew),
};

// Icon button that widens into "Add to cart" when the card is hovered.
const AddToCart = ({ course }: { course: ShopCourse }) => {
  const { state, dispatch } = useCart();
  const inCart = state.items.some((i) => i.id === course.id);

  const add = () =>
    dispatch({
      type: "ADD_TO_CART",
      payload: { id: course.id, name: course.name, image: course.image, instructor: course.instructor, price: course.price, duration: course.duration },
    });

  if (inCart) {
    return (
      <motion.span
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5, duration: 0.5 }}
        className="flex h-10 items-center gap-1.5 rounded-xl bg-success-bg px-3 text-xs font-semibold text-success"
      >
        <LuCheck /> In cart
      </motion.span>
    );
  }

  return (
    <button
      type="button"
      onClick={add}
      aria-label={`Add ${course.name} to cart`}
      className="flex h-10 w-10 items-center gap-2 overflow-hidden whitespace-nowrap rounded-xl bg-primary px-3 text-xs font-semibold text-white shadow-[0_8px_18px_-10px_rgba(107,102,222,.9)] transition-all duration-300 hover:bg-primary-hover active:scale-95 group-hover:w-[122px]"
    >
      <LuShoppingCart className="shrink-0 text-sm" />
      <span className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">Add to cart</span>
    </button>
  );
};

const initials = (name: string) => name.split(" ").map((p) => p[0]).join("").slice(0, 2);

const ShopCard = ({ course }: { course: ShopCourse }) => (
  <Tilt className="h-full">
    <GlowCard radius={22} className="h-full" innerClassName="flex flex-col p-2">
      <Link to={`/courses/${course.id}`} aria-label={`View ${course.name}`} className="relative block h-44 overflow-hidden rounded-[15px]">
        <img src={course.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black-primary/70 via-transparent to-black-primary/20" />

        <span className="absolute left-2.5 top-2.5 rounded-lg border border-white/15 bg-black-primary/35 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-md">
          {course.category}
        </span>
        {course.isNew && (
          <span className="absolute right-2.5 top-2.5 rounded-lg bg-primary px-2 py-1 text-[10px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(107,102,222,.9)]">
            New
          </span>
        )}

        <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[11px] text-white">
          <span className="flex items-center gap-1 font-semibold">
            <LuStar className="fill-warning text-warning" /> {course.rating}
            <span className="font-normal text-white/70">· {course.students.toLocaleString()} learners</span>
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 px-2.5 pb-2.5 pt-4">
        <div>
          <Link to={`/courses/${course.id}`} className="line-clamp-1 text-[15px] font-semibold tracking-[-0.01em] text-text-primary hover:text-primary">
            {course.name}
          </Link>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-text-muted">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-light text-[8px] font-bold text-primary">
              {initials(course.instructor)}
            </span>
            {course.instructor}
          </p>
        </div>

        <div className="flex gap-1.5 text-[11px] text-text-secondary">
          <span className="flex items-center gap-1 rounded-md bg-bg-grey px-2 py-1"><LuBookOpen /> {course.lessons} lessons</span>
          <span className="flex items-center gap-1 rounded-md bg-bg-grey px-2 py-1"><LuClock /> {course.duration}</span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-1">
          <span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-text-muted">Lifetime access</span>
            <span className="text-xl font-semibold leading-tight tracking-[-0.02em] text-text-primary tabular-nums">${course.price}</span>
          </span>
          <AddToCart course={course} />
        </div>
      </div>
    </GlowCard>
  </Tilt>
);

const Explore = ({ courses }: { courses: ShopCourse[] }) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | Category>("All");
  const [sort, setSort] = useState<Sort>("Popular");

  const q = query.trim().toLowerCase();
  const visible = courses
    .filter((c) => (category === "All" || c.category === category) && `${c.name} ${c.instructor}`.toLowerCase().includes(q))
    .sort(sorters[sort]);

  // /courses and /lesson#explore land here.
  const ref = useRef<HTMLElement>(null);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#explore") ref.current?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  return (
    <section id="explore" ref={ref} className="scroll-mt-4">
      <div className="mb-8">
        <h2 className="text-lg font-semibold tracking-[-0.01em] text-text-primary">Explore courses</h2>
        <p className="mt-0.5 text-xs text-text-muted">Hand-picked by mentors, updated every week.</p>
      </div>

      {/* Sticky search and filters */}
      <div className="sticky -top-4 z-20 -mx-4 -mt-4 mb-5 bg-bg-grey/90 px-4 pb-3 pt-4 backdrop-blur-md sm:-top-6 sm:-mx-6 sm:-mt-6 sm:px-6 sm:pt-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex h-11 flex-1 items-center gap-2.5 rounded-xl bg-white px-3.5 text-sm ring-1 ring-lightborder transition focus-within:ring-2 focus-within:ring-primary/40">
            <LuSearch className="text-text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search courses"
              className="peer flex-1 bg-transparent text-text-primary outline-none"
            />
            {!query && (
              <span className="pointer-events-none absolute left-10 text-text-muted">
                <RotatingText items={['Try "TypeScript"', 'Try "Design systems"', 'Try "Kubernetes"', 'Try "SQL"']} interval={3} />
              </span>
            )}
          </label>

          <div className="scrollbar-hide flex gap-1.5 overflow-x-auto">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`relative shrink-0 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                  category === c ? "text-white" : "bg-white text-text-secondary ring-1 ring-lightborder hover:text-text-primary"
                }`}
              >
                {category === c && (
                  <motion.span layoutId="explore-category" className="absolute inset-0 rounded-xl bg-black-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            aria-label="Sort courses"
            className="h-9 rounded-xl bg-white px-3 text-xs font-medium text-text-secondary outline-none ring-1 ring-lightborder"
          >
            {SORTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl bg-white py-16 text-center ring-1 ring-lightborder">
          <p className="text-sm font-medium text-text-primary">No courses match "{query}"</p>
          <button type="button" onClick={() => { setQuery(""); setCategory("All"); }} className="mt-2 text-xs font-medium text-primary hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {visible.map((course, i) => (
            <motion.div
              key={`${category}-${sort}-${course.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: Math.min(i, 8) * 0.05, ease: ease.out }}
            >
              <ShopCard course={course} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Explore;
