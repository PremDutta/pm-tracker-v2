import { detectCompany, detectTitle, levelWarning, abroadGate, referralSearches, outreachDraft } from './referral';

test('the company comes out of an ATS job link', () => {
  expect(detectCompany('https://job-boards.greenhouse.io/binance/jobs/123')).toMatchObject({ name: 'Binance', known: true });
  expect(detectCompany('https://jobs.lever.co/crypto/abc')).toMatchObject({ source: 'link' });
  expect(detectCompany('https://jobs.ashbyhq.com/sarvam/9')).toMatchObject({ name: 'Sarvam AI' });
  expect(detectCompany('https://nvidia.wd5.myworkdayjobs.com/x/1')).toMatchObject({ name: 'NVIDIA' });
  expect(detectCompany('')).toBeNull();
});

test('a pasted description falls back to a company we already track', () => {
  expect(detectCompany('Senior Product Manager\nRazorpay, Bengaluru\nWe are hiring...')).toMatchObject({ name: 'Razorpay', source: 'text' });
  expect(detectCompany('Senior Product Manager at some company nobody tracks')).toBeNull();
});

test('the title is read off the posting, and levels you skip are flagged', () => {
  expect(detectTitle('Senior Product Manager, Payments\nBengaluru')).toBe('Senior Product Manager, Payments');
  expect(levelWarning('Senior Product Manager')).toBeNull();
  expect(levelWarning('Head of Product')).toMatch(/Head \/ VP \/ Director/);
  expect(levelWarning('Director, Product Management')).not.toBeNull();
});

test('roles outside India come with the conditions attached', () => {
  expect(abroadGate('Senior Product Manager, Singapore')).toHaveLength(3);
  expect(abroadGate('Senior Product Manager, Bengaluru, India')).toBeNull();
});

test('searches target second and third degree people at that company', () => {
  const [peers, manager, recruiter] = referralSearches('Razorpay', 'Bengaluru');
  expect(peers.linkedin).toContain(encodeURIComponent('"Razorpay"'));
  expect(peers.linkedin).toContain(encodeURIComponent('Senior Product Manager'));
  expect(peers.linkedin).toContain('network=%5B%22S%22%2C%22O%22%5D'); // 2nd + 3rd degree only
  expect(peers.linkedin).toContain('Bengaluru');
  expect(manager.linkedin).toContain(encodeURIComponent('Head of Product'));
  expect(recruiter.google).toContain('site%3Alinkedin.com%2Fin');
});

test('the outreach draft names the role and asks one thing', () => {
  const d = outreachDraft('Razorpay', 'Senior Product Manager');
  expect(d).toContain('Senior Product Manager role open at Razorpay');
  expect(d.split(/[.?]/).filter(s => s.trim()).length).toBeLessThanOrEqual(4);
});
