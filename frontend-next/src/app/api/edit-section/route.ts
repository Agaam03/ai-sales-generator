import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import { createGroq } from '@ai-sdk/groq';
import fs from 'fs';
import path from 'path';

const TEMPLATE_BASE = path.join(process.cwd(), 'src/components/template');

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mode = 'json', instruction } = body;

    if (!instruction) {
      return NextResponse.json({ error: 'Missing instruction' }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'Missing GROQ_API_KEY' }, { status: 500 });
    }

    const groq = createGroq({ apiKey });

    // ─── Mode: Component (edit React TSX file) ───
    if (mode === 'component') {
      const { templateId, section, currentCode, jsonData } = body;

      if (!templateId || !section) {
        return NextResponse.json({ error: 'Missing templateId or section' }, { status: 400 });
      }

      // Get the current component code — prefer from request body (DB), fallback to file
      let componentCode = currentCode;
      const filePath = path.join(TEMPLATE_BASE, templateId, 'edit-section', `${section}.tsx`);

      if (!componentCode) {
        if (!fs.existsSync(filePath)) {
          return NextResponse.json({ error: `File not found: ${section}.tsx` }, { status: 404 });
        }
        componentCode = fs.readFileSync(filePath, 'utf-8');
      }

      const systemPrompt = `You are an expert Next.js and React developer specializing in Tailwind CSS.
You are editing a React component file for a landing page template.

CURRENT COMPONENT CODE:
\`\`\`tsx
${componentCode}
\`\`\`

CURRENT JSON DATA being passed to the component:
\`\`\`json
${JSON.stringify(jsonData || {}, null, 2)}
\`\`\`

USER INSTRUCTION: ${instruction}

IMPORTANT RULES:
1. Apply the user's instruction to modify the React component code.
2. Return ONLY the complete updated TSX file — no markdown backticks, no explanation.
3. Keep the same export default function signature and props interface.
4. The component receives \`data: StructuredSalesData\` as its prop — do NOT change this interface.
5. You may change: Tailwind classes, JSX structure, layout, colors, spacing, animations, text.
6. Keep all existing imports that are needed. Add new lucide-react icons if needed.
7. The import path for types must stay as: import type { StructuredSalesData } from '../../../../types';
8. Always start the file with 'use client';
9. Return the COMPLETE file content, not just a snippet.`;

      const { text } = await generateText({
        model: groq('llama-3.3-70b-versatile'),
        prompt: systemPrompt,
        temperature: 0.7,
      });

      // Clean the AI response
      let cleanCode = text.trim();
      if (cleanCode.startsWith('```')) {
        cleanCode = cleanCode.replace(/^```(?:tsx|typescript|jsx)?\s*\n?/, '').replace(/\n?\s*```$/, '');
      }

      // Ensure it starts with 'use client'
      if (!cleanCode.startsWith("'use client'") && !cleanCode.startsWith('"use client"')) {
        cleanCode = "'use client';\n\n" + cleanCode;
      }

      // In dev mode, also write to disk for HMR
      if (process.env.NODE_ENV === 'development') {
        try {
          fs.writeFileSync(filePath, cleanCode, 'utf-8');
        } catch (writeErr) {
          console.warn('Could not write to file (expected in production):', writeErr);
        }
      }

      return NextResponse.json({
        updatedCode: cleanCode,
        section,
        templateId,
      });
    }

    // ─── Mode: JSON (edit data only) ───
    const { content } = body;
    if (!content) {
      return NextResponse.json({ error: 'Missing content' }, { status: 400 });
    }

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

    let cleanText = text.trim();
    if (cleanText.startsWith('```')) {
      cleanText = cleanText.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '');
    }

    try {
      JSON.parse(cleanText);
    } catch {
      const firstBrace = cleanText.indexOf('{');
      const lastBrace = cleanText.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        cleanText = cleanText.substring(firstBrace, lastBrace + 1);
        JSON.parse(cleanText);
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
