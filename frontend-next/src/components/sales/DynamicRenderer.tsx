'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { transform } from 'sucrase';
import * as LucideIcons from 'lucide-react';
import type { StructuredSalesData } from '@/types';
import { WordsPullUp, WordsPullUpMultiStyle, AnimatedParagraph, FeatureCard } from '@/components/template/prisma-creative-studio/lib/animations';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'motion/react';


interface DynamicRendererProps {
  code: string;
  data: StructuredSalesData;
  isGenerating?: boolean;
}

export default function DynamicRenderer({ code, data, isGenerating }: DynamicRendererProps) {
  const [Component, setComponent] = useState<React.ComponentType<{ data: StructuredSalesData }> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code || code.length < 50 || !code.includes('export default')) {
      return;
    }
    try {
      // 1. Clean the code - remove imports since we'll provide them in the scope
      // We also need to remove 'use client' and other non-executable parts if sucrase doesn't handle them
      let cleanCode = code.trim();
      const codeBlockMatch = cleanCode.match(/```(?:tsx|jsx|typescript)?\s*\n?([\s\S]*?)```/);
      if (codeBlockMatch) {
        cleanCode = codeBlockMatch[1];
      } else if (cleanCode.startsWith('```')) {
        cleanCode = cleanCode.replace(/^```(?:tsx|jsx|typescript)?\s*\n?/, '').replace(/\s*```$/, '');
      }

      const exportIndex = cleanCode.indexOf('export default');
      if (exportIndex > 0) {
        cleanCode = cleanCode.slice(exportIndex);
      }

      cleanCode = cleanCode
        .trim()
        .replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '')
        .replace(/'use client';/g, '')
        .replace(/"use client";/g, '')
        .replace(/:\s*\{\s*data:\s*StructuredSalesData\s*\}/g, '')
        .replace(/:\s*StructuredSalesData/g, '')
        .replace(/interface\s+\w+Props\s*\{[\s\S]*?\}/g, '')
        .replace(/interface\s+Props\s*\{[\s\S]*?\}/g, '')
        .replace(/type\s+\w+Props\s*=[\s\S]*?;/g, '');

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
        if (moduleName.includes('lucide-react')) {
          return new Proxy(LucideIcons, {
            get(target: any, prop: string) {
              if (prop in target) return target[prop];
              if (prop === 'Checkmark') return target.Check || target.CheckCircle;
              return target.Check || target.HelpCircle || (() => null);
            }
          });
        }
        if (moduleName.includes('react')) return React;
        if (moduleName.includes('motion') || moduleName.includes('framer-motion')) {
          return { motion, AnimatePresence, useInView, useScroll, useTransform };
        }
        return {};
      };

      const omitKeys = ['Section', 'Hero', 'Footer', 'Navbar', 'App', 'Layout'];
      const lucideKeys = Object.keys(LucideIcons).filter(k => /^[A-Z]/.test(k) && !omitKeys.includes(k));
      const iconMappings = lucideKeys.map(icon => `const ${icon} = LucideIcons.${icon} || (() => null);`).join('\n');

      const reactHooks = ['useState', 'useEffect', 'useMemo', 'useCallback', 'useRef', 'useContext'];
      const hookMappings = reactHooks.map(hook => `const ${hook} = React.${hook};`).join('\n');

      const runCode = new Function('React', 'LucideIcons', 'exports', 'require', 'data', 'WordsPullUp', 'WordsPullUpMultiStyle', 'AnimatedParagraph', 'FeatureCard', 'motion', 'AnimatePresence', 'useInView', 'useScroll', 'useTransform', `
        ${iconMappings}
        ${hookMappings}
        ${compiled}
        return exports.default || exports.Hero || exports.Section || exports.Footer;
      `);

      const RenderedComponent = runCode(React, LucideIcons, exports, require, data, WordsPullUp, WordsPullUpMultiStyle, AnimatedParagraph, FeatureCard, motion, AnimatePresence, useInView, useScroll, useTransform);

      if (typeof RenderedComponent !== 'function') {
        throw new Error('Default export not found or is not a function');
      }

      setComponent(() => RenderedComponent);
      setError(null);
    } catch (err: any) {
      console.error('Dynamic rendering error:', err);
      let customMsg = err.message;
      if (customMsg.includes('Unexpected token') || customMsg.includes('expected')) {
        customMsg = "Tautan AI terputus / kehabisan batas token. Silakan klik 'Generate' kembali untuk menyempurnakan layout.";
      }
      setError(customMsg);
    }
  }, [code, data]);

  if (error) {
    if (isGenerating) {
      return (
        <div className="p-12 text-center text-[#7DA78C] bg-[#7DA78C]/5 border border-[#C0E1D2]/40 rounded-2xl animate-pulse">
          <div className="animate-spin w-6 h-6 border-2 border-[#7DA78C] border-t-transparent rounded-full mx-auto mb-2"></div>
          Generating custom component layout override...
        </div>
      );
    }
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