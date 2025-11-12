import { NextRequest } from "next/server";
import { CandlesController } from "./controllers/candles.controller";

const candlesController = new CandlesController();

export async function GET(req: NextRequest) {
  return candlesController.getCandles(req);
}
