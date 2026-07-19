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

    let res: Response;
    try {
      res = await fetch(`${WEDDING_BE_URL}/api/contact-inquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coupleNames, email, weddingDate, message, plan }),
      });
    } catch (fetchErr) {
      const msg = fetchErr instanceof Error ? fetchErr.message : String(fetchErr);
      console.error('[ContactForm] Fetch failed, WEDDING_BE_URL=' + WEDDING_BE_URL, msg);
      return NextResponse.json({ error: 'Chyba spojení s backendem: ' + WEDDING_BE_URL + ' — ' + msg }, { status: 500 });
    }

    if (!res.ok) {
      const errorBody = await res.text().catch(() => '');
      console.error('[ContactForm] Backend error:', res.status, errorBody);
      return NextResponse.json({ error: 'Backend vrátil chybu ' + res.status + ': ' + errorBody }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Interní chyba serveru. Zkuste to prosím znovu.' }, { status: 500 });
  }
}
