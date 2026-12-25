import React from 'react';

/**
 * Two or three views that belong to one tab. "All Jobs" and "Hacks" were two
 * top-level tabs that both just open searches; so were "Referral" and
 * "Templates", which both produce outreach copy. Each pair is now one tab with
 * this switch, so the tab bar says what you came to do, not how it is stored.
 */
export default function SubTabs({ t, views, active, onSelect }) {
  return (
    <div style={{ display: 'flex', gap: '6px', padding: '4px', background: t.inlineBg, border: `1px solid ${t.border}`, borderRadius: '12px', marginBottom: '20px', width: 'fit-content', maxWidth: '100%', flexWrap: 'wrap' }}>
      {views.map(v => {
        const on = active === v.id;
        return (
          <button key={v.id} aria-pressed={on} onClick={() => onSelect(v.id)}
            style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '8px 15px', borderRadius: '9px', border: 'none',
              background: on ? t.surfaceSolid : 'transparent', color: on ? t.text : t.textSecondary,
              fontSize: '13.5px', fontWeight: on ? 600 : 500, cursor: 'pointer', boxShadow: on ? '0 1px 3px rgba(0,0,0,0.10)' : 'none', whiteSpace: 'nowrap' }}>
            {v.icon}{v.label}
          </button>
        );
      })}
    </div>
  );
}
