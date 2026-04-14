import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { deductCredits } from "@/lib/stripe/helpers";
import { CREDIT_COSTS } from "@/lib/stripe/config";
import { headers } from "next/headers";

type Params = { projectId: string };

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<Params> }
) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;
  const body = await request.json();
  const { presetCount } = body as { presetCount: number };

  const cost =
    presetCount === 1
      ? CREDIT_COSTS.export_single
      : CREDIT_COSTS.export_full_set;

  const result = await deductCredits(
    session.user.id,
    cost,
    "usage_export",
    `Export ${presetCount} screenshot${presetCount > 1 ? "s" : ""} for project ${projectId}`
  );

  if (!result.success) {
    return NextResponse.json(
      {
        error: "Insufficient credits",
        required: cost,
        balance: result.balance,
      },
      { status: 402 }
    );
  }

  return NextResponse.json({
    success: true,
    creditsUsed: cost,
    balance: result.balance,
  });
}
