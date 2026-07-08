import { NextRequest, NextResponse } from 'next/server';
import { submitMessage } from '@/lib/api/cms';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const name = formData.get('name') as string;
    const contact = formData.get('contact') as string;
    const content = formData.get('content') as string;

    if (!name || !content) {
      return NextResponse.redirect(
        new URL('/contact?error=required', request.url),
      );
    }

    await submitMessage({ name, contact, content });

    return NextResponse.redirect(
      new URL('/contact?success=true', request.url),
    );
  } catch {
    return NextResponse.redirect(
      new URL('/contact?error=server', request.url),
    );
  }
}
