import { OTCError } from './types.js';
import { getCached, setCached } from './cache.js';
import { extractContent } from './extractor.js';

const USER_AGENT = 'mcp-otc/1.0 (documentation assistant)';
const TIMEOUT_MS = 10_000;

async function fetchRaw(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': USER_AGENT },
    });
    if (!res.ok) {
      throw new OTCError(
        `HTTP ${res.status} fetching ${url}`,
        res.status === 404 ? 'SECTION_NOT_FOUND' : 'FETCH_FAILED',
      );
    }
    return await res.text();
  } catch (err) {
    if (err instanceof OTCError) throw err;
    throw new OTCError(`Network error fetching ${url}: ${String(err)}`, 'FETCH_FAILED');
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetch a doc page, returning extracted markdown text.
 * Results are cached on disk for 24 h.
 */
export async function fetchDoc(url: string, maxLength?: number): Promise<string> {
  const cached = await getCached(url);
  if (cached) return cached;

  const html = await fetchRaw(url);
  const text = extractContent(html, url, maxLength);
  await setCached(url, text);
  return text;
}

/**
 * Like fetchDoc but always returns a fresh copy (bypasses cache).
 */
export async function fetchDocFresh(url: string, maxLength?: number): Promise<string> {
  const html = await fetchRaw(url);
  const text = extractContent(html, url, maxLength);
  await setCached(url, text);
  return text;
}
