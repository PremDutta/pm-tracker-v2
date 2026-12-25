// What seniority a posting is, and which ones show by default.
//
// Head / Director / VP / Chief postings are kept, but never mixed into the
// normal lists: they are 81 of the 685 postings the scanner holds, and burying
// an IC role under them is how a good one gets missed. Pick the "Head /
// Director / VP" level and you get those and only those.
//
// The scanner's own `level` guess is not enough on its own — "Product
// Director, VIP Products" came back as level "pm" — so the title decides too.
//
// Kept free of imports on purpose: the tab files and allRoles.js both use it,
// and importing it from allRoles.js would make that a cycle.

const LEADERSHIP_RE = /\b(head of|chief|cpo|c\.p\.o|vp|svp|evp|vice[- ]president|director)\b/i;

export const isLeadership = (role) =>
  role.level === 'leadership' || LEADERSHIP_RE.test(role.title || '');

/** The level a role is filtered and counted under. */
export const levelOf = (role) => (isLeadership(role) ? 'leadership' : role.level || 'pm');

export const LEVELS = [
  { id: 'pm',         label: 'Product Manager' },
  { id: 'senior',     label: 'Senior PM' },
  { id: 'group',      label: 'Group / Principal / Lead' },
  { id: 'leadership', label: 'Head / Director / VP' },
];

/** Levels shown when nothing is picked: everything except leadership. */
export const DEFAULT_LEVELS = LEVELS.filter(l => l.id !== 'leadership').map(l => l.id);

/** Does this role pass the chosen levels? No choice means the default set. */
export const matchesLevels = (role, chosen) =>
  (chosen && chosen.length ? chosen : DEFAULT_LEVELS).includes(levelOf(role));
