import { describe, expect, it } from 'vitest';
import { runningTime } from '../src/lib/running-time';

describe('runningTime (Billing cards)', () => {
  const now = new Date('2026-12-31T15:00:00Z').getTime();
  const ago = (mins: number) => new Date(now - mins * 60000).toISOString();
  it('shows minutes, then hours and minutes', () => {
    expect(runningTime(ago(0), now)).toBe('0 min');
    expect(runningTime(ago(45.9), now)).toBe('45 min');
    expect(runningTime(ago(60), now)).toBe('1 hr');
    expect(runningTime(ago(80), now)).toBe('1 hr 20 min');
  });
  it('never goes below zero when this computer\'s clock is behind', () => {
    expect(runningTime(ago(-5), now)).toBe('0 min');
  });
});
