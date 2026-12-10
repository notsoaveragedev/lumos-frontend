import { useReducer, type ReactNode } from "react";
import { CartContext, cartReducer } from "./cartStore";

export type { CartItem } from "./cartStore";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
