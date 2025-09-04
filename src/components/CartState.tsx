import React, { useEffect, useReducer, useState } from "react";
import type { CartState } from "../models/CartState";
import type { CartAction } from "../models/CartAction";
import type { CartItem } from "../models/CartItem";

export const CartContext = React.createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  open: boolean;
  setOpen: (v: boolean) => void;
}>({
  state: { items: [] },
  dispatch: () => {},
  open: false,
  setOpen: () => {},
});

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const existing = state.items.find((i) => i.id === action.item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.item.id ? { ...i, qty: Math.min(99, i.qty + action.item.qty) } : i,
          ),
        };
      }
      return { items: [...state.items, action.item] };
    }
    case "remove":
      return { items: state.items.filter((i) => i.id !== action.id) };
    case "setQty":
      return {
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, qty: Math.max(1, Math.min(99, action.qty)) } : i,
        ),
      };
    case "clear":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const [state, dispatch] = useReducer(cartReducer, undefined as unknown as CartState, () => {
    const raw = localStorage.getItem("shoplite_cart");
    return raw ? (JSON.parse(raw) as CartState) : { items: [] as CartItem[] };
  });

  useEffect(() => {
    localStorage.setItem("shoplite_cart", JSON.stringify(state));
  }, [state]);

  return (
    <CartContext.Provider value={{ state, dispatch, open, setOpen }}>
      {children}
    </CartContext.Provider>
  );
}
