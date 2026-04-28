'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { transform } from 'sucrase';
import * as LucideIcons from 'lucide-react';
import type { StructuredSalesData } from '@/types';

interface DynamicRendererProps {
  code: string;
  data: StructuredSalesData;
}

export default function DynamicRenderer({ code, data }: DynamicRendererProps) {
  const [Component, setComponent] = useState<React.ComponentType<{ data: StructuredSalesData }> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // 1. Clean the code - remove imports since we'll provide them in the scope
      // We also need to remove 'use client' and other non-executable parts if sucrase doesn't handle them
      let cleanCode = code
        .replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '')
        .replace(/'use client';/g, '')
        .replace(/"use client";/g, '');

      // 2. Wrap in a function that returns the default export
      // We use a regex to find the default export function name or anonymous export
      // Standard signature we enforced: export default function Hero({ data }: HeroProps) { ... }
      
      // Transform TSX to JS
      const compiled = transform(cleanCode, {
        transforms: ['typescript', 'jsx', 'imports'],
        production: true,
      }).code;

      // 3. Create a function that executes the code and returns the component
      // We provide React and LucideIcons in the scope
      const exports: any = {};
      
      // Dummy require to handle any leftover imports that sucrase might transform
      const require = (moduleName: string) => {
        if (moduleName.includes('lucide-react')) return LucideIcons;
        if (moduleName.includes('react')) return React;
        return {};
      };

      const runCode = new Function('React', 'LucideIcons', 'exports', 'require', 'data', ...Object.keys(LucideIcons), `
        ${compiled}
        return exports.default || exports.Hero || exports.Section || exports.Footer;
      `);

      const RenderedComponent = runCode(React, LucideIcons, exports, require, data, ...Object.values(LucideIcons));
      
      if (typeof RenderedComponent !== 'function') {
        throw new Error('Default export not found or is not a function');
      }

      setComponent(() => RenderedComponent);
      setError(null);
    } catch (err: any) {
      console.error('Dynamic rendering error:', err);
      setError(err.message);
    }
  }, [code, data]);

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
        <p className="font-bold mb-1">Rendering Error:</p>
        <pre className="whitespace-pre-wrap">{error}</pre>
      </div>
    );
  }

  if (!Component) return null;

  return <Component data={data} />;
}
