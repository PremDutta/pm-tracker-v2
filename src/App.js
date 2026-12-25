import React, { useState, useEffect } from 'react';
import { Briefcase, Target, Lightbulb, MessageSquare, Sun, Moon, Sparkles, Users, FileSearch, Landmark, Radar, Building, Bot, Search } from 'lucide-react';
import { getProfile, getTheme, setTheme as saveTheme, getHackLocation, setHackLocation } from './storage';
import { DEFAULT_LOCATION } from './data/location';
import { tabForPath, pathForTab } from './routes';
import ResumeMatch from './components/ResumeMatch';
import IntlTab from './tabs/IntlTab';
import HacksTab from './tabs/HacksTab';
import TemplatesTab from './tabs/TemplatesTab';
import ReferralTab from './tabs/ReferralTab';
import TodayTab from './tabs/TodayTab';
import JobsTab from './tabs/JobsTab';
import GovtTab from './tabs/GovtTab';
import SignalsTab from './tabs/SignalsTab';
import CompaniesTab from './tabs/CompaniesTab';
import AiPmTab from './tabs/AiPmTab';
import { themes } from './theme';
import Announcements from './components/Announcements';
import TabBar from './components/TabBar';
import SubTabs from './components/SubTabs';
import { getCardStyle, getBtnPrimaryStyle, getBtnSecondaryStyle, getBadgeStyle } from './styles';
import { PLATFORMS } from './data/platforms';
import { COMPANY_DIRECTORY } from './data/companyDirectory';
import { ROLES, FRESHNESS_OPTIONS, EXPERIENCE_LEVELS, roleByKeyword } from './data/roles';

// Two tabs now hold two views each, so the tab bar shows one button per tab and
// highlights it for either view. NAV_ENTRY is the view each button opens.
const NAV_FOR = { jobs:'search', hacks:'search', referral:'outreach', templates:'outreach' };
const NAV_ENTRY = { search:'jobs', outreach:'referral' };

