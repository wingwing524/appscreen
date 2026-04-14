import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { db } from "@/db";
import { user } from "@/db/schema";
import { eq } from "drizzle-orm";
import { addCredits } from "@/lib/stripe/helpers";
import { SUBSCRIPTION_TIERS, CREDIT_PACKS } from "@/lib/stripe/config";
import type Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const customerId = session.customer as string;
      const mode = session.mode;

      const [dbUser] = await db
        .select()
        .from(user)
        .where(eq(user.stripeCustomerId, customerId))
        .limit(1);

      if (!dbUser) break;

      if (mode === "subscription") {
        const subscriptionId = session.subscription as string;
        const subscription =
          await stripe.subscriptions.retrieve(subscriptionId);
        const priceId = subscription.items.data[0]?.price.id;

        const tier =
          (Object.entries(SUBSCRIPTION_TIERS).find(
            ([, t]) => t.stripePriceId === priceId
          )?.[0] as string) || "free";

        const periodEnd = subscription.items.data[0]?.current_period_end;
        await db
          .update(user)
          .set({
            subscriptionTier: tier,
            stripeSubscriptionId: subscriptionId,
            subscriptionStatus: "active",
            ...(periodEnd
              ? { subscriptionPeriodEnd: new Date(periodEnd * 1000) }
              : {}),
            updatedAt: new Date(),
          })
          .where(eq(user.id, dbUser.id));

        const tierConfig =
          SUBSCRIPTION_TIERS[tier as keyof typeof SUBSCRIPTION_TIERS];
        if (tierConfig && tierConfig.creditsPerMonth > 0) {
          await addCredits(
            dbUser.id,
            tierConfig.creditsPerMonth,
            "subscription",
            `${tierConfig.name} plan - monthly credits`
          );
        }
      } else if (mode === "payment") {
        const metadata = session.metadata;
        const packId = metadata?.packId;
        const pack = CREDIT_PACKS.find((p) => p.id === packId);

        if (pack) {
          await addCredits(
            dbUser.id,
            pack.credits,
            "purchase",
            `Purchased ${pack.name}`,
            session.payment_intent as string
          );
        }
      }
      break;
    }

    case "invoice.payment_succeeded": {
      const invoice = event.data.object as Stripe.Invoice;
      if (invoice.billing_reason !== "subscription_cycle") break;

      const customerId = invoice.customer as string;
      const [dbUser] = await db
        .select()
        .from(user)
        .where(eq(user.stripeCustomerId, customerId))
        .limit(1);

      if (!dbUser) break;

      const tier = dbUser.subscriptionTier as keyof typeof SUBSCRIPTION_TIERS;
      const tierConfig = SUBSCRIPTION_TIERS[tier];
      if (tierConfig && tierConfig.creditsPerMonth > 0) {
        await addCredits(
          dbUser.id,
          tierConfig.creditsPerMonth,
          "subscription",
          `${tierConfig.name} plan - monthly credits renewal`
        );
      }
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId = subscription.customer as string;
      const priceId = subscription.items.data[0]?.price.id;

      const tier =
        (Object.entries(SUBSCRIPTION_TIERS).find(
          ([, t]) => t.stripePriceId === priceId
        )?.[0] as string) || "free";

      const itemPeriodEnd = subscription.items.data[0]?.current_period_end;
      await db
        .update(user)
        .set({
          subscriptionTier: tier,
          subscriptionStatus: subscription.status,
          ...(itemPeriodEnd
            ? { subscriptionPeriodEnd: new Date(itemPeriodEnd * 1000) }
            : {}),
          updatedAt: new Date(),
        })
        .where(eq(user.stripeCustomerId, customerId));
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId = subscription.customer as string;

      await db
        .update(user)
        .set({
          subscriptionTier: "free",
          stripeSubscriptionId: null,
          subscriptionStatus: "canceled",
          updatedAt: new Date(),
        })
        .where(eq(user.stripeCustomerId, customerId));
      break;
    }
  }

  return NextResponse.json({ received: true });
}
