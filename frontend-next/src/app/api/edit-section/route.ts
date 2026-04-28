import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import { createGroq } from '@ai-sdk/groq';

export async function POST(req: Request) {
  try {
    const { sectionType, content, instruction } = await req.json();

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

    const systemPrompt = `You are an expert Frontend Developer and UI designer.
You are helping the user edit their landing page HTML code.

Current HTML content:
${content}

User Instruction: ${instruction}

Please provide the fully updated HTML code for this page based ONLY on the user's instruction.
Return ONLY the raw updated HTML string. Do not include introductory text.
Do NOT wrap the code in markdown blocks. Return pure raw code.`;

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: systemPrompt,
      temperature: 0.7,
    });

    return NextResponse.json({ updatedContent: text });
  } catch (error: any) {
    console.error('Error editing section:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to edit section' },
      { status: 500 }
    );
  }
}
