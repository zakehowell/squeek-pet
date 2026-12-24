# Squeek Pet SDK

Independent read-only JavaScript and TypeScript client for the SqueekChain status API on Sepolia. No API key, wallet or desktop installation. The package exports ES modules and TypeScript declarations. Use Node 22.12+ or a modern browser with fetch and AbortSignal.timeout.

## Build and install

From the repository root, run `npm ci`, then `npm run build:sdk` and `npm pack ./packages/sdk`. Install the resulting local archive in your own project with `npm install /path/to/squeek-pet-sdk-0.1.3.tgz`. No registry publication is required.

```js
import { readStatus, summarizeStatus } from "squeek-pet-sdk";

const result = await readStatus();
if (!result.ok) {
  console.error(result.failure.kind, result.failure.retryAfterMs);
} else {
  const { wheel, settlement, generatedAt } = summarizeStatus(result.snapshot);
  if (wheel && !wheel.stale && wheel.provenance === "hardware") {
    console.log(generatedAt, wheel.coreStatus, wheel.rpm);
  }
  console.log("Settled height", settlement?.blockHeight ?? "unknown");
}
```

## Data contract

- `readStatus()` issues one GET to `https://api.squeekchain.com/v1/status` with a ten-second default timeout. Pass an AbortSignal to control cancellation. Check the returned `ok` flag. Respect Retry-After before retrying.
- `createStatusClient()` keeps a last snapshot and reports whether the revision changed between reads. Supply a fetch implementation for tests.
- `parseStatus(raw)` validates schema version 1 and throws InvalidStatusError or UnsupportedSchemaError on bad input. Parsed counters are bigint. Timestamps are epoch milliseconds.
- `summarizeStatus(snapshot)` returns a JSON-safe view with ISO dates and decimal-string counters. Missing measurements and settlement are null. The confirmed frontier comes from builder.anchor, never builder.projected. Check provenance, timestamps and freshness before describing activity. Wheel rotation cannot identify what moved the wheel.

See the [checkout examples](https://github.com/zakehowell/squeek-pet/tree/main/examples) and [upstream documentation](https://docs.squeekchain.com/developers/api/).
