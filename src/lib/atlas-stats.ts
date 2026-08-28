/**
 * Live stats for the Atlas Job Aggregator project card.
 *
 * These come from Atlas's *public*, unauthenticated API
 * (api.atlasjobfinder.com) — the same endpoints the Atlas SPA calls before a
 * user signs in. No database credentials, JWT secrets, or operator tokens are
 * involved, so nothing sensitive ships with this site. The authenticated
 * `/admin/db-stats` endpoint is deliberately NOT used for that reason.
 *
 * Everything is fetched server-side and cached, so a visitor's browser only
 * ever sees three integers.
 */

export interface AtlasStats {
  jobListings: number;
  companies: number;
  countries: number;
  /** True when the numbers came back from the live API rather than the fallback. */
  live: boolean;
  fetchedAt: string;
}

/**
 * Last known-good values, used when the API is unreachable so the project card
 * never renders empty. Sampled 2026-08-28.
 */
export const ATLAS_STATS_FALLBACK = {
  jobListings: 1_745_341,
  companies: 24_570,
  countries: 71,
} as const;

const ATLAS_API_BASE =
  process.env.ATLAS_API_BASE_URL ?? 'https://api.atlasjobfinder.com';

/** Cache lifetime for the upstream calls. Atlas re-scrapes nightly. */
const REVALIDATE_SECONDS = 3600;

interface JobsResponse {
  total?: number;
}

interface FiltersResponse {
  companies?: unknown[];
  countries?: unknown[];
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${ATLAS_API_BASE}${path}`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Fetch live Atlas numbers, falling back to the last known-good values for any
 * field the API doesn't return. `live` is true only if every field came from
 * the API.
 */
export async function fetchAtlasStats(): Promise<AtlasStats> {
  const [jobs, filters] = await Promise.all([
    // per_page=1 keeps the payload to a single row; we only want `total`.
    getJson<JobsResponse>('/jobs?per_page=1'),
    getJson<FiltersResponse>('/jobs/filters'),
  ]);

  const jobListings =
    typeof jobs?.total === 'number' ? jobs.total : null;
  const companies = Array.isArray(filters?.companies)
    ? filters.companies.length
    : null;
  const countries = Array.isArray(filters?.countries)
    ? filters.countries.length
    : null;

  return {
    jobListings: jobListings ?? ATLAS_STATS_FALLBACK.jobListings,
    companies: companies ?? ATLAS_STATS_FALLBACK.companies,
    countries: countries ?? ATLAS_STATS_FALLBACK.countries,
    live: jobListings !== null && companies !== null && countries !== null,
    fetchedAt: new Date().toISOString(),
  };
}

/** 1_745_341 -> "1.7M", 24_570 -> "24.6K", 71 -> "71" */
export function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
