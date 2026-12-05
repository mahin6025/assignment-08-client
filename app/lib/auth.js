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
  "https://assignment-08-client-ikb7j5111-m-abba.vercel.app", // আপনার বর্তমান প্রিভিউ লিংক (যদি প্রয়োজন হয়)
],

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