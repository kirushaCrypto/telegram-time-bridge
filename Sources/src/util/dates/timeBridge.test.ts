import { describe, expect, test } from 'vitest';

import { buildClock, getTimeline, getWindowStart, TIME_STEP } from './timeBridge';

describe('Time Bridge', () => {
  const cities = ['Europe/Moscow', 'America/New_York', 'Asia/Dubai'].map((zone) => buildClock(zone, 'en'));
  const winter = Date.parse('2027-01-15T14:00Z');
  test('shares one instant and uses the intersection of working hours', () => {
    expect(cities.map((clock) => clock.time(winter))).toEqual(['17:00', '09:00', '18:00']);
    const slots = getTimeline(getWindowStart(winter), cities);
    expect(slots.filter(({ shared }) => shared)).toHaveLength(4);
    expect(slots[48].shared).toBe(true);
    expect(slots[47].shared).toBe(false);
  });
  test('follows both DST transitions and fractional offsets', () => {
    const ny = cities[1];
    expect(ny.time(Date.parse('2027-03-14T06:45Z') + TIME_STEP)).toBe('03:00');
    expect(ny.time(Date.parse('2027-11-07T05:45Z') + TIME_STEP)).toBe('01:00');
    expect(buildClock('Asia/Kathmandu', 'en').time(winter)).toBe('19:45');
  });
  test('shows local dates across midnight', () => {
    const at = Date.parse('2027-01-15T21:00Z');
    expect(cities[0].date(at)).not.toBe(cities[1].date(at));
    expect(cities[0].time(at)).toBe('00:00');
  });
});
