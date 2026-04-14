import { db } from "@/db";
import { user, creditTransactions } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export async function deductCredits(
  userId: string,
  amount: number,
  type: string,
  description: string
): Promise<{ success: boolean; balance: number }> {
  const result = await db
    .update(user)
    .set({
      creditsBalance: sql`${user.creditsBalance} - ${amount}`,
      updatedAt: new Date(),
    })
    .where(
      sql`${user.id} = ${userId} AND ${user.creditsBalance} >= ${amount}`
    )
    .returning({ creditsBalance: user.creditsBalance });

  if (result.length === 0) {
    return { success: false, balance: 0 };
  }

  const newBalance = result[0].creditsBalance;

  await db.insert(creditTransactions).values({
    userId,
    amount: -amount,
    balanceAfter: newBalance,
    type,
    description,
  });

  return { success: true, balance: newBalance };
}

export async function addCredits(
  userId: string,
  amount: number,
  type: string,
  description: string,
  stripePaymentIntentId?: string
): Promise<number> {
  const result = await db
    .update(user)
    .set({
      creditsBalance: sql`${user.creditsBalance} + ${amount}`,
      updatedAt: new Date(),
    })
    .where(eq(user.id, userId))
    .returning({ creditsBalance: user.creditsBalance });

  const newBalance = result[0]?.creditsBalance ?? 0;

  await db.insert(creditTransactions).values({
    userId,
    amount,
    balanceAfter: newBalance,
    type,
    description,
    stripePaymentIntentId,
  });

  return newBalance;
}

export async function getCreditsBalance(userId: string): Promise<number> {
  const result = await db
    .select({ creditsBalance: user.creditsBalance })
    .from(user)
    .where(eq(user.id, userId))
    .limit(1);

  return result[0]?.creditsBalance ?? 0;
}
