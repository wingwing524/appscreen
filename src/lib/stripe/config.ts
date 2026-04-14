export const SUBSCRIPTION_TIERS = {
  free: {
    name: "Free",
    price: 0,
    creditsPerMonth: 5,
    stripePriceId: null,
  },
  starter: {
    name: "Starter",
    price: 6.95,
    creditsPerMonth: 50,
    stripePriceId: process.env.STRIPE_STARTER_PRICE_ID || "",
  },
  pro: {
    name: "Pro",
    price: 14.95,
    creditsPerMonth: 200,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID || "",
  },
  agency: {
    name: "Agency",
    price: 29.95,
    creditsPerMonth: 1000,
    stripePriceId: process.env.STRIPE_AGENCY_PRICE_ID || "",
  },
} as const;

export const CREDIT_PACKS = [
  { id: "small", name: "25 Credits", credits: 25, price: 4.99 },
  { id: "medium", name: "60 Credits", credits: 60, price: 9.99 },
  { id: "large", name: "150 Credits", credits: 150, price: 19.99 },
  { id: "xl", name: "500 Credits", credits: 500, price: 49.99 },
] as const;

export const CREDIT_COSTS = {
  export_single: 1,
  export_full_set: 3,
  ai_text: 1,
  ai_background: 2,
  ai_translation: 1,
  premium_template: 2,
} as const;

export type SubscriptionTier = keyof typeof SUBSCRIPTION_TIERS;
