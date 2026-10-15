import { renderIssueEmail } from '../lib/newsletter/template';
const { html } = renderIssueEmail(
  {
    site: 'dneszitranavzdy', issueId: 'preview', subject: 'Páteční inspirace', sendAfter: new Date(),
    heading: 'Vzpomínky, které žijí dál', intro: 'Tři tipy, jak z fotek hostů udělat živou fotoknihu.',
    items: [
      { title: 'QR kód na stolech', text: 'Hosté nahrají fotky přímo z mobilu.', url: 'https://dneszitranavzdy.cz/#jak-to-funguje' },
      { title: 'Kniha přání', text: 'Digitální vzkazy od hostů na jednom místě.' },
    ],
    cta: { label: 'Vytvořit fotoknihu', url: 'https://dneszitranavzdy.cz/#cenik' },
  },
  'https://dneszitranavzdy.cz/api/newsletter/unsubscribe?token=preview',
  'https://dneszitranavzdy.cz',
);
console.log(html);
