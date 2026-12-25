import { now as clockNow } from '../clock.js';

// When each feature shipped. Anything added in the last NEW_FOR_DAYS days gets
// a NEW badge (tab bar, Home cards, hack cards, sections) and a line in Home's
// "What's new"; badges expire on their own, so nothing stays "new" for months.
//
// id convention: 'tab:<tab id>', 'hack:<hack id>', or '<tab>:<section>'.
// Add an entry here whenever you ship something user-visible. Give it a desc
// to make it a headline: headlines pop up once in the announcement dialog,
// stay listed in the megaphone release notes and Home's "What's new", and get a
// "Go to feature" button. Optional: target (an element id to scroll to inside
// the tab), hackCategory (a Hacks category to open).

export const NEW_FOR_DAYS = 14;

export const WHATS_NEW = [
  { id:'tab:resumematch',  date:'2026-09-04', tab:'resumematch', title:'Resume ↔ JD Match' },
  { id:'tab:govt',         date:'2026-09-25', tab:'govt',        title:'Govt & PSU jobs', desc:'Live product roles at 60 govt, PSU and govt-backed orgs, scanned every 6h' },
  { id:'govt:coverage', target:'govt-orgs',     date:'2026-09-25', tab:'govt',        title:'Auto-scanned vs Check manually', desc:'Every govt org shows whether the scanner covers it' },
  { id:'hack-cat:signals', hackCategory:'signals',  date:'2026-09-27', tab:'hacks', title:'Hiring Signals searches', desc:'Funding rounds, new CPOs and govt PMU contract awards: spot PM roles 1-3 months before they are posted' },
  { id:'hack:funding-raises', date:'2026-09-27', tab:'hacks', title:'Just Raised = Hiring Soon' },
  { id:'hack:new-product-leader', date:'2026-09-27', tab:'hacks', title:'New CPO / VP Product = New Team' },
  { id:'hack:pmu-awards', date:'2026-09-27', tab:'hacks', title:'Govt PMU Contract Awards' },
  { id:'hack:pmu-jobs', date:'2026-09-27', tab:'hacks', title:'Consultancy PMU Openings' },
  { id:'hack:founder-posts', hackCategory:'hidden',  date:'2026-09-27', tab:'hacks', title:'Founder / Hiring Manager Posts', desc:'Plus Notion careers pages and Google Sheets job lists: roles that never reach a job board' },
  { id:'hack:notion-boards', date:'2026-09-27', tab:'hacks', title:'Notion Careers Pages' },
  { id:'hack:sheet-boards', date:'2026-09-27', tab:'hacks', title:'Google Sheets Job Lists' },
  { id:'tab:signals', date:'2026-09-27', tab:'signals', title:'Hiring Signals tab', desc:'Reposted PM roles, engineering hiring spikes and fresh funding at your target companies: roles before they are posted' },
  { id:'signals:vc-boards', target:'signals-vc',  date:'2026-09-27', tab:'signals', title:'VC portfolio boards in your alerts', desc:'PM roles in India across Peak XV, Lightspeed and Accel portfolio companies are now scanned every 6h' },
  { id:'signals:funding', date:'2026-09-27', tab:'signals', title:'Funding news signals', desc:'Every raise reported by Entrackr, YourStory and Inc42, with one-click links to the company\'s PM roles and product leaders' },
  { id:'hack:indian-ats', hackCategory:'ats',  date:'2026-09-27', tab:'hacks', title:'Indian ATS: Zoho Recruit, Keka, Freshteam', desc:'Search them in Hacks, and add companies on them to the Watchlist: the scanner now reads all three' },
  { id:'govt:dpi', target:'govt-openings',  date:'2026-09-27', tab:'govt', title:'ONDC, eGov, Wadhwani AI and state missions', desc:'Digital public infrastructure orgs and state startup missions added to the Govt & PSU scan (ONDC is hiring a Product Head)' },
  { id:'hack-cat:ats', hackCategory:'ats',  date:'2026-09-29', tab:'hacks', title:'ATS Direct: 13 job systems, India-filtered', desc:'Ashby, Greenhouse (incl. its new job-boards domain), Lever, Workday, Workable, SmartRecruiters, Teamtailor, Personio, BambooHR and more, plus two one-click sweeps' },
  { id:'hack:ats-sweep-startup', date:'2026-09-29', tab:'hacks', title:'Startup ATS Sweep' },
  { id:'hack:ats-sweep-enterprise', date:'2026-09-29', tab:'hacks', title:'Enterprise ATS Sweep' },
  { id:'hack:workable', date:'2026-09-29', tab:'hacks', title:'Workable' },
  { id:'hack:smartrecruiters', date:'2026-09-29', tab:'hacks', title:'SmartRecruiters' },
  { id:'hack:ats-europe', date:'2026-09-29', tab:'hacks', title:'Teamtailor, Personio, Recruitee' },
  { id:'hack:ats-smb', date:'2026-09-29', tab:'hacks', title:'BambooHR, Breezy, JazzHR, Pinpoint' },
  { id:'hack:ats-new-gen', date:'2026-09-29', tab:'hacks', title:'Gem, Dover, Rippling' },
  { id:'hack:ashby', date:'2026-09-29', tab:'hacks', title:'Ashby: now India-filtered' },
  { id:'hack:greenhouse', date:'2026-09-29', tab:'hacks', title:'Greenhouse: new job-boards domain added' },
  { id:'hack:lever', date:'2026-09-29', tab:'hacks', title:'Lever: now India-filtered' },
  { id:'hack:workday', date:'2026-09-29', tab:'hacks', title:'Workday: all tenants, not just wd5' },
  { id:'hacks:location', target:'hack-location', date:'2026-10-26', tab:'hacks', title:'Pick where to search: Indian cities or abroad', desc:'Every search string now follows a location picker: choose several cities (Noida, Gurugram, Delhi, Bengaluru, Hyderabad...) or a region abroad (Singapore, UAE, UK, Netherlands, Germany...)' },
  { id:'intl:visa', target:'visa-guide', date:'2026-10-26', tab:'intl', title:'Relocation & visas guide', desc:'Visa routes for UAE, Netherlands, Germany, UK and Ireland, which companies sponsor PMs, and a ready-to-paste sponsorship line for recruiters' },
  { id:'nav:grouped', date:'2026-10-22', tab:'home', title:'A cleaner, sticky navigation bar', desc:'Tabs grouped into Find roles, Search and Apply, always visible as you scroll, with scroll arrows on small screens and a green dot for new tabs' },
  { id:'companies:global', companyGroup:'global', date:'2026-10-21', tab:'companies', title:'29 Singapore & Gulf employers', desc:'DBS, Grab, Airwallex, Crypto.com, Careem, Talabat, Tamara, Salla and more: 17 scanned every 6 hours, their roles show in the Global tab' },
  { id:'hacks:copy', date:'2026-10-21', tab:'hacks', title:'Copy search string or link', desc:'Every search card has a copy button inside the query box, plus Copy link: the full Google link with the time filter already applied' },
  { id:'hack-cat:global', hackCategory:'global', target:'global-searches', date:'2026-10-21', tab:'intl', title:'Global search strings', desc:'8 role-aware Google searches for Singapore, UAE, Saudi Arabia, UK and Europe, visa-sponsored roles and AI PM roles abroad (also in Hacks)' },
  { id:'intl:global', target:'global-roles', date:'2026-10-21', tab:'intl', title:'Global PM roles: Singapore, UAE, UK, US and more', desc:'Live PM roles outside India by region and level, plus UAE & Gulf job boards. The tab formerly called US/UK/CA/SG is now Global' },
  { id:'jobs:linkedin-power', target:'linkedin-power', date:'2026-10-06', tab:'jobs', title:'LinkedIn: new since your last check', desc:'One click shows only LinkedIn jobs posted after you last looked (LinkedIn\'s own alert trick), plus its newer AI search for your role and for AI / GenAI / ML roles' },
  { id:'companies:refresh', date:'2026-10-05', tab:'companies', title:'Companies: refresh + role filters', desc:'See when the last scan ran, refresh to the latest results, and filter open roles by level, city and "New (3 days)"' },
  { id:'companies:ai', companyGroup:'ai', date:'2026-10-05', tab:'companies', title:'42 AI companies hiring PMs in India', desc:'Glean, Databricks, Snowflake, MongoDB, Netomi, SpotDraft, Spyne, HackerOne, Rippling and more: 37 scanned every 6 hours, their AI roles feed the AI PM tab' },
  { id:'tab:ai', target:'ai-roles', date:'2026-10-05', tab:'ai', title:'AI PM tab: AI product roles at every level', desc:'Live AI / ML / GenAI product roles in India or remote, filterable by PM, Senior PM, Group / Principal and Head / Director, plus 8 AI-specific searches' },
  { id:'remote:yc', target:'yc-roles', date:'2026-10-05', tab:'intl', title:'YC startups: PM roles open to India', desc:'Y Combinator startups\' PM roles that are India-based or remote with India allowed, checked every 6 hours (also in the AI PM tab under "YC startups only")' },
  { id:'role:gpm', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'Group PM added to the role toggle', desc:'Switch PM / Senior PM / Group PM at the top right: every search, alert and job-board link follows it' },
  { id:'hack-cat:ai', hackCategory:'ai', date:'2026-10-05', tab:'hacks', title:'AI PM searches' },
  { id:'announcements', date:'2026-10-05', tab:'home', title:'Release announcements', desc:'New features now pop up once with a "Go to feature" button, and the megaphone at the top always lists every release' },
  { id:'hack:ai-titles', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'AI PM Titles' },
  { id:'hack:ai-role', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'Your Level + AI' },
  { id:'hack:ai-ats', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'AI Startups on ATS boards' },
  { id:'hack:ai-posts', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'AI Hiring Posts' },
  { id:'hack:ai-gpm', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'Group / Principal / Head in AI' },
  { id:'hack:ai-yc', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'YC AI Startups' },
  { id:'hack:ai-wellfound', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'Wellfound AI Startups' },
  { id:'hack:ai-remote', date:'2026-10-05', tab:'hacks', hackCategory:'ai', title:'Remote AI PM Roles' },
  { id:'tab:companies', date:'2026-09-30', tab:'companies', title:'Top Companies: MNCs, IT majors and unicorns', desc:'Careers pages for Infosys, TCS, big tech and Indian unicorns, with live open product roles in India for every company whose job feed can be read' },
  { id:'alerts:digest', date:'2026-09-30', tab:'signals', title:'One 8 AM digest + deadline reminders', desc:'Alerts now arrive as one morning digest (8:00 AM IST); govt deadlines trigger reminders 3 days and 1 day before, and urgent roles still come right away' },
  { id:'network:matcher', target:'network',  date:'2026-09-27', tab:'companies', title:'My network: referral matcher', desc:'List ex-colleagues once; every company where you know someone is flagged in Watchlist, Tracker and Govt openings' },
  { id:'role:search',      date:'2026-09-27', tab:'hacks',       title:'Searches follow the PM / Senior PM toggle', desc:'Senior PM searches include "senior product manager", "sr. product manager", "senior PM" and "SPM"' },
  { id:'hacks:fast-close', hackCategory:'speed', date:'2026-11-18', tab:'hacks', title:'6 new fast-hire searches', desc:'Immediate-joiner roles, search firm mandates, PMs who just left (backfills), Cutshort/Hirist/Instahyre, Eightfold/SuccessFactors MNC sites, and new GCCs in India' },
  { id:'hack:immediate-joiner', date:'2026-11-18', tab:'hacks', title:'Immediate Joiner Roles' },
  { id:'hack:recruiter-mandates', date:'2026-11-18', tab:'hacks', title:'Search Firm Mandates' },
  { id:'hack:backfill', date:'2026-11-18', tab:'hacks', title:'PM Just Left = Seat to Fill' },
  { id:'hack:india-boards', date:'2026-11-18', tab:'hacks', title:'Cutshort, Hirist, Instahyre, Foundit' },
  { id:'hack:ats-enterprise-2', date:'2026-11-18', tab:'hacks', title:'Eightfold, SuccessFactors, Avature' },
  { id:'hack:gcc-launch', date:'2026-11-18', tab:'hacks', title:'New GCCs in India = Mass Hiring' },
  { id:'roles:age', target:'global-roles', date:'2026-12-07', tab:'companies', title:'Role age + hide stale', desc:'Every live role now shows how long it has been open, lists sort newest first, and one chip hides anything 30 days or older (today that is 135 of 259 roles)' },
  { id:'hacks:freshness', target:'hack-freshness', date:'2026-12-07', tab:'hacks', title:'Posted within: dated search strings', desc:'Pick 24 hours, week or month and every search string gets a real cutoff date (after:2026-11-30), so a copied string still means the same thing tomorrow' },
  { id:'intl:employers2', target:'global-roles', date:'2026-12-18', tab:'intl', title:'18 more employers abroad', desc:'Singapore, Gulf, UK and EU employers now scanned for the Global tab: Binance, OKX, Bybit, Agoda, Deliveroo, Monzo, Canonical, Wolt, GetYourGuide, Miro, talabat and more' },
  { id:'tab:referral', date:'2026-12-21', tab:'referral', title:'Find a referral', desc:'Paste a job link or description and get the people worth contacting at that company, as free LinkedIn and Google searches, plus the message to send once they accept' },
  { id:'scan:workday-retry', date:'2026-12-22', tab:'companies', title:'Blocked feeds now say so', desc:'Workday blocks the scanner in waves, so NVIDIA, Visa, Accenture and others looked like they had no openings. Their cards now say when the feed was last read instead of showing a silent zero' },
  { id:'hacks:deadsites', hackCategory:'ats', date:'2026-12-22', tab:'hacks', title:'Dead job sites swapped out', desc:'Freshteam shut down and Oracle is retiring Taleo, so those searches were finding nothing. Replaced with Avature and peopleHum, and the X and Hirist searches now use their current domains' },
  { id:'tab:home', date:'2026-12-25', tab:'home', title:'One list of everything new', desc:'The landing page now lists every new role from companies, AI startups, govt & PSU and global boards in one list, newest first, instead of four tabs you had to check one by one' },
  { id:'home:leadership', date:'2026-12-25', tab:'home', title:'Head / Director / VP kept separate', desc:'Those titles were 12% of every list and buried the IC roles. They now have their own chip on Today and their own level filter on Companies, AI PM and Global, so you see them only when you go looking' },
  { id:'nav:merged', date:'2026-12-25', tab:'jobs', title:'Eleven tabs became eight', desc:'All Jobs and Hacks are one Search tab; Referral and Templates are one Outreach tab' },
  { id:'govt:deadfeeds', date:'2026-12-25', tab:'govt', title:'Three govt feeds reading again', desc:'BECIL, NSIL and MMTC had moved their careers pages, so the scanner had not read them since October. Their new pages are wired up and carry 66 notice PDFs between them' },
];

