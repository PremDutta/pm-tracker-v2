import React from 'react';
import { agePill } from '../data/freshness';

/** How long a role has been open, next to its title. Amber past 30 days:
 *  those are usually filled or dormant, so chase the fresh ones first. */
export default function AgePill({ firstSeen, t }) {
  const a = agePill(firstSeen);
  if (!a) return null;
  const color = a.tone === 'new' ? t.success : a.tone === 'stale' ? t.warning : t.textSecondary;
  return (
    <span title={`Open for at least ${a.label === 'today' ? 'a day' : a.label}. Measured from when the scanner first saw it, so it may have been posted earlier.`}
      style={{ fontSize:'10px', fontWeight:600, color, whiteSpace:'nowrap' }}>
      {a.label}
    </span>
  );
}
