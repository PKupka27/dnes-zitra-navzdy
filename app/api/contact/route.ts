import { NextResponse } from 'next/server';

const WEDDING_BE_URL = process.env.WEDDING_BE_URL ?? 'http://localhost:8080';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { coupleNames, email, weddingDate, message, plan } = body as {
      coupleNames?: string;
      email?: string;
      weddingDate?: string;
      message?: string;
      plan?: string;
    };

    if (!coupleNames?.trim() || !email?.trim()) {
      return NextResponse.json(
        { error: 'Chybí povinná pole: jméno novomanželů a email.' },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Neplatný formát e-mailové adresy.' }, { status: 400 });
    }

    const res = await fetch(`${WEDDING_BE_URL}/api/contact-inquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ coupleNames, email, weddingDate, message, plan }),
    });

    if (!res.ok) {
      const errorBody = await res.text().catch(() => '');
      console.error('[ContactForm] Backend error:', res.status, errorBody);
      throw new Error('Backend error');
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Interní chyba serveru. Zkuste to prosím znovu.' }, { status: 500 });
  }
}
