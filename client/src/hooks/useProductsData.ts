import { useQuery } from "@tanstack/react-query";
import type { ProductsData } from "../types/product.types";

export const useProductsData = () => {
  return useQuery<ProductsData>({
    queryKey: ["products"],
    queryFn: async (): Promise<ProductsData> => {
      const response = await fetch("http://localhost:3001/api/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return response.json();
    },
    retry: false, // No retries - fail immediately
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
    refetchOnReconnect: false, // Don't refetch when reconnecting
    staleTime: Infinity, // Data never becomes stale
  });
};
