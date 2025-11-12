import axios from "axios";
import { CandleDto } from "../dto/candle.dto";

const KUCOIN_API = "https://api.kucoin.com/api/v1/market/candles";

export class CandlesService {
  /**
   * Fetch latest candles from KuCoin.
   * @param symbol e.g. "BTC-USDT"
   * @param type e.g. "1hour", "4hour", "1day"
   * @param count number of latest candles to fetch (default: 300)
   */
  async fetchLatestCandles(
    symbol: string = "XMR-USDT",
    type: string = "1hour",
    count: number = 300
  ): Promise<CandleDto[]> {
    const url = `${KUCOIN_API}?symbol=${symbol}&type=${type}`;
    const res = await axios.get<{ data: string[][] }>(url);

    // KuCoin returns most recent first (descending order)
    let candles = res.data.data;

    // Keep only the latest `count` candles
    candles = candles.slice(0, count).reverse(); // reverse to chronological order

    // Format for easier use
    const formatted: CandleDto[] = candles.map((c) => ({
      time: new Date(parseInt(c[0]) * 1000).toISOString(),
      open: parseFloat(c[1]),
      close: parseFloat(c[2]),
      high: parseFloat(c[3]),
      low: parseFloat(c[4]),
      volume: parseFloat(c[5]),
    }));

    return formatted;
  }
}
