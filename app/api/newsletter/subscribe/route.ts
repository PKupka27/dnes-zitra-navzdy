import { NextResponse } from 'next/server';
import { newsletterConfig as cfg } from '@/lib/newsletter/config';
import { subscribers } from '@/lib/newsletter/db';
import { sendEmail } from '@/lib/newsletter/ses';
import { renderConfirmEmail } from '@/lib/newsletter/template';
import { CONSENT_TEXT, EMAIL_RE, newToken } from '@/lib/newsletter/tokens';

export const runtime = 'nodejs';

/** POST {email, consent: true, website?: ''} — krok 1 double opt-in: uloží pending a pošle potvrzovací e-mail. */
export async function POST(request: Request) {
  let body: { email?: string; consent?: boolean; website?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Neplatný požadavek.' }, { status: 400 });
  }
  // honeypot proti botům
  if (body.website) return NextResponse.json({ success: true });
  const email = body.email?.trim().toLowerCase() ?? '';
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'Zadejte platný e-mail.' }, { status: 400 });
  if (body.consent !== true)
    return NextResponse.json({ error: 'Pro odběr je potřeba souhlas se zasíláním.' }, { status: 400 });

  try {
    const col = await subscribers();
    const existing = await col.findOne({ site: cfg.site, email });
    // Neprozrazujeme, zda e-mail už existuje (enumerace) — potvrzené adresy prostě znovu neobtěžujeme.
    if (existing?.status === 'confirmed') return NextResponse.json({ success: true });

    const confirmToken = newToken();
    const now = new Date();
    await col.updateOne(
      { site: cfg.site, email },
      {
        $set: {
          status: 'pending',
          confirmToken,
          confirmTokenExpiresAt: new Date(now.getTime() + cfg.confirmTokenTtlHours * 3600_000),
          consentText: CONSENT_TEXT,
          consentAt: now,
          consentIp: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim(),
          consentUserAgent: request.headers.get('user-agent') ?? undefined,
        },
        $setOnInsert: { site: cfg.site, email, createdAt: now, unsubscribeToken: newToken() },
        $unset: { unsubscribedAt: '' },
      },
      { upsert: true },
    );
    const confirmUrl = `${cfg.siteUrl}/api/newsletter/confirm?token=${encodeURIComponent(confirmToken)}`;
    await sendEmail({ to: email, ...renderConfirmEmail(confirmUrl, cfg.siteUrl) });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[newsletter/subscribe]', err);
    return NextResponse.json({ error: 'Přihlášení se nepodařilo, zkuste to prosím později.' }, { status: 500 });
  }
}
