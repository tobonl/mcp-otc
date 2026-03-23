import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..', 'cache');
export const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

interface CacheMeta {
  fetchedAt: string;
  ttlMs: number;
}

function urlToPath(url: string): string {
  // Strip protocol, then use URL path segments as directory hierarchy
  const cleaned = url.replace(/^https?:\/\//, '').replace(/[?#].*$/, '');
  // Replace any remaining unsafe chars
  const safe = cleaned.replace(/[<>:"|*]/g, '_');
  return join(ROOT, safe);
}

async function ensureDir(filePath: string): Promise<void> {
  await mkdir(dirname(filePath), { recursive: true });
}

export async function getCached(url: string): Promise<string | null> {
  const base = urlToPath(url);
  try {
    const metaRaw = await readFile(base + '.meta', 'utf8');
    const meta: CacheMeta = JSON.parse(metaRaw);
    const age = Date.now() - new Date(meta.fetchedAt).getTime();
    if (age > meta.ttlMs) return null;
    return await readFile(base + '.txt', 'utf8');
  } catch {
    return null;
  }
}

export async function setCached(url: string, content: string): Promise<void> {
  const base = urlToPath(url);
  try {
    await ensureDir(base + '.txt');
    const meta: CacheMeta = { fetchedAt: new Date().toISOString(), ttlMs: CACHE_TTL_MS };
    await writeFile(base + '.meta', JSON.stringify(meta), 'utf8');
    await writeFile(base + '.txt', content, 'utf8');
  } catch {
    // Gracefully degrade if cache dir is not writable
  }
}

export async function bustCache(url: string): Promise<void> {
  const base = urlToPath(url);
  const { unlink } = await import('node:fs/promises');
  await Promise.allSettled([unlink(base + '.txt'), unlink(base + '.meta')]);
}

export function getCacheTimestamp(url: string): Promise<string | null> {
  const base = urlToPath(url);
  return readFile(base + '.meta', 'utf8')
    .then((raw) => (JSON.parse(raw) as CacheMeta).fetchedAt)
    .catch(() => null);
}
