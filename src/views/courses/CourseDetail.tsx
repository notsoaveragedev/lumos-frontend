import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import { LuArrowLeft, LuBookOpen, LuCheck, LuClock, LuPlay, LuShoppingCart, LuStar, LuUsers } from "react-icons/lu";
import LumenRays from "../../components/fx/LumenRays";
import PeepAvatar from "../../components/fx/PeepAvatar";
import Tilt from "../../components/fx/Tilt";
import NotFound from "../../components/NotFound";
import { getCourse, type CourseDetail as CourseDetailData } from "./data";
import { useCourseInCart } from "./useCourseInCart";
import BuyCard from "./components/BuyCard";
import Curriculum from "./components/Curriculum";
import Reviews from "./components/Reviews";
import PreviewModal from "./components/PreviewModal";

const rise = (delay: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const } });

const CourseDetail = () => {
  const { id = "" } = useParams();
  const detail = getCourse(id);
  if (!detail) return <NotFound />;
  return <CoursePage key={id} detail={detail} />;
};

const CoursePage = ({ detail }: { detail: CourseDetailData }) => {
  const { course } = detail;
  const [preview, setPreview] = useState(false);
  const { inCart, add } = useCourseInCart(course);

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-full overflow-y-auto">
        {/* Hero */}
        <header className="relative isolate overflow-hidden bg-black-primary text-white">
          <LumenRays tone="light" className="-z-10 left-1/3 top-0 h-full w-2/3" intensity={0.5} />
          <span className="absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-primary/50 blur-3xl" />
          <div className="mx-auto grid max-w-[1180px] items-center gap-8 p-4 pb-10 sm:p-6 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_420px]">
            <div>
              <Link to="/lesson" className="inline-flex items-center gap-1.5 text-sm text-white/60 transition hover:text-white">
                <LuArrowLeft /> All courses
              </Link>
              <motion.p {...rise(0)} className="mt-6 text-xs font-medium text-primary-light">
                {course.category}
              </motion.p>
              <motion.h1 {...rise(0.05)} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                {course.name}
              </motion.h1>
              <motion.p {...rise(0.1)} className="mt-3 max-w-[52ch] text-base leading-relaxed text-white/70">
                {detail.promise}
              </motion.p>
              <motion.div {...rise(0.15)} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
                <span className="flex items-center gap-1.5 font-semibold text-white">
                  <LuStar className="fill-warning text-warning" /> {course.rating}
                  <span className="font-normal text-white/60">({detail.reviewCount.toLocaleString()})</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <LuUsers /> {course.students.toLocaleString()} learners
                </span>
                <span className="flex items-center gap-1.5">
                  <LuBookOpen /> {course.lessons} lessons
                </span>
                <span className="flex items-center gap-1.5">
                  <LuClock /> {course.duration}
                </span>
              </motion.div>
              <motion.div {...rise(0.2)} className="mt-6 flex items-center gap-2.5">
                <PeepAvatar seed={course.instructor} size={36} className="ring-2 ring-white/20" />
                <span className="text-sm">
                  <span className="text-white/60">Taught by </span>
                  {course.instructor}
                </span>
              </motion.div>
            </div>

            {/* Preview: tilts toward the cursor, click to play the free lesson */}
            <motion.div {...rise(0.15)}>
              <Tilt max={6}>
                <button
                  type="button"
                  onClick={() => setPreview(true)}
                  className="group relative block w-full overflow-hidden rounded-3xl ring-1 ring-white/15 shadow-[0_40px_80px_-30px_rgba(107,102,222,0.8)]"
                >
                  <img src={course.image} alt="" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black-primary/80 via-black-primary/10 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-xl text-primary transition-transform group-hover:scale-110">
                      <span className="absolute inset-0 animate-ping rounded-full bg-white/40 motion-reduce:hidden" />
                      <LuPlay className="relative translate-x-0.5" />
                    </span>
                  </span>
                  <span className="absolute inset-x-4 bottom-3 text-left text-sm font-medium text-white">Watch the free preview</span>
                </button>
              </Tilt>
            </motion.div>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1180px] items-start gap-8 p-4 pb-28 sm:p-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:pb-10">
          <div className="min-w-0 space-y-10">
            {/* What you'll learn */}
            <section>
              <h2 className="text-lg font-semibold tracking-tight text-text-primary">What you'll learn</h2>
              <ul className="mt-4 grid gap-3 rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:grid-cols-2 sm:p-6">
                {detail.learn.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex gap-2.5 text-sm text-text-secondary"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-bg text-[11px] text-success">
                      <LuCheck />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </section>

            <Curriculum detail={detail} onPreview={() => setPreview(true)} />

            {/* Instructor */}
            <section>
              <h2 className="text-lg font-semibold tracking-tight text-text-primary">Your instructor</h2>
              <div className="mt-4 flex flex-col gap-5 rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:flex-row sm:p-6">
                <PeepAvatar seed={course.instructor} size={88} className="rounded-2xl!" />
                <div>
                  <p className="text-base font-semibold text-text-primary">{course.instructor}</p>
                  <p className="text-xs text-text-muted">{course.category} instructor on Lumos</p>
                  <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-text-secondary">{detail.bio}</p>
                </div>
              </div>
            </section>

            <Reviews detail={detail} />

            {/* Related */}
            <section>
              <h2 className="text-lg font-semibold tracking-tight text-text-primary">Learners also took</h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                {detail.related.map((c) => (
                  <li key={c.id}>
                    <Link to={`/courses/${c.id}`} className="group block overflow-hidden rounded-[20px] bg-white ring-1 ring-lightborder transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(107,102,222,0.45)]">
                      <img src={c.image} alt="" className="aspect-[16/10] w-full object-cover" />
                      <div className="p-4">
                        <p className="line-clamp-1 text-sm font-medium text-text-primary">{c.name}</p>
                        <p className="mt-1 flex items-center justify-between text-xs text-text-muted">
                          <span className="flex items-center gap-1">
                            <LuStar className="fill-warning text-warning" /> {c.rating}
                          </span>
                          <span className="text-sm font-semibold text-text-primary tabular-nums">${c.price}</span>
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="hidden lg:sticky lg:top-6 lg:block">
            <BuyCard course={course} />
          </aside>
        </div>

        {/* Phones: price and add to cart stay at the bottom */}
        <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-lightborder bg-white/95 p-3 backdrop-blur lg:hidden">
          <div className="flex-1">
            <p className="text-lg font-semibold text-text-primary tabular-nums">${course.price}</p>
            <p className="text-[11px] text-text-muted">Lifetime access</p>
          </div>
          {inCart ? (
            <Link to="/checkout" className="flex h-11 items-center gap-2 rounded-xl bg-success-bg px-4 text-sm font-semibold text-success">
              <LuCheck /> Checkout
            </Link>
          ) : (
            <button type="button" onClick={add} className="flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white active:scale-[0.98]">
              <LuShoppingCart /> Add to cart
            </button>
          )}
        </div>

        <PreviewModal open={preview} title={course.name} poster={course.image} onClose={() => setPreview(false)} />
      </div>
    </MotionConfig>
  );
};

export default CourseDetail;
