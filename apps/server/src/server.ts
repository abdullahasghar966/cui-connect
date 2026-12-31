import { createServer, type RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { campusClock } from '@cui/shared';
import mongoose from 'mongoose';
import { createApp } from './http/app';
import { preparingHandler } from './http/preparing';
import { logger } from './lib/logger';
import { initModels, SeedState, User } from './models';
import { createRealtime } from './realtime/io';
import { resetPresence } from './realtime/presence';
import type { IoServer } from './realtime/types';
import { seedDatabase } from './seed/seed';
import { ensureAcademicDefaults } from './services/academic-setup';
import { demoResetDue, startDemoReset } from './services/demo-reset';
import { startFileSweeper } from './services/files';
import { stopQuizTimers } from './services/quizzes';
import { startReminderScheduler } from './services/reminders';

export interface StartOptions {
  port: number;
  mongoUri: string;
  dbName: string;
  /** Seed demo data when the database has no users. */
  autoSeed?: boolean;
  /** Wipe and re-seed on every start (used by end-to-end tests). */
  resetSeed?: boolean;
  /**
   * Public demo: re-seed on start only when the demo data is missing, unfinished or due for its
   * nightly reset (at `demoResetHour`, or midnight).
   */
  dailySeed?: boolean;
  /**
   * Background jobs: reminders once a minute and the hourly clean-up of abandoned uploads (off in
   * unit tests, which call them directly).
   */
  background?: boolean;
  /** Public demo: restore the demo campus every night at this campus hour (0–23). */
  demoResetHour?: number;
}

export interface RunningServer {
  url: string;
  port: number;
  io: IoServer;
  close: () => Promise<void>;
}

/** Connects to MongoDB and brings the data up to date; resolves with the last demo seed's time. */
async function prepareData(options: StartOptions): Promise<Date | undefined> {
  await mongoose.connect(options.mongoUri, { dbName: options.dbName });
  await initModels();

  if (options.resetSeed || (options.dailySeed && (await dailySeedDue(options.demoResetHour)))) {
    const summary = await seedDatabase();
    logger.info(summary, 'Database reset with demo data');
  } else if (options.autoSeed && !(await User.exists({}))) {
    const summary = await seedDatabase();
    logger.info(summary, 'Empty database: demo data seeded');
  }
  await ensureAcademicDefaults();
  return (await SeedState.findById('demo').lean())?.seededAt;
}

async function dailySeedDue(resetHour = 0): Promise<boolean> {
  const state = await SeedState.findById('demo').lean();
  return !state || demoResetDue(new Date(), resetHour, campusClock(state.seededAt).date);
}

/**
 * Starts HTTP + Socket.IO on one port. The port opens first and answers with a "waking up" page
 * while the data is prepared; the promise resolves once the app itself is being served.
 */
export async function startServer(options: StartOptions): Promise<RunningServer> {
  let handler: RequestListener = preparingHandler;
  const httpServer = createServer((req, res) => handler(req, res));
  await new Promise<void>((resolve, reject) => {
    httpServer.once('error', reject);
    httpServer.listen(options.port, () => resolve());
  });

  let seededAt: Date | undefined;
  try {
    seededAt = await prepareData(options);
  } catch (err) {
    httpServer.close();
    httpServer.closeAllConnections();
    throw err;
  }
  handler = createApp();
  const realtime = createRealtime(httpServer);

  const { port } = httpServer.address() as AddressInfo;
  const background =
    options.background === false ? [] : [startReminderScheduler(), startFileSweeper()];
  if (options.demoResetHour !== undefined) {
    background.push(startDemoReset(realtime.io, options.demoResetHour, seededAt));
    logger.info(`Demo campus resets nightly at ${options.demoResetHour}:00 campus time`);
  }

  return {
    url: `http://localhost:${port}`,
    port,
    io: realtime.io,
    close: async () => {
      for (const stop of background) stop();
      stopQuizTimers();
      await realtime.close();
      resetPresence();
      await mongoose.disconnect();
    },
  };
}
