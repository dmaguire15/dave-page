import { NextResponse } from 'next/server';
import { fetchAtlasStats } from '@/lib/atlas-stats';

/**
 * Live Atlas project stats, proxied through this site so the browser makes a
 * same-origin call and the upstream response stays cached on our side.
 */
export async function GET() {
  const stats = await fetchAtlasStats();

  return NextResponse.json(stats, {
    headers: {
      // Cached at the edge for an hour; serve stale for a day while
      // revalidating so a slow or down Atlas never blocks the page.
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
