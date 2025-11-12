export const TRADING_SYMBOLS = [
  "XMR-USDT",
  "BTC-USDT",
  "ETH-USDT",
  "DASH-USDT",
  "ZEC-USDT",
  "TRUMP-USDT",
  "ZEN-USDT",
  "MINA-USDT",
] as const;

export type TradingSymbol = (typeof TRADING_SYMBOLS)[number];
