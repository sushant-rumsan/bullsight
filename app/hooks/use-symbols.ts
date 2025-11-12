"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface SymbolsResponse {
  symbols: string[];
}

/**
 * Hook to fetch trading symbols from the API
 */
export function useSymbols() {
  return useQuery({
    queryKey: ["symbols"],
    queryFn: async () => {
      const response = await axios.get<SymbolsResponse>("/api/symbols");
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
}
