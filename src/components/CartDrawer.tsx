import React from "react";
import { CartContext } from "./CartState";
import { Button, Input } from "./Primitives";

export function CartDrawer() {
  const { state, dispatch, open, setOpen } = React.useContext(CartContext);
  const subtotal = state.items.reduce((a, b) => a + b.price * b.qty, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 transition ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      {/* Panel */}
      <aside
        className={`absolute right-0 top-0 h-full w-[360px] bg-white shadow-xl p-4 flex flex-col gap-3 transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <button aria-label="Close cart" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto flex flex-col gap-3">
          {state.items.length === 0 ? (
            <p className="text-sm text-gray-500">Your cart is empty.</p>
          ) : (
            state.items.map((item) => (
              <div key={item.id} className="flex gap-3 items-center border rounded-xl p-2">
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={48}
                    height={48}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <div className="text-sm font-medium">{item.title}</div>
                  <div className="text-xs text-gray-500">${item.price.toFixed(2)}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <label className="text-xs" htmlFor={`qty-${item.id}`}>
                      Qty
                    </label>
                    <Input
                      id={`qty-${item.id}`}
                      type="number"
                      min={1}
                      max={99}
                      value={item.qty}
                      onChange={(e: any) =>
                        dispatch({ type: "setQty", id: item.id, qty: Number(e.target.value) })
                      }
                      className="w-20"
                    />
                  </div>
                </div>
                <Button
                  className="text-red-600 border-red-200"
                  onClick={() => dispatch({ type: "remove", id: item.id })}
                >
                  Remove
                </Button>
              </div>
            ))
          )}
        </div>
        <div className="border-t pt-3 space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-semibold text-base">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Button className="w-full mt-2">Checkout (mock)</Button>
        </div>
      </aside>
    </div>
  );
}
