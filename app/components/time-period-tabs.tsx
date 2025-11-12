"use client";

type CandleType = "5min" | "15min" | "1hour" | "4hour" | "1day" | "1week";

interface TimePeriodTabsProps {
  selectedType: CandleType;
  onSelect: (type: CandleType) => void;
}

export function TimePeriodTabs({
  selectedType,
  onSelect,
}: TimePeriodTabsProps) {
  const periods: { label: string; value: CandleType }[] = [
    { label: "5m", value: "5min" },
    { label: "15m", value: "15min" },
    { label: "1h", value: "1hour" },
    { label: "4h", value: "4hour" },
    { label: "1d", value: "1day" },
    { label: "1w", value: "1week" },
  ];

  return (
    <div className="flex gap-1 bg-surface p-1 rounded-lg w-fit">
      {periods.map((period) => (
        <button
          key={period.value}
          onClick={() => onSelect(period.value)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 relative cursor-pointer ${
            selectedType === period.value
              ? "text-white"
              : "text-foreground/60 hover:text-foreground"
          }`}
        >
          {period.label}
          {selectedType === period.value && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
