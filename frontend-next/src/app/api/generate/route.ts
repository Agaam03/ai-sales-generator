import { streamText } from "ai";
import { openrouter, constructUserPrompt, buildSystemPrompt } from "@/lib/ai";
import { createGroq } from '@ai-sdk/groq';
import { google } from '@ai-sdk/google';

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const {
      productName,
      description,
      features,
      audience,
      tone,
      price,
      referenceImage,
      templatePrompt,
      aiProvider,
    } = data;

    if (!productName || !description) {
      return new Response(
        JSON.stringify({ error: "Product name and description are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const userPrompt = constructUserPrompt({
      productName,
      description,
      features,
      audience,
      tone,
      price,
      referenceImage,
    });

    const systemPrompt = buildSystemPrompt(templatePrompt, price);

    const modelToUse = aiProvider === 'gemini'
      ? google('gemini-2.0-flash-lite-preview-02-05')
      : aiProvider === 'groq'
        ? groq("llama-3.3-70b-versatile")
        : openrouter("qwen/qwen3.5-plus-20260420");

    const result = await streamText({
      model: modelToUse,
      system: systemPrompt,
      prompt: userPrompt,
      // @ts-ignore
      maxTokens: 8000,
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error("AI Generation Error:", error);

    const message =
      error?.message || "Unknown error during generation";
    const statusCode = error?.status || error?.statusCode || 500;

    return new Response(
      JSON.stringify({
        error: message,
        hint: "Check if OPENROUTER_API_KEY is valid and the model is available. Try visiting https://openrouter.ai/models to verify.",
      }),
      {
        status: statusCode,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
