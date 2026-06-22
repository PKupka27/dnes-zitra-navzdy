import { NextResponse } from 'next/server';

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

    // Validate required fields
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

    // ─── Email integration hook ────────────────────────────────────────────
    // TODO: Replace with your preferred email provider.
    //
    // Option A — AWS SES (fits your existing infrastructure):
    //   import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
    //   const ses = new SESClient({ region: 'eu-central-1' });
    //   await ses.send(new SendEmailCommand({
    //     Source: 'noreply@dneszitranavzdy.cz',
    //     Destination: { ToAddresses: ['info@dneszitranavzdy.cz'] },
    //     Message: {
    //       Subject: { Data: `Nová poptávka: ${coupleNames}` },
    //       Body: { Text: { Data: `Plán: ${plan}\nJméno: ${coupleNames}\nEmail: ${email}\nSvatba: ${weddingDate}\nZpráva: ${message}` } },
    //     },
    //   }));
    //
    // Option B — Resend (quickest setup):
    //   import { Resend } from 'resend';
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({ from: '...', to: '...', subject: '...', text: '...' });
    // ─────────────────────────────────────────────────────────────────────────

    console.info('[ContactForm] New enquiry:', {
      coupleNames,
      email,
      weddingDate: weddingDate || '—',
      plan: plan || 'na-klic',
      message: message?.substring(0, 200) || '—',
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Interní chyba serveru. Zkuste to prosím znovu.' }, { status: 500 });
  }
}
