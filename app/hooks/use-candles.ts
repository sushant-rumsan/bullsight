"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { CandlesResponseDto } from "../api/candles/dto/candle.dto";

interface UseCandlesParams {
  symbol?: string;
  type?: string;
  count?: number;
}

async function fetchCandles(
  params: UseCandlesParams = {}
): Promise<CandlesResponseDto> {
  const { symbol = "XMR-USDT", type = "1hour", count = 300 } = params;
  const searchParams = new URLSearchParams({
    symbol,
    type,
    count: count.toString(),
  });

  const response = await axios.get<CandlesResponseDto>(
    `/api/candles?${searchParams.toString()}`
  );
  return response.data;
}

export function useCandles(params: UseCandlesParams = {}) {
  return useQuery({
    queryKey: ["candles", params.symbol, params.type, params.count],
    queryFn: () => fetchCandles(params),
  });
}
