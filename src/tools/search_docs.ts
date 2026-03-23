import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { searchCatalog, getServicesByCategory } from '../catalog.js';
import type { OTCService, ServiceCategory } from '../types.js';

const BASE_URL = 'https://docs.otc.t-systems.com';

function formatService(s: OTCService): string {
  const lines = [`**${s.name}** (${s.shortName}) — ${s.category}`];
  if (s.description) lines.push(`  ${s.description}`);
  for (const sec of s.sections) {
    lines.push(`  - ${sec.name}: ${BASE_URL}/${s.slug}/${sec.path}/`);
  }
  return lines.join('\n');
}

export function registerSearchDocsTool(server: McpServer): void {
  server.tool(
    'search_docs',
    'Search the Open Telekom Cloud (OTC) service catalog by keyword. Returns matching services with links to their documentation sections. Use this to discover which OTC services are relevant to a task.',
    {
      query: z.string().min(1).describe(
        'Search keywords, e.g. "database", "container", "load balancer", "S3"',
      ),
      category: z
        .enum([
          'Computing', 'Network', 'Storage', 'Application',
          'Data Analysis', 'Container', 'Databases', 'Management', 'Security',
        ])
        .optional()
        .describe('Optionally filter results to a specific service category'),
      limit: z
        .number()
        .int()
        .min(1)
        .max(20)
        .default(10)
        .describe('Maximum number of results to return'),
    },
    async ({ query, category, limit }) => {
      try {
        let results = category
          ? getServicesByCategory(category as ServiceCategory).filter((s) => {
              const lower = query.toLowerCase();
              return (
                s.name.toLowerCase().includes(lower) ||
                s.shortName.toLowerCase().includes(lower) ||
                (s.description ?? '').toLowerCase().includes(lower)
              );
            })
          : searchCatalog(query);

        results = results.slice(0, limit);

        if (results.length === 0) {
          return {
            content: [
              {
                type: 'text',
                text: [
                  `No OTC services found matching "${query}"${category ? ` in category "${category}"` : ''}.`,
                  '',
                  'Available categories: Computing, Network, Storage, Application, Data Analysis, Container, Databases, Management, Security.',
                  'Try `get_service_docs` with a specific service name or abbreviation (e.g. "ECS", "VPC", "RDS").',
                ].join('\n'),
              },
            ],
          };
        }

        const lines = [
          `Found ${results.length} OTC service${results.length === 1 ? '' : 's'} matching "${query}"${category ? ` in ${category}` : ''}:`,
          '',
          ...results.map((s, i) => `${i + 1}. ${formatService(s)}`),
        ];

        return { content: [{ type: 'text', text: lines.join('\n') }] };
      } catch (err) {
        return { content: [{ type: 'text', text: `Error: ${String(err)}` }] };
      }
    },
  );
}
