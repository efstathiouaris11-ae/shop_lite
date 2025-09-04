import { useQuery } from "@tanstack/react-query";
import { fetchProduct } from "../services/backendMock";

export function useProductQuery(id: any) {
  return useQuery({ queryKey: ["product", id], queryFn: () => fetchProduct(id), retry: 1 });
}
