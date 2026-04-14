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
  const { prompt, style } = body as {
    prompt: string;
    style?: string;
  };

  if (!prompt) {
    return NextResponse.json(
      { error: "prompt is required" },
      { status: 400 }
    );
  }

  const result = await deductCredits(
    session.user.id,
    CREDIT_COSTS.ai_background,
    "usage_ai",
    "AI background generation"
  );

  if (!result.success) {
    return NextResponse.json(
      { error: "Insufficient credits", balance: result.balance },
      { status: 402 }
    );
  }

  try {
    const styleHint = style || "abstract, gradient";
    const fullPrompt = `Create a beautiful mobile app screenshot background: ${prompt}. Style: ${styleHint}. No text, no devices, just the background. 9:16 aspect ratio, suitable for app store screenshots.`;

    const openrouter = getOpenRouter();
    const completion = await openrouter.chat.send({
      chatRequest: {
        model: "google/gemini-2.5-flash-preview:thinking",
        messages: [
          {
            role: "user",
            content: fullPrompt,
          },
        ],
        modalities: ["image", "text"],
        stream: false,
      },
    });

    const message = completion.choices?.[0]?.message;
    let imageUrl: string | null = null;

    // Check for image in the response
    if (message && "images" in message) {
      const images = (message as Record<string, unknown>).images as Array<{
        imageUrl: { url: string };
      }>;
      if (images?.[0]?.imageUrl?.url) {
        imageUrl = images[0].imageUrl.url;
      }
    }

    if (!imageUrl) {
      return NextResponse.json(
        {
          error: "Image generation not available with current model. Try using a gradient background instead.",
          creditsRefunded: true,
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      imageUrl,
      creditsUsed: CREDIT_COSTS.ai_background,
      balance: result.balance,
    });
  } catch (err) {
    console.error("AI background generation failed:", err);
    return NextResponse.json(
      { error: "Background generation failed" },
      { status: 500 }
    );
  }
}
