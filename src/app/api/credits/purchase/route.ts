import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe } from "@/lib/stripe/client";
import { db } from "@/db";
import { user } from "@/db/schema";
import { eq } from "drizzle-orm";
import { CREDIT_PACKS, SUBSCRIPTION_TIERS } from "@/lib/stripe/config";
import { headers } from "next/headers";

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { type, id } = body as { type: "subscription" | "credits"; id: string };

  // Get or create Stripe customer
  const [dbUser] = await db
    .select()
    .from(user)
    .where(eq(user.id, session.user.id))
    .limit(1);

  if (!dbUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  let stripeCustomerId = dbUser.stripeCustomerId;

  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: dbUser.email,
      name: dbUser.name,
      metadata: { userId: dbUser.id },
    });
    stripeCustomerId = customer.id;

    await db
      .update(user)
      .set({ stripeCustomerId, updatedAt: new Date() })
      .where(eq(user.id, dbUser.id));
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  if (type === "subscription") {
    const tier = SUBSCRIPTION_TIERS[id as keyof typeof SUBSCRIPTION_TIERS];
    if (!tier || !tier.stripePriceId) {
      return NextResponse.json(
        { error: "Invalid subscription tier" },
        { status: 400 }
      );
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      mode: "subscription",
      line_items: [{ price: tier.stripePriceId, quantity: 1 }],
      success_url: `${siteUrl}/billing?success=true`,
      cancel_url: `${siteUrl}/billing?canceled=true`,
    });

    return NextResponse.json({ url: checkoutSession.url });
  }

  if (type === "credits") {
    const pack = CREDIT_PACKS.find((p) => p.id === id);
    if (!pack) {
      return NextResponse.json(
        { error: "Invalid credit pack" },
        { status: 400 }
      );
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: pack.name },
            unit_amount: Math.round(pack.price * 100),
          },
          quantity: 1,
        },
      ],
      metadata: { packId: pack.id },
      success_url: `${siteUrl}/billing?success=true`,
      cancel_url: `${siteUrl}/billing?canceled=true`,
    });

    return NextResponse.json({ url: checkoutSession.url });
  }

  return NextResponse.json({ error: "Invalid request type" }, { status: 400 });
}