const byId = new Map(WHATS_NEW.map(f => [f.id, f]));

const daysSince = (isoDay, now = clockNow()) => {
  const then = new Date(`${isoDay}T00:00:00`);
  const today = new Date(now); today.setHours(0, 0, 0, 0);
  return Math.round((today - then) / 86_400_000);
};

// Not yet released (dated in the future) or older than the window: not new.
const inWindow = (days) => days >= 0 && days <= NEW_FOR_DAYS;

export const isNew = (id, now = clockNow()) => {
  const f = byId.get(id);
  return !!f && inWindow(daysSince(f.date, now));
};

/** Every headline release, newest first: the always-available release notes. */
export const releaseNotes = () =>
  WHATS_NEW.filter(f => f.desc).sort((a, b) => b.date.localeCompare(a.date));

/** Headline releases from the NEW window the viewer hasn't acknowledged yet. */
export const unseenAnnouncements = (seenIds, now = clockNow()) =>
  recentFeatures(now).filter(f => !seenIds.includes(f.id));

/** Features still inside the NEW window that carry a desc (the headline
 *  entries; per-card entries only drive badges), newest first. */
export const recentFeatures = (now = clockNow()) =>
  WHATS_NEW.filter(f => f.desc && inWindow(daysSince(f.date, now))).sort((a, b) => b.date.localeCompare(a.date));
