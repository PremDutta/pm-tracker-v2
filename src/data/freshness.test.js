import { agePill, isStale, afterToken, withFreshness } from './freshness';

const TODAY = new Date('2026-12-07T12:00:00');

test('age labels get sharper the older a role is', () => {
  expect(agePill('2026-12-07', TODAY).tone).toBe('new');
  expect(agePill('2026-12-03', TODAY)).toMatchObject({ label: '4d', tone: 'fresh' });
  expect(agePill('2026-11-20', TODAY).tone).toBe('aging');
  expect(agePill('2026-10-01', TODAY)).toMatchObject({ label: '60d+', tone: 'stale' });
  expect(isStale('2026-11-07', TODAY)).toBe(true);
  expect(isStale('2026-12-01', TODAY)).toBe(false);
});

test('a freshness window writes a real cutoff date into the search string', () => {
  expect(afterToken(7, TODAY)).toBe('after:2026-11-30');
  const h = withFreshness({ query: '"product manager" jobs', tbs: null }, 'w', TODAY);
  expect(h.query).toBe('"product manager" jobs after:2026-11-30');
  expect(h.tbs).toBe('qdr:w');
  expect(withFreshness({ query: 'x' }, 'any', TODAY).query).toBe('x');
});
