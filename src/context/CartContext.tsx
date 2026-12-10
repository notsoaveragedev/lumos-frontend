import { useEffect, useReducer, type ReactNode } from "react";
import { CartContext, cartReducer, type CartState } from "./cartStore";

export type { CartItem } from "./cartStore";

const KEY = "lumos.cart";

// The cart is saved in localStorage, so a refresh doesn't empty it.
const load = (): CartState => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "") as CartState;
  } catch {
    return { items: [] };
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, undefined, load);

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
