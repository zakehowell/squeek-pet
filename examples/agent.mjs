// Run "node examples/agent.mjs --fixture" for a complete offline MCP round trip.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const server = fileURLToPath(new URL("../packages/mcp/server.mjs", import.meta.url));
const require = createRequire(server);
const { Client } = require("@modelcontextprotocol/client");
const { StdioClientTransport } = require("@modelcontextprotocol/client/stdio");
const client = new Client({ name: "squeek-example", version: "1.0.0" });
const args = [server];
if (process.argv.includes("--fixture")) args.push("--fixture");
try {
  await client.connect(new StdioClientTransport({ command: process.execPath, args }));
  const result = await client.callTool({ name: "squeek_status", arguments: {} });
  if (result.isError) throw new Error(result.content[0].text);
  console.log(result.structuredContent);
} finally {
  await client.close();
}
