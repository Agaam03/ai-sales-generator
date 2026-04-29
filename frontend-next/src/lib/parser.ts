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
    let jsonTextToParse = cleanText;
    
    const escapeStringForJSON = (str: string) => {
      return str
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/\n/g, '\\n')
        .replace(/\r/g, '\\r')
        .replace(/\t/g, '\\t');
    };

    const heroMatch = cleanText.match(/"heroCode"\s*:\s*"([\s\S]*?)"\s*(?:,|\s*})/);
    const sectionMatch = cleanText.match(/"sectionCode"\s*:\s*"([\s\S]*?)"\s*(?:,|\s*})/);
    const footerMatch = cleanText.match(/"footerCode"\s*:\s*"([\s\S]*?)"\s*(?:,|\s*})/);

    if (heroMatch) jsonTextToParse = jsonTextToParse.replace(heroMatch[1], escapeStringForJSON(heroMatch[1]));
    if (sectionMatch) jsonTextToParse = jsonTextToParse.replace(sectionMatch[1], escapeStringForJSON(sectionMatch[1]));
    if (footerMatch) jsonTextToParse = jsonTextToParse.replace(footerMatch[1], escapeStringForJSON(footerMatch[1]));

    const parsed = JSON.parse(jsonTextToParse);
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
