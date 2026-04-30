'use client';

import React, { useState, useEffect } from 'react';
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
  const [lastProcessedCode, setLastProcessedCode] = useState<string>('');
  const [renderId, setRenderId] = useState<number>(0);

  useEffect(() => {
    // Basic validation before even attempting to compile
    if (!code || code.length < 50) {
      return;
    }

    // Only re-compile if code has changed significantly or is finished
    // For streaming, we use a debounce to avoid crashing the DOM
    const debounceMs = isGenerating ? 800 : 0;
    
    const timer = setTimeout(() => {
      // Check if we already processed this exact code
      if (code === lastProcessedCode) return;
      
      // We need at least an export default to attempt rendering
      if (!code.includes('export default') && !code.includes('exports.default')) {
        return;
      }

      try {
        // 1. Clean the code - remove imports since we'll provide them in the scope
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

        // Transform TSX to JS
        const compiled = transform(cleanCode, {
          transforms: ['typescript', 'jsx', 'imports'],
          production: true,
        }).code;

        // 3. Create a function that executes the code and returns the component
        const exports: any = {};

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

        const customRequire = (name: string) => {
          if (name === 'react') return React;
          if (name === 'lucide-react') return LucideIcons;
          if (name === 'framer-motion') return { motion, AnimatePresence, useInView, useScroll, useTransform };
          if (name.includes('@heroicons')) {
            return new Proxy({}, {
              get: (target, prop: string) => {
                const mappings: Record<string, any> = {
                  Bars3BottomLeftIcon: LucideIcons.Menu,
                  Bars3Icon: LucideIcons.Menu,
                  XMarkIcon: LucideIcons.X,
                  ChevronDownIcon: LucideIcons.ChevronDown,
                  ChevronRightIcon: LucideIcons.ChevronRight,
                  ArrowRightIcon: LucideIcons.ArrowRight,
                  PlayIcon: LucideIcons.Play,
                  UserIcon: LucideIcons.User,
                  CogIcon: LucideIcons.Settings,
                  StarIcon: LucideIcons.Star,
                  MagnifyingGlassIcon: LucideIcons.Search,
                  PlusIcon: LucideIcons.Plus,
                  TrashIcon: LucideIcons.Trash2,
                  PencilIcon: LucideIcons.Pencil,
                };
                if (prop in mappings) return mappings[prop];
                const lucideName = prop.replace(/Icon$/, '');
                return LucideIcons[lucideName as keyof typeof LucideIcons] || LucideIcons.HelpCircle;
              }
            });
          }
          if (name === 'sucrase') return {};
          return {};
        };

        const RenderedComponent = runCode(React, LucideIcons, exports, customRequire, data, WordsPullUp, WordsPullUpMultiStyle, AnimatedParagraph, FeatureCard, motion, AnimatePresence, useInView, useScroll, useTransform);

        if (typeof RenderedComponent !== 'function') {
          throw new Error('Default export not found or is not a function');
        }

        setComponent(() => RenderedComponent);
        setLastProcessedCode(code);
        setRenderId(prev => prev + 1);
        setError(null);
      } catch (err: any) {
        // Only set error if we're not generating, otherwise just wait for more code
        if (!isGenerating) {
          console.error('Dynamic rendering error:', err);
          let customMsg = err.message;
          if (customMsg.includes('Unexpected token') || customMsg.includes('expected')) {
            customMsg = "Tautan AI terputus / kehabisan batas token. Silakan klik 'Generate' kembali untuk menyempurnakan layout.";
          }
          setError(customMsg);
        }
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [code, data, isGenerating, lastProcessedCode]);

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

  // Use a stable incrementing key to force a clean mount on every code update
  // This prevents React from trying to "update" the previous component's DOM structure
  // which is the primary cause of 'removeChild' errors during streaming.
  return <Component key={renderId} data={data} />;
}