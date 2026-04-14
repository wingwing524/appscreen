import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { projects, templates } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { createProjectSchema } from "@/lib/validations/project";
import { headers } from "next/headers";

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userProjects = await db
    .select()
    .from(projects)
    .where(eq(projects.userId, session.user.id))
    .orderBy(desc(projects.updatedAt));

  return NextResponse.json(userProjects);
}

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = createProjectSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.issues },
      { status: 400 }
    );
  }

  let slides: unknown[] = [];

  if (parsed.data.templateId) {
    const template = await db
      .select()
      .from(templates)
      .where(eq(templates.id, parsed.data.templateId))
      .limit(1);

    if (template[0]) {
      slides = template[0].slides as unknown[];
    }
  }

  const [project] = await db
    .insert(projects)
    .values({
      userId: session.user.id,
      name: parsed.data.name,
      platform: parsed.data.platform,
      slides,
      templateId: parsed.data.templateId || null,
    })
    .returning();

  return NextResponse.json(project, { status: 201 });
}
