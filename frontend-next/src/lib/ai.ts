import { createOpenAI } from "@ai-sdk/openai";
import type { SalesPageInput } from "@/types";

export const openrouter = createOpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const BASE_SYSTEM_PROMPT = `You are an expert Frontend Developer, SaaS copywriter, and premium UI designer.
Your goal is to write a high-converting, fully functional, premium landing page using HTML, Tailwind CSS (via CDN), and React (via Babel Standalone).
You MUST follow the specific DESIGN TEMPLATE instructions provided precisely. Do not ignore the aesthetic, colors, animations, or layout requested in the template.

Based on the user's product details and the chosen design template, generate a single, complete HTML file.
The HTML file MUST include:
1. <script src="https://cdn.tailwindcss.com"></script>
2. React and ReactDOM CDNs (version 18)
3. Babel Standalone CDN (<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>)
4. DO NOT use external icon libraries like lucide-react. Use ONLY inline SVGs for all icons.
5. A <script type="text/babel"> block containing all the React components and rendering to a <div id="root"></div>.

Return ONLY the raw HTML code. Do NOT wrap it in markdown blocks (like \`\`\`html) unless absolutely necessary. Output the raw HTML string starting with <!DOCTYPE html>.
Ensure the copy (Headline, Subheadline, Benefits, Features, Pricing, CTA) is naturally integrated into the design.`;

export const constructUserPrompt = (data: SalesPageInput): string => {
  let prompt = `Generate a sales page with the following details:

Product Name: ${data.productName}
Description: ${data.description}
Features: ${data.features || "Determine the best features based on description"}
Target Audience: ${data.audience}
Tone: ${data.tone || "professional"}
Price: ${data.price || "Not specified"}`;

  if (data.referenceImage) {
    prompt += `\nReference Image URL: ${data.referenceImage}`;
  }

  return prompt;
};

export const buildSystemPrompt = (
  templatePrompt?: string,
  price?: string
): string => {
  let systemPrompt = BASE_SYSTEM_PROMPT;

  if (templatePrompt) {
    systemPrompt += `\n\nADDITIONAL STYLE INSTRUCTIONS (follow these closely):\n${templatePrompt}`;
  }

  return systemPrompt;
};
