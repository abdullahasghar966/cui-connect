import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterEach, describe, expect, inject, it } from 'vitest';
import { preparingHandler } from '../src/http/preparing';
import { SeedState, User } from '../src/models';
import { type RunningServer, startServer } from '../src/server';

const DAY = 24 * 60 * 60 * 1000;

describe('while the server prepares its data', () => {
  let server: Server | undefined;
  afterEach(() => server?.close());

  it('is alive, but not ready', async () => {
    server = createServer(preparingHandler);
    await new Promise<void>((resolve) => server?.listen(0, () => resolve()));
    const url = `http://localhost:${(server.address() as AddressInfo).port}`;

    const health = await fetch(`${url}/api/health`);
    expect(health.status).toBe(200);
    expect(await health.json()).toMatchObject({ ok: true, ready: false });

    for (const path of ['/api/ready', '/api/auth/me', '/socket.io/?EIO=4']) {
      const res = await fetch(`${url}${path}`);
      expect(res.status).toBe(503);
      expect(res.headers.get('retry-after')).toBe('4');
      expect(await res.json()).toMatchObject({ error: { code: 'STARTING' } });
    }

    const page = await fetch(`${url}/login?next=/`);
    expect(page.status).toBe(503);
    expect(page.headers.get('content-type')).toContain('text/html');
    expect(await page.text()).toContain('http-equiv="refresh"');
  });
});

describe('SEED_ON_START=daily', () => {
  let running: RunningServer | undefined;
  afterEach(async () => {
    await running?.close();
    running = undefined;
  });

  it('re-seeds only when the demo data is missing, unfinished or a day old', async () => {
    const dbName = `test_daily_${Date.now()}`;
    /** Restarts the server and says whether it kept the existing accounts. */
    const restart = async () => {
      await running?.close();
      running = await startServer({
        port: 0,
        mongoUri: inject('mongoUri'),
        dbName,
        dailySeed: true,
        background: false,
      });
      return String((await User.findOne({ regNo: 'FA23-BCS-002' }).orFail())._id);
    };

    const first = await restart(); // empty database
    const res = await fetch(`${running?.url}/api/ready`);
    expect(res.status).toBe(200);
    expect(await SeedState.countDocuments()).toBe(1);

    expect(await restart()).toBe(first); // seeded today: kept

    await SeedState.updateOne({}, { seededAt: new Date(Date.now() - DAY) });
    const second = await restart();
    expect(second).not.toBe(first); // yesterday's data: replaced

    await SeedState.deleteMany({});
    expect(await restart()).not.toBe(second); // a seed that never finished: replaced
  }, 120_000);
});
