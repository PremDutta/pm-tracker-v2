// A soft time budget for one scan run.
//
// Runs started failing on 2026-12-28 with "exceeded 15 minutes; aborting
// without saving": Workday and Eightfold answer 429 in waves, and the retry
// backoff (20s + 60s + 150s per board, across 15 boards) could spend more than
// the whole budget asleep. The hard watchdog then threw away every source that
// had succeeded, so a run that read 102 govt pages and 54 company boards saved
// nothing.
//
// Now a retry only waits if the wait fits in what is left. Past the budget,
// retries give up at once, the remaining work settles, and main() still writes
// what it has. The watchdog stays on as a backstop, with room above this.

const BUDGET_MS = Number(process.env.SCAN_SOFT_BUDGET_MS) || 11 * 60_000;
const startedAt = Date.now();

export const timeLeft = () => BUDGET_MS - (Date.now() - startedAt);
export const outOfTime = () => timeLeft() <= 0;

/** Wait `ms`, but only if that still leaves time to finish. False means skip the retry. */
export async function sleepWithin(ms) {
  if (ms >= timeLeft()) return false;
  await new Promise(r => setTimeout(r, ms));
  return true;
}
