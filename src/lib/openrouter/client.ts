import { OpenRouter } from "@openrouter/sdk";

let openRouterInstance: OpenRouter | null = null;

export function getOpenRouter(): OpenRouter {
  if (!openRouterInstance) {
    openRouterInstance = new OpenRouter({
      apiKey: process.env.OPENROUTER_API_KEY || "",
    });
  }
  return openRouterInstance;
}
