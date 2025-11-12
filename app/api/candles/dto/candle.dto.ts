export interface CandleDto {
  time: string;
  open: number;
  close: number;
  high: number;
  low: number;
  volume: number;
}

export interface CandlesResponseDto {
  candles: CandleDto[];
  total: number;
  symbol: string;
  type: string;
}

export interface CandlesRequestDto {
  symbol?: string;
  type?: string;
  count?: number;
}
