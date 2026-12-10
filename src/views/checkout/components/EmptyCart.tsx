import { Link } from "react-router-dom";
import { LuPlus } from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import { useCart } from "../../../context/useCart";
import { shopCourses } from "../../lesson/data";

const picks = shopCourses.slice(0, 3);

// Nothing in the cart: Ollie, plus three courses you can add in one tap.
const EmptyCart = () => {
  const { dispatch } = useCart();

  return (
    <div className="mx-auto max-w-3xl py-6 text-center">
      <Owl size={110} className="mx-auto w-fit" />
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text-primary">Your cart is empty</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Pick something below, or{" "}
        <Link to="/lesson" className="font-medium text-primary hover:underline">
          browse every course
        </Link>
        .
      </p>

      <ul className="mt-8 grid gap-4 text-left sm:grid-cols-3">
        {picks.map((c) => (
          <li key={c.id} className="group overflow-hidden rounded-[20px] bg-white ring-1 ring-lightborder transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(107,102,222,0.45)]">
            <img src={c.image} alt="" className="aspect-[16/10] w-full object-cover" />
            <div className="p-4">
              <p className="line-clamp-1 text-sm font-medium text-text-primary">{c.name}</p>
              <p className="text-xs text-text-muted">{c.instructor}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-text-primary tabular-nums">${c.price.toFixed(2)}</span>
                <button
                  type="button"
                  aria-label={`Add ${c.name} to cart`}
                  onClick={() =>
                    dispatch({ type: "ADD_TO_CART", payload: { id: c.id, name: c.name, image: c.image, instructor: c.instructor, price: c.price, duration: c.duration } })
                  }
                  className="flex h-8 items-center gap-1 rounded-lg bg-primary-light px-2.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
                >
                  <LuPlus /> Add
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmptyCart;
