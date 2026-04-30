import { streamText } from "ai";
import { openrouter, constructUserPrompt, buildSystemPrompt } from "@/lib/ai";
import { createGroq } from '@ai-sdk/groq';
import { google } from '@ai-sdk/google';

const groq1 = createGroq({ apiKey: process.env.GROQ_API_KEY_1 || process.env.GROQ_API_KEY });
const groq2 = createGroq({ apiKey: process.env.GROQ_API_KEY_2 });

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
      usp,
      referenceImage,
      aiProvider,
      templateId,
      customTheme,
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
      usp,
      audience,
      tone,
      price,
      referenceImage,
    });

    const systemPrompt = buildSystemPrompt(templateId === 'custom' ? 'custom' : 'standard', customTheme);

    let result;
    try {
      result = await streamText({
        model: groq1("llama-3.3-70b-versatile"),
        system: systemPrompt,
        prompt: userPrompt,
        // @ts-ignore
        maxTokens: 8000,
      });
    } catch (error: any) {
      console.warn("Groq Key 1 limited/failed. Falling back to Key 2.", error);
      if (process.env.GROQ_API_KEY_2) {
        result = await streamText({
          model: groq2("llama-3.3-70b-versatile"),
          system: systemPrompt,
          prompt: userPrompt,
          // @ts-ignore
          maxTokens: 8000,
        });
      } else {
        throw error;
      }
    }

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error("AI Generation Error:", error);

    const message =
      error?.message || "Unknown error during generation";
    const statusCode = error?.status || error?.statusCode || 500;

    return new Response(
      JSON.stringify({
        error: message,
        hint: "Check if your API key is valid and the model is available.",
      }),
      {
        status: statusCode,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
