import { CandleDto } from "../api/candles/dto/candle.dto";

/**
 * Calculate RSI (Relative Strength Index) for given candles
 * @param candles Array of candle data
 * @param period RSI period (default: 14)
 * @returns Array of RSI values corresponding to each candle
 */
export function calculateRSI(
  candles: CandleDto[],
  period: number = 14
): number[] {
  if (candles.length < period + 1) {
    return new Array(candles.length).fill(0);
  }

  const rsiValues: number[] = new Array(period).fill(0);
  const changes: number[] = [];

  // Calculate price changes
  for (let i = 1; i < candles.length; i++) {
    changes.push(candles[i].close - candles[i - 1].close);
  }

  // Calculate initial average gain and loss
  let avgGain = 0;
  let avgLoss = 0;

  for (let i = 0; i < period; i++) {
    if (changes[i] > 0) {
      avgGain += changes[i];
    } else {
      avgLoss += Math.abs(changes[i]);
    }
  }

  avgGain = avgGain / period;
  avgLoss = avgLoss / period;

  // Calculate RSI for the first valid point
  if (avgLoss === 0) {
    rsiValues.push(100);
  } else {
    const rs = avgGain / avgLoss;
    const rsi = 100 - 100 / (1 + rs);
    rsiValues.push(rsi);
  }

  // Calculate RSI for remaining points using Wilder's smoothing method
  for (let i = period; i < changes.length; i++) {
    const change = changes[i];
    let gain = 0;
    let loss = 0;

    if (change > 0) {
      gain = change;
    } else {
      loss = Math.abs(change);
    }

    // Wilder's smoothing
    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    if (avgLoss === 0) {
      rsiValues.push(100);
    } else {
      const rs = avgGain / avgLoss;
      const rsi = 100 - 100 / (1 + rs);
      rsiValues.push(rsi);
    }
  }

  return rsiValues;
}
