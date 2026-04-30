import { createOpenAI } from "@ai-sdk/openai";
import type { SalesPageInput } from "@/types";
import { DESIGN_SYSTEM_PROMPT } from "./customPrompt";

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
  "navLinks": ["Home", "Features", "Pricing", "About", "Contact"],
  "usp": "A single, powerful sentence summarizing the core USP."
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
USP: ${data.usp || "Highlight the strongest competitive advantages"}
Target Audience: ${data.audience}
Tone: ${data.tone || "professional"}
Price: ${data.price || "Not specified — suggest a competitive price"}`;

  if (data.referenceImage) {
    prompt += `\nReference Image URL: ${data.referenceImage}`;
  }

  return prompt;
};

export const buildSystemPrompt = (mode: 'standard' | 'custom' = 'standard', theme?: string): string => {
  if (mode === 'custom') {
    let themeInstruction = "Use standard modern visual designs.";
    if (theme === 'sage-green') {
      themeInstruction = "Use a premium 'White & Sage Green' aesthetic. Apply Tailwind utility variables like bg-[var(--sage-accent)], text-[var(--sage-accent)], bg-[var(--sage-light)], and bg-[var(--background)].";
    } else if (theme === 'sunset-orange') {
      themeInstruction = "Use a dark 'Black & Sunset Orange' palette. Use hex values like deep slate backgrounds (#0b0f19), dark charcoal (#151c2c), and bright sunset orange highlights (#ff5a1f).";
    } else if (theme === 'ocean-blue') {
      themeInstruction = "Use a clean 'Ocean Blue & Teal' aesthetic. Utilize deep ocean blue (#0d2a4a), soft aqua teal (#14b8a6), and white text contrast.";
    } else if (theme === 'midnight-purple') {
      themeInstruction = "Use a cyber 'Midnight Purple & Neon Pink' palette. Deep dark purples (#120129), glowing neon magenta (#f43f5e), and indigo accents.";
    } else if (theme === 'dark-minimal') {
      themeInstruction = "Use an ultra-minimal 'Monochrome Dark' design. Pitch black (#000000), obsidian gray (#121212), clean white borders and text.";
    } else if (theme === 'random') {
      themeInstruction = "Surprise the user! Choose ANY high-converting, gorgeous, highly professional color theme palette combination.";
    }
    
    return `${DESIGN_SYSTEM_PROMPT}\n\nCOLOR THEME INSTRUCTION:\n- ${themeInstruction}\n- Ensure the generated components strictly reflect this aesthetic naturally across Tailwind classes using CSS variables or specific hex pairs.`;
  }
  return BASE_SYSTEM_PROMPT;
};
