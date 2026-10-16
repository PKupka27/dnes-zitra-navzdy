import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { newsletterConfig as cfg } from './config';

let ses: SESv2Client | undefined;

export interface OutgoingEmail {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Pro RFC 8058 one-click unsubscribe (Gmail/Yahoo požadavky). */
  unsubscribeUrl?: string;
}

export async function sendEmail(mail: OutgoingEmail): Promise<void> {
  if (cfg.dryRun) {
    console.info('[newsletter] DRY RUN – neodesláno:', mail.to, mail.subject);
    return;
  }
  ses ??= new SESv2Client({ region: cfg.awsRegion });
  const headers = mail.unsubscribeUrl
    ? [
        { Name: 'List-Unsubscribe', Value: `<${mail.unsubscribeUrl}>` },
        { Name: 'List-Unsubscribe-Post', Value: 'List-Unsubscribe=One-Click' },
      ]
    : undefined;
  await ses.send(
    new SendEmailCommand({
      FromEmailAddress: cfg.fromAddress,
      Destination: { ToAddresses: [mail.to] },
      ReplyToAddresses: cfg.replyTo ? [cfg.replyTo] : undefined,
      ConfigurationSetName: cfg.sesConfigurationSet,
      Content: {
        Simple: {
          Subject: { Data: mail.subject, Charset: 'UTF-8' },
          Body: {
            Html: { Data: mail.html, Charset: 'UTF-8' },
            Text: { Data: mail.text, Charset: 'UTF-8' },
          },
          Headers: headers,
        },
      },
    }),
  );
}
