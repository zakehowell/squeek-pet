import { describe, expect, it } from "vitest";
import { parseStatus, summarizeStatus } from "../src/core/sdk";
import { liveStatusJson } from "./helpers";

describe("SDK summaries", () => {
  it("keeps exact counters and marks old readings stale", () => {
    const raw = liveStatusJson();
    raw.measurement.cumulativeWorkUnits = "9007199254740993123";
    raw.builder.anchor.blockHeight = "9007199254740993124";
    const snapshot = parseStatus(raw);
    const status = summarizeStatus(snapshot, snapshot.generatedAt + 180000);
    expect(JSON.parse(JSON.stringify(status))).toMatchObject({
      wheel: { stale: true, cumulativeWorkUnits: "9007199254740993123" },
      settlement: { blockHeight: "9007199254740993124" },
    });
    expect(summarizeStatus(snapshot, snapshot.generatedAt).wheel?.stale).toBe(false);
  });

  it("does not report missing measurements or projections as settled facts", () => {
    const raw = liveStatusJson();
    const snapshot = parseStatus({ ...raw, measurement: null, builder: { ...raw.builder, status: "unavailable" } });
    expect(summarizeStatus(snapshot)).toMatchObject({ wheel: null, settlement: null });
  });
});
