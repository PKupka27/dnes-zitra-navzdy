import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';
import { newsletterConfig as cfg } from '@/lib/newsletter/config';
import { issues, subscribers } from '@/lib/newsletter/db';
import { sendEmail } from '@/lib/newsletter/ses';
import { renderIssueEmail } from '@/lib/newsletter/template';

export const runtime = 'nodejs';
export const maxDuration = 300;

function authorized(request: Request) {
  const got = Buffer.from(request.headers.get('authorization') ?? '');
  const want = Buffer.from(`Bearer ${cfg.cronSecret}`);
  return cfg.cronSecret.length >= 16 && got.length === want.length && timingSafeEqual(got, want);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Páteční rozesílka (Antik: @Scheduled(cron = "0 0 7 * * FRI") v ScheduledJob.java).
 * Zde ji spouští AWS EventBridge Scheduler (cron(0 7 ? * FRI *), Europe/Prague) přes API destination
 * nebo malou Lambdu — viz infra/README-newsletter.md. Idempotentní: každý odběratel si pamatuje
 * lastSentIssueId, takže opakované volání (retry) nepošle duplicitu.
 */
export async function POST(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const issue = await (await issues()).findOne(
      { site: cfg.site, sentAt: { $exists: false }, sendAfter: { $lte: new Date() } },
      { sort: { sendAfter: 1 } },
    );
    if (!issue) return NextResponse.json({ sent: 0, note: 'Žádné vydání k odeslání.' });

    const col = await subscribers();
    const cursor = col.find({ site: cfg.site, status: 'confirmed', lastSentIssueId: { $ne: issue.issueId } });
    const delay = Math.ceil(1000 / Math.max(1, cfg.sendRatePerSecond));
    let sent = 0;
    let failed = 0;
    for await (const sub of cursor) {
      const unsubscribeUrl = `${cfg.siteUrl}/api/newsletter/unsubscribe?token=${encodeURIComponent(sub.unsubscribeToken)}`;
      try {
        // Jednotlivě (ne BCC jako Antik) — kvůli personalizovanému odhlašovacímu odkazu a doručitelnosti.
        await sendEmail({ to: sub.email, unsubscribeUrl, ...renderIssueEmail(issue, unsubscribeUrl, cfg.siteUrl) });
        if (!cfg.dryRun) await col.updateOne({ _id: sub._id }, { $set: { lastSentIssueId: issue.issueId } });
        sent++;
      } catch (err) {
        failed++;
        console.error('[newsletter/send] failed', sub.email, err);
      }
      await sleep(delay);
    }
    if (failed === 0 && !cfg.dryRun) {
      await (await issues()).updateOne({ _id: issue._id }, { $set: { sentAt: new Date() } });
    }
    return NextResponse.json({ issueId: issue.issueId, sent, failed, dryRun: cfg.dryRun });
  } catch (err) {
    console.error('[newsletter/send]', err);
    return NextResponse.json({ error: 'Send failed' }, { status: 500 });
  }
}
