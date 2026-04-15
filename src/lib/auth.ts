import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { sendEmail } from "@/lib/email";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      ...schema,
    },
  }),
  emailAndPassword: {
    enabled: true,
    sendResetPassword: async ({ user, url }) => {
      // Don't await — prevents timing attacks (Better Auth recommendation)
      void sendEmail({
        to: user.email,
        subject: "Reset your ScreenCraft password",
        html: `
          <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
            <h2 style="color: #1a1a1a; margin-bottom: 16px;">Reset your password</h2>
            <p style="color: #555; line-height: 1.6;">
              Hi ${user.name || "there"},
            </p>
            <p style="color: #555; line-height: 1.6;">
              We received a request to reset your password. Click the button below to choose a new one.
            </p>
            <div style="text-align: center; margin: 32px 0;">
              <a href="${url}" style="background-color: #1a1a1a; color: white; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 600;">
                Reset Password
              </a>
            </div>
            <p style="color: #999; font-size: 13px; line-height: 1.5;">
              If you didn't request this, you can safely ignore this email. The link expires in 1 hour.
            </p>
          </div>
        `,
      });
    },
    resetPasswordTokenExpiresIn: 3600,
  },
  socialProviders: {
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {}),
    ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? {
          github: {
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
          },
        }
      : {}),
  },
  user: {
    additionalFields: {
      stripeCustomerId: {
        type: "string",
        required: false,
      },
      subscriptionTier: {
        type: "string",
        required: false,
        defaultValue: "free",
      },
      stripeSubscriptionId: {
        type: "string",
        required: false,
      },
      subscriptionStatus: {
        type: "string",
        required: false,
        defaultValue: "active",
      },
      creditsBalance: {
        type: "number",
        required: false,
        defaultValue: 5,
      },
    },
  },
});

export type Session = typeof auth.$Infer.Session;
