// Vercel Serverless Function — AI Gateway proxy (server-only).
// Reads AI_GATEWAY_API_KEY from process.env (Vercel Env Vars / local .env.local).
// The browser NEVER sees the key — it only calls POST /api/chat with { prompt }.
//
// Deploy: Vercel Dashboard → Project → Settings → Environment Variables →
//   AI_GATEWAY_API_KEY = <real key> (Production + Preview, NOT prefixed with VITE_).

import { generateText, gateway } from 'ai';

type ChatBody = { prompt?: string };

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Use POST /api/chat with { prompt }' }, { status: 405 });
  }
  if (!process.env.AI_GATEWAY_API_KEY) {
    return Response.json({ error: 'AI_GATEWAY_API_KEY is not configured on the server.' }, { status: 500 });
  }

  let body: ChatBody;
  try {
    body = (await req.json()) as ChatBody;
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
  const prompt = body.prompt?.trim();
  if (!prompt || prompt.length > 2000) {
    return Response.json({ error: 'Provide a prompt of 1–2000 characters.' }, { status: 400 });
  }

  try {
    const { text } = await generateText({
      model: gateway('moonshotai/kimi-K3'),
      prompt,
    });
    return Response.json({ text });
  } catch (err) {
    console.error('AI Gateway error:', err);
    return Response.json({ error: 'AI request failed.' }, { status: 502 });
  }
}
