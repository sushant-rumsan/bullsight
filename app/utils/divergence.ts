import { CandleDto } from "../api/candles/dto/candle.dto";

export interface SlopeDivergence {
  type: "bullish" | "bearish" | "none" | "flat";
  priceSlope: number; // Raw slope
  rsiSlope: number;
  normalizedPriceSlope: number; // For comparison (% per period)
  divergenceStrength: number; // abs(normalizedPriceSlope) + abs(rsiSlope)
  difference: number; // abs(normalizedPriceSlope - rsiSlope) - the difference between slopes
}

/**
 * Compute RSI(14) without any library
 * @param closes Array of closing prices
 * @param period RSI period (default: 14)
 * @returns Array of RSI values
 */
function computeRSI(closes: number[], period: number = 14): number[] {
  const gains: number[] = [];
  const losses: number[] = [];

  for (let i = 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    gains.push(Math.max(diff, 0));
    losses.push(Math.max(-diff, 0));
  }

  const avgGain = (i: number) =>
    gains.slice(i - period, i).reduce((a, b) => a + b, 0) / period;
  const avgLoss = (i: number) =>
    losses.slice(i - period, i).reduce((a, b) => a + b, 0) / period;

  const rsi: number[] = [];
  for (let i = period; i < closes.length; i++) {
    const gain = avgGain(i);
    const loss = avgLoss(i);
    const rs = loss === 0 ? 100 : gain / loss;
    rsi.push(100 - 100 / (1 + rs));
  }

  return rsi;
}

/**
 * Calculate slope using linear regression
 * @param values Array of numeric values
 * @returns Slope value
 */
function calculateSlope(values: number[]): number {
  const n = values.length;
  if (n < 2) return 0;

  let sumX = 0,
    sumY = 0,
    sumXY = 0,
    sumX2 = 0;
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumX2 += i * i;
  }

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  return slope;
}

/**
 * Detect slope-based divergence with normalized price slope and strength
 * @param candles Array of candle data
 * @param rsiValues Array of RSI values (computed from candles)
 * @param window Lookback window for slope calculation (default: 50)
 * @param priceThreshold Minimum |normalized slope| to consider directional for price (default: 0.001 = 0.1%)
 * @param rsiThreshold Minimum |slope| to consider directional for RSI (default: 0.1)
 * @param minDivergenceStrength Minimum combined abs(normalizedPriceSlope + rsiSlope) for divergence (default: 0.5)
 * @returns SlopeDivergence object with type, slopes, normalized slope, and strength
 */
export function detectSlopeDivergence(
  candles: CandleDto[],
  rsiValues: number[],
  window: number = 50,
  priceThreshold: number = 0.001,
  rsiThreshold: number = 0.1,
  minDivergenceStrength: number = 0.5
): SlopeDivergence {
  const recentPrices = candles.slice(-window).map((c) => c.close);
  const recentRsi = rsiValues.slice(-window);

  const avgPrice =
    recentPrices.reduce((sum, p) => sum + p, 0) / recentPrices.length;
  const rawPriceSlope = calculateSlope(recentPrices);
  const normalizedPriceSlope = (rawPriceSlope / avgPrice) * 100; // % per period
  const rsiSlope = calculateSlope(recentRsi);

  const priceDir =
    Math.abs(normalizedPriceSlope) > priceThreshold
      ? normalizedPriceSlope > 0
        ? "up"
        : "down"
      : "flat";
  const rsiDir =
    Math.abs(rsiSlope) > rsiThreshold ? (rsiSlope > 0 ? "up" : "down") : "flat";

  const divergenceStrength =
    Math.abs(normalizedPriceSlope) + Math.abs(rsiSlope);
  const difference = Math.abs(normalizedPriceSlope - rsiSlope);

  if (priceDir === "flat" || rsiDir === "flat") {
    return {
      type: "flat",
      priceSlope: rawPriceSlope,
      rsiSlope,
      normalizedPriceSlope,
      divergenceStrength,
      difference,
    };
  }

  if (
    priceDir === "up" &&
    rsiDir === "down" &&
    divergenceStrength > minDivergenceStrength
  ) {
    return {
      type: "bearish",
      priceSlope: rawPriceSlope,
      rsiSlope,
      normalizedPriceSlope,
      divergenceStrength,
      difference,
    };
  }

  if (
    priceDir === "down" &&
    rsiDir === "up" &&
    divergenceStrength > minDivergenceStrength
  ) {
    return {
      type: "bullish",
      priceSlope: rawPriceSlope,
      rsiSlope,
      normalizedPriceSlope,
      divergenceStrength,
      difference,
    };
  }

  return {
    type: "none",
    priceSlope: rawPriceSlope,
    rsiSlope,
    normalizedPriceSlope,
    divergenceStrength,
    difference,
  };
}

/**
 * Check for bullish divergence (wrapper function for backward compatibility)
 * @param candles Array of candle data
 * @returns Object with divergence detection result
 */
export function checkBullishDivergence(candles: CandleDto[]): {
  isBullish: boolean;
  divergence?: SlopeDivergence;
  reason?: string;
} {
  if (candles.length < 50) {
    return {
      isBullish: false,
      reason: "Not enough candles (need at least 50)",
    };
  }

  // Extract closing prices and compute RSI
  const closes = candles.map((c) => c.close);
  const rsiValues = computeRSI(closes);

  if (rsiValues.length < 50) {
    return {
      isBullish: false,
      reason: "Not enough RSI values",
    };
  }

  // Detect slope-based divergence
  const divergence = detectSlopeDivergence(candles, rsiValues);

  return {
    isBullish: divergence.type === "bullish",
    divergence,
  };
}

/**
 * Detect bullish divergence (alias for backward compatibility)
 * @param candles Array of candle data
 * @returns true if bullish divergence is detected, false otherwise
 */
export function detectBullishDivergence(candles: CandleDto[]): boolean {
  const result = checkBullishDivergence(candles);
  return result.isBullish;
}

/**
 * Get all divergences (slope-based)
 * @param candles Array of candle data
 * @returns SlopeDivergence object
 */
export function getAllDivergences(
  candles: CandleDto[]
): SlopeDivergence | null {
  if (candles.length < 50) {
    return null;
  }

  // Extract closing prices and compute RSI
  const closes = candles.map((c) => c.close);
  const rsiValues = computeRSI(closes);

  if (rsiValues.length < 50) {
    return null;
  }

  // Detect slope-based divergence
  return detectSlopeDivergence(candles, rsiValues);
}

/**
 * Get swing low values for display (updated to use slope-based approach)
 * @param candles Array of candle data
 * @returns Object with slope values
 */
export function getSwingLowValues(candles: CandleDto[]): {
  priceLow1: number | null;
  priceLow2: number | null;
  priceLow3: number | null;
  rsiLow1: number | null;
  rsiLow2: number | null;
  rsiLow3: number | null;
  priceSlope: number | null;
  rsiSlope: number | null;
} {
  const divergence = getAllDivergences(candles);

  if (!divergence) {
    return {
      priceLow1: null,
      priceLow2: null,
      priceLow3: null,
      rsiLow1: null,
      rsiLow2: null,
      rsiLow3: null,
      priceSlope: null,
      rsiSlope: null,
    };
  }

  return {
    priceLow1: null,
    priceLow2: null,
    priceLow3: null,
    rsiLow1: null,
    rsiLow2: null,
    rsiLow3: null,
    priceSlope: divergence.priceSlope,
    rsiSlope: divergence.rsiSlope,
  };
}
