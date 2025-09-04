import React from "react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Input, Select } from "../components/Primitives";
import { CATEGORIES } from "../constants/categories";

export function CatalogFilters() {
  const [sp, setSp] = useSearchParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState(sp.get("q") || "");

  React.useEffect(() => {
    const id = setTimeout(() => {
      const next = new URLSearchParams(sp);
      if (search) next.set("q", search);
      else next.delete("q");
      navigate({ pathname: "/", search: next.toString() }, { replace: true });
    }, 300);
    return () => clearTimeout(id);
  }, [search]);

  const cat = sp.get("cat") || "all";
  const stock = sp.get("stock") === "1";
  const sort = sp.get("sort") || "newest";

  function update(key: any, value: any) {
    const next = new URLSearchParams(sp);
    if (value === null || value === "" || value === "all") next.delete(key);
    else next.set(key, value);
    setSp(next, { replace: true });
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
      <div className="md:col-span-2">
        <label className="block text-sm font-medium mb-1" htmlFor="search">
          Search
        </label>
        <Input
          id="search"
          placeholder="Search products…"
          value={search}
          onChange={(e: any) => setSearch(e.target.value)}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="cat">
          Category
        </label>
        <Select id="cat" value={cat} onChange={(e: any) => update("cat", e.target.value)}>
          <option value="all">All</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <input
            id="stock"
            type="checkbox"
            checked={stock}
            onChange={(e) => update("stock", e.target.checked ? "1" : null)}
          />
          <label htmlFor="stock" className="text-sm">
            In stock only
          </label>
        </div>
        <Select
          value={sort}
          onChange={(e: any) => update("sort", e.target.value)}
          aria-label="Sort"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price ↑</option>
          <option value="price_desc">Price ↓</option>
          <option value="rating_desc">Rating</option>
        </Select>
      </div>
    </div>
  );
}
