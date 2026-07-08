import { NextResponse } from 'next/server';
import { API_BASE, SITE_CODE, REVALIDATE } from '@/lib/config';

export async function GET() {
  try {
    const res = await fetch(
      `${API_BASE}/api/public/sites/${SITE_CODE}/llms-full.txt`,
      { next: { revalidate: REVALIDATE.site } },
    );
    const text = await res.text();

    return new NextResponse(text, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': `public, s-maxage=${REVALIDATE.site}, stale-while-revalidate`,
      },
    });
  } catch {
    return new NextResponse('llms-full.txt unavailable', { status: 503 });
  }
}
