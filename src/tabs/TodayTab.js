import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw, ArrowRight, ExternalLink, Sparkles, AlertTriangle } from 'lucide-react';
import { loadAllRoles, SOURCES, SOURCE_IDS } from '../data/allRoles';
import { recentFeatures } from '../data/whatsNew';
import { ageDays } from '../data/freshness';
import AgePill from '../components/AgePill';
import NewBadge from '../components/NewBadge';

// The landing page used to be a brochure: a hero, six stat tiles and eight
// feature cards that said the same thing as the tab bar, with no actual job on
// it. This page answers the only question that matters each morning —
// what is new since yesterday — by merging all four snapshots into one list.

const WINDOWS = [
  { id: 'd1', label: 'Today', days: 1 },
  { id: 'd3', label: '3 days', days: 3 },
  { id: 'd7', label: 'This week', days: 7 },
  { id: 'd30', label: '30 days', days: 30 },
];
const DEFAULT_WINDOW = 'd7';
const PAGE = 25;

export default function TodayTab({ t, card, btnPrimary, btnSecondary, setActiveTab, goToFeature }) {
  const [state, setState] = useState({ roles: [], scannedAt: null, failed: [], loading: true });
  const [win, setWin] = useState(DEFAULT_WINDOW);
  const [src, setSrc] = useState('all');
  const [limit, setLimit] = useState(PAGE);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback((bust) => {
    if (bust) setRefreshing(true);
    loadAllRoles({ bust })
      .then(d => setState({ ...d, loading: false }))
      .finally(() => setRefreshing(false));
  }, []);

  useEffect(() => { load(false); }, [load]);

  const days = WINDOWS.find(w => w.id === win)?.days ?? 7;
  const fresh = state.roles.filter(r => {
    const age = ageDays(r.firstSeen);
    return age !== null && age < days;
  });
  // Head / Director / VP roles are tracked, but kept on their own chip: they
  // are a different kind of move, and mixed in they bury the IC roles.
  const inWindow = fresh.filter(r => !r.lead);
  const leadership = fresh.filter(r => r.lead);
  const shown = src === 'all' ? inWindow
    : src === 'leadership' ? leadership
    : inWindow.filter(r => r.src === src);
  const countBySrc = (id) => inWindow.filter(r => r.src === id).length;
  const news = recentFeatures();

  const chip = (on) => ({
    padding: '6px 13px', borderRadius: '980px', fontSize: '12.5px', fontWeight: on ? 600 : 500, cursor: 'pointer',
    border: `1px solid ${on ? t.accent : t.border}`, background: on ? t.accent : 'transparent', color: on ? '#fff' : t.textSecondary,
  });

  return (
    <div>
      {/* Headline: one line, not a hero. */}
      <section style={{ padding: '26px 0 22px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <h1 style={{ fontSize: 'clamp(28px,5vw,40px)', fontWeight: 700, letterSpacing: '-0.03em', margin: 0, color: t.text }}>
            {state.loading ? 'Loading roles…' : <>{inWindow.length} new PM {inWindow.length === 1 ? 'role' : 'roles'}{' '}
              <span style={{ color: t.textSecondary, fontWeight: 500 }}>in the last {days === 1 ? 'day' : `${days} days`}</span></>}
          </h1>
          <button onClick={() => load(true)} disabled={refreshing} style={{ ...btnSecondary, padding: '8px 14px', fontSize: '13px' }}>
            <RefreshCw size={14} style={refreshing ? { animation: 'spin 1s linear infinite' } : undefined} />
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>
        <p style={{ margin: '10px 0 0', fontSize: '14px', color: t.textSecondary }}>
          Companies, AI startups, govt & PSU and global boards in one list, newest first. Head, Director and VP roles are tracked on their own chip below.
          {state.scannedAt && <> Scanned {new Date(state.scannedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}.</>}
        </p>
      </section>

      {state.failed.length > 0 && (
        <div style={{ ...card, padding: '12px 16px', marginBottom: '16px', display: 'flex', gap: '10px', alignItems: 'center', fontSize: '13px', color: t.warning }}>
          <AlertTriangle size={15} /> Could not load: {state.failed.map(f => SOURCES[f].label).join(', ')}. Hit Refresh, or check the tab itself.
        </div>
      )}

      {/* One filter bar for all four sources, instead of four tabs of chips. */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
        {WINDOWS.map(w => (
          <button key={w.id} onClick={() => { setWin(w.id); setLimit(PAGE); }} style={chip(win === w.id)}>{w.label}</button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <button onClick={() => { setSrc('all'); setLimit(PAGE); }} style={chip(src === 'all')}>All {inWindow.length}</button>
        {SOURCE_IDS.map(id => (
          <button key={id} onClick={() => { setSrc(id); setLimit(PAGE); }} style={chip(src === id)}>
            {SOURCES[id].label} {countBySrc(id)}
          </button>
        ))}
        <span aria-hidden="true" style={{ width: '1px', background: t.border, margin: '2px 4px' }} />
        <button onClick={() => { setSrc('leadership'); setLimit(PAGE); }} style={chip(src === 'leadership')}>
          Head / Director / VP {leadership.length}
        </button>
      </div>

      {/* The list */}
      {!state.loading && shown.length === 0 && (
        <div style={{ ...card, padding: '32px', textAlign: 'center' }}>
          <p style={{ margin: '0 0 16px', color: t.textSecondary, fontSize: '15px' }}>
            Nothing new in this window. Widen it, or run a search string to find roles the boards have not indexed yet.
          </p>
          <button onClick={() => setActiveTab('hacks')} style={btnPrimary}>Open search strings<ArrowRight size={15} /></button>
        </div>
      )}

      <div style={{ display: 'grid', gap: '8px' }}>
        {shown.slice(0, limit).map(r => (
          <a key={`${r.src}-${r.id}`} href={r.url} target="_blank" rel="noopener noreferrer"
            style={{ ...card, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: t.text, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.4px', textTransform: 'uppercase', color: t.textTertiary, minWidth: '54px' }}>
              {SOURCES[r.src].short}
            </span>
            <span style={{ flex: '1 1 320px', minWidth: 0 }}>
              <span style={{ display: 'block', fontSize: '14.5px', fontWeight: 600, lineHeight: 1.35 }}>{r.title}</span>
              <span style={{ display: 'block', fontSize: '12.5px', color: t.textSecondary, marginTop: '3px' }}>
                {r.company}{r.location ? ` · ${r.location}` : ''}
              </span>
            </span>
            <AgePill firstSeen={r.firstSeen} t={t} />
            <ExternalLink size={14} style={{ color: t.textTertiary, flexShrink: 0 }} />
          </a>
        ))}
      </div>

      {shown.length > limit && (
        <button onClick={() => setLimit(l => l + PAGE)} style={{ ...btnSecondary, marginTop: '14px' }}>
          Show {Math.min(PAGE, shown.length - limit)} more of {shown.length}
        </button>
      )}

      {src !== 'all' && src !== 'leadership' && shown.length > 0 && (
        <button onClick={() => setActiveTab(SOURCES[src].tab)} style={{ ...btnSecondary, marginTop: '14px', marginLeft: '8px' }}>
          Browse all {SOURCES[src].label}<ArrowRight size={14} />
        </button>
      )}

      {/* What's new: a single collapsed line, not a section of its own. */}
      {news.length > 0 && (
        <details style={{ ...card, padding: '14px 16px', marginTop: '32px' }}>
          <summary style={{ cursor: 'pointer', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', listStyle: 'none' }}>
            <Sparkles size={15} style={{ color: t.success }} /> What's new in this app ({news.length})
          </summary>
          <div style={{ display: 'grid', gap: '6px', marginTop: '12px' }}>
            {news.map(f => (
              <button key={f.id} onClick={() => goToFeature(f)}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 12px', background: t.inlineBg, border: 'none', borderRadius: '10px', color: t.text, cursor: 'pointer', textAlign: 'left', flexWrap: 'wrap' }}>
                <NewBadge id={f.id} t={t} />
                <span style={{ fontSize: '13px', fontWeight: 600 }}>{f.title}</span>
                {f.desc && <span style={{ fontSize: '12px', color: t.textSecondary, flex: '1 1 220px' }}>{f.desc}</span>}
                <span style={{ fontSize: '11px', color: t.textTertiary, marginLeft: 'auto' }}>{f.date}</span>
              </button>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
