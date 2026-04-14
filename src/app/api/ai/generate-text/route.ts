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
      { error: "AI features not configured. Please add your OpenRouter API key." },
      { status: 503 }
    );
  }

  const body = await request.json();
  const { appName, appDescription, tone, screenshotCount } = body as {
    appName: string;
    appDescription: string;
    tone?: string;
    screenshotCount?: number;
  };

  if (!appName || !appDescription) {
    return NextResponse.json(
      { error: "appName and appDescription are required" },
      { status: 400 }
    );
  }

  // Deduct credits
  const result = await deductCredits(
    session.user.id,
    CREDIT_COSTS.ai_text,
    "usage_ai",
    "AI text generation"
  );

  if (!result.success) {
    return NextResponse.json(
      { error: "Insufficient credits", balance: result.balance },
      { status: 402 }
    );
  }

  try {
    const count = screenshotCount || 3;
    const toneStr = tone || "professional and compelling";

    const openrouter = getOpenRouter();
    const completion = await openrouter.chat.send({
      chatRequest: {
        model: "google/gemini-2.5-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are an expert app store optimization (ASO) copywriter. Generate compelling screenshot text for mobile apps. Output ONLY valid JSON, no markdown.`,
          },
          {
            role: "user",
            content: `Generate ${count} app store screenshot text sets for this app:

App Name: ${appName}
Description: ${appDescription}
Tone: ${toneStr}

For each screenshot, provide a headline (max 6 words, attention-grabbing) and a subtitle (max 12 words, explains the feature/benefit).

Return a JSON array:
[{"headline": "...", "subtitle": "..."}, ...]`,
          },
        ],
        stream: false,
      },
    });

    const content = completion.choices?.[0]?.message?.content || "[]";

    // Parse the JSON from the response
    let screenshots;
    try {
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      screenshots = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
    } catch {
      screenshots = [
        { headline: "Your App Name", subtitle: "The best way to get things done" },
      ];
    }

    return NextResponse.json({
      screenshots,
      creditsUsed: CREDIT_COSTS.ai_text,
      balance: result.balance,
    });
  } catch (err) {
    console.error("AI text generation failed:", err);
    return NextResponse.json(
      { error: "AI generation failed" },
      { status: 500 }
    );
  }
}
