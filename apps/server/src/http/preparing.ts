import type { IncomingMessage, ServerResponse } from 'node:http';

/** Seconds between a waiting browser's checks. */
const RETRY_SECONDS = 4;

const PAGE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="${RETRY_SECONDS}" />
    <title>CUI Connect is waking up</title>
    <style>
      :root { --bg: #ffffff; --fg: #1d1f22; --muted: #62656a; --primary: #0e7b58; }
      @media (prefers-color-scheme: dark) {
        :root { --bg: #1a1d21; --fg: #e3e4e6; --muted: #a0a3a8; --primary: #2bac76; }
      }
      body {
        margin: 0; min-height: 100vh; display: grid; place-items: center;
        background: var(--bg); color: var(--fg);
        font: 16px/24px ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      }
      main { max-width: 400px; padding: 24px; }
      .name { margin: 0 0 16px; color: var(--primary); font-weight: 600; }
      h1 { margin: 0 0 8px; font-size: 24px; line-height: 32px; font-weight: 600; }
      p { margin: 0; color: var(--muted); }
    </style>
  </head>
  <body>
    <main>
      <p class="name">CUI Connect</p>
      <h1>The server is waking up</h1>
      <p>It sleeps when nobody is using it. Keep this page open and the app will load by itself.</p>
    </main>
  </body>
</html>
`;

/**
 * Answers while the server connects to MongoDB and prepares data, so the port is open within
 * seconds of starting. `/api/health` says the process is alive (hosts restart a service whose
 * health check fails); everything else is a 503 that tells the visitor to wait.
 */
export function preparingHandler(req: IncomingMessage, res: ServerResponse): void {
  const path = (req.url ?? '/').split('?')[0] ?? '/';
  res.setHeader('Cache-Control', 'no-store');
  if (path === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, ready: false, time: new Date().toISOString() }));
    return;
  }
  res.setHeader('Retry-After', String(RETRY_SECONDS));
  if (path.startsWith('/api/') || path.startsWith('/socket.io')) {
    res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify({
        error: { code: 'STARTING', message: 'The server is waking up. Try again.' },
      }),
    );
    return;
  }
  res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(PAGE);
}
