import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

test("real stdio negotiation, discovery and reads from a labelled recording", { timeout: 15000 }, async () => {
  const client = new Client({ name: "squeek-tests", version: "1.0.0" });
  const server = fileURLToPath(new URL("./server.mjs", import.meta.url));
  try {
    await client.connect(new StdioClientTransport({ command: process.execPath, args: [server, "--fixture"] }));
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((t) => t.name).sort(), ["squeek_settlement", "squeek_status", "squeek_wheel"]);
    for (const tool of tools) {
      assert.equal(tool.annotations.readOnlyHint, true);
      const result = await client.callTool({ name: tool.name, arguments: {} });
      assert.ok(!result.isError, result.content[0].text);
      const data = result.structuredContent;
      assert.deepEqual(JSON.parse(result.content[0].text), data);
      assert.equal(data.source, "recorded-fixture");
      if (tool.name === "squeek_wheel") assert.ok(!("settlement" in data));
      else assert.equal(data.settlement.blockHeight, "4135");
      if (tool.name === "squeek_settlement") assert.ok(!("wheel" in data));
      else assert.equal(data.wheel.cumulativeWorkUnits, "45957");
    }
  } finally {
    await client.close();
  }
});
