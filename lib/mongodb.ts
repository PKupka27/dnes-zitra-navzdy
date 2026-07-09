/**
 * MongoDB client singleton — prevents multiple connections in dev hot-reload.
 * Uses process.env.MONGODB_URI (set in .env.local / Amplify env vars).
 *
 * Error is deferred into a rejected Promise so Next.js build-time static
 * analysis (which imports modules without MONGODB_URI) doesn't crash.
 * The rejection surfaces only when the promise is actually awaited at runtime.
 */
import { MongoClient } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined; // eslint-disable-line no-var
}

function createClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    // Return a rejected promise instead of throwing — build-time imports
    // won't crash; the error surfaces only when awaited at request time.
    return Promise.reject(new Error("Missing MONGODB_URI environment variable"));
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = new MongoClient(uri).connect();
    }
    return global._mongoClientPromise;
  }

  return new MongoClient(uri).connect();
}

const clientPromise: Promise<MongoClient> = createClientPromise();
export default clientPromise;
