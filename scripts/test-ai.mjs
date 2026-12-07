// Local AI Gateway smoke test — reads key from env, NEVER hardcode it.
// Usage:
//   1. Create `.env.local` (untracked) with:  AI_GATEWAY_API_KEY=<real key>
//   2. Run:  npm run ai:test
// Node 20.6+ loads .env.local via --env-file (see package.json ai:test script).

import { readFileSync, existsSync } from 'node:fs';
import { generateText, gateway } from 'ai';

// Load `.env.local` manually if present (no extra dependency).
// Never prints the key — only checks presence.
if (existsSync('.env.local')) {
  for (const line of readFileSync('.env.local', 'utf8').split('\n')) {
    const m = line.match(/^\s*AI_GATEWAY_API_KEY\s*=\s*(.+?)\s*$/);
    if (m && !process.env.AI_GATEWAY_API_KEY) process.env.AI_GATEWAY_API_KEY = m[1].replace(/^["']|["']$/g, '');
  }
}

const key = process.env.AI_GATEWAY_API_KEY;
if (!key) {
  console.error('Missing AI_GATEWAY_API_KEY. Create .env.local (see .env.example) and retry.');
  process.exit(1);
}

const prompt = process.argv[2] ?? 'Invent a new holiday and describe its traditions.';

try {
  const { text } = await generateText({
    model: gateway('moonshotai/kimi-K3'),
    prompt,
  });
  console.log(text);
} catch (e) {
  console.error('AI request failed:', e instanceof Error ? e.message : e);
  process.exit(1);
}
