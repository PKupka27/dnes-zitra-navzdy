# Newsletter Dnes. Zítra. Navždy. (double opt-in + páteční rozesílka přes AWS SES)

Princip převzat z Antik newsletteru (`PKupka27/antiknewsletterbe`, Spring Boot + MongoDB Atlas):
MongoDB kolekce odběratelů → potvrzovací e-mail → páteční cron rozesílá HTML šablonu.
Zde je vše jako Next.js API routes v této appce (AWS Amplify, SSR) – žádný další server.

## Tok
1. Patička → `components/NewsletterSignup.tsx` → `POST /api/newsletter/subscribe` `{email, consent:true}`
   → `status: "pending"` + `confirmToken` (platnost `NEWSLETTER_CONFIRM_TTL_HOURS`, def. 48 h) + text/čas/IP souhlasu → SES potvrzovací e-mail.
2. Klik v e-mailu → `GET /api/newsletter/confirm?token=…` → `status: "confirmed"` → redirect `/newsletter?stav=potvrzeno`.
3. Pátek 07:00 (Praha) → EventBridge → `POST /api/newsletter/send` s `Authorization: Bearer $NEWSLETTER_CRON_SECRET`
   → nejstarší neodeslané vydání z `issues` (`sendAfter <= now`) → každému `confirmed` odběrateli zvlášť (rate-limit `NEWSLETTER_SEND_RATE`/s),
   idempotentně přes `lastSentIssueId`.
4. Odhlášení: `GET|POST /api/newsletter/unsubscribe?token=…` (odkaz v patičce + `List-Unsubscribe` / one-click RFC 8058).

## Data (MongoDB)
`subscribers`: `{site, email, status, confirmToken?, confirmTokenExpiresAt?, unsubscribeToken, consentText, consentAt, consentIp, consentUserAgent, createdAt, confirmedAt?, unsubscribedAt?, lastSentIssueId?}`
— unikátní index `{site, email}` → stejná DB může sloužit i Antiku (jiný `site`).

`issues` (obsah vydání – vkládá se ručně / adminem):
```json
{ "site": "dneszitranavzdy", "issueId": "2026-10-23", "subject": "Páteční inspirace", "heading": "…", "intro": "…",
  "items": [{ "title": "…", "text": "…", "url": "https://…", "imageUrl": "https://…" }],
  "cta": { "label": "Vytvořit fotoknihu", "url": "https://dneszitranavzdy.cz/#cenik" }, "sendAfter": {"$date": "2026-10-23T05:00:00Z"} }
```

## Env proměnné (Amplify → Environment variables)
| proměnná | povinná | příklad |
|---|---|---|
| `NEWSLETTER_MONGODB_URI` | ano | `mongodb+srv://…` (user jen s právy na DB `newsletter`) |
| `NEWSLETTER_MONGODB_DB` | ne | `newsletter` |
| `NEWSLETTER_SITE` | ne | `dneszitranavzdy` |
| `NEWSLETTER_SITE_URL` | ne | `https://dneszitranavzdy.cz` |
| `NEWSLETTER_AWS_REGION` | ne | `eu-central-1` |
| `NEWSLETTER_FROM` | ne | `Dnes. Zítra. Navždy. <novinky@dneszitranavzdy.cz>` |
| `NEWSLETTER_REPLY_TO` | ne | `info@dneszitranavzdy.cz` |
| `NEWSLETTER_SES_CONFIGURATION_SET` | ne | `dzn-newsletter` |
| `NEWSLETTER_CRON_SECRET` | ano | ≥16 znaků (`openssl rand -base64 32`) |
| `NEWSLETTER_SEND_RATE` | ne | `10` (dle SES kvóty) |
| `NEWSLETTER_DRY_RUN` | ne | `true` = nic se neodešle (default mimo produkci) |

AWS credentials: Amplify SSR compute role s `ses:SendEmail` na identitu `dneszitranavzdy.cz` (Amplify nepovoluje env s prefixem `AWS_`).

## AWS – co nastavit ručně (tento MR nic nevytváří)
1. **SES**: Verified identity `dneszitranavzdy.cz`, Easy DKIM (3 CNAME), custom MAIL FROM (MX + SPF), DMARC TXT `_dmarc`.
2. **Production access** (výstup ze sandboxu).
3. Configuration set + SNS/EventBridge pro bounce/complaint (doporučeno).
4. **EventBridge** – viz `infra/eventbridge-scheduler.json`: Connection (API key: header `Authorization` = `Bearer <secret>`),
   API destination `POST https://dneszitranavzdy.cz/api/newsletter/send`, rule `cron(0 5 ? * FRI *)` (UTC),
   nebo Scheduler `cron(0 7 ? * FRI *)` Europe/Prague → malá Lambda s `fetch`.

## Lokální test
`NEWSLETTER_DRY_RUN=true NEWSLETTER_MONGODB_URI=mongodb://localhost:27017 npm run dev`, pak
`curl -XPOST localhost:3000/api/newsletter/subscribe -H 'content-type: application/json' -d '{"email":"a@b.cz","consent":true}'`.
Náhled šablony: `npx tsx scripts/newsletter-preview.ts > /tmp/nl.html`.
