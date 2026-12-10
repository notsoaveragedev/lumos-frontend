import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LuLock, LuPlay, LuPrinter } from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import type { CartItem } from "../../../context/cartStore";
import { totals } from "../pricing";

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  code: string | null;
  paidWith: string;
}

const PRINT = 1.8; // seconds the receipt takes to roll out

const Row = ({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) => (
  <div className={`flex justify-between gap-4 ${strong ? "text-sm font-semibold text-text-primary" : "text-xs text-text-secondary"}`}>
    <span className="min-w-0 truncate">{label}</span>
    <span className="shrink-0 tabular-nums">{value}</span>
  </div>
);

// Success: a receipt rolls out of a slot, then each course unlocks in turn.
const Receipt = ({ order }: { order: Order }) => {
  const { discount, tax, total } = totals(order.subtotal, order.code);
  const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[380px_minmax(0,1fr)]">
      {/* Printer slot and paper */}
      <div className="mx-auto w-full max-w-[380px] print:max-w-none">
        <div className="relative z-10 h-4 rounded-full bg-black-primary shadow-[0_10px_20px_-8px_rgba(20,20,20,0.6)] print:hidden" />
        <div className="-mt-2 overflow-hidden px-3">
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            transition={{ duration: PRINT, ease: [0.45, 0, 0.2, 1] }}
            className="bg-white px-6 pb-9 pt-7 font-mono shadow-[0_20px_40px_-24px_rgba(107,102,222,0.5)] [mask:linear-gradient(#000,#000)_top/100%_calc(100%-10px)_no-repeat,radial-gradient(circle_at_8px_100%,transparent_6px,#000_6.5px)_bottom/16px_10px_repeat-x]"
          >
            <p className="text-center font-sans text-base font-semibold text-text-primary">Lumos</p>
            <p className="text-center text-[11px] text-text-muted">Payment received</p>
            <div className="my-4 border-t border-dashed border-lightborder" />
            <Row label="Order" value={order.id} />
            <Row label="Date" value={date} />
            <Row label="Paid with" value={order.paidWith} />
            <div className="my-4 border-t border-dashed border-lightborder" />
            <div className="space-y-1.5">
              {order.items.map((i) => (
                <Row key={i.id} label={i.name} value={`$${i.price.toFixed(2)}`} />
              ))}
              {discount > 0 && <Row label={`Code ${order.code}`} value={`-$${discount.toFixed(2)}`} />}
              <Row label="Tax" value={`$${tax.toFixed(2)}`} />
            </div>
            <div className="my-4 border-t border-dashed border-lightborder" />
            <Row label="Total" value={`$${total.toFixed(2)}`} strong />
            {/* A barcode made from the order number */}
            <div className="mt-5 flex h-10 items-stretch justify-center gap-[2px]">
              {order.id.split("").flatMap((ch, i) => [1 + (ch.charCodeAt(0) % 3), 1 + (i % 2)]).map((w, i) => (
                <span key={i} style={{ width: w }} className={i % 2 ? "bg-transparent" : "bg-black-primary"} />
              ))}
            </div>
            <p className="mt-2 text-center text-[10px] text-text-muted">Thanks for learning with us</p>
          </motion.div>
        </div>
      </div>

      {/* Courses unlock after the receipt prints. On phones this comes first. */}
      <div className="max-lg:order-first">
        <div className="flex items-end gap-3">
          <Owl size={72} className="shrink-0" />
          <div className="pb-2">
            <h1 className="text-3xl font-semibold tracking-tight text-text-primary">You're in.</h1>
            <p className="text-sm text-text-secondary">A copy of the receipt is on its way to your inbox.</p>
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          {order.items.map((item, i) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.12 }}
              className="flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-lightborder"
            >
              <img src={item.image} alt="" className="h-14 w-20 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-text-primary">{item.name}</p>
                <p className="text-xs text-text-muted">{item.instructor}</p>
              </div>
              {/* Lock turns into a play button */}
              <motion.span
                initial={{ rotate: 0, scale: 1 }}
                animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
                transition={{ delay: PRINT + i * 0.35, duration: 0.45 }}
                className="relative flex h-10 w-10 shrink-0 items-center justify-center"
              >
                <motion.span
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ delay: PRINT + i * 0.35 + 0.2 }}
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-bg-grey text-text-muted"
                >
                  <LuLock />
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: PRINT + i * 0.35 + 0.2, type: "spring", bounce: 0.5 }}
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-primary text-white"
                >
                  <LuPlay className="translate-x-px" />
                </motion.span>
              </motion.span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2 print:hidden">
          <Link to="/lesson" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover active:scale-[0.98]">
            Start learning
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-text-secondary ring-1 ring-lightborder transition hover:bg-white hover:text-text-primary"
          >
            <LuPrinter /> Print receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default Receipt;
