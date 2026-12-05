// app/lib/auth.js
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";

// ✅ সিঙ্গেলটন প্যাটার্ন
let client;
let db;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClient) {
    client = new MongoClient(process.env.MONGODB_URI);
    global._mongoClient = client;
  }
  client = global._mongoClient;
} else {
  client = new MongoClient(process.env.MONGODB_URI);
}

db = client.db("winteraid");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client: client, 
  }),
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET,
  
  // ✅ trustedOrigins ঠিক করা হলো (ওয়াইল্ডকার্ড বাদ দিয়ে ডাইনামিক URL)
  trustedOrigins: [
    "http://localhost:3000",
    "https://assignment-08-client-three.vercel.app", // আপনার মূল লাইভ URL
    // Vercel-এর প্রিভিউ লিংকগুলো অটোমেটিক্যালি হ্যান্ডেল করার জন্য
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
    process.env.NEXT_PUBLIC_VERCEL_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` : null,
  ].filter(Boolean), // null ভ্যালুগুলো বাদ দেওয়ার জন্য

  emailAndPassword: { 
    enabled: true, 
    requireEmailVerification: false,
  },
  socialProviders: {
    google: { 
      clientId: process.env.GOOGLE_CLIENT_ID, 
      clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
    }, 
  },
  plugins: [
    jwt()
  ],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 7 * 24 * 60 * 60,
    },
  },
});