'use client';

import React from 'react';
import type { ParsedOutput } from '@/lib/parser';
import StructuredRenderer from './StructuredRenderer';
import TemplateRenderer from './TemplateRenderer';

interface SalesPagePreviewProps {
  parsed?: ParsedOutput;
  isGenerating?: boolean;
  templateId?: string; // componentId from selected template
  overrides?: {
    hero?: string;
    navbar?: string;
    section?: string;
    footer?: string;
  };
}

export default function SalesPagePreview({ parsed, isGenerating, templateId, overrides }: SalesPagePreviewProps) {
  if (isGenerating && (!parsed || !parsed.json)) {
    return (
      <div className="flex flex-col items-center justify-center h-[600px] bg-[#050505] rounded-xl border border-white/10">
        <div className="animate-spin w-10 h-10 border-4 border-[#7DA78C] border-t-transparent rounded-full mb-4"></div>
        <p className="text-white/60 font-medium animate-pulse">
          Crafting persuasive sales copy...
        </p>
      </div>
    );
  }

  // If we have JSON data + a template selected → render the premium template
  if (parsed?.json && templateId) {
    return <TemplateRenderer templateId={templateId} data={parsed.json} overrides={overrides} isGenerating={isGenerating} />;
  }

  // If we have JSON but no template → use the default structured renderer
  if (parsed?.json) {
    return <StructuredRenderer data={parsed.json} />;
  }

  if (!parsed || !parsed.html) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] bg-gray-50 rounded-xl border border-gray-200">
        <p className="text-gray-400 font-medium">Choose a template and describe your product to begin</p>
      </div>
    );
  }

  // Legacy HTML fallback
  return (
    <div className="w-full h-[800px] border border-gray-200 rounded-xl overflow-hidden shadow-lg bg-white relative">
      <iframe srcDoc={parsed.html} className="w-full h-full border-none" sandbox="allow-scripts allow-same-origin" title="Live Preview" />
    </div>
  );
}
