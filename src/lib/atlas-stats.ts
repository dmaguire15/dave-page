/**
 * Live stats for the Atlas Openings project card.
 *
 * These come from Atlas's *public*, unauthenticated API
 * (api.atlasjobfinder.com) — the same endpoints the Atlas site calls before a
 * user signs in. No database credentials, JWT secrets, or operator tokens are
 * involved, so nothing sensitive ships with this site. The authenticated
 * `/admin/db-stats` endpoint is deliberately NOT used for that reason.
 *
 * Everything is fetched server-side while the page is rendered and cached for
 * an hour, so a visitor's browser never calls Atlas at all.
 */

export interface AtlasStats {
  jobListings: number;
  companies: number;
  hiringSystems: number;
  /** True when the numbers came back from the live API rather than the fallback. */
  live: boolean;
  fetchedAt: string;
}

/**
 * Last known-good values, used when the API is unreachable so the project card
 * never renders empty. Sampled 2026-12-17.
 */
export const ATLAS_STATS_FALLBACK = {
  jobListings: 2_069_740,
  companies: 35_028,
  hiringSystems: 30,
} as const;

const ATLAS_API_BASE =
  process.env.ATLAS_API_BASE_URL ?? 'https://api.atlasjobfinder.com';

/** Cache lifetime for the upstream calls. Atlas re-scrapes nightly. */
const REVALIDATE_SECONDS = 3600;

interface JobsResponse {
  total?: number;
}

/** GET /stats/overview: the numbers Atlas prints on its own home page. */
interface OverviewResponse {
  employers_hiring?: number;
}

/** GET /ats: one item per hiring system (ATS platform) Atlas reads. */
interface AtsResponse {
  items?: Array<{ open_jobs?: number }>;
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${ATLAS_API_BASE}${path}`, {
      headers: { Accept: 'application/json' },
      // A slow Atlas must never hold up this site's page render.
      signal: AbortSignal.timeout(5000),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function positive(n: unknown): number | null {
  return typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : null;
}

/**
 * Fetch live Atlas numbers, falling back to the last known-good values for any
 * field the API doesn't return. `live` is true only if every field came from
 * the API.
 *
 * Companies used to be counted from `/jobs/filters`, but that payload was
 * slimmed to the top 50 companies, so it can no longer be counted. The
 * precomputed `/stats/overview` figure is the one Atlas itself shows.
 */
export async function fetchAtlasStats(): Promise<AtlasStats> {
  const [jobs, overview, ats] = await Promise.all([
    // per_page=1 keeps the payload to a single row; we only want `total`.
    getJson<JobsResponse>('/jobs?per_page=1'),
    getJson<OverviewResponse>('/stats/overview'),
    getJson<AtsResponse>('/ats'),
  ]);

  const jobListings = positive(jobs?.total);
  const companies = positive(overview?.employers_hiring);
  // Only systems with open jobs right now count as covered.
  const hiringSystems = Array.isArray(ats?.items)
    ? positive(ats.items.filter((i) => (i?.open_jobs ?? 0) > 0).length)
    : null;

  return {
    jobListings: jobListings ?? ATLAS_STATS_FALLBACK.jobListings,
    companies: companies ?? ATLAS_STATS_FALLBACK.companies,
    hiringSystems: hiringSystems ?? ATLAS_STATS_FALLBACK.hiringSystems,
    live: jobListings !== null && companies !== null && hiringSystems !== null,
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * 2_069_740 -> "2.0M", 35_028 -> "35.0K", 30 -> "30".
 *
 * Rounds DOWN, the same rule Atlas uses for its own headline numbers, so the
 * card never claims more than is live (2_069_740 is "2.0M", not "2.1M").
 */
export function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(Math.floor(n / 100_000) / 10).toFixed(1)}M`;
  if (n >= 1_000) return `${(Math.floor(n / 100) / 10).toFixed(1)}K`;
  return String(n);
}
