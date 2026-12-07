// How old a role is, and how to ask Google for recent results only.
//
// firstSeen is the day the scanner first saw a role, not the company's own
// posting date, so an age is a floor: the role is at least this old. Roles
// that were already open when the scanner started carry its baseline date.

import { now as clockNow } from '../clock.js';
import { googleWords } from './location.js';

const DAY = 86_400_000;

export const ageDays = (isoDay, now = clockNow()) =>
  isoDay ? Math.floor((now - new Date(`${isoDay}T00:00:00`).getTime()) / DAY) : null;

/** Short label plus a tone the UI colours by: new | fresh | aging | stale. */
export function agePill(isoDay, now = clockNow()) {
  const d = ageDays(isoDay, now);
  if (d === null || d < 0) return null;
  const label = d === 0 ? 'today' : `${d}d`;
  if (d <= 2) return { days: d, label, tone: 'new' };
  if (d <= 7) return { days: d, label, tone: 'fresh' };
  if (d <= 29) return { days: d, label, tone: 'aging' };
  return { days: d, label: d >= 60 ? '60d+' : label, tone: 'stale' };
}

/** 30 days and older. Most such postings are filled or dormant. */
export const isStale = (isoDay, now = clockNow()) => (ageDays(isoDay, now) ?? 0) >= STALE_AFTER_DAYS;
export const STALE_AFTER_DAYS = 30;

/** Newest first; roles with no date last. */
export const byNewest = (a, b) => (b.firstSeen || '').localeCompare(a.firstSeen || '');

// Google's `after:` is an absolute cutoff written into the query itself, so a
// copied string still means "since this date" tomorrow, which tbs=qdr:w in a
// URL does not. It costs one word of the 32-word query budget.
export const FRESHNESS = [
  { id: 'd', label: 'Past 24 hours', days: 1, tbs: 'qdr:d' },
  { id: 'w', label: 'Past week', days: 7, tbs: 'qdr:w' },
  { id: 'm', label: 'Past month', days: 30, tbs: 'qdr:m' },
  { id: 'any', label: 'Any time', days: null, tbs: null },
];

export const DEFAULT_FRESHNESS = 'w';

export const afterToken = (days, now = clockNow()) =>
  days ? `after:${new Date(now - days * DAY).toISOString().slice(0, 10)}` : '';

/** Apply the chosen window to a hack: a dated `after:` token in the query and
 *  the matching time filter on the Google link. News hacks keep their own. */
export function withFreshness(hack, freshnessId, now = clockNow()) {
  const f = FRESHNESS.find(x => x.id === freshnessId);
  if (!f || !f.days) return { ...hack, tbs: f ? null : hack.tbs, timeFilter: false };
  // A query already at the 32-word limit has no room for the token; the link's
  // own time filter still applies, so only the copied string loses the date.
  const dated = `${hack.query} ${afterToken(f.days, now)}`;
  const query = googleWords(dated) <= 32 ? dated : hack.query;
  return { ...hack, query, tbs: f.tbs, timeFilter: false };
}
