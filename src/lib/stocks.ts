export interface StockData {
  symbol: string;
  name: string;
  price: number;
  prevClose: number;
  change: number;
  changePct: number;
  currency: string;
  exchange: string;
  marketState: string;
  updatedAt: Date;
  sparkline: number[];
}

const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

const STOCKS = [
  { symbol: 'TBCG.L', name: 'TBC Bank' },
  { symbol: 'BGEO.L', name: 'Bank of Georgia' },
];

async function fetchSingleStock(symbol: string, name: string): Promise<StockData> {
  const url = `${CORS_PROXY}${encodeURIComponent(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=1mo`)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${symbol}`);
  const data = await res.json();
  const result = data.chart.result[0];
  const meta = result.meta;
  const closes: (number | null)[] = result.indicators.quote[0].close;

  const price = meta.regularMarketPrice;
  const prevClose = meta.chartPreviousClose;

  return {
    symbol: meta.symbol,
    name,
    price,
    prevClose,
    change: price - prevClose,
    changePct: ((price - prevClose) / prevClose) * 100,
    currency: meta.currency === 'GBp' ? 'GBX' : meta.currency,
    exchange: meta.exchangeName,
    marketState: meta.marketState,
    updatedAt: new Date(meta.regularMarketTime * 1000),
    sparkline: closes.filter((c): c is number => c !== null).slice(-30),
  };
}

export async function fetchStocks(): Promise<StockData[]> {
  const results = await Promise.allSettled(
    STOCKS.map(s => fetchSingleStock(s.symbol, s.name))
  );
  return results
    .filter((r): r is PromiseFulfilledResult<StockData> => r.status === 'fulfilled')
    .map(r => r.value);
}

// Fallback data for when API fails
export const FALLBACK_STOCKS: StockData[] = [
  {
    symbol: 'TBCG.L',
    name: 'TBC Bank',
    price: 2740,
    prevClose: 2706,
    change: 34,
    changePct: 1.26,
    currency: 'GBX',
    exchange: 'LSE',
    marketState: 'CLOSED',
    updatedAt: new Date(),
    sparkline: [2680, 2695, 2710, 2700, 2715, 2730, 2720, 2705, 2718, 2735, 2740, 2725, 2710, 2698, 2715, 2728, 2745, 2738, 2720, 2730, 2742, 2750, 2735, 2728, 2715, 2720, 2730, 2738, 2745, 2740],
  },
  {
    symbol: 'BGEO.L',
    name: 'Bank of Georgia',
    price: 4360,
    prevClose: 4377,
    change: -17,
    changePct: -0.38,
    currency: 'GBX',
    exchange: 'LSE',
    marketState: 'CLOSED',
    updatedAt: new Date(),
    sparkline: [4400, 4385, 4370, 4395, 4380, 4365, 4350, 4370, 4385, 4390, 4375, 4360, 4345, 4355, 4370, 4380, 4365, 4350, 4340, 4355, 4370, 4385, 4375, 4360, 4350, 4355, 4365, 4370, 4360, 4360],
  },
];
