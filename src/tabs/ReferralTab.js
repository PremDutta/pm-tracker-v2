import React, { useState } from 'react';
import { ExternalLink, Search, Copy, Check, Users, AlertTriangle } from 'lucide-react';
import { detectCompany, detectTitle, levelWarning, abroadGate, referralSearches, outreachDraft } from '../data/referral';
import NewBadge from '../components/NewBadge';

const STEPS = [
  'Open a search below and pick 3 to 5 people. Second and third degree only, so you are building new lines, not leaning on people you already worked with.',
  'Send the connect request with no note. Plain requests get accepted more often than ones with a pitch attached.',
  'Wait for them to accept, then send the short message below. One message only: if there is no reply, move on to the next person.',
  'Apply through the posting the same day, whether or not anyone has replied yet.',
];

export default function ReferralTab({ t, card, btnPrimary, btnSecondary, badge }) {
  const [input, setInput] = useState('');
  const [city, setCity] = useState('');
  const [copied, setCopied] = useState(false);

  const company = detectCompany(input);
  const title = detectTitle(input);
  const warning = levelWarning(title);
  const gate = abroadGate(input);
  const searches = company ? referralSearches(company.name, city.trim()) : [];
  const draft = company ? outreachDraft(company.name, title) : '';

  const copyDraft = () => {
    navigator.clipboard.writeText(draft).catch(() => {}).finally(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const field = { width:'100%', padding:'12px 14px', borderRadius:'12px', border:`1px solid ${t.border}`, background:t.inlineBg, color:t.text, fontSize:'14px', fontFamily:'inherit', boxSizing:'border-box' };

  return (
    <div>
      <div style={{ textAlign:'center', marginBottom:'32px' }}>
        <h2 style={{ fontSize:'34px', fontWeight:'700', letterSpacing:'-0.02em', marginBottom:'10px' }}>
          Find a referral <NewBadge id="tab:referral" t={t} />
        </h2>
        <p style={{ fontSize:'16px', color:t.textSecondary, maxWidth:'560px', margin:'0 auto' }}>
          Paste a job link or the job description. You get the people worth contacting at that company, as free LinkedIn and Google searches.
        </p>
      </div>

      <div style={{ ...card, marginBottom:'24px' }}>
        <label htmlFor="referral-input" style={{ display:'block', fontSize:'13px', fontWeight:600, marginBottom:'8px' }}>Job link or job description</label>
        <textarea id="referral-input" value={input} onChange={e => setInput(e.target.value)} rows={4}
          placeholder={'https://job-boards.greenhouse.io/binance/jobs/12345\n\nor paste the whole job description'}
          style={{ ...field, resize:'vertical', fontFamily:'inherit' }} />
        <div style={{ display:'flex', gap:'10px', marginTop:'10px', flexWrap:'wrap', alignItems:'center' }}>
          <input aria-label="City (optional)" value={city} onChange={e => setCity(e.target.value)} placeholder="City, optional (Bengaluru, Singapore...)"
            style={{ ...field, flex:'1 1 240px', width:'auto' }} />
          {company && <span style={{ ...badge('#fff', t.success), fontSize:'11px' }}>{company.name}</span>}
        </div>
        {input.trim() && !company && (
          <p style={{ fontSize:'12px', color:t.warning, marginTop:'10px', marginBottom:0 }}>
            Could not pick out the company. Paste the job link itself, or type the company name on its own line.
          </p>
        )}
      </div>

      {warning && (
        <div style={{ ...card, marginBottom:'16px', borderColor:t.warning, display:'flex', gap:'10px', alignItems:'flex-start' }}>
          <AlertTriangle size={16} style={{ color:t.warning, flexShrink:0, marginTop:'2px' }} />
          <p style={{ margin:0, fontSize:'13px', color:t.text }}>{warning}</p>
        </div>
      )}

      {gate && (
        <div style={{ ...card, marginBottom:'16px' }}>
          <h3 style={{ margin:'0 0 8px', fontSize:'15px', fontWeight:600 }}>This looks like a role outside India</h3>
          <p style={{ margin:'0 0 8px', fontSize:'12px', color:t.textSecondary }}>Applying abroad without these three has a poor record. Check all three before spending time on it:</p>
          <ul style={{ margin:0, paddingLeft:'18px', fontSize:'13px', lineHeight:'1.7' }}>
            {gate.map(g => <li key={g}>{g}</li>)}
          </ul>
        </div>
      )}

      {company && (
        <>
          <div style={{ display:'grid', gap:'14px', marginBottom:'24px' }}>
            {searches.map(s => (
              <div key={s.id} style={card}>
                <div style={{ display:'flex', justifyContent:'space-between', gap:'12px', flexWrap:'wrap', alignItems:'flex-start' }}>
                  <div style={{ minWidth:0, flex:'1 1 280px' }}>
                    <h3 style={{ margin:'0 0 4px', fontSize:'16px', fontWeight:600, display:'flex', alignItems:'center', gap:'8px' }}>
                      <Users size={15} /> {s.label}
                    </h3>
                    <p style={{ margin:0, fontSize:'12px', color:t.textSecondary }}>{s.why}</p>
                  </div>
                  <div style={{ display:'flex', gap:'8px', flexShrink:0, flexWrap:'wrap' }}>
                    <a href={s.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn search: ${s.label}`}
                      style={{ ...btnPrimary, padding:'8px 16px', fontSize:'12px' }}>LinkedIn <ExternalLink size={11} /></a>
                    <a href={s.google} target="_blank" rel="noopener noreferrer" aria-label={`Google search: ${s.label}`}
                      style={{ ...btnSecondary, padding:'8px 14px', fontSize:'12px' }}><Search size={11} /> Google</a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ ...card, marginBottom:'24px' }}>
            <h3 style={{ margin:'0 0 12px', fontSize:'16px', fontWeight:600 }}>How to run it</h3>
            <ol style={{ margin:0, paddingLeft:'18px', fontSize:'13px', lineHeight:'1.8', color:t.textSecondary }}>
              {STEPS.map(s => <li key={s} style={{ marginBottom:'6px' }}>{s}</li>)}
            </ol>
          </div>

          <div style={card}>
            <h3 style={{ margin:'0 0 4px', fontSize:'16px', fontWeight:600 }}>Message to send after they accept</h3>
            <p style={{ margin:'0 0 12px', fontSize:'12px', color:t.textSecondary }}>Swap [Name] and adjust the middle line. Keep it this short.</p>
            <div style={{ background:t.inlineBg, borderRadius:'12px', padding:'14px', fontSize:'13px', lineHeight:'1.7' }}>{draft}</div>
            <button onClick={copyDraft} style={{ ...btnSecondary, padding:'8px 16px', fontSize:'12px', marginTop:'12px' }}>
              {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy message</>}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
