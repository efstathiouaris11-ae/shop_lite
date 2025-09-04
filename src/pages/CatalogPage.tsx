import { CartDrawer } from "../components/CartDrawer";
import { Header } from "../components/Header";
import { Button } from "../components/Primitives";
import { ProductCard } from "../components/ProductCard";
import { useCatalogQuery } from "../hooks/useCatalogQuery";
import { CatalogFilters } from "./CatalogFilters";

export function CatalogPage() {
  const { data, isLoading, isError, refetch } = useCatalogQuery();
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <Header />
      <div className="py-4" />
      <h1 className="text-2xl font-semibold mb-4">Catalog</h1>
      <CatalogFilters />
      <div className="mt-4">
        {isLoading && <p className="text-sm text-gray-500">Loading products…</p>}
        {isError && (
          <div className="p-3 border rounded-xl bg-red-50 text-red-700 text-sm flex items-center justify-between">
            <span>Something went wrong. Please try again.</span>
            <Button onClick={() => refetch()}>Retry</Button>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
          {data?.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
      <CartDrawer />
    </div>
  );
}
