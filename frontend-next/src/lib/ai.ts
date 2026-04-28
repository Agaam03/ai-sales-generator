import { createOpenAI } from "@ai-sdk/openai";
import type { SalesPageInput } from "@/types";

export const openrouter = createOpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const BASE_SYSTEM_PROMPT = `You are an expert SaaS Copywriter and conversion optimization specialist.
Your goal is to generate highly persuasive, structured sales page copy based on product data.
The copy will be injected into a premium pre-built visual template — you are NOT generating any HTML/CSS.

You MUST output a valid JSON object containing EXACTLY these fields:

{
  "brandName": "A short, punchy brand name derived from the product name.",
  "headline": "A highly compelling, bold main headline (max 10 words).",
  "subHeadline": "A supportive sub-headline expanding the value proposition (max 20 words).",
  "description": "A persuasive 2-3 sentence introduction of what the product does and why it matters.",
  "benefits": ["Benefit 1 (short phrase)", "Benefit 2", "Benefit 3", "Benefit 4"],
  "features": [
    { "title": "Feature Title (2-4 words)", "description": "One sentence explaining this feature." },
    { "title": "Feature Title", "description": "One sentence." },
    { "title": "Feature Title", "description": "One sentence." }
  ],
  "socialProof": [
    { "quote": "A realistic testimonial (1-2 sentences)", "author": "Full Name", "role": "Job Title, Company" },
    { "quote": "Another testimonial", "author": "Full Name", "role": "Job Title, Company" },
    { "quote": "Third testimonial", "author": "Full Name", "role": "Job Title, Company" }
  ],
  "pricing": {
    "plan": "Plan name (e.g., Pro, Growth, Enterprise)",
    "price": "Price string exactly as user specified, or suggest one",
    "features": ["Included feature 1", "Included feature 2", "Included feature 3", "Included feature 4"]
  },
  "cta": "Strong call-to-action button text (2-5 words)",
  "navLinks": ["Home", "Features", "Pricing", "About", "Contact"]
}

IMPORTANT RULES:
- Generate exactly 4 benefits, 3 features, 3 testimonials, 4 pricing features, 5 nav links.
- Make testimonials sound realistic with specific metrics/results when possible.
- Match the requested Tone and Target Audience precisely.
- The brandName should be concise (1-2 words max).
- Return ONLY the raw JSON. No markdown, no explanation, no wrapping. Start with { and end with }.`;

export const constructUserPrompt = (data: SalesPageInput): string => {
  let prompt = `Generate sales page copy with these details:

Product Name: ${data.productName}
Description: ${data.description}
Features: ${data.features || "Determine the best features based on the description"}
Target Audience: ${data.audience}
Tone: ${data.tone || "professional"}
Price: ${data.price || "Not specified — suggest a competitive price"}`;

  if (data.referenceImage) {
    prompt += `\nReference Image URL: ${data.referenceImage}`;
  }

  return prompt;
};

export const buildSystemPrompt = (): string => {
  return BASE_SYSTEM_PROMPT;
};
