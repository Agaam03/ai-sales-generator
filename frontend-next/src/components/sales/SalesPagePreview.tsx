import React from 'react';
import type { ParsedOutput } from '@/lib/parser';

interface SalesPagePreviewProps {
  parsed?: ParsedOutput;
  isGenerating?: boolean;
}

export default function SalesPagePreview({ parsed, isGenerating }: SalesPagePreviewProps) {
  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center h-[600px] bg-gray-50 rounded-xl border border-gray-200">
        <div className="animate-spin w-10 h-10 border-4 border-[#7DA78C] border-t-transparent rounded-full mb-4"></div>
        <p className="text-[#505050] font-medium animate-pulse">
          Generating premium design architecture...
        </p>
      </div>
    );
  }

  if (!parsed || !parsed.html) {
    return (
      <div className="flex flex-col items-center justify-center h-[600px] bg-gray-50 rounded-xl border border-gray-200">
        <p className="text-gray-400">No preview available</p>
      </div>
    );
  }

  return (
    <div className="w-full h-[800px] border border-gray-200 rounded-xl overflow-hidden shadow-lg bg-white relative">
      <iframe
        srcDoc={parsed.html}
        className="w-full h-full border-none"
        sandbox="allow-scripts allow-same-origin"
        title="Live Preview"
      />
    </div>
  );
}
