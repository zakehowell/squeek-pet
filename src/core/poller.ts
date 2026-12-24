import type { StatusClient } from "./api";
import type { FetchOutcome } from "./types";

export interface PollerOptions {
  client: StatusClient;
  intervalMs: () => number;
  onResult: (outcome: FetchOutcome, at: number) => void;
  now?: () => number;
  setTimer?: (fn: () => void, ms: number) => unknown;
  clearTimer?: (handle: unknown) => void;
}

export const MAX_BACKOFF_MS = 60_000;

/** Delay before the next poll: the normal interval, Retry-After, or exponential backoff. */
export function nextDelay(outcome: FetchOutcome, interval: number, failures: number): number {
  if (outcome.ok) return interval;
  const failure = outcome.failure;
  const backoff = Math.min(MAX_BACKOFF_MS, interval * 2 ** Math.min(failures, 6));
  switch (failure.kind) {
    case "rate_limited":
      return Math.max(interval, failure.retryAfterMs);
    case "http":
      return Math.max(interval, failure.retryAfterMs ?? backoff);
    case "unsupported_schema":
      return MAX_BACKOFF_MS;
    default:
      return backoff;
  }
}

export function createPoller(options: PollerOptions) {
  const now = options.now ?? (() => Date.now());
  const setTimer = options.setTimer ?? ((fn: () => void, ms: number) => setTimeout(fn, ms));
  const clearTimer = options.clearTimer ?? ((handle: unknown) => clearTimeout(handle as ReturnType<typeof setTimeout>));
  let timer: unknown = null;
  let running = false;
  let inFlight = false;
  let failures = 0;
  let session = 0;
  let retryAt = 0;

  async function poll() {
    if (!running || inFlight) return;
    timer = null;
    const wait = retryAt - now();
    if (wait > 0) {
      schedule(wait);
      return;
    }
    const startedIn = session;
    inFlight = true;
    const outcome = await options.client.fetchStatus(now());
    inFlight = false;
    // The server's cooldown survives Wake, preference changes and demo mode.
    if (!outcome.ok && (outcome.failure.kind === "http" || outcome.failure.kind === "rate_limited")) {
      retryAt = now() + (outcome.failure.retryAfterMs ?? 0);
    }
    if (!running) return;
    if (startedIn !== session) {
      // A new live session started while the last request was still pending.
      void poll();
      return;
    }
    failures = outcome.ok ? 0 : failures + 1;
    options.onResult(outcome, now());
    if (running && startedIn === session) schedule(nextDelay(outcome, options.intervalMs(), failures - 1));
  }

  function schedule(ms: number) {
    if (timer !== null) clearTimer(timer);
    timer = setTimer(() => void poll(), Math.min(ms, 2_147_483_647));
  }

  return {
    start() {
      if (running) return;
      running = true;
      void poll();
    },
    stop() {
      running = false;
      session++;
      failures = 0;
      if (timer !== null) clearTimer(timer);
      timer = null;
    },
    /** Poll as soon as possible, e.g. after the interval setting changed. */
    pollSoon() {
      if (running && !inFlight) schedule(Math.max(0, retryAt - now()));
    },
    get running() {
      return running;
    },
  };
}
