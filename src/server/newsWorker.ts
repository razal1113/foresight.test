import RSSParser from 'rss-parser';
import { parse } from 'node-html-parser';
import type { ViteDevServer } from 'vite';

const CACHE_DURATION = 15 * 60 * 1000; // 15 mins
let newsCache: any[] | null = null;
let lastFetchTime = 0;

const parser = new RSSParser({
  customFields: {
    item: ['media:content', 'media:thumbnail', 'content']
  }
});

const FEEDS = [
  { url: 'https://news.google.com/rss/search?q=finance', source: 'Google News', region: 'global' },
  { url: 'https://news.google.com/rss/search?q=Georgia+finance', source: 'Google News Georgia', region: 'local' },
];

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1200';

const SECTOR_KEYWORDS: Record<string, string[]> = {
  banking: ['bank', 'loan', 'rate', 'lend', 'credit', 'gel', 'lari', 'deposit', 'nbg', 'tbc', 'bog', 'georgian'],
  macro: ['inflation', 'gdp', 'policy', 'interest rate', 'monetary', 'fiscal', 'growth', 'recession', 'fed', 'ecb'],
  equities: ['stock', 'shares', 'market', 'index', 'equity', 'ipo', 'dividend', 'earnings', 'rally', 'correction'],
  crypto: ['bitcoin', 'crypto', 'blockchain', 'defi', 'digital asset', 'stablecoin', 'ethereum', 'token'],
};

function classifySector(text: string): string {
  const lower = text.toLowerCase();
  let bestSector = 'general';
  let bestCount = 0;
  for (const [sector, keywords] of Object.entries(SECTOR_KEYWORDS)) {
    const count = keywords.filter(k => lower.includes(k)).length;
    if (count > bestCount) {
      bestCount = count;
      bestSector = sector;
    }
  }
  return bestSector;
}

function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

function stripHtml(html: string): string {
  if (!html) return '';
  const root = parse(html);
  return root.textContent.trim();
}

async function extractOgImage(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const root = parse(html);
    const ogImage = root.querySelector('meta[property="og:image"]')?.getAttribute('content');
    return ogImage || null;
  } catch (e) {
    return null;
  }
}

function extractImageFromContent(html: string): string | null {
  if (!html) return null;
  const root = parse(html);
  const img = root.querySelector('img');
  return img ? img.getAttribute('src') || null : null;
}

async function fetchAndProcessNews() {
  const allArticles: any[] = [];
  
  for (const feed of FEEDS) {
    try {
      const parsed = await parser.parseURL(feed.url);
      
      // Limit to 15 per feed to cap total external requests
      const items = parsed.items.slice(0, 15);
      
      for (const item of items) {
        const title = item.title?.trim() || '';
        if (!title) continue;
        
        let image = null;
        
        // 1. check enclosure
        if (item.enclosure?.url) {
          image = item.enclosure.url;
        } 
        // 2. check media:content
        else if (item['media:content']?.['$']?.url) {
          image = item['media:content']['$'].url;
        } 
        // 3. check media:thumbnail
        else if (item['media:thumbnail']?.['$']?.url) {
          image = item['media:thumbnail']['$'].url;
        } 
        // 4. Extract from embedded content
        else if (item.content) {
          image = extractImageFromContent(item.content);
        }
        
        // 5. Fetch OG image
        if (!image && item.link) {
          image = await extractOgImage(item.link);
        }
        
        const description = stripHtml(item.contentSnippet || item.content || '').slice(0, 160);
        const combined = `${title} ${description}`;
        
        // Google News structure often encapsulates source in <source> tag, else creator, else default
        // @ts-ignore
        const sourceName = item.source || item.creator || feed.source;
        
        allArticles.push({
          id: hashString(title + feed.source),
          title,
          description,
          link: item.link || '#',
          source: typeof sourceName === 'object' ? sourceName._ || sourceName.content : sourceName,
          date: item.isoDate || new Date().toISOString(),
          region: feed.region,
          sector: classifySector(combined),
          image: image || FALLBACK_IMAGE,
        });
      }
    } catch(e) {
      console.error('Failed to fetch feed:', feed.url, e);
    }
  }
  
  const seenTitles = new Set<string>();
  const uniqueArticles: any[] = [];
  
  for (const article of allArticles) {
      const normalized = article.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!seenTitles.has(normalized)) {
          seenTitles.add(normalized);
          uniqueArticles.push(article);
      }
  }
  
  uniqueArticles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  // Return top 20
  return uniqueArticles.slice(0, 20);
}

export function setupNewsApi(server: ViteDevServer) {
  server.middlewares.use('/api/news', async (req, res, next) => {
    // Vite middleware strips the route prefix, so the path is '/' or ''
    if (req.url !== '/' && req.url !== '') {
      return next();
    }
    
    if (req.method !== 'GET') {
      res.statusCode = 405;
      res.end('Method not allowed');
      return;
    }
    
    res.setHeader('Content-Type', 'application/json');
    
    const now = Date.now();
    if (newsCache && (now - lastFetchTime < CACHE_DURATION)) {
      res.end(JSON.stringify(newsCache));
      return;
    }
    
    try {
      const articles = await fetchAndProcessNews();
      newsCache = articles;
      lastFetchTime = now;
      res.end(JSON.stringify(articles));
    } catch (e) {
      console.error(e);
      res.statusCode = 500;
      res.end(JSON.stringify({ error: 'Failed to fetch news' }));
    }
  });
}
