/**
 * Konfigurace newsletteru — vše přes env proměnné (Amplify → Environment variables).
 * Princip převzat z Antik newsletteru (antiknewsletterbe): MongoDB + double opt-in + páteční rozesílka.
 */
export const newsletterConfig = {
  /** Identifikátor listu/tenantu; umožňuje sdílet DB s dalšími weby (např. Antik). */
  site: process.env.NEWSLETTER_SITE ?? 'dneszitranavzdy',
  siteUrl: process.env.NEWSLETTER_SITE_URL ?? 'https://dneszitranavzdy.cz',
  mongoUri: process.env.NEWSLETTER_MONGODB_URI ?? process.env.MONGODB_URI ?? '',
  mongoDb: process.env.NEWSLETTER_MONGODB_DB ?? 'newsletter',
  subscribersCollection: process.env.NEWSLETTER_SUBSCRIBERS_COLLECTION ?? 'subscribers',
  issuesCollection: process.env.NEWSLETTER_ISSUES_COLLECTION ?? 'issues',
  awsRegion: process.env.NEWSLETTER_AWS_REGION ?? process.env.AWS_REGION ?? 'eu-central-1',
  fromAddress: process.env.NEWSLETTER_FROM ?? 'Dnes. Zítra. Navždy. <novinky@dneszitranavzdy.cz>',
  replyTo: process.env.NEWSLETTER_REPLY_TO,
  sesConfigurationSet: process.env.NEWSLETTER_SES_CONFIGURATION_SET,
  /** Bearer secret pro /api/newsletter/send (volá EventBridge Scheduler). */
  cronSecret: process.env.NEWSLETTER_CRON_SECRET ?? '',
  /** Max. zpráv za sekundu (SES sending rate). */
  sendRatePerSecond: Number(process.env.NEWSLETTER_SEND_RATE ?? '10'),
  /** true = nic neodesílá, jen loguje (výchozí mimo produkci). */
  dryRun: (process.env.NEWSLETTER_DRY_RUN ?? (process.env.NODE_ENV === 'production' ? 'false' : 'true')) === 'true',
  confirmTokenTtlHours: Number(process.env.NEWSLETTER_CONFIRM_TTL_HOURS ?? '48'),
};
