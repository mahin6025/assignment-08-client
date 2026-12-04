// app/lib/auth.js
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
// ✅ ১. অ্যাডাপ্টার ইমপোর্টের পাথ ঠিক করা হলো (আলাদা প্যাকেজের বদলে better-auth থেকেই নেওয়া হবে)
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";

// ✅ সিঙ্গেলটন প্যাটার্ন: Next.js ডেভেলপমেন্টে হট-রিলোডের সময় যেন বারবার নতুন কানেকশন না তৈরি হয়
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
  secret: process.env.BETTER_AUTH_SECRET, // ✅ ২. সিক্রেট কি যোগ করা হলো
  emailAndPassword: { 
    enabled: true, 
    requireEmailVerification: false, // ✅ ইমেইল ভেরিফিকেশন বন্ধ রাখা হলো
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
      maxAge: 7 * 24 * 60 * 60, // 7 দিন
    },
  },
});