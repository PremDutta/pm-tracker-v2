// Paste a job link or a job description, get the people worth contacting for a
// referral. Everything here is plain string work: LinkedIn and Google search
// URLs you open yourself. No API, no account, no cost.

import { COMPANY_DIRECTORY } from './companyDirectory.js';

// Where the company name sits in an ATS job URL.
const ATS_URL_PATTERNS = [
  /(?:job-boards|boards)\.greenhouse\.io\/([a-z0-9_-]+)/i,
  /jobs\.lever\.co\/([a-z0-9_-]+)/i,
  /jobs\.ashbyhq\.com\/([a-z0-9_-]+)/i,
  /apply\.workable\.com\/([a-z0-9_-]+)/i,
  /careers\.smartrecruiters\.com\/([a-z0-9_-]+)/i,
  /([a-z0-9_-]+)\.recruitee\.com/i,
  /([a-z0-9_-]+)\.(?:wd\d+\.)?myworkdayjobs\.com/i,
  /([a-z0-9_-]+)\.zohorecruit\.(?:com|in)/i,
  /([a-z0-9_-]+)\.freshteam\.com/i,
  /([a-z0-9_-]+)\.keka\.com/i,
];

const norm = (s = '') => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const titleCase = (slug) => slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

/** The company a pasted link or JD is about, or null if we can't tell. */
export function detectCompany(input = '') {
  const text = input.trim();
  if (!text) return null;

  for (const re of ATS_URL_PATTERNS) {
    const slug = text.match(re)?.[1];
    if (slug && !['www', 'jobs', 'careers', 'apply'].includes(slug.toLowerCase())) {
      // An ATS slug is often shorter than the company's full name
      // ("sarvam" for Sarvam AI), so fall back to a prefix match.
      const key = norm(slug);
      const known = COMPANY_DIRECTORY.find(c => norm(c.name) === key)
        || (key.length >= 4 && COMPANY_DIRECTORY.find(c => norm(c.name).startsWith(key)));
      return { name: known?.name || titleCase(slug), known: !!known, source: 'link' };
    }
  }

  // No ATS link (a LinkedIn posting, or a pasted description): look for a name
  // we already track. Longest first, so "Tata 1mg" wins over "1mg".
  const haystack = norm(text);
  const hit = [...COMPANY_DIRECTORY]
    .sort((a, b) => b.name.length - a.name.length)
    .find(c => c.name.length > 3 && haystack.includes(norm(c.name)));
  return hit ? { name: hit.name, known: true, source: 'text' } : null;
}

const TITLE_RE = /\b((?:senior|sr\.?|staff|principal|group|lead|associate|head of|director,? of|director,?|vp,? of|vp,?|vice president,? of)?\s*(?:product manager|product management|product owner|product))\b/i;

/** The role title in a pasted description, or '' if none stands out. */
export function detectTitle(input = '') {
  for (const line of input.split(/\r?\n/).slice(0, 12)) {
    const clean = line.trim();
    if (clean.length > 3 && clean.length < 90 && TITLE_RE.test(clean) && !/^https?:/i.test(clean)) return clean;
  }
  return input.match(TITLE_RE)?.[0]?.trim() || '';
}

// Levels worth applying to, and the ones that waste a week. Keep this in step
// with what you actually say yes to.
const SKIP_LEVEL_RE = /\b(head of product|chief product|cpo|vp|vice president|director)\b/i;

export const levelWarning = (title = '') =>
  SKIP_LEVEL_RE.test(title)
    ? 'This reads as a Head / VP / Director role. Those have gone nowhere before: check it is really an IC Senior, Staff, Principal or Group PM job before spending time on it.'
    : null;

const ABROAD_RE = /\b(singapore|dubai|abu dhabi|uae|saudi|riyadh|london|united kingdom|amsterdam|netherlands|berlin|germany|dublin|ireland|new york|san francisco|united states|canada|toronto|sydney|australia|remote \(us\))\b/i;
const INDIA_RE = /\b(india|bengaluru|bangalore|delhi|noida|gurugram|gurgaon|mumbai|pune|hyderabad|chennai)\b/i;

/** Roles abroad convert far worse than roles in India, so they need a reason. */
export const abroadGate = (input = '') =>
  ABROAD_RE.test(input) && !INDIA_RE.test(input)
    ? ['The posting says sponsorship or relocation is available',
       'The experience asked for is close to yours, not 12+ years',
       'You have a referral lined up, not just an application']
    : null;

const LI_PEOPLE = 'https://www.linkedin.com/search/results/people/?keywords=';
// 2nd and 3rd degree only: people you have not worked with, which is who you
// want to be building new lines into.
const NEW_PEOPLE = '&network=%5B%22S%22%2C%22O%22%5D';

const li = (q) => `${LI_PEOPLE}${encodeURIComponent(q)}${NEW_PEOPLE}`;
const google = (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`;

/** Who to contact at a company, in the order worth contacting them. */
export function referralSearches(company, city = '') {
  const c = `"${company}"`;
  const where = city ? ` ${city}` : '';
  return [
    {
      id: 'pm-peers',
      label: 'Product managers on the team',
      why: 'Most likely to refer you. A referral from a PM carries more weight with the hiring manager than one from HR.',
      linkedin: li(`${c} ("Senior Product Manager" OR "Group Product Manager" OR "Principal Product Manager")${where}`),
      google: google(`site:linkedin.com/in ${c} "Product Manager"${where}`),
    },
    {
      id: 'hiring-manager',
      label: 'The person who owns the role',
      why: 'Director or Head of Product for that area. They decide the shortlist, so a reply here skips the queue.',
      linkedin: li(`${c} ("Director of Product" OR "Head of Product" OR "VP Product")${where}`),
      google: google(`site:linkedin.com/in ${c} ("Head of Product" OR "Director of Product")${where}`),
    },
    {
      id: 'recruiter',
      label: 'Recruiters and talent acquisition',
      why: 'Slower and less personal, but they always have several roles open and reply more often than managers.',
      linkedin: li(`${c} (recruiter OR "talent acquisition" OR "technical recruiter")${where}`),
      google: google(`site:linkedin.com/in ${c} (recruiter OR "talent acquisition")${where}`),
    },
  ];
}

/** The message to send once a connect request is accepted, not before. */
export const outreachDraft = (company, title) =>
  `Hi [Name], I saw the ${title || 'product manager'} role open at ${company}. I have spent the last few years building AI products end to end, most recently an AI video platform used in production. Would you be open to referring me, or telling me who on the team I should speak to?`;
