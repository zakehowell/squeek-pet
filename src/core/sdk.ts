// Public, read-only entry point shared with the pet. No desktop or DOM runtime imports.
import { createStatusClient } from "./api.js";
import { isStale } from "./telemetry.js";
import type { StatusSnapshot } from "./types.js";

export { API_BASE, STATUS_PATH, createStatusClient, retryAfterMs, type StatusClient } from "./api.js";
export { parseStatus, isStale, InvalidStatusError, UnsupportedSchemaError } from "./telemetry.js";
export type * from "./types.js";

/** One bounded, unauthenticated read. No automatic retries or demo fallback. */
export function readStatus(signal: AbortSignal = AbortSignal.timeout(10_000)) {
  return createStatusClient((url, init) => fetch(url, { ...init, signal, redirect: "error" })).fetchStatus();
}

/** A JSON-safe view for agents. Use decimal strings even above Number.MAX_SAFE_INTEGER. */
export function summarizeStatus(snapshot: StatusSnapshot, now = Date.now()) {
  const { measurement, settlement } = snapshot;
  return {
    source: snapshot.source,
    generatedAt: new Date(snapshot.generatedAt).toISOString(),
    wheel: measurement && {
      provenance: measurement.provenance,
      stale: isStale(measurement, Math.max(now, snapshot.generatedAt)),
      observedAt: new Date(measurement.observedAt).toISOString(),
      coreStatus: measurement.coreStatus,
      rpm: measurement.rpm,
      speedMmPerSecond: measurement.speedMmPerSecond,
      distanceMm: measurement.distanceMm,
      cumulativeWorkUnits: measurement.cumulativeWorkUnits.toString(),
    },
    settlement: settlement && {
      blockHeight: settlement.blockHeight.toString(),
      settledThroughRound: settlement.settledThroughRound.toString(),
      confirmedAt: settlement.confirmedAt === null ? null : new Date(settlement.confirmedAt).toISOString(),
      transactionHash: /^0x[0-9a-fA-F]{64}$/.test(settlement.transactionHash ?? "") ? settlement.transactionHash : null,
    },
  };
}
