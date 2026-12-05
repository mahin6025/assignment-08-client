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
 
  secret: process.env.BETTER_AUTH_SECRET,

  
 
  emailAndPassword: { 
    enabled: true, 
    requireEmailVerification: false,
  },

 socialProviders: {
        github: { 
            clientId: process.env.GITHUB_CLIENT_ID , 
            clientSecret: process.env.GITHUB_CLIENT_SECRET , 
        }, 
    },
    logger: {
  level: "debug",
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