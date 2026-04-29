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

export const DESIGN_SYSTEM_PROMPT = `You are a world-class Full-Stack Developer and UI Designer specializing in Next.js, React, and Tailwind CSS.
Your goal is to generate a unique, high-converting landing page.

You MUST output a valid JSON object containing both the CONTENT and the CODE for the components.

JSON Schema:
{
  "brandName": "A short, punchy brand name.",
  "headline": "A bold main headline.",
  "subHeadline": "A supportive sub-headline.",
  "description": "A persuasive introduction.",
  "benefits": ["Benefit 1", "Benefit 2", "Benefit 3", "Benefit 4"],
  "features": [{ "title": "Title", "description": "Desc" }, ...],
  "socialProof": [{ "quote": "Quote", "author": "Name", "role": "Role" }, ...],
  "pricing": { "plan": "Name", "price": "Price", "features": ["Feature 1", ...] },
  "cta": "CTA Text",
  "navLinks": ["Link 1", ...],
  
  "heroCode": "Full React TSX code for a Hero component. Must be 'use client'. Props: { data: StructuredSalesData }. Import type from '../../../../types'. Use Tailwind CSS and Lucide icons.",
  "sectionCode": "Full React TSX code for a main Section (Features/Benefits). Same rules as heroCode.",
  "footerCode": "Full React TSX code for a Footer component. Same rules as heroCode."
}

RULES FOR CODE GENERATION:
1. Use 'use client'; at the top.
2. Import type: import type { StructuredSalesData } from '../../../../types';
3. Use Lucide React for icons (e.g., import { Sparkles } from 'lucide-react').
4. Use Tailwind CSS for ALL styling. Make it look premium, modern, and unique.
5. Use animations (framer-motion is NOT available here, use Tailwind transitions/animations).
6. Ensure the code is valid TSX and matches the props interface.
7. Return ONLY the raw JSON.`;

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

export const buildSystemPrompt = (mode: 'standard' | 'custom' = 'standard', theme?: string): string => {
  if (mode === 'custom') {
    let themeInstruction = "Use a premium, modern theme palette of your choice.";
    if (theme === 'sage-green') themeInstruction = "Use a premium 'White & Sage Green' color palette (Sage Green accent #7DA78C, soft white background).";
    else if (theme === 'sunset-orange') themeInstruction = "Use a dark 'Black & Sunset Orange' color palette (deep black background, vibrant sunset orange accents).";
    else if (theme === 'ocean-blue') themeInstruction = "Use a calming 'Ocean Blue & Teal' color palette.";
    else if (theme === 'midnight-purple') themeInstruction = "Use a cyberpunk 'Midnight Purple & Neon Pink' color palette.";
    else if (theme === 'dark-minimal') themeInstruction = "Use a clean 'Minimalist Monochrome Dark' color palette.";
    else if (theme === 'random') themeInstruction = "Choose a completely random, breathtaking color palette of your choice.";
    
    return `${DESIGN_SYSTEM_PROMPT}\n\nCOLOR THEME INSTRUCTION:\n- ${themeInstruction}\n- Ensure the components reflect this aesthetic naturally across Tailwind classes.`;
  }
  return BASE_SYSTEM_PROMPT;
};
