import { Link, useParams } from "react-router-dom";
import { useProductQuery } from "../hooks/useProductQuery";
import React from "react";
import { CartContext } from "../components/CartState";
import { Header } from "../components/Header";
import { Button } from "../components/Primitives";
import { CartDrawer } from "../components/CartDrawer";

export function ProductDetailsPage() {
  const { id } = useParams();
  const { data: p, isLoading, isError, refetch } = useProductQuery(id);
  const { dispatch, setOpen } = React.useContext(CartContext);

  if (isLoading)
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Header />
        <p className="mt-6 text-sm text-gray-500">Loading product…</p>
      </div>
    );
  if (isError || !p)
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Header />
        <div className="p-3 border rounded-xl bg-red-50 text-red-700 text-sm flex items-center justify-between mt-6">
          <span>Failed to load product.</span>
          <Button onClick={() => refetch()}>Retry</Button>
        </div>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <Header />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div>
          <div className="rounded-2xl overflow-hidden bg-gray-100">
            <img
              src={p.images?.[0]}
              alt={p.title}
              className="w-full max-h-96 object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {p.images?.slice(0, 4).map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="h-14 w-full object-cover rounded-xl"
                loading="lazy"
                decoding="async"
                width={112}
                height={56}
              />
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{p.title}</h1>
          <div className="text-sm text-gray-500 mt-1">
            {p.rating}★ • {p.inStock ? "In stock" : "Out of stock"}
          </div>
          <div className="text-3xl font-bold mt-3">${p.price.toFixed(2)}</div>
          <p className="mt-4 text-sm leading-6 text-gray-700">{p.description}</p>
          <div className="mt-6 flex gap-3">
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
            <Link to="/" className="text-sm underline self-center">
              Back to catalog
            </Link>
          </div>
        </div>
      </div>
      <CartDrawer />
    </div>
  );
}
