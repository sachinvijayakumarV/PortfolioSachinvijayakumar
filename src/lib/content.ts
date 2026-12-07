import { useEffect, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from './supabase';
import * as fallback from '../data/portfolio';

/**
 * CMS layer — Supabase with fallback to local `src/data/portfolio.ts`.
 *
 * Table: `portfolio_content` (key TEXT PK, data JSONB)
 * Keys: profile, projects, seasons, skillCategories, skillEvidence,
 *       achievements, certifications, topPicks, introSlides, education, experience
 *
 * If VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are missing, or the
 * table is empty / offline, the site silently uses the local file.
 * Edit content in Supabase dashboard → Table Editor → portfolio_content,
 * no code change / redeploy of data file needed (just refresh).
 */

export type ContentKey = keyof typeof fallback;

const KEYS: ContentKey[] = [
  'profile',
  'projects',
  'seasons',
  'skillCategories',
  'skillEvidence',
  'achievements',
  'certifications',
  'topPicks',
  'introSlides',
  'education',
  'experience',
];

type PortfolioData = typeof fallback;

export function usePortfolioContent(): { data: PortfolioData; live: boolean } {
  const [overrides, setOverrides] = useState<Partial<PortfolioData> | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;
    (async () => {
      try {
        const sb = getSupabase();
        if (!sb) return;
        const { data, error } = await sb.from('portfolio_content').select('key, data').in('key', KEYS as string[]);
        if (error || !data || cancelled) return;
        if (data.length === 0) return;
        const merged: Partial<PortfolioData> = {};
        for (const row of data as { key: string; data: unknown }[]) {
          (merged as Record<string, unknown>)[row.key] = row.data;
        }
        setOverrides(merged);
      } catch {
        /* offline — keep local fallback */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!overrides) return { data: fallback as PortfolioData, live: false };
  return { data: { ...(fallback as PortfolioData), ...overrides } as PortfolioData, live: true };
}
