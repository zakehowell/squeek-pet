# Squeek Pet MCP server

A local, read-only stdio server for MCP clients. Its tools take an empty object. They share a single pending request, cache the result for three seconds and honor longer Retry-After delays. No HTTP listener or API key is needed.

From a checkout with Node 22.12+ run the following in the repository root.

```sh
npm ci
npm run build:sdk
npm ci --prefix packages/mcp
npm --prefix packages/mcp test
node examples/agent.mjs --fixture
```

| Tool | Result |
| --- | --- |
| squeek_status | Wheel and settled chain data from one response |
| squeek_wheel | RPM, speed, distance, work, observation time, freshness and provenance |
| squeek_settlement | Settled block height, round, confirmation time and transaction hash when available |

Each result includes source and generation time. Counters are decimal strings. Null means unavailable. Report a stale reading as historical. A failed live read returns a tool error. The server never falls back to a recording by itself.

### Codex TOML

```toml
[mcp_servers.squeek_pet]
command = "node"
args = ["/absolute/path/to/squeek-pet/packages/mcp/server.mjs"]
```

### Claude Code project configuration

```json
{
  "mcpServers": {
    "squeek_pet": {
      "command": "node",
      "args": ["/absolute/path/to/squeek-pet/packages/mcp/server.mjs"]
    }
  }
}
```

### Hermes Agent YAML

```yaml
mcp_servers:
  squeek_pet:
    command: node
    args:
      - /absolute/path/to/squeek-pet/packages/mcp/server.mjs
```

Replace the path with the absolute server file on your machine. Use the full Node executable path if your client has a different PATH. Add `--fixture` as a second argument for offline testing only. That mode reads the bundled October 2026 recording and reports `recorded-fixture`. Remove the argument and restart the client for public API reads.

Try asking the agent to call squeek_status and report the observation time, data source and latest confirmed height. Only describe wheel activity as current for fresh hardware data.
