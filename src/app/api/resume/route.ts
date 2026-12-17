import { NextResponse } from 'next/server';
import { site } from '@/data/site';

/**
 * The resume used to be served from here. The site now links to the static
 * file directly; this redirect keeps any old link to /api/resume working.
 */
export function GET(request: Request) {
  return NextResponse.redirect(new URL(site.resumePath, request.url), 308);
}
