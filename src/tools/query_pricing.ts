import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { OTCError } from '../types.js';

const PRICING_API_BASE = 'https://calculator.otc-service.com/en/open-telekom-price-api/';
const USER_AGENT = 'mcp-otc/1.0 (documentation assistant)';
const TIMEOUT_MS = 10_000;

interface PricingResponse {
  response: {
    httpCode: number;
    code: string;
    message: string;
    stats?: {
      count?: number;
      recordsCount?: number;
      currentPage?: number;
      maxPages?: number;
      recordsPerPage?: number;
    };
    result?: Record<string, Record<string, unknown>[]>;
    columns?: Record<string, string>;
    pagination?: Record<string, unknown>;
  };
}

function buildUrl(params: {
  service: string;
  region?: string;
  filter_by?: Record<string, string[]>;
  columns?: string[];
  limit: number;
  offset: number;
  nocache: boolean;
}): string {
  const qs = new URLSearchParams();
  qs.append('serviceName[]', params.service);
  if (params.region) qs.append('region[]', params.region);
  if (params.columns) {
    for (const col of params.columns) qs.append('columns[]', col);
  }
  if (params.filter_by) {
    for (const [col, values] of Object.entries(params.filter_by)) {
      for (const val of values) qs.append(`filterBy[${col}][]`, val);
    }
  }
  qs.append('limitMax', String(params.limit));
  qs.append('limitFrom', String(params.offset));
  qs.append('responseFormat', 'json');
  if (params.nocache) qs.append('nocache', '1');
  return `${PRICING_API_BASE}?${qs.toString()}`;
}

function formatResult(data: PricingResponse): string {
  const { response } = data;

  if (response.code !== 'Success' || !response.result) {
    return `Error from pricing API: ${response.message} (HTTP ${response.httpCode})`;
  }

  // result is { "<serviceName>": [ row, row, ... ] }
  const rows = Object.values(response.result).flat();
  if (rows.length === 0) {
    return 'No pricing data found for the given parameters.';
  }

  // Derive column keys from first row
  const colKeys = Object.keys(rows[0]);

  // Build markdown table
  const header = `| ${colKeys.join(' | ')} |`;
  const separator = `| ${colKeys.map(() => '---').join(' | ')} |`;
  const tableRows = rows
    .map((row) => `| ${colKeys.map((k) => String(row[k] ?? '').replace(/\|/g, '\\|')).join(' | ')} |`)
    .join('\n');

  const stats = response.stats;
  const statsNote = stats
    ? `*Showing ${rows.length} of ${stats.count ?? '?'} total rows (page ${stats.currentPage ?? 1}/${stats.maxPages ?? '?'})*`
    : `*${rows.length} rows returned*`;

  return [statsNote, '', header, separator, tableRows].join('\n');
}

export function registerQueryPricingTool(server: McpServer): void {
  server.tool(
    'query_pricing',
    'Query Open Telekom Cloud (OTC) pricing data. Returns current prices for cloud services such as ECS, OBS, RDS, etc. Use this to look up costs, compare instance types, or check pricing by region.',
    {
      service: z
        .string()
        .min(1)
        .describe(
          'OTC service identifier, e.g. "ecs", "obs", "rds", "evs", "nat", "eip", "elb", "dcs", "dds", "vpn", "bms", "deh".',
        ),
      region: z
        .string()
        .optional()
        .describe('Region name to filter by, e.g. "eu-de" (Frankfurt) or "eu-nl" (Amsterdam).'),
      filter_by: z
        .record(z.array(z.string()))
        .optional()
        .describe(
          'Filter results by column values. Keys are column names, values are arrays of accepted values. Example: {"opiFlavour": ["s2.medium.4", "s2.large.4"]}',
        ),
      columns: z
        .array(z.string())
        .optional()
        .describe(
          'Specific columns to include in the response, e.g. ["productName", "priceAmount", "unit", "vCpu", "ram"]. If omitted, all columns are returned.',
        ),
      limit: z
        .number()
        .int()
        .min(1)
        .max(500)
        .default(50)
        .describe('Maximum number of rows to return (1–500). Defaults to 50.'),
      offset: z
        .number()
        .int()
        .min(0)
        .default(0)
        .describe('Row offset for pagination. Defaults to 0.'),
      nocache: z
        .boolean()
        .default(false)
        .describe('Set to true to bypass the API server cache and fetch fresh pricing data.'),
    },
    async ({ service, region, filter_by, columns, limit, offset, nocache }) => {
      try {
        const url = buildUrl({ service, region, filter_by, columns, limit, offset, nocache });

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

        let raw: string;
        try {
          const res = await fetch(url, {
            signal: controller.signal,
            headers: { 'User-Agent': USER_AGENT },
          });
          if (!res.ok) {
            throw new OTCError(`HTTP ${res.status} from pricing API`, 'FETCH_FAILED');
          }
          raw = await res.text();
        } catch (err) {
          if (err instanceof OTCError) throw err;
          throw new OTCError(`Network error: ${String(err)}`, 'FETCH_FAILED');
        } finally {
          clearTimeout(timer);
        }

        let data: PricingResponse;
        try {
          data = JSON.parse(raw) as PricingResponse;
        } catch {
          throw new OTCError('Failed to parse pricing API response as JSON', 'PARSE_FAILED');
        }

        const header = [
          `## OTC Pricing — ${service.toUpperCase()}${region ? ` (${region})` : ''}`,
          `Source: ${url.split('?')[0]}`,
          '',
          '---',
          '',
        ].join('\n');

        return { content: [{ type: 'text', text: header + formatResult(data) }] };
      } catch (err) {
        const msg = err instanceof OTCError ? `${err.message} (${err.code})` : String(err);
        return { content: [{ type: 'text', text: `Error: ${msg}` }] };
      }
    },
  );
}
