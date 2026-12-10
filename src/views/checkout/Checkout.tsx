import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { LuArrowLeft, LuClock, LuTrash2 } from "react-icons/lu";
import { useCart } from "../../context/useCart";
import PaymentPanel from "./components/PaymentPanel";
import OrderSummary from "./components/OrderSummary";
import Receipt, { type Order } from "./components/Receipt";
import EmptyCart from "./components/EmptyCart";

const PAY_TIME = 2700; // matches the three steps on the pay button

const Checkout = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useCart();
  const [code, setCode] = useState<string | null>(null);
  const [paidWith, setPaidWith] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  const subtotal = state.items.reduce((s, i) => s + i.price, 0);
  const onReady = useCallback((p: string | null) => setPaidWith(p), []);

  // Fake the payment, then swap the page for the receipt.
  const pay = (method: string) => {
    setPaying(true);
    setTimeout(() => {
      setOrder({ id: `LMS-${Math.floor(10000 + Math.random() * 89999)}`, items: state.items, subtotal, code, paidWith: method });
      dispatch({ type: "CLEAR_CART" });
      setPaying(false);
    }, PAY_TIME);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-full overflow-y-auto">
        <div className="mx-auto max-w-[1180px] p-4 sm:p-6">
          {order ? (
            <Receipt order={order} />
          ) : state.items.length === 0 ? (
            <EmptyCart />
          ) : (
            <>
              <div className="mb-6 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Go back"
                  onClick={() => navigate(-1)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-text-secondary ring-1 ring-lightborder transition hover:text-text-primary"
                >
                  <LuArrowLeft />
                </button>
                <h1 className="text-2xl font-semibold tracking-tight text-text-primary">Checkout</h1>
              </div>

              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                <div className="min-w-0 space-y-6">
                  {/* Courses in the cart */}
                  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
                    <h2 className="text-base font-semibold text-text-primary">Your courses</h2>
                    <ul className="mt-4">
                      <AnimatePresence initial={false}>
                        {state.items.map((item) => (
                          <motion.li
                            key={item.id}
                            layout
                            exit={{ opacity: 0, x: -40, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="group flex items-center gap-4 overflow-hidden border-b border-lightborder py-3 first:pt-0 last:border-0 last:pb-0"
                          >
                            <img src={item.image} alt="" className="h-14 w-20 shrink-0 rounded-xl object-cover sm:h-16 sm:w-24" />
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-sm font-medium text-text-primary">{item.name}</p>
                              <p className="mt-0.5 flex items-center gap-3 text-xs text-text-muted">
                                {item.instructor}
                                <span className="hidden items-center gap-1 sm:flex">
                                  <LuClock /> {item.duration}
                                </span>
                              </p>
                            </div>
                            <span className="text-sm font-semibold text-text-primary tabular-nums">${item.price.toFixed(2)}</span>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-text-muted transition hover:bg-error-bg hover:text-error"
                            >
                              <LuTrash2 />
                            </button>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </section>

                  <PaymentPanel onReady={onReady} onExpress={pay} paying={paying} />
                </div>

                <OrderSummary
                  count={state.items.length}
                  subtotal={subtotal}
                  code={code}
                  onCode={setCode}
                  ready={!!paidWith}
                  paying={paying}
                  onPay={() => paidWith && pay(paidWith)}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </MotionConfig>
  );
};

export default Checkout;
