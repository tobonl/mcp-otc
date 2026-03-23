# mcp-otc

MCP server that gives AI assistants on-demand access to [Open Telekom Cloud documentation](https://docs.otc.t-systems.com).

## Prerequisites

- Node.js 18 or newer

## Installation

```bash
git clone https://github.com/tobonl/mcp-otc.git
cd mcp-otc
npm install
npm run build
```

## Register with Claude Code

Run once to register the server globally (available in all projects):

```bash
claude mcp add --scope user otc-docs node /absolute/path/to/mcp-otc/dist/index.js
```

Replace `/absolute/path/to/mcp-otc` with the actual path on your machine. After that, every new Claude Code session will have the `otc-docs` tools available automatically.

## Register with GitHub Copilot

Each IDE requires its own configuration. Replace `/absolute/path/to/mcp-otc` with the actual path on your machine.

### VS Code

Add this to `~/.vscode/settings.json` (or via VS Code Settings UI):

```json
{
  "github.copilot.chat.mcpServers": {
    "otc-docs": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-otc/dist/index.js"]
    }
  }
}
```

### JetBrains (IntelliJ, WebStorm, etc.)

Go to **Settings → Tools → AI Assistant → Model Context Protocol (MCP)** and add a new server with the following configuration:

```json
{
  "servers": {
    "otc-docs": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-otc/dist/index.js"]
    }
  }
}
```

Alternatively, create an `mcp.json` file in your project root with the same content.

## Available tools

| Tool | Description |
|---|---|
| `search_docs` | Search the OTC service catalog by keyword — instant, no HTTP |
| `get_service_docs` | Get an overview and section links for a service; optionally fetch the index page |
| `get_api_reference` | Fetch the API reference for a service; supports drilling into sub-sections |
| `query_pricing` | Query live OTC pricing data; supports filtering by region, flavor, columns, and pagination |

## Example prompts

```
List the different VPN Gateway flavors in OTC.
How do I create an ECS instance via the OTC API?
What storage options does OTC offer?
```

## Updating

After pulling new changes, rebuild:

```bash
npm run build
```

The server is restarted automatically at the start of each session, so no re-registration is needed.

## Cache

Fetched pages are cached for 24 hours under `cache/` (git-ignored). To force a fresh fetch, delete the relevant subdirectory:

```bash
rm -rf cache/
```
