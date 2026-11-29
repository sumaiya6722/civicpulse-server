
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { getNativeDb } from "./database.js";
import { admin } from "better-auth/plugins";

export const createAuth = () => {
  const isProduction = process.env.NODE_ENV === "production";

  return betterAuth({
    database: mongodbAdapter(getNativeDb()),

    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,

    trustedOrigins: [
      "https://civicpulse-client-five.vercel.app",
      "http://localhost:3000",
    ],

    advanced: {
      defaultCookieAttributes: {
        sameSite: isProduction ? "none" : "lax",
        secure: isProduction,
        httpOnly: true,
      },
    },

    emailAndPassword: {
      enabled: true,
    },

    plugins: [admin()],

    user: {
      additionalFields: {
        accountType: {
          type: "string",
          required: false,
          defaultValue: "citizen",
          input: false,
        },
        department: {
          type: "string",
          required: false,
          input: false,
        },
        team: {
          type: "string",
          required: false,
          input: false,
        },
      },
    },
  });
};
