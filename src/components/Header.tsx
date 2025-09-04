import React from "react";
import { CartContext } from "./CartState";
import { Link } from "react-router-dom";
import { Button } from "./Primitives";

export function Header() {
  const { state, setOpen } = React.useContext(CartContext);
  const count = state.items.reduce((a, b) => a + b.qty, 0);
  return (
    <header className="sticky top-0 z-20 bg-white/70 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">
          ShopLite
        </Link>
        <nav className="flex items-center gap-2">
          <Link to="/" className="text-sm hover:underline">
            Catalog
          </Link>
          <Button aria-label="Open cart" onClick={() => setOpen(true)}>
            Cart ({count})
          </Button>
        </nav>
      </div>
    </header>
  );
}
