// One flat list of every live role the scanner found, across all four
// snapshots. Before this, answering "what is new today?" meant opening four
// tabs (Companies, AI PM, Govt, Global) and applying the same filters in each.
//
// Head / Director / VP / Chief titles are dropped everywhere: they are not
// roles to apply to at this level, and they were 12% of the list.

import { COMPANY_ROLES_URL } from '../tabs/CompaniesTab.js';
import { AI_ROLES_URL } from '../tabs/AiPmTab.js';
import { GOVT_OPENINGS_URL } from '../tabs/GovtTab.js';
import { GLOBAL_ROLES_URL } from '../components/GlobalRoles.js';

/** Which tab holds the full list for each source, for the "see all" link. */
export const SOURCES = {
  companies: { label: 'Companies', tab: 'companies', short: 'Company' },
  ai:        { label: 'AI PM',     tab: 'ai',        short: 'AI' },
  govt:      { label: 'Govt & PSU',tab: 'govt',      short: 'Govt' },
  global:    { label: 'Global',    tab: 'intl',      short: 'Global' },
};

export const SOURCE_IDS = Object.keys(SOURCES);

export { isLeadership } from './levels.js';
import { isLeadership } from './levels.js';

const getJson = (url, bust) =>
  fetch(bust ? `${url}?t=${Date.now()}` : url)
    .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .catch(() => null);

/**
 * Every role from every snapshot, newest first, each tagged `lead` if it is a
 * Head / Director / VP posting.
 * Returns { roles, scannedAt, failed } — `failed` names the snapshots that
 * did not load, so the UI can say so instead of silently showing fewer roles.
 */
export async function loadAllRoles({ bust = false } = {}) {
  const [company, ai, govt, global] = await Promise.all([
    getJson(COMPANY_ROLES_URL, bust),
    getJson(AI_ROLES_URL, bust),
    getJson(GOVT_OPENINGS_URL, bust),
    getJson(GLOBAL_ROLES_URL, bust),
  ]);

  const roles = [];
  const failed = [];

  // company-roles.json is keyed by company name, and its roles carry no
  // `company` field of their own, so it comes from the key.
  if (company?.roles) {
    for (const [name, list] of Object.entries(company.roles)) {
      for (const r of list || []) roles.push({ ...r, company: name, src: 'companies' });
    }
  } else failed.push('companies');

  if (ai?.roles) for (const r of ai.roles) roles.push({ ...r, src: 'ai' });
  else failed.push('ai');

  // Govt notices are notices, not board postings: some are PDFs with a
  // deadline and no location, so they keep their own shape beyond the basics.
  if (govt?.openings) for (const r of govt.openings) roles.push({ ...r, src: 'govt' });
  else failed.push('govt');

  if (global?.roles) for (const r of global.roles) roles.push({ ...r, src: 'global' });
  else failed.push('global');

  const scannedAt = company?.scannedAt || global?.scannedAt || null;
  // Leadership roles stay in the list but carry a flag, so the UI can keep
  // them out of the default view and still offer them on their own.
  for (const r of roles) r.lead = isLeadership(r);
  roles.sort((a, b) => (b.firstSeen || '').localeCompare(a.firstSeen || ''));
  return { roles, scannedAt, failed };
}
