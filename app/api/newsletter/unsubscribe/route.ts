import { NextResponse } from 'next/server';
import { newsletterConfig as cfg } from '@/lib/newsletter/config';
import { subscribers } from '@/lib/newsletter/db';

export const runtime = 'nodejs';

async function unsubscribe(token: string) {
  if (!token) return false;
  const col = await subscribers();
  const res = await col.updateOne(
    { site: cfg.site, unsubscribeToken: token },
    { $set: { status: 'unsubscribed', unsubscribedAt: new Date() }, $unset: { confirmToken: '' } },
  );
  return res.matchedCount > 0;
}

/** Odkaz v patičce e-mailu. */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get('token') ?? '';
  try {
    const ok = await unsubscribe(token);
    return NextResponse.redirect(`${cfg.siteUrl}/newsletter?stav=${ok ? 'odhlaseno' : 'neplatny-odkaz'}`, 303);
  } catch (err) {
    console.error('[newsletter/unsubscribe]', err);
    return NextResponse.redirect(`${cfg.siteUrl}/newsletter?stav=chyba`, 303);
  }
}

/** RFC 8058 one-click (List-Unsubscribe-Post) — volá poštovní klient. */
export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get('token') ?? '';
  try {
    await unsubscribe(token);
    return new NextResponse(null, { status: 200 });
  } catch (err) {
    console.error('[newsletter/unsubscribe POST]', err);
    return new NextResponse(null, { status: 500 });
  }
}
