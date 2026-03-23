import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { findService, closestMatches } from '../catalog.js';
import { fetchDoc } from '../fetcher.js';
import { getCacheTimestamp } from '../cache.js';
import { OTCError } from '../types.js';

const BASE_URL = 'https://docs.otc.t-systems.com';

export function registerGetServiceDocsTool(server: McpServer): void {
  server.tool(
    'get_service_docs',
    'Get documentation overview for a specific Open Telekom Cloud (OTC) service. Returns available documentation sections with their URLs. Optionally fetches the table of contents for a section (e.g. "umn" for the User Guide, "api-ref" for the API Reference) so you can discover sub-page links without guessing URLs.',
    {
      service: z.string().min(1).describe(
        'Service name, abbreviation, or slug. Examples: "ECS", "elastic-cloud-server", "Object Storage Service", "VPC", "RDS"',
      ),
      section: z
        .string()
        .optional()
        .describe(
          'Section path to fetch the table of contents for (e.g. "umn", "api-ref", "best-practices"). If omitted with include_content=true, the first available section index is fetched.',
        ),
      include_content: z
        .boolean()
        .default(false)
        .describe(
          'If true, fetches and returns the section index page (table of contents with sub-page links). If false (default), returns only section links.',
        ),
      max_length: z
        .number()
        .int()
        .min(1000)
        .max(50000)
        .default(8000)
        .describe('Maximum characters to return when include_content is true'),
    },
    async ({ service, section, include_content, max_length }) => {
      try {
        const svc = findService(service);

        if (!svc) {
          const suggestions = closestMatches(service);
          const hint =
            suggestions.length > 0
              ? `\nDid you mean: ${suggestions.map((s) => `${s.shortName} (${s.name})`).join(', ')}?`
              : '';
          return {
            content: [
              {
                type: 'text',
                text: `Service "${service}" not found in the OTC catalog.${hint}\n\nUse \`search_docs\` to discover available services.`,
              },
            ],
          };
        }

        const indexUrl = `${BASE_URL}/${svc.slug}/index.html`;

        const header = [
          `## ${svc.name} (${svc.shortName})`,
          `Category: ${svc.category}`,
          svc.description ? `Description: ${svc.description}` : '',
          `Index: ${indexUrl}`,
          '',
          '### Available documentation sections',
          ...svc.sections.map((sec) => `- **${sec.name}**: ${BASE_URL}/${svc.slug}/${sec.path}/`),
        ]
          .filter(Boolean)
          .join('\n');

        if (!include_content) {
          return { content: [{ type: 'text', text: header }] };
        }

        // Resolve which section to fetch: explicit > first available
        const targetSection = section
          ? svc.sections.find((s) => s.path === section || s.name.toLowerCase() === section.toLowerCase())
          : svc.sections[0];

        const fetchUrl = targetSection
          ? `${BASE_URL}/${svc.slug}/${targetSection.path}/index.html`
          : indexUrl;

        const sectionLabel = targetSection ? ` / ${targetSection.name}` : '';

        const content = await fetchDoc(fetchUrl, max_length);
        const cachedAt = await getCacheTimestamp(fetchUrl);
        const cacheNote = cachedAt ? `*(cached at ${cachedAt})*` : '*(freshly fetched)*';

        const fetchHeader = [
          `## ${svc.name} (${svc.shortName})${sectionLabel}`,
          `URL: ${fetchUrl}`,
          cacheNote,
          '',
          '---',
          '',
        ].join('\n');

        return {
          content: [
            {
              type: 'text',
              text: `${header}\n\n---\n\n${fetchHeader}${content}`,
            },
          ],
        };
      } catch (err) {
        const msg =
          err instanceof OTCError
            ? `${err.message} (${err.code})`
            : String(err);
        return { content: [{ type: 'text', text: `Error: ${msg}` }] };
      }
    },
  );
}
