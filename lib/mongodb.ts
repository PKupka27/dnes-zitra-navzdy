/**
 * MongoDB client singleton — prevents multiple connections in dev hot-reload.
 * Uses process.env.MONGODB_URI (set in .env.local / Amplify env vars).
 */
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Missing MONGODB_URI environment variable");

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined; // eslint-disable-line no-var
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default clientPromise;
