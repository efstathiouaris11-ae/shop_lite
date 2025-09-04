import React from "react";
import { CartContext } from "./CartState";
import { Link } from "react-router-dom";
import { Button } from "./Primitives";
import type { Product } from "../models/Product";

type ProductCardProps = { p: Product };

export function ProductCard({ p }: ProductCardProps) {
  const { dispatch, setOpen } = React.useContext(CartContext);
  return (
    <div className="border rounded-2xl overflow-hidden hover:shadow transition flex flex-col">
      <Link to={`/product/${p.id}`} className="block bg-gray-100 overflow-hidden rounded-b-none">
        <img
          src={p.images?.[0]}
          alt={p.title}
          loading="lazy"
          decoding="async"
          className="w-full h-40 sm:h-44 md:h-48 object-cover"
          width={384}
          height={256}
        />
      </Link>
      <div className="p-3 flex-1 flex flex-col">
        <Link to={`/product/${p.id}`} className="font-medium line-clamp-2">
          {p.title}
        </Link>
        <div className="text-xs text-gray-500 mt-1">
          {p.inStock ? "In stock" : "Out of stock"} • {p.rating}★
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="text-lg font-semibold">${p.price.toFixed(2)}</div>
          <Button
            disabled={!p.inStock}
            onClick={() => {
              dispatch({
                type: "add",
                item: { id: p.id, title: p.title, price: p.price, qty: 1, image: p.images?.[0] },
              });
              setOpen(true);
            }}
          >
            Add to cart
          </Button>
        </div>
      </div>
    </div>
  );
}
