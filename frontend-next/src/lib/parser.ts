import type { StructuredSalesData } from "@/types";

export type ParsedOutput = {
  html?: string;
  json?: StructuredSalesData;
};

export function parseGeneratedOutput(text: string): ParsedOutput {
  if (!text) return { json: undefined };

  // Clean markdown formatting if AI included it
  let cleanText = text.trim();
  if (cleanText.startsWith('```')) {
    cleanText = cleanText.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '');
  }

  try {
    const parsed = JSON.parse(cleanText);
    return { json: parsed };
  } catch (e) {
    // Fallback for partial streaming JSON — try to find valid JSON
    const lastBrace = cleanText.lastIndexOf('}');
    if (lastBrace !== -1) {
      try {
        const partial = JSON.parse(cleanText.substring(0, lastBrace + 1));
        return { json: partial };
      } catch {
        // Do nothing
      }
    }

    // Placeholder while streaming
    return {
      json: {
        brandName: 'Loading...',
        headline: 'Generating headline...',
        subHeadline: 'Crafting sub-headline...',
        description: 'Analyzing product details...',
        benefits: [],
        features: [],
        socialProof: [],
        pricing: { plan: '...', price: '...', features: [] },
        cta: 'Loading...',
        navLinks: [],
      }
    };
  }
}

export function serializeToMarkdown(parsed: ParsedOutput): string {
  return parsed.json ? JSON.stringify(parsed.json, null, 2) : (parsed.html || '');
}
