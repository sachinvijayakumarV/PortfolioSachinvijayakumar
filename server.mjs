import { createServer as httpCreateServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { generateText, gateway } from 'ai';

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(body) });
  res.end(body);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  return Buffer.concat(chunks).toString('utf8');
}

function serveStatic(baseDir) {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.pdf': 'application/pdf',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
  };

  return async (req, res) => {
    const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
    const method = (req.method ?? 'GET').toUpperCase();

    if (url.pathname === '/api/chat') {
      if (method !== 'POST') return sendJson(res, 405, { error: 'Use POST /api/chat with { prompt }' });
      if (!process.env.AI_GATEWAY_API_KEY) return sendJson(res, 500, { error: 'AI_GATEWAY_API_KEY is not configured on the server.' });

      let body;
      try {
        body = JSON.parse(await readBody(req));
      } catch {
        return sendJson(res, 400, { error: 'Invalid JSON body.' });
      }

      const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
      if (!prompt || prompt.length > 2000) return sendJson(res, 400, { error: 'Provide a prompt of 1-2000 characters.' });

      try {
        const { text } = await generateText({ model: gateway('moonshotai/kimi-K3'), prompt });
        return sendJson(res, 200, { text });
      } catch (err) {
        console.error('AI Gateway error:', err);
        return sendJson(res, 502, { error: 'AI request failed.' });
      }
    }

    let reqPath = decodeURIComponent(url.pathname);
    if (reqPath.endsWith('/')) reqPath += 'index.html';
    const filePath = normalize(join(baseDir, reqPath));
    if (!filePath.startsWith(normalize(baseDir))) return sendJson(res, 403, { error: 'Forbidden' });

    try {
      const s = await stat(filePath);
      if (s.isFile()) {
        const data = await readFile(filePath);
        res.writeHead(200, { 'content-type': mime[extname(filePath).toLowerCase()] ?? 'application/octet-stream' });
        return res.end(data);
      }
    } catch {
      // fallthrough to SPA
    }

    try {
      const html = await readFile(join(baseDir, 'index.html'));
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(html);
    } catch {
      return sendJson(res, 404, { error: 'Not found' });
    }
  };
}

const baseDir = resolve(process.cwd(), 'dist');
const server = httpCreateServer(serveStatic(baseDir));
const port = Number(process.env.PORT ?? 3000);
server.listen(port, '0.0.0.0', () => console.log(`Server listening on ${port}`));
