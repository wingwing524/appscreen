import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { headers } from "next/headers";

type Params = { projectId: string };

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<Params> }
) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;

  const [original] = await db
    .select()
    .from(projects)
    .where(
      and(eq(projects.id, projectId), eq(projects.userId, session.user.id))
    )
    .limit(1);

  if (!original) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const [duplicate] = await db
    .insert(projects)
    .values({
      userId: session.user.id,
      name: `${original.name} (copy)`,
      platform: original.platform,
      slides: original.slides,
      settings: original.settings,
      templateId: original.templateId,
    })
    .returning();

  return NextResponse.json(duplicate, { status: 201 });
}
