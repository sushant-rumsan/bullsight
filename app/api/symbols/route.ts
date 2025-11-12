import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

const KUCOIN_TICKERS_API = "https://api.kucoin.com/api/v1/market/allTickers";

interface Ticker {
  symbol: string;
  symbolName: string;
  buy: string;
  bestBidSize: string;
  sell: string;
  bestAskSize: string;
  changeRate: string;
  changePrice: string;
  open: string;
  high: string;
  low: string;
  vol: string;
  volValue: string;
  last: string;
  lastSize: string;
  averagePrice: string;
  takerFeeRate: string;
  makerFeeRate: string;
  takerCoefficient: string;
  makerCoefficient: string;
}

interface TickersResponse {
  code: string;
  data: {
    time: number;
    ticker: Ticker[];
  };
}

export async function GET(req: NextRequest) {
  try {
    // Fetch all tickers from KuCoin
    const response = await axios.get<TickersResponse>(KUCOIN_TICKERS_API);

    if (response.data.code !== "200000") {
      return NextResponse.json(
        { error: "Failed to fetch tickers from KuCoin" },
        { status: 500 }
      );
    }

    // Filter only USDT pairs (symbols ending with "-USDT")
    const usdtPairs = response.data.data.ticker.filter((ticker) =>
      ticker.symbol.endsWith("-USDT")
    );

    // Sort by volValue (descending) and take top 150
    const top150 = usdtPairs
      .sort((a, b) => parseFloat(b.volValue) - parseFloat(a.volValue))
      .slice(0, 150)
      .map((ticker) => ticker.symbol);

    return NextResponse.json(
      {
        symbols: top150,
        total: top150.length,
        timestamp: response.data.data.time,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching symbols:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unknown error",
        symbols: [],
        total: 0,
      },
      { status: 500 }
    );
  }
}
