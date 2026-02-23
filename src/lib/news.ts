export interface Article {
  id: string;
  title: string;
  description: string;
  link: string;
  source: string;
  date: Date;
  region: 'local' | 'global';
  sector: 'banking' | 'macro' | 'equities' | 'crypto' | 'general';
  image: string;
  isFeatured: boolean;
}

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1200';

export async function fetchNews(): Promise<Article[]> {
  try {
    const res = await fetch('/api/news');
    if (!res.ok) throw new Error('API failed');
    const data = await res.json();
    return data.map((a: any, i: number) => ({
      ...a,
      date: new Date(a.date),
      isFeatured: i === 0,
    }));
  } catch (e) {
    console.error(e);
    return FALLBACK_NEWS;
  }
}

// Fallback articles
export const FALLBACK_NEWS: Article[] = [
  {
    id: 'f1', title: 'TBC Bank Reports Record Quarterly Earnings Amid Georgian Economic Growth',
    description: 'TBC Bank Group PLC reported record earnings driven by strong loan growth and improved net interest margins across its Georgian operations.',
    link: '#', source: 'Reuters Business', date: new Date(Date.now() - 3 * 3600000), region: 'local', sector: 'banking', image: FALLBACK_IMAGE, isFeatured: true,
  },
  {
    id: 'f2', title: 'Federal Reserve Signals Potential Rate Adjustment in Coming Months',
    description: 'Fed officials indicated a data-dependent approach to monetary policy decisions as inflation metrics show mixed signals.',
    link: '#', source: 'CNBC', date: new Date(Date.now() - 5 * 3600000), region: 'global', sector: 'macro', image: FALLBACK_IMAGE, isFeatured: false,
  },
  {
    id: 'f3', title: 'European Equity Markets Rally on Strong Corporate Earnings Season',
    description: 'Major European indices posted gains as corporate earnings broadly exceeded analyst expectations across sectors.',
    link: '#', source: 'Reuters Business', date: new Date(Date.now() - 7 * 3600000), region: 'global', sector: 'equities', image: FALLBACK_IMAGE, isFeatured: false,
  },
  {
    id: 'f4', title: 'Bank of Georgia Expands Digital Banking Services Across Region',
    description: 'Bank of Georgia Group announced significant investment in digital infrastructure to serve growing demand for mobile banking.',
    link: '#', source: 'Georgia Today', date: new Date(Date.now() - 8 * 3600000), region: 'local', sector: 'banking', image: FALLBACK_IMAGE, isFeatured: false,
  },
  {
    id: 'f5', title: 'Bitcoin Surges Past Key Resistance Level as Institutional Demand Grows',
    description: 'Cryptocurrency markets showed strength as Bitcoin broke through technical resistance with increased institutional buying.',
    link: '#', source: 'CNBC', date: new Date(Date.now() - 10 * 3600000), region: 'global', sector: 'crypto', image: FALLBACK_IMAGE, isFeatured: false,
  },
  {
    id: 'f6', title: 'Georgian National Bank Maintains Interest Rate Policy Amid Stable Inflation',
    description: 'The NBG kept its policy rate unchanged citing stable macroeconomic indicators and controlled inflationary pressures.',
    link: '#', source: 'Georgia Today', date: new Date(Date.now() - 12 * 3600000), region: 'local', sector: 'macro', image: FALLBACK_IMAGE, isFeatured: false,
  },
];
