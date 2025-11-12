import { NextRequest, NextResponse } from "next/server";
import { CandlesService } from "../services/candles.service";
import { CandlesResponseDto, CandlesRequestDto } from "../dto/candle.dto";

export class CandlesController {
  private candlesService: CandlesService;

  constructor() {
    this.candlesService = new CandlesService();
  }

  async getCandles(
    req: NextRequest
  ): Promise<NextResponse<CandlesResponseDto>> {
    try {
      const searchParams = req.nextUrl.searchParams;
      const symbol = searchParams.get("symbol") || "XMR-USDT";
      const type = searchParams.get("type") || "1hour";
      const count = searchParams.get("count")
        ? parseInt(searchParams.get("count")!)
        : 300;

      const candles = await this.candlesService.fetchLatestCandles(
        symbol,
        type,
        count
      );

      const response: CandlesResponseDto = {
        candles,
        total: candles.length,
        symbol,
        type,
      };

      return NextResponse.json(response, { status: 200 });
    } catch (error) {
      return NextResponse.json(
        {
          candles: [],
          total: 0,
          symbol: "",
          type: "",
          error: error instanceof Error ? error.message : "Unknown error",
        },
        { status: 500 }
      );
    }
  }
}
