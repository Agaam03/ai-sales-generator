import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import { createGroq } from '@ai-sdk/groq';

export async function POST(req: Request) {
  try {
    const { content, instruction } = await req.json();

    if (!content || !instruction) {
      return NextResponse.json(
        { error: 'Missing content or instruction' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Missing GROQ_API_KEY environment variable' },
        { status: 500 }
      );
    }

    const groq = createGroq({ apiKey });

    const systemPrompt = `You are an expert copywriter and sales page optimizer.
You are helping the user edit their landing page content.

The content is structured as a JSON object with this schema:
{
  "brandName": string,
  "headline": string,
  "subHeadline": string,
  "description": string,
  "benefits": string[],
  "features": [{ "title": string, "description": string }],
  "socialProof": [{ "quote": string, "author": string, "role": string }],
  "pricing": { "plan": string, "price": string, "period"?: string, "features": string[] },
  "cta": string,
  "navLinks": string[]
}

Current JSON content:
${content}

User Instruction: ${instruction}

IMPORTANT RULES:
1. Apply the user's instruction to modify the JSON content.
2. Return ONLY the updated JSON object — no markdown, no backticks, no explanation.
3. Keep the exact same JSON schema/structure. Only modify the values as needed.
4. Make sure the output is valid, parseable JSON.`;

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: systemPrompt,
      temperature: 0.7,
    });

    // Validate that the response is valid JSON
    let cleanText = text.trim();
    if (cleanText.startsWith('```')) {
      cleanText = cleanText.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '');
    }

    try {
      JSON.parse(cleanText);
    } catch {
      // If the AI returned invalid JSON, try to extract it
      const firstBrace = cleanText.indexOf('{');
      const lastBrace = cleanText.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        cleanText = cleanText.substring(firstBrace, lastBrace + 1);
        JSON.parse(cleanText); // will throw if still invalid
      } else {
        throw new Error('AI returned invalid JSON response');
      }
    }

    return NextResponse.json({ updatedContent: cleanText });
  } catch (error: any) {
    console.error('Error editing section:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to edit section' },
      { status: 500 }
    );
  }
}
