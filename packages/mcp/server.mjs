import { readFile } from "node:fs/promises";
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
import { parseStatus, readStatus, summarizeStatus } from "squeek-pet-sdk";
import pkg from "./package.json" with { type: "json" };

const fixture = process.argv.includes("--fixture");
const server = new McpServer({ name: "squeek-pet", version: pkg.version });
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: !fixture };

// All three tools share one request and one cooldown. Never substitute fixture data on failure.
let pending;
let cached;
let nextRead = 0;
async function read() {
  if (fixture) {
    const file = new URL("../../tests/fixtures/status-idle-20261030.json", import.meta.url);
    return { ok: true, snapshot: parseStatus(JSON.parse(await readFile(file, "utf8"))) };
  }
  if (cached && Date.now() < nextRead) return cached;
  if (!pending) {
    pending = readStatus().then((result) => {
      const retry = result.ok ? 0 : result.failure.retryAfterMs ?? 0;
      nextRead = Date.now() + Math.max(3000, retry);
      cached = result;
      return result;
    }).finally(() => { pending = undefined; });
  }
  return pending;
}

const tools = {
  squeek_status: "Read wheel and settled chain data in a single snapshot.",
  squeek_wheel: "Read wheel provenance, freshness, RPM, distance and cumulative work.",
  squeek_settlement: "Read the settled builder anchor on Sepolia, excluding projected blocks.",
};
for (const [name, description] of Object.entries(tools)) {
  server.registerTool(name, {
    description: description + " Null means unknown. Never present stale or recorded data as live.",
    inputSchema: z.strictObject({}),
    annotations,
  }, async () => {
    const result = await read();
    if (!result.ok) {
      const { kind, status, retryAfterMs } = result.failure;
      return { isError: true, content: [{ type: "text", text: JSON.stringify({ unavailable: true, kind, status, retryAfterMs }) }] };
    }
    const { source, generatedAt, wheel, settlement } = summarizeStatus(result.snapshot);
    const data = { source: fixture ? "recorded-fixture" : source, generatedAt };
    if (name !== "squeek_settlement") data.wheel = wheel;
    if (name !== "squeek_wheel") data.settlement = settlement;
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data };
  });
}
await server.connect(new StdioServerTransport());
