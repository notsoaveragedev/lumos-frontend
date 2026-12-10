import { Link, useParams } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import { LuArrowLeft, LuArrowRight, LuEye, LuMegaphone } from "react-icons/lu";
import Tilt from "../../../components/fx/Tilt";
import { ease } from "../../../lib/motion";
import CourseCover from "../components/CourseCover";
import Curriculum from "./Curriculum";
import PricingCard from "./PricingCard";
import CourseStats from "./CourseStats";
import Retention from "./Retention";
import ReviewChecklist from "./ReviewChecklist";
import {
  getStudioCourse,
  statusStyle,
  type CourseStatus,
  type StudioCourse,
} from "../data";

const banners: Partial<
  Record<CourseStatus, { text: string; action?: { label: string; to: string } }>
> = {
  review: {
    text: "With a Lumos reviewer. Decisions usually land within 48 hours, and we email you either way.",
  },
  changes: {
    text: "Sent back with 2 notes. Only the lessons you change get checked again.",
    action: { label: "See the notes", to: "/studio/approvals" },
  },
  draft: {
    text: "Not visible to learners yet. Upload every lesson, then send it for review.",
    action: { label: "Continue the draft", to: "/studio/new" },
  },
};

const secondaryButton =
  "flex h-10 items-center gap-2 rounded-xl bg-white px-3.5 text-sm font-medium text-text-secondary ring-1 ring-lightborder transition hover:text-primary hover:ring-primary/30";

const Hero = ({ course }: { course: StudioCourse }) => {
  const status = statusStyle[course.status];
  const banner = banners[course.status];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: ease.out }}
      className="rounded-[22px] bg-white p-4 ring-1 ring-lightborder sm:p-6"
    >
      <div className="grid gap-6 md:grid-cols-[300px_minmax(0,1fr)] md:items-center">
        <Tilt>
          <CourseCover
            src={course.image}
            className="aspect-[16/9] w-full rounded-2xl"
          />
        </Tilt>
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`rounded-md px-2 py-0.5 font-semibold ${status.className}`}
            >
              {status.label}
            </span>
            <span className="text-text-muted">{course.update}</span>
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-[28px]">
            {course.title}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">{course.promise}</p>
          <p className="mt-2 text-xs text-text-muted">
            {course.lessons} lessons, ${course.price}
            {course.status === "live" &&
              `, ${course.students.toLocaleString("en-US")} students`}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {course.previewPath && (
              <Link to={course.previewPath} className={secondaryButton}>
                <LuEye /> Preview as a learner
              </Link>
            )}
            {course.status === "live" && (
              <Link to="/studio/announcements" className={secondaryButton}>
                <LuMegaphone /> Announce an update
              </Link>
            )}
          </div>
        </div>
      </div>

      {banner && (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-bg-grey p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-text-secondary">{banner.text}</p>
          {banner.action && (
            <Link
              to={banner.action.to}
              className="flex h-10 shrink-0 items-center gap-2 self-start rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover sm:self-auto"
            >
              {banner.action.label} <LuArrowRight />
            </Link>
          )}
        </div>
      )}
    </motion.section>
  );
};

const CourseDetail = () => {
  const { id } = useParams();
  const course = getStudioCourse(id);

  if (!course) {
    return (
      <div className="p-10 text-center">
        <p className="text-sm font-semibold text-text-primary">
          That course doesn't exist
        </p>
        <Link
          to="/studio/courses"
          className="mt-3 inline-block text-sm font-semibold text-primary"
        >
          Back to your courses
        </Link>
      </div>
    );
  }

  const live = course.status === "live";

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-[1400px] space-y-6 p-4 sm:p-6">
        <Link
          to="/studio/courses"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary"
        >
          <LuArrowLeft /> All courses
        </Link>

        <Hero course={course} />

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Curriculum key={course.id} course={course} />
          <div className="space-y-6">
            <PricingCard key={course.id} initial={course.price} />
            {live && <CourseStats course={course} />}
            {live && <Retention course={course} />}
            {!live && <ReviewChecklist course={course} />}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default CourseDetail;
