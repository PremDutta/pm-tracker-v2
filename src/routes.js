// Each tab gets its own URL (/hacks, /companies...), so pages can be
// bookmarked, shared and reached with the browser's back button.
// Home lives at "/". vercel.json rewrites every path to index.html so a
// direct visit to /hacks still loads the app.

export const TAB_PATHS = {
  home: '/',
  companies: '/companies',
  ai: '/ai-pm',
  govt: '/govt',
  intl: '/global',
  signals: '/signals',
  jobs: '/jobs',
  hacks: '/hacks',
  referral: '/referral',
  resumematch: '/resume-match',
  templates: '/templates',
};

// "Search" and "Outreach" each hold two views; their tab-bar buttons open the
// first one, and these paths land there too, so an old bookmark still works.
const ALIASES = { '/search': 'jobs', '/outreach': 'referral' };

const BY_PATH = { ...Object.fromEntries(Object.entries(TAB_PATHS).map(([tab, path]) => [path, tab])), ...ALIASES };

/** Tab id for a URL path, or 'home' for anything unknown. */
export const tabForPath = (pathname = '/') =>
  BY_PATH[pathname.replace(/\/+$/, '') || '/'] || 'home';

export const pathForTab = (tab) => TAB_PATHS[tab] || '/';
