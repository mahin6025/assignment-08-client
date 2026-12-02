import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins"

const client = new MongoClient("mongodb://localhost:27017/database");
const db = client.db("cycle");




  
export const auth = betterAuth({
    database: mongodbAdapter(db, {
    client,
  }),
     baseURL: process.env.BETTER_AUTH_URL, 
    emailAndPassword: { 
        enabled: true, 
    },
    socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID , 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET , 
        }, 
    },
    plugins: [jwt()],

session: {
  cookieCache: {
    enabled: true,
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
},

});