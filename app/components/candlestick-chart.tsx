"use client";

import dynamic from "next/dynamic";
import { CandleDto } from "../api/candles/dto/candle.dto";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface CandlestickChartProps {
  candles: CandleDto[];
  symbol: string;
  type: string;
}

export function CandlestickChart({
  candles,
  symbol,
  type,
}: CandlestickChartProps) {
  // Transform candle data to ApexCharts format
  const seriesData = candles.map((candle) => ({
    x: new Date(candle.time).getTime(),
    y: [candle.open, candle.high, candle.low, candle.close],
  }));

  const options = {
    chart: {
      type: "candlestick" as const,
      height: 350,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    title: {
      text: "",
      align: "left" as const,
    },
    xaxis: {
      type: "datetime" as const,
      labels: {
        datetimeUTC: false,
      },
    },
    yaxis: {
      tooltip: {
        enabled: true,
      },
    },
    tooltip: {
      x: {
        format: "dd MMM yyyy HH:mm",
      },
    },
    plotOptions: {
      candlestick: {
        colors: {
          upward: "#26a69a",
          downward: "#ef5350",
        },
      },
    },
  };

  const series = [
    {
      name: symbol,
      data: seriesData,
    },
  ];

  return (
    <div className="w-full">
      <Chart
        options={options}
        series={series}
        type="candlestick"
        height={350}
      />
    </div>
  );
}
