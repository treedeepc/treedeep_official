import { NextResponse } from 'next/server';
import { API_BASE, SITE_CODE, REVALIDATE } from '@/lib/config';

export async function GET() {
  try {
    const res = await fetch(
      `${API_BASE}/api/public/sites/${SITE_CODE}/rss.xml`,
      { next: { revalidate: REVALIDATE.content } },
    );
    const xml = await res.text();

    return new NextResponse(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': `public, s-maxage=${REVALIDATE.content}, stale-while-revalidate`,
      },
    });
  } catch {
    return new NextResponse('RSS feed unavailable', { status: 503 });
  }
}
