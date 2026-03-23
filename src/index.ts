import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { registerSearchDocsTool } from './tools/search_docs.js';
import { registerGetServiceDocsTool } from './tools/get_service_docs.js';
import { registerGetApiReferenceTool } from './tools/get_api_reference.js';
import { registerQueryPricingTool } from './tools/query_pricing.js';

const server = new McpServer({
  name: 'mcp-otc',
  version: '1.0.0',
});

registerSearchDocsTool(server);
registerGetServiceDocsTool(server);
registerGetApiReferenceTool(server);
registerQueryPricingTool(server);

const transport = new StdioServerTransport();
await server.connect(transport);
