import { MongoClient, type Collection } from 'mongodb';
import { newsletterConfig as cfg } from './config';

export type SubscriberStatus = 'pending' | 'confirmed' | 'unsubscribed';

export interface Subscriber {
  site: string;
  email: string;
  status: SubscriberStatus;
  confirmToken?: string;
  confirmTokenExpiresAt?: Date;
  unsubscribeToken: string;
  consentText: string;
  consentAt: Date;
  consentIp?: string;
  consentUserAgent?: string;
  createdAt: Date;
  confirmedAt?: Date;
  unsubscribedAt?: Date;
  lastSentIssueId?: string;
}

export interface Issue {
  site: string;
  issueId: string;
  subject: string;
  preheader?: string;
  heading: string;
  intro: string;
  items: { title: string; text: string; url?: string; imageUrl?: string }[];
  cta?: { label: string; url: string };
  /** Vydání se rozešle v nejbližší pátek, kdy sendAfter <= now a sentAt není nastaveno. */
  sendAfter: Date;
  sentAt?: Date;
}

const globalForMongo = globalThis as unknown as { _nlMongo?: Promise<MongoClient> };

async function client(): Promise<MongoClient> {
  if (!cfg.mongoUri) throw new Error('NEWSLETTER_MONGODB_URI není nastaveno');
  if (!globalForMongo._nlMongo) {
    globalForMongo._nlMongo = new MongoClient(cfg.mongoUri).connect();
  }
  return globalForMongo._nlMongo;
}

let indexesReady = false;

export async function subscribers(): Promise<Collection<Subscriber>> {
  const col = (await client()).db(cfg.mongoDb).collection<Subscriber>(cfg.subscribersCollection);
  if (!indexesReady) {
    await Promise.all([
      col.createIndex({ site: 1, email: 1 }, { unique: true }),
      col.createIndex({ confirmToken: 1 }, { sparse: true }),
      col.createIndex({ unsubscribeToken: 1 }, { unique: true }),
      col.createIndex({ site: 1, status: 1 }),
    ]);
    indexesReady = true;
  }
  return col;
}

export async function issues(): Promise<Collection<Issue>> {
  return (await client()).db(cfg.mongoDb).collection<Issue>(cfg.issuesCollection);
}
