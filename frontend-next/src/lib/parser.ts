export type ParsedOutput = { html: string };

export function parseGeneratedOutput(text: string): ParsedOutput {
  if (!text) return { html: '' };
  
  // Extract HTML block if AI wrapped it
  const htmlMatch = text.match(/```(?:html)?\s*([\s\S]*?)\s*```/);
  if (htmlMatch) {
    return { html: htmlMatch[1] };
  }
  
  return { html: text };
}

export function serializeToMarkdown(parsed: ParsedOutput): string {
  return parsed.html;
}
