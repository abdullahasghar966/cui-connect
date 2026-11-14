import { campusClock } from '@cui/shared';
import { describe, expect, it, vi } from 'vitest';
import { demoResetDue, startDemoReset } from '../src/services/demo-reset';
import { startTestApp } from './helpers';

describe('nightly demo reset timing', () => {
  it('uses campus time (UTC+5) for the day and hour', () => {
    // 22:30 UTC on the 13th is 03:30 on the 14th in Islamabad.
    expect(campusClock(new Date('2026-11-13T22:30:00Z'))).toMatchObject({
      date: '2026-11-14',
      minutes: 3 * 60 + 30,
    });
  });

  it('is due once per campus day, at or after the hour', () => {
    const at = (iso: string) => new Date(iso);
    // 03:59 campus time: not yet.
    expect(demoResetDue(at('2026-11-13T22:59:00Z'), 4, '2026-11-13')).toBe(false);
    // 04:00 campus time on a new day: due.
    expect(demoResetDue(at('2026-11-13T23:00:00Z'), 4, '2026-11-13')).toBe(true);
    // Already done today: not again, even later that day.
    expect(demoResetDue(at('2026-11-14T10:00:00Z'), 4, '2026-11-14')).toBe(false);
    // Server was asleep at 04:00 and wakes at 09:00 on a day it hasn't reset: due.
    expect(demoResetDue(at('2026-11-14T04:00:00Z'), 4, '2026-11-13')).toBe(true);
  });
});

describe('nightly demo reset', () => {
  it('restores the demo campus and sends connected people back to sign-in', async () => {
    const app = await startTestApp();
    try {
      const hira = await app.connect('FA23-BCS-002');
      const cookie = await app.login('FA23-BCS-002');
      const disconnected = new Promise<void>((resolve) => hira.once('disconnect', () => resolve()));

      vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
      // Started "yesterday", so tonight's reset is due on the first check.
      const stop = startDemoReset(app.server.io, 0, new Date(Date.now() - 36 * 60 * 60 * 1000));
      await vi.advanceTimersByTimeAsync(60_000);
      vi.useRealTimers();

      await disconnected;
      // Her old session belonged to the replaced account; the demo login works again.
      await vi.waitFor(
        async () => {
          expect((await app.api(cookie, '/api/auth/me')).status).toBe(401);
        },
        { timeout: 30_000, interval: 250 },
      );
      // The reseed takes a few seconds; then the demo account signs in again.
      let fresh = '';
      await vi.waitFor(
        async () => {
          fresh = await app.login('FA23-BCS-002');
        },
        { timeout: 30_000, interval: 500 },
      );
      expect((await app.api(fresh, '/api/auth/me')).status).toBe(200);
      stop();
    } finally {
      vi.useRealTimers();
      await app.close();
    }
  }, 60_000);
});
