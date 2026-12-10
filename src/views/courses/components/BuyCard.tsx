import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuAward, LuCheck, LuDownload, LuInfinity, LuMessageCircle, LuShieldCheck, LuShoppingCart, LuSmartphone } from "react-icons/lu";
import { useCourseInCart } from "../useCourseInCart";
import type { ShopCourse } from "../data";

const INCLUDES = [
  { icon: LuInfinity, label: "Lifetime access and updates" },
  { icon: LuSmartphone, label: "Learn on phone, tablet or laptop" },
  { icon: LuDownload, label: "Downloadable project files" },
  { icon: LuMessageCircle, label: "Ask the instructor questions" },
  { icon: LuAward, label: "Certificate when you finish" },
];

// Price and buying options. Sticky on desktop; phones get a bottom bar instead.
const BuyCard = ({ course }: { course: ShopCourse }) => {
  const navigate = useNavigate();
  const { inCart, add } = useCourseInCart(course);

  return (
    <div className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder shadow-[0_24px_50px_-30px_rgba(107,102,222,0.45)] sm:p-6">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight text-text-primary tabular-nums">${course.price}</span>
        <span className="text-sm text-text-muted">one-time</span>
      </div>

      <div className="mt-5 space-y-2">
        <AnimatePresence mode="wait" initial={false}>
          {inCart ? (
            <motion.button
              key="in"
              type="button"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              onClick={() => navigate("/checkout")}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-success-bg text-sm font-semibold text-success ring-1 ring-success/20 transition hover:bg-success/15"
            >
              <LuCheck /> In your cart, go to checkout
            </motion.button>
          ) : (
            <motion.button
              key="add"
              type="button"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              onClick={add}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover active:scale-[0.98]"
            >
              <LuShoppingCart /> Add to cart
            </motion.button>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => {
            if (!inCart) add();
            navigate("/checkout");
          }}
          className="h-12 w-full rounded-xl text-sm font-semibold text-text-primary ring-1 ring-lightborder transition hover:bg-bg-grey active:scale-[0.98]"
        >
          Buy now
        </button>
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-text-muted">
        <LuShieldCheck className="text-success" /> 30 day money back guarantee
      </p>

      <div className="mt-5 border-t border-lightborder pt-5">
        <p className="text-sm font-semibold text-text-primary">This course includes</p>
        <ul className="mt-3 space-y-2.5">
          {INCLUDES.map((x) => (
            <li key={x.label} className="flex items-center gap-2.5 text-sm text-text-secondary">
              <x.icon className="shrink-0 text-primary" /> {x.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BuyCard;
