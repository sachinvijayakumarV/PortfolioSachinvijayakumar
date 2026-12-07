/**
 * Frontend client for the AI Gateway proxy.
 * Calls server-side POST /api/chat — the API key never reaches the browser.
 */
export async function askSeriesAI(prompt: string): Promise<string> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: prompt.trim().slice(0, 2000) }),
  });
  const data = (await res.json()) as { text?: string; error?: string };
  if (!res.ok || !data.text) {
    throw new Error(data.error ?? 'AI request failed.');
  }
  return data.text;
}
