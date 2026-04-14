import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { deductCredits } from "@/lib/stripe/helpers";
import { CREDIT_COSTS } from "@/lib/stripe/config";
import { getOpenRouter } from "@/lib/openrouter/client";
import { headers } from "next/headers";

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.OPENROUTER_API_KEY) {
    return NextResponse.json(
      { error: "AI features not configured" },
      { status: 503 }
    );
  }

  const body = await request.json();
  const { texts, sourceLanguage, targetLanguage } = body as {
    texts: string[];
    sourceLanguage: string;
    targetLanguage: string;
  };

  if (!texts?.length || !targetLanguage) {
    return NextResponse.json(
      { error: "texts and targetLanguage are required" },
      { status: 400 }
    );
  }

  const result = await deductCredits(
    session.user.id,
    CREDIT_COSTS.ai_translation,
    "usage_ai",
    `AI translation to ${targetLanguage}`
  );

  if (!result.success) {
    return NextResponse.json(
      { error: "Insufficient credits", balance: result.balance },
      { status: 402 }
    );
  }

  try {
    const openrouter = getOpenRouter();
    const completion = await openrouter.chat.send({
      chatRequest: {
        model: "google/gemini-2.5-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are a professional translator for mobile app store listings. Translate accurately while keeping the marketing tone. Output ONLY valid JSON, no markdown.`,
          },
          {
            role: "user",
            content: `Translate these texts from ${sourceLanguage || "English"} to ${targetLanguage}. Keep them concise and impactful for app store screenshots.

Texts: ${JSON.stringify(texts)}

Return a JSON array of translated strings in the same order:
["translated1", "translated2", ...]`,
          },
        ],
        stream: false,
      },
    });

    const content = completion.choices?.[0]?.message?.content || "[]";

    let translations;
    try {
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      translations = jsonMatch ? JSON.parse(jsonMatch[0]) : texts;
    } catch {
      translations = texts;
    }

    return NextResponse.json({
      translations,
      creditsUsed: CREDIT_COSTS.ai_translation,
      balance: result.balance,
    });
  } catch (err) {
    console.error("AI translation failed:", err);
    return NextResponse.json(
      { error: "Translation failed" },
      { status: 500 }
    );
  }
}
