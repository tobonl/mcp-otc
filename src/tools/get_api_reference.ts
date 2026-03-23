import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { findService, closestMatches } from '../catalog.js';
import { fetchDoc } from '../fetcher.js';
import { getCacheTimestamp } from '../cache.js';
import { OTCError } from '../types.js';

const BASE_URL = 'https://docs.otc.t-systems.com';

export function registerGetApiReferenceTool(server: McpServer): void {
  server.tool(
    'get_api_reference',
    'Fetch the API reference documentation for a specific Open Telekom Cloud (OTC) service. Returns the API reference index or a specific sub-section. Use this to look up API endpoints, request/response parameters, and error codes.',
    {
      service: z.string().min(1).describe(
        'Service name, abbreviation, or slug. Examples: "ECS", "VPC", "OBS", "RDS", "CCE"',
      ),
      section: z
        .string()
        .optional()
        .describe(
          'Specific sub-section path within the API reference, e.g. "apis", "before_you_start", "error_codes". If omitted, returns the top-level API reference index which lists all available sections.',
        ),
      max_length: z
        .number()
        .int()
        .min(1000)
        .max(50000)
        .default(8000)
        .describe('Maximum characters to return. Increase for detailed API specifications.'),
    },
    async ({ service, section, max_length }) => {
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

        const apiRefSection = svc.sections.find(
          (s) => s.name === 'API Reference' || s.path === 'api-ref',
        );

        if (!apiRefSection) {
          const available = svc.sections.map((s) => s.name).join(', ');
          return {
            content: [
              {
                type: 'text',
                text: `${svc.name} does not have an API Reference section.\nAvailable sections: ${available}.\n\nUse \`get_service_docs\` with service="${service}" to see all documentation.`,
              },
            ],
          };
        }

        // Build URL: base api-ref page or a specific section underneath it
        const apiRefBase = `${BASE_URL}/${svc.slug}/${apiRefSection.path}`;
        const url = section
          ? `${apiRefBase}/${section.replace(/\/$/, '')}/index.html`
          : `${apiRefBase}/index.html`;

        let content: string;
        try {
          content = await fetchDoc(url, max_length);
        } catch (err) {
          if (err instanceof OTCError && err.code === 'SECTION_NOT_FOUND' && section) {
            return {
              content: [
                {
                  type: 'text',
                  text: [
                    `Section "${section}" not found in ${svc.name} API Reference (HTTP 404).`,
                    `Tried: ${url}`,
                    '',
                    `Call \`get_api_reference\` without a \`section\` to see the index and discover available sections.`,
                  ].join('\n'),
                },
              ],
            };
          }
          throw err;
        }

        const cachedAt = await getCacheTimestamp(url);
        const cacheNote = cachedAt ? `*(cached at ${cachedAt})*` : '*(freshly fetched)*';

        const header = [
          `## ${svc.name} — API Reference${section ? ` / ${section}` : ''}`,
          `URL: ${url}`,
          cacheNote,
          '',
          '---',
          '',
        ].join('\n');

        return { content: [{ type: 'text', text: header + content }] };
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
