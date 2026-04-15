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

    // Use Gemini to generate a CSS gradient description, then convert to SVG
    // This approach works reliably since it only needs text output, not image generation
    const openrouter = getOpenRouter();
    const completion = await openrouter.chat.send({
      chatRequest: {
        model: "google/gemini-2.5-flash-preview",
        messages: [
          {
            role: "system",
            content:
              "You are a design assistant that creates beautiful CSS gradient backgrounds for mobile app screenshots. Output ONLY valid JSON, no markdown.",
          },
          {
            role: "user",
            content: `Create a beautiful background for an app screenshot.

Theme: ${prompt}
Style: ${styleHint}

Generate a CSS linear-gradient with 2-4 color stops that matches the theme.

Return JSON:
{
  "gradientAngle": 135,
  "colors": ["#hex1", "#hex2"],
  "description": "Short description of the gradient"
}`,
          },
        ],
        stream: false,
      },
    });

    const content = completion.choices?.[0]?.message?.content || "{}";

    let gradient;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      gradient = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
    } catch {
      gradient = null;
    }

    if (!gradient || !gradient.colors || gradient.colors.length < 2) {
      // Fallback: generate a sensible gradient based on the prompt
      gradient = {
        gradientAngle: 135,
        colors: ["#667eea", "#764ba2"],
        description: "Default purple gradient",
      };
    }

    // Render gradient as SVG → PNG data URL
    const { colors, gradientAngle } = gradient;
    const angle = gradientAngle || 135;

    // Convert angle to SVG coordinates
    const rad = ((angle - 90) * Math.PI) / 180;
    const x1 = Math.round(50 - Math.cos(rad) * 50);
    const y1 = Math.round(50 - Math.sin(rad) * 50);
    const x2 = Math.round(50 + Math.cos(rad) * 50);
    const y2 = Math.round(50 + Math.sin(rad) * 50);

    const stops = colors
      .map(
        (color: string, i: number) =>
          `<stop offset="${Math.round((i / (colors.length - 1)) * 100)}%" stop-color="${color}"/>`
      )
      .join("");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
  <defs>
    <linearGradient id="g" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">
      ${stops}
    </linearGradient>
  </defs>
  <rect width="1080" height="1920" fill="url(#g)"/>
</svg>`;

    const imageUrl = `data:image/svg+xml,${encodeURIComponent(svg)}`;

    return NextResponse.json({
      imageUrl,
      gradient: {
        from: colors[0],
        to: colors[colors.length - 1],
        direction:
          angle <= 45 || angle > 315
            ? "horizontal"
            : angle <= 135
              ? "diagonal"
              : angle <= 225
                ? "horizontal"
                : "diagonal",
      },
      description: gradient.description,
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
