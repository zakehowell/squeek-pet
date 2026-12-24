// Run from the checkout after npm run build:sdk. In a consuming app import "squeek-pet-sdk".
import { readFile } from "node:fs/promises";
import { parseStatus, readStatus, summarizeStatus } from "../packages/sdk/dist/sdk.js";

if (process.argv[2] === "--fixture") {
  const file = new URL("../tests/fixtures/status-idle-20261030.json", import.meta.url);
  const recorded = parseStatus(JSON.parse(await readFile(file, "utf8")));
  console.log(JSON.stringify({ ...summarizeStatus(recorded), source: "recorded-fixture" }, null, 2));
} else {
  const result = await readStatus();
  if (result.ok) console.log(JSON.stringify(summarizeStatus(result.snapshot), null, 2));
  else {
    console.error("SqueekChain status unavailable", result.failure);
    process.exitCode = 1;
  }
}
