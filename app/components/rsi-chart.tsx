"use client";

import dynamic from "next/dynamic";
import { CandleDto } from "../api/candles/dto/candle.dto";
import { calculateRSI } from "../utils/rsi";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface RSIChartProps {
  candles: CandleDto[];
  symbol: string;
}

export function RSIChart({ candles, symbol }: RSIChartProps) {
  const rsiValues = calculateRSI(candles, 14);

  // Transform RSI data to ApexCharts format
  const seriesData = candles.map((candle, index) => ({
    x: new Date(candle.time).getTime(),
    y: index < rsiValues.length ? rsiValues[index] : null,
  }));

  const options = {
    chart: {
      type: "line" as const,
      height: 200,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    title: {
      text: "RSI (14)",
      align: "left" as const,
      style: {
        fontSize: "14px",
        fontWeight: 600,
      },
    },
    xaxis: {
      type: "datetime" as const,
      labels: {
        datetimeUTC: false,
        show: false,
      },
    },
    yaxis: {
      min: 0,
      max: 100,
      labels: {
        show: false,
      },
    },
    grid: {
      show: false,
    },
    stroke: {
      curve: "smooth" as const,
      width: 2,
    },
    colors: ["#8b5cf6"],
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0.5,
        gradientToColors: ["#a78bfa"],
        inverseColors: false,
        opacityFrom: 0.7,
        opacityTo: 0.1,
        stops: [0, 100],
      },
    },
    markers: {
      size: 0,
    },
    tooltip: {
      x: {
        format: "dd MMM yyyy HH:mm",
      },
      y: {
        formatter: (value: number) => value.toFixed(2),
      },
    },
  };

  const series = [
    {
      name: "RSI",
      data: seriesData,
    },
  ];

  return (
    <div className="w-full">
      <Chart options={options} series={series} type="line" height={200} />
    </div>
  );
}
