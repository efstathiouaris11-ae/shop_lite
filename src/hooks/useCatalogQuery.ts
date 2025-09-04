import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../services/backendMock";

export function useCatalogQuery() {
  const [sp] = useSearchParams();
  const q = sp.get("q") || "";
  const category = sp.get("cat") || "all";
  const inStock = sp.get("stock") === "1";
  const sort = sp.get("sort") || "newest";
  return useQuery({
    queryKey: ["products", { q, category, inStock, sort }],
    queryFn: () => fetchProducts({ q, category, inStock, sort }),
    staleTime: 30_000,
    retry: 1,
  });
}
