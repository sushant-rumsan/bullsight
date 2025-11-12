"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { CandleDto } from "../api/candles/dto/candle.dto";
import { calculateRSI } from "../utils/rsi";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface IntegratedChartProps {
  candles: CandleDto[];
  symbol: string;
  type: string;
}

// Helper function to check if candle data has changed
function hasDataChanged(
  oldCandles: CandleDto[],
  newCandles: CandleDto[]
): boolean {
  if (!oldCandles || oldCandles.length === 0) return true;
  if (newCandles.length !== oldCandles.length) return true;

  // Compare the last candle (most recent data point)
  const lastOld = oldCandles[oldCandles.length - 1];
  const lastNew = newCandles[newCandles.length - 1];

  return (
    lastOld.time !== lastNew.time ||
    lastOld.close !== lastNew.close ||
    lastOld.high !== lastNew.high ||
    lastOld.low !== lastNew.low ||
    lastOld.open !== lastNew.open
  );
}

export function IntegratedChart({
  candles,
  symbol,
  type,
}: IntegratedChartProps) {
  const [displayCandles, setDisplayCandles] = useState<CandleDto[]>(candles);
  const previousCandlesRef = useRef<CandleDto[]>(candles);

  // Only update display candles if data actually changed
  useEffect(() => {
    if (hasDataChanged(previousCandlesRef.current, candles)) {
      setDisplayCandles(candles);
      previousCandlesRef.current = candles;
    }
  }, [candles]);

  const rsiValues = useMemo(
    () => calculateRSI(displayCandles, 14),
    [displayCandles]
  );

  const candleSeriesData = useMemo(
    () =>
      displayCandles.map((candle) => ({
        x: new Date(candle.time).getTime(),
        y: [candle.open, candle.high, candle.low, candle.close],
      })),
    [displayCandles]
  );

  const rsiSeriesData = useMemo(
    () =>
      displayCandles.map((candle, index) => ({
        x: new Date(candle.time).getTime(),
        y: index < rsiValues.length ? rsiValues[index] : null,
      })),
    [displayCandles, rsiValues]
  );

  const candleOptions = useMemo(
    () => ({
      chart: {
        type: "candlestick" as const,
        height: 220,
        toolbar: { show: false },
        zoom: { enabled: false },
        background: "transparent",
      },
      xaxis: {
        type: "datetime" as const,
        labels: {
          style: {
            colors: "#6b7280",
            fontSize: "11px",
          },
        },
      },
      yaxis: {
        tooltip: { enabled: true },
        labels: {
          style: {
            colors: "#6b7280",
            fontSize: "11px",
          },
        },
      },
      tooltip: {
        x: { format: "dd MMM HH:mm" },
        theme: "dark",
      },
      plotOptions: {
        candlestick: {
          colors: {
            upward: "#00f5a0",
            downward: "#ff4757",
          },
          wick: {
            useFillColor: true,
          },
        },
      },
      grid: {
        show: true,
        borderColor: "transparent",
        strokeDashArray: 0,
        xaxis: {
          lines: {
            show: true,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
    }),
    []
  );

  const rsiOptions = useMemo(
    () => ({
      chart: {
        type: "line" as const,
        height: 100,
        toolbar: { show: false },
        zoom: { enabled: false },
        background: "rgba(0, 0, 0, 0.2)",
        sparkline: { enabled: false },
      },
      stroke: {
        curve: "smooth" as const,
        width: 4,
        lineCap: "round" as const,
      },
      colors: ["#00f5a0"],
      fill: {
        type: "gradient",
        gradient: {
          shade: "dark",
          type: "vertical",
          shadeIntensity: 0.8,
          gradientToColors: ["#00f5a0"],
          inverseColors: false,
          opacityFrom: 0.5,
          opacityTo: 0.1,
          stops: [0, 100],
        },
      },
      xaxis: {
        type: "datetime" as const,
        labels: {
          show: true,
          style: {
            colors: "#6b7280",
            fontSize: "11px",
          },
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        min: 0,
        max: 100,
        labels: {
          show: false,
        },
      },
      tooltip: {
        x: { format: "dd MMM HH:mm" },
        y: { formatter: (value: number) => value.toFixed(2) },
        theme: "dark",
      },
      grid: {
        show: true,
        borderColor: "transparent",
        strokeDashArray: 0,
        xaxis: {
          lines: {
            show: true,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
      markers: { size: 0 },
    }),
    []
  );

  return (
    <div>
      <Chart
        options={candleOptions}
        series={[{ name: symbol, data: candleSeriesData }]}
        type="candlestick"
        height={220}
      />
      <Chart
        options={rsiOptions}
        series={[
          {
            name: "RSI",
            data: rsiSeriesData,
            color: "#00f5a0",
          },
        ]}
        type="line"
        height={100}
      />
    </div>
  );
}