export default function App() {
  const [theme, setThemeState]    = useState(() => getTheme()); // light by default; remembers your toggle
  const setTheme = (next) => { setThemeState(next); saveTheme(next); };
  const [activeTab, setActiveTabState] = useState(() => tabForPath(window.location.pathname));
  // Every tab has its own URL, so it can be bookmarked and shared.
  const setActiveTab = (tab) => {
    setActiveTabState(tab);
    const path = pathForTab(tab);
    if (window.location.pathname !== path) window.history.pushState({ tab }, '', path);
  };
  useEffect(() => {
    const onPop = () => setActiveTabState(tabForPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  // Set by "Go to feature": which Hacks category to open; nonce re-triggers it.
  const [focus, setFocus] = useState({ hackCategory: null, companyGroup: null, nonce: 0 });
  const goToFeature = (f) => {
    setActiveTab(f.tab);
    setFocus(prev => ({ hackCategory: f.hackCategory || null, companyGroup: f.companyGroup || null, nonce: prev.nonce + 1 }));
    window.scrollTo({ top: 0 });
    if (f.target) setTimeout(() => document.getElementById(f.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250);
  };
  const [selectedRegion, setSelectedRegion] = useState('india');
  const [selectedRole, setSelectedRole]     = useState(ROLES[0].keyword);
  const [selectedLocation, setSelectedLocation] = useState('Bengaluru');
  const [selectedFreshness, setSelectedFreshness] = useState(FRESHNESS_OPTIONS[1]); // default: past 24h
  const [selectedExperience, setSelectedExperience] = useState(EXPERIENCE_LEVELS[0]); // default: any
  const [isLoaded, setIsLoaded]   = useState(false);
  const [blockedUrls, setBlockedUrls] = useState([]);
  const [isOpening, setIsOpening] = useState(false);
  const [profile, setProfileState] = useState(() => getProfile());
  const t = themes[theme];
  const navTab = NAV_FOR[activeTab] || activeTab;
  const role = roleByKeyword(selectedRole);
  const [hackLoc, setHackLocState] = useState(() => getHackLocation(DEFAULT_LOCATION));
  const setHackLoc = (loc) => { setHackLocState(loc); setHackLocation(loc); };

  useEffect(() => { setIsLoaded(true); }, []);

  // Was staggering window.open() calls via setTimeout — that breaks the
  // "direct user click" requirement popup blockers enforce, so most/all of
  // the tabs silently never opened (the button looked broken, but the click
  // handler was actually firing fine). Opening synchronously in the same
  // click-handler tick is what popup blockers allow; anything still blocked
  // (a browser can cap how many at once) gets surfaced instead of silently lost.
  const openMultiple = (urls) => {
    setIsOpening(true);
    setTimeout(() => setIsOpening(false), 500);
    const blocked = urls.filter(u => !window.open(u, '_blank', 'noopener'));
    setBlockedUrls(blocked);
  };

  // Style helpers (defined in src/styles.js as plain functions of the theme)
  const card = getCardStyle(t);
  const btnPrimary = getBtnPrimaryStyle(t);
  const btnSecondary = getBtnSecondaryStyle(t);
  const badge = getBadgeStyle;

  // Quick-launch URLs: built live from PLATFORMS so they always reflect the
  // current role (Product Manager vs Senior PM) and city — the old version
  // was a static list hardcoded to "Product Manager" regardless of toggle.
  const getQuickLaunchUrls = (region, role, location, opts) => {
    const wantsRegion = ([p]) =>
      region==='india'  ? (p.region==='india'  || p.region==='global') :
      region==='remote' ? (p.region==='remote' || p.region==='global') :
                           (p.region==='us'     || p.region==='global');
    return Object.entries(PLATFORMS)
      .filter(wantsRegion)
      .sort((a,b) => a[1].priority - b[1].priority)
      .slice(0, 6)
      .map(([,p]) => p.getUrl(role, region==='india' ? location : '', { ...opts, region }));
  };

  return (
    <div data-theme={theme} style={{ minHeight:'100vh', background:t.bg, color:t.text, fontFamily:'"Inter",-apple-system,BlinkMacSystemFont,system-ui,sans-serif', transition:'background 0.5s ease,color 0.3s ease' }}>
      {/* Hero glow */}
      <div style={{ position:'fixed', top:0, left:0, right:0, bottom:0, background:t.heroGradient, pointerEvents:'none', zIndex:0, opacity:isLoaded?1:0, transition:'opacity 1s ease' }} />

      {/* NAV */}
      <nav style={{ position:'sticky', top:0, zIndex:1000, backdropFilter:t.glassEffect, WebkitBackdropFilter:t.glassEffect, background:theme==='dark'?'rgba(0,0,0,0.75)':'rgba(255,255,255,0.75)', borderBottom:`0.5px solid ${t.border}` }}>
        <div className="nav-inner" style={{ maxWidth:'1440px', margin:'0 auto', padding:'12px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'10px' }}>
          <button onClick={()=>setActiveTab('home')} style={{ display:'flex', alignItems:'center', gap:'14px', background:'none', border:'none', cursor:'pointer', padding:0, textAlign:'left' }}>
            <div style={{ width:'40px', height:'40px', borderRadius:'12px', background:t.gradient1, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px', boxShadow:'0 4px 12px rgba(102,126,234,0.4)' }}>🎯</div>
            <div>
              <h1 style={{ margin:0, fontSize:'19px', fontWeight:'600', letterSpacing:'-0.3px', color:t.text }}>PM Jobs Tracker</h1>
              <p className="nav-sub" style={{ margin:0, fontSize:'11px', color:t.textSecondary }}>PM roles in India · scanned every 6 hours</p>
            </div>
          </button>
          <div className="nav-controls" style={{ display:'flex', alignItems:'center', gap:'12px', flexWrap:'wrap' }}>
            <div className="role-toggle" role="group" aria-label="Role level" style={{ display:'flex', gap:'6px', padding:'4px 8px', background:t.cardBg, border:`1px solid ${t.border}`, borderRadius:'12px' }}>
              {ROLES.map(r => (
                <button key={r.keyword} onClick={()=>setSelectedRole(r.keyword)} style={{ padding:'6px 12px', borderRadius:'8px', border:'none', background:selectedRole===r.keyword?t.accent:'transparent', color:selectedRole===r.keyword?'#fff':t.textSecondary, fontSize:'12px', fontWeight:'500', cursor:'pointer' }}>{r.label}</button>
              ))}
            </div>
            <Announcements t={t} onGo={goToFeature} />
            <button onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={theme==='dark' ? 'Switch to light theme' : 'Switch to dark theme'} style={{ width:'40px', height:'40px', borderRadius:'50%', background:t.cardBg, border:`1px solid ${t.border}`, color:t.text, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
              {theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}
            </button>
          </div>
        </div>
        <div className="nav-tabs" style={{ maxWidth:'1440px', margin:'0 auto', padding:'0 24px' }}>
          <TabBar t={t} activeTab={navTab} onSelect={(id) => { setActiveTab(NAV_ENTRY[id] || id); window.scrollTo({ top: 0 }); }} groups={[
            { tabs: [{ id:'home', icon:<Sparkles size={14}/>, label:'Today' }] },
            { label:'Browse', tabs: [
              { id:'companies', icon:<Building size={14}/>, label:'Companies' },
              { id:'ai',        icon:<Bot size={14}/>,      label:'AI PM' },
              { id:'govt',      icon:<Landmark size={14}/>, label:'Govt & PSU' },
              { id:'intl',      icon:<Target size={14}/>,   label:'Global' },
              { id:'signals',   icon:<Radar size={14}/>,    label:'Signals' },
            ] },
            { label:'Tools', tabs: [
              { id:'search',      icon:<Search size={14}/>,     label:'Search' },
              { id:'outreach',    icon:<Users size={14}/>,      label:'Outreach' },
              { id:'resumematch', icon:<FileSearch size={14}/>, label:'Resume Match' },
            ] },
          ]} />
        </div>
      </nav>

      {/* MAIN */}
      {blockedUrls.length > 0 && (
        <div style={{ maxWidth:'1200px', margin:'16px auto 0', padding:'0 24px', position:'relative', zIndex:10 }}>
          <div style={{ ...card, padding:'16px 20px', display:'flex', alignItems:'center', gap:'14px', flexWrap:'wrap' }}>
            <span style={{ fontSize:'13px', color:t.textSecondary, flex:1, minWidth:'200px' }}>
              Your browser blocked {blockedUrls.length} tab{blockedUrls.length===1?'':'s'} from opening — click to open manually:
            </span>
            <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
              {blockedUrls.map((u,i) => <a key={i} href={u} target="_blank" rel="noopener noreferrer" style={{ ...btnSecondary, padding:'7px 14px', fontSize:'12px' }}>Open #{i+1}</a>)}
            </div>
            <button onClick={()=>setBlockedUrls([])} style={{ background:'none', border:'none', color:t.textTertiary, cursor:'pointer', fontSize:'18px', padding:'0 4px' }}>&times;</button>
          </div>
        </div>
      )}

      <main style={{ maxWidth:'1200px', margin:'0 auto', padding:'24px 24px 80px', position:'relative', zIndex:10 }}>

        {/* ── TODAY (home) ── */}
        {activeTab==='home' && (
          <TodayTab
            t={t} card={card} btnPrimary={btnPrimary} btnSecondary={btnSecondary}
            setActiveTab={setActiveTab} goToFeature={goToFeature}
          />
        )}

        {/* ── SEARCH: job boards + search strings ── */}
        {(activeTab==='jobs' || activeTab==='hacks') && (
          <SubTabs t={t} active={activeTab} onSelect={setActiveTab} views={[
            { id:'jobs',  icon:<Briefcase size={14}/>, label:'Job boards' },
            { id:'hacks', icon:<Lightbulb size={14}/>, label:'Search strings' },
          ]} />
        )}
        {activeTab==='jobs' && (
          <JobsTab
            t={t} card={card} btnPrimary={btnPrimary} badge={badge}
            selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion}
            selectedRole={selectedRole}
            selectedLocation={selectedLocation} setSelectedLocation={setSelectedLocation}
            selectedFreshness={selectedFreshness} setSelectedFreshness={setSelectedFreshness}
            selectedExperience={selectedExperience} setSelectedExperience={setSelectedExperience}
            openMultiple={openMultiple} isOpening={isOpening} getQuickLaunchUrls={getQuickLaunchUrls}
          />
        )}

        {/* ── GOVT & PSU ── */}
        {activeTab==='govt' && <GovtTab t={t} card={card} btnSecondary={btnSecondary} badge={badge} role={role} />}

        {/* ── AI PM ── */}
        {activeTab==='ai' && <AiPmTab t={t} theme={theme} card={card} btnPrimary={btnPrimary} btnSecondary={btnSecondary} badge={badge} role={role} loc={hackLoc} setLoc={setHackLoc} />}

        {/* ── COMPANIES ── */}
        {activeTab==='companies' && <CompaniesTab t={t} card={card} btnPrimary={btnPrimary} btnSecondary={btnSecondary} badge={badge} role={role} focus={focus} />}

        {/* ── SIGNALS ── */}
        {activeTab==='signals' && <SignalsTab t={t} card={card} btnSecondary={btnSecondary} badge={badge} role={role} setActiveTab={setActiveTab} />}

        {/* ── OUTREACH: referral finder + message templates ── */}
        {(activeTab==='referral' || activeTab==='templates') && (
          <SubTabs t={t} active={activeTab} onSelect={setActiveTab} views={[
            { id:'referral',  icon:<Users size={14}/>,         label:'Find a referral' },
            { id:'templates', icon:<MessageSquare size={14}/>, label:'Message templates' },
          ]} />
        )}
        {activeTab==='referral' && <ReferralTab t={t} card={card} btnPrimary={btnPrimary} btnSecondary={btnSecondary} badge={badge} />}

        {activeTab==='resumematch' && <ResumeMatch t={t} card={card} btnPrimary={btnPrimary} btnSecondary={btnSecondary} />}

        {/* ── HACKS ── */}
        {activeTab==='hacks' && <HacksTab t={t} theme={theme} card={card} btnPrimary={btnPrimary} btnSecondary={btnSecondary} badge={badge} isLoaded={isLoaded} role={role} focus={focus} loc={hackLoc} setLoc={setHackLoc} />}




        {/* ── INTL ── */}
        {activeTab==='intl' && <IntlTab t={t} theme={theme} card={card} btnPrimary={btnPrimary} btnSecondary={btnSecondary} badge={badge} role={role} />}

        {/* ── TEMPLATES ── */}
        {activeTab==='templates' && <TemplatesTab t={t} card={card} btnPrimary={btnPrimary} profile={profile} onProfileChange={setProfileState} />}

      </main>

      <footer style={{ borderTop:`1px solid ${t.border}`, padding:'20px', textAlign:'center', position:'relative', zIndex:10 }}>
        <p style={{ fontSize:'12px', color:t.textSecondary, margin:0 }}>PM Jobs Tracker · {COMPANY_DIRECTORY.length} companies · {Object.keys(PLATFORMS).length} job boards · Built for Product Managers in India 🇮🇳</p>
      </footer>

      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;}
        h1,h2,h3,h4{font-family:"Space Grotesk",Inter,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;}
        @keyframes spin{to{transform:rotate(360deg);}}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.6;transform:scale(0.9);}}
        .tab-scroll::-webkit-scrollbar{display:none;}
        ::-webkit-scrollbar{width:8px;height:8px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:${t.border};border-radius:4px;}
        ::-webkit-scrollbar-thumb:hover{background:${t.textTertiary};}
        ::selection{background:${t.accent};color:#fff;}
        a:hover,button:hover{opacity:0.88;}
        /* Laptops: group labels give way so all tabs fit; dividers keep the grouping. */
        @media (max-width:1400px){ .tab-group-label{display:none;} .tab-icon{display:none !important;} }
        /* Phones: drop the subtitle, tighten the role toggle, let controls wrap to a second row. */
        @media (max-width:560px){
          .nav-inner{padding:10px 16px !important;}
          .nav-sub{display:none;}
          .nav-controls{gap:8px !important;}
          .role-toggle{gap:2px !important;padding:3px !important;}
          .role-toggle button{padding:6px 8px !important;font-size:11px !important;}
          .nav-tabs{padding:0 8px !important;}
          .tab-group-label{display:none;}
          .tab-arrow{display:none !important;}
        }
      `}</style>
    </div>
  );
}
