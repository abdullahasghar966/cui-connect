import { campusClock } from '@cui/shared';
import { logger } from '../lib/logger';
import { resetPresence } from '../realtime/presence';
import type { IoServer } from '../realtime/types';
import { seedDatabase } from '../seed/seed';
import { stopQuizTimers } from './quizzes';
import { resetReminderMemory } from './reminders';

/**
 * Whether the nightly demo reset is due: at or after `hour` campus time (Asia/Karachi), and not
 * yet done on this campus day.
 */
export function demoResetDue(now: Date, hour: number, lastDay: string | null): boolean {
  const clock = campusClock(now);
  return clock.minutes >= hour * 60 && clock.date !== lastDay;
}

/**
 * Public demo sites: restores the demo campus once a night. Everyone connected is disconnected
 * first (their sessions point at accounts the reseed replaces, so the app returns to sign-in).
 * The day of the last seed (`seededAt`) counts as done, so a restart doesn't reseed twice.
 */
export function startDemoReset(io: IoServer, hour: number, seededAt = new Date()): () => void {
  let lastDay: string | null = campusClock(seededAt).date;
  let running = false;
  const tick = async () => {
    if (running || !demoResetDue(new Date(), hour, lastDay)) return;
    running = true;
    try {
      io.disconnectSockets(true);
      stopQuizTimers();
      const summary = await seedDatabase();
      resetReminderMemory();
      resetPresence();
      lastDay = campusClock().date;
      logger.info(summary, 'Nightly demo reset: demo campus restored');
    } catch (err) {
      logger.error({ err }, 'Nightly demo reset failed');
    } finally {
      running = false;
    }
  };
  const timer = setInterval(() => void tick(), 60_000);
  timer.unref();
  return () => clearInterval(timer);
}
