/**
 * HTML šablona newsletteru Dnes. Zítra. Navždy.
 *
 * Struktura převzatá z Antik newsletteru (antiknewsletterbe/configuration/Constants.java):
 *   header → tlačítka (akce / odhlášení) → mřížka položek (Antik: produkty) → patička s kontakty.
 * Vylepšení: tabulkový layout (Outlook), inline styly, max-šířka 600 px, preheader,
 * plain-text varianta, alt texty, escapování obsahu, odhlášení odkazem s tokenem.
 */
import type { Issue } from './db';

const C = {
  cream: '#FCF7F2',
  creamDark: '#F5ECEE',
  wine: '#690B14',
  gold: '#C9A66B',
  charcoal: '#2D2D2D',
  muted: '#6B6B6B',
};

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function button(label: string, url: string, primary = true) {
  const bg = primary ? C.wine : C.creamDark;
  const fg = primary ? '#FFFFFF' : C.wine;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto"><tr>
<td style="border-radius:999px;background:${bg}"><a href="${esc(url)}" target="_blank"
 style="display:inline-block;padding:14px 28px;font-family:Inter,Arial,sans-serif;font-size:15px;font-weight:600;color:${fg};text-decoration:none;border-radius:999px">${esc(label)}</a></td>
</tr></table>`;
}

function layout(opts: { preheader: string; body: string; siteUrl: string; unsubscribeUrl?: string }) {
  return `<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>Dnes. Zítra. Navždy.</title></head>
<body style="margin:0;padding:0;background:${C.cream}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.cream}">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden">
  <!-- HEADER -->
  <tr><td align="center" style="background:${C.wine};padding:32px 24px">
    <a href="${esc(opts.siteUrl)}" style="text-decoration:none">
      <span style="font-family:'Playfair Display',Georgia,serif;font-size:28px;color:#FFFFFF;letter-spacing:1px">Dnes. Zítra. Navždy.</span><br>
      <span style="font-family:Inter,Arial,sans-serif;font-size:12px;color:${C.gold};letter-spacing:3px;text-transform:uppercase">Živá fotokniha</span>
    </a>
  </td></tr>
  ${opts.body}
  <!-- FOOTER (Antik: kontakty prodejen) -->
  <tr><td style="background:${C.creamDark};padding:24px;font-family:Inter,Arial,sans-serif;font-size:12px;line-height:18px;color:${C.muted};text-align:center">
    <p style="margin:0 0 8px"><strong style="color:${C.charcoal}">Dnes. Zítra. Navždy.</strong> — digitální svatební album na klíč</p>
    <p style="margin:0 0 8px"><a href="${esc(opts.siteUrl)}" style="color:${C.wine}">dneszitranavzdy.cz</a></p>
    ${opts.unsubscribeUrl ? `<p style="margin:0">Tento e-mail dostáváte, protože jste se přihlásili k odběru novinek.<br>
    <a href="${esc(opts.unsubscribeUrl)}" style="color:${C.wine}">Odhlásit odběr</a> jedním kliknutím.</p>` : ''}
  </td></tr>
</table>
</td></tr></table>
</body></html>`;
}

export function renderConfirmEmail(confirmUrl: string, siteUrl: string) {
  const body = `<tr><td style="padding:32px 32px 8px;font-family:Inter,Arial,sans-serif;color:${C.charcoal};font-size:16px;line-height:24px">
<h1 style="font-family:'Playfair Display',Georgia,serif;font-weight:600;font-size:24px;margin:0 0 16px;color:${C.charcoal}">Potvrďte prosím odběr</h1>
<p style="margin:0 0 16px">Děkujeme za zájem o novinky. Odběr aktivujeme až po vašem potvrzení kliknutím na tlačítko níže.</p>
<p style="margin:0 0 24px;color:${C.muted};font-size:14px">Pokud jste se nepřihlašovali, tento e-mail ignorujte — nic dalšího vám nepošleme.</p>
</td></tr>
<tr><td style="padding:0 32px 32px">${button('Potvrdit odběr', confirmUrl)}</td></tr>`;
  return {
    subject: 'Potvrďte odběr novinek — Dnes. Zítra. Navždy.',
    html: layout({ preheader: 'Jedno kliknutí a jste přihlášeni.', body, siteUrl }),
    text: `Potvrďte prosím odběr novinek Dnes. Zítra. Navždy.:\n${confirmUrl}\n\nPokud jste se nepřihlašovali, e-mail ignorujte.`,
  };
}

export function renderIssueEmail(issue: Issue, unsubscribeUrl: string, siteUrl: string) {
  const items = issue.items
    .map(
      (it) => `<tr><td style="padding:0 32px 24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.cream};border-radius:12px">
${it.imageUrl ? `<tr><td><img src="${esc(it.imageUrl)}" alt="${esc(it.title)}" width="536" style="display:block;width:100%;height:auto;border-radius:12px 12px 0 0"></td></tr>` : ''}
<tr><td style="padding:20px;font-family:Inter,Arial,sans-serif;color:${C.charcoal};font-size:15px;line-height:22px">
<h2 style="font-family:'Playfair Display',Georgia,serif;font-size:19px;margin:0 0 8px">${it.url ? `<a href="${esc(it.url)}" style="color:${C.wine};text-decoration:none">${esc(it.title)}</a>` : esc(it.title)}</h2>
<p style="margin:0">${esc(it.text)}</p>
</td></tr></table></td></tr>`,
    )
    .join('');
  const body = `<tr><td style="padding:32px 32px 16px;font-family:Inter,Arial,sans-serif;color:${C.charcoal};font-size:16px;line-height:24px">
<h1 style="font-family:'Playfair Display',Georgia,serif;font-weight:600;font-size:26px;margin:0 0 12px">${esc(issue.heading)}</h1>
<p style="margin:0">${esc(issue.intro)}</p></td></tr>
${items}
${issue.cta ? `<tr><td style="padding:8px 32px 32px">${button(issue.cta.label, issue.cta.url)}</td></tr>` : ''}`;
  const text = [
    issue.heading,
    '',
    issue.intro,
    '',
    ...issue.items.map((i) => `* ${i.title}\n  ${i.text}${i.url ? `\n  ${i.url}` : ''}`),
    issue.cta ? `\n${issue.cta.label}: ${issue.cta.url}` : '',
    `\n—\nOdhlásit odběr: ${unsubscribeUrl}`,
  ].join('\n');
  return {
    subject: issue.subject,
    html: layout({ preheader: issue.preheader ?? issue.intro.slice(0, 120), body, siteUrl, unsubscribeUrl }),
    text,
  };
}
