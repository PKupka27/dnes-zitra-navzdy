import { NextResponse } from 'next/server';
import { newsletterConfig as cfg } from '@/lib/newsletter/config';
import { subscribers } from '@/lib/newsletter/db';

export const runtime = 'nodejs';

/** GET ?token= — krok 2 double opt-in: teprve teď je odběratel aktivní (status=confirmed). */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get('token') ?? '';
  const redirect = (stav: string) => NextResponse.redirect(`${cfg.siteUrl}/newsletter?stav=${stav}`, 303);
  if (!token) return redirect('neplatny-odkaz');
  try {
    const col = await subscribers();
    const res = await col.findOneAndUpdate(
      { site: cfg.site, confirmToken: token, status: 'pending', confirmTokenExpiresAt: { $gt: new Date() } },
      { $set: { status: 'confirmed', confirmedAt: new Date() }, $unset: { confirmToken: '', confirmTokenExpiresAt: '' } },
    );
    return redirect(res ? 'potvrzeno' : 'neplatny-odkaz');
  } catch (err) {
    console.error('[newsletter/confirm]', err);
    return redirect('chyba');
  }
}
