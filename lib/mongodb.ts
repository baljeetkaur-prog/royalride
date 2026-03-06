// lib/mongodb.ts
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

// Type for cached mongoose
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Extend NodeJS global type
declare global {
  var mongoose: MongooseCache | undefined;
}

// Use cached mongoose or initialize it
const cached: MongooseCache = global.mongoose || { conn: null, promise: null };
global.mongoose = cached;

async function connectToMongo() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    // assert MONGODB_URI is a string
    cached.promise = mongoose.connect(MONGODB_URI as string).then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectToMongo;