"use client";

import { useState } from "react";
import { useQueries } from "@tanstack/react-query";
import { IntegratedChart } from "./components/integrated-chart";
import { TimePeriodTabs } from "./components/time-period-tabs";
import { Header } from "./components/header";
import { useSymbols } from "./hooks/use-symbols";
import axios from "axios";
import type { CandlesResponseDto } from "./api/candles/dto/candle.dto";
import { getAllDivergences } from "./utils/divergence";

type CandleType = "5min" | "15min" | "1hour" | "4hour" | "1day" | "1week";

async function fetchCandles(
  symbol: string,
  type: CandleType = "1hour"
): Promise<CandlesResponseDto> {
  const searchParams = new URLSearchParams({
    symbol,
    type,
    count: "300",
  });

  const response = await axios.get<CandlesResponseDto>(
    `/api/candles?${searchParams.toString()}`
  );
  return response.data;
}

export default function Home() {
  const [selectedType, setSelectedType] = useState<CandleType>("1hour");

  const { data: symbolsData, isLoading: symbolsLoading } = useSymbols();
  const symbols = symbolsData?.symbols || [];

  const queries = useQueries({
    queries: symbols.map((symbol) => ({
      queryKey: ["candles", symbol, selectedType],
      queryFn: () => fetchCandles(symbol, selectedType),
      enabled: symbols.length > 0,
      staleTime: Infinity, // Never consider data stale - only fetch once
      refetchOnMount: false, // Don't refetch on component mount
      refetchOnWindowFocus: false, // Don't refetch on window focus
      refetchOnReconnect: false, // Don't refetch on reconnect
    })),
  });

  const isLoading = symbolsLoading || queries.some((query) => query.isLoading);
  const hasError = queries.some((query) => query.error);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="w-full mx-auto py-6 px-6 sm:px-8 lg:px-12">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                BullSight
              </h1>
              <p className="text-sm text-foreground/60 mt-1">
                Real-time divergence detection using KuCoin market data
              </p>
            </div>
            <TimePeriodTabs
              selectedType={selectedType}
              onSelect={setSelectedType}
            />
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="space-y-2">
              <div className="h-2 w-32 bg-surface-secondary rounded-full animate-pulse" />
              <p className="text-sm text-foreground/60">
                Loading market data...
              </p>
            </div>
          </div>
        )}

        {hasError && (
          <div className="bg-surface border border-danger/20 rounded-lg p-4 text-danger">
            Error loading charts
          </div>
        )}

        {symbolsLoading && (
          <div className="flex items-center justify-center py-16">
            <p className="text-sm text-foreground/60">Loading symbols...</p>
          </div>
        )}

        {!symbolsLoading && symbols.length === 0 && (
          <div className="bg-surface border border-warning/20 rounded-lg p-4 text-warning">
            Failed to load trading symbols
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {symbols
            .map((symbol, index) => {
              const query = queries[index];
              const data = query.data;
              const isLoading = query.isLoading;
              const error = query.error;
              const slopeDivergence =
                data && data.candles.length > 0
                  ? getAllDivergences(data.candles)
                  : null;

              return {
                symbol,
                query,
                data,
                isLoading,
                error,
                slopeDivergence,
              };
            })
            .filter((item) => {
              if (item.slopeDivergence?.type !== "bullish") return false;
              if (
                !item.slopeDivergence ||
                item.slopeDivergence.rsiSlope <= 0.35
              )
                return false;
              return true;
            })
            .sort(
              (a, b) =>
                (b.slopeDivergence?.difference ?? 0) -
                (a.slopeDivergence?.difference ?? 0)
            )
            .map(
              (
                { symbol, data, isLoading, error, slopeDivergence },
                sortedIndex
              ) => (
                <div key={symbol} className="bg-surface overflow-hidden group">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white">
                          {sortedIndex + 1}
                        </div>
                        <h2 className="text-lg font-semibold tracking-tight">
                          {symbol}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    {isLoading && (
                      <div className="flex items-center justify-center h-96">
                        <p className="text-sm text-foreground/60">Loading...</p>
                      </div>
                    )}

                    {error && (
                      <div className="flex items-center justify-center h-96">
                        <p className="text-sm text-danger">
                          Error loading chart
                        </p>
                      </div>
                    )}

                    {data && data.candles.length > 0 && (
                      <div className="space-y-3">
                        <IntegratedChart
                          candles={data.candles}
                          symbol={data.symbol}
                          type={data.type}
                        />

                        {slopeDivergence && (
                          <div className="mt-4 pt-4 border-t border-border/50">
                            <div className="bg-surface-secondary rounded-lg p-3 space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-foreground/60">
                                  Price Slope:
                                </span>
                                <span className="font-mono font-semibold text-primary">
                                  {slopeDivergence.priceSlope.toFixed(6)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-foreground/60">
                                  RSI Slope:
                                </span>
                                <span className="font-mono font-semibold text-primary">
                                  {slopeDivergence.rsiSlope.toFixed(6)}
                                </span>
                              </div>
                              <div className="flex justify-between pt-2 border-t border-border/30">
                                <span className="text-foreground/60">
                                  Strength:
                                </span>
                                <span className="font-mono font-semibold text-success">
                                  {slopeDivergence.difference.toFixed(4)}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {data && data.candles.length === 0 && (
                      <div className="flex items-center justify-center h-96">
                        <p className="text-sm text-foreground/60">
                          No data available
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
        </div>

        {!isLoading &&
          symbols.length > 0 &&
          symbols.filter((symbol, index) => {
            const query = queries[index];
            const data = query.data;
            if (!data || data.candles.length === 0) return false;
            const slopeDivergence = getAllDivergences(data.candles);
            return (
              slopeDivergence?.type === "bullish" &&
              slopeDivergence.rsiSlope > 0.35
            );
          }).length === 0 && (
            <div className="flex items-center justify-center py-16">
              <p className="text-sm text-foreground/60">
                No charts with bullish divergence detected
              </p>
            </div>
          )}

        <div className="mt-12 pt-8 border-t border-border/30">
          <div className="max-w-3xl mx-auto text-center space-y-2">
            <p className="text-xs text-foreground/50">
              <strong className="text-foreground/70">Disclaimer:</strong> This
              tool is for informational purposes only and should not be
              considered as financial advice. Market data is provided by KuCoin.
              Always conduct your own research and consult with a qualified
              financial advisor before making any investment decisions.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
