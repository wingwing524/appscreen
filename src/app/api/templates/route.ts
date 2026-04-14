import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { templates } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const platform = searchParams.get("platform");

  const conditions = [eq(templates.isPublished, true)];

  if (category) {
    conditions.push(eq(templates.category, category));
  }

  if (platform) {
    conditions.push(eq(templates.platform, platform));
  }

  const result = await db
    .select({
      id: templates.id,
      name: templates.name,
      description: templates.description,
      category: templates.category,
      platform: templates.platform,
      thumbnailUrl: templates.thumbnailUrl,
      isPremium: templates.isPremium,
      creditCost: templates.creditCost,
      useCount: templates.useCount,
    })
    .from(templates)
    .where(and(...conditions))
    .orderBy(desc(templates.useCount));

  return NextResponse.json(result);
}
