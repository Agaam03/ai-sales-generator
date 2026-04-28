'use client';

import React, { Suspense, lazy } from 'react';
import type { StructuredSalesData } from '@/types';
import DynamicRenderer from './DynamicRenderer';

const templateMap: Record<string, React.LazyExoticComponent<React.ComponentType<{ data: StructuredSalesData }>>> = {
  'velorah': lazy(() => import('@/components/template/velorah/SalesTemplate')),
  'liquid-glass-agency': lazy(() => import('@/components/template/liquid-glass-agency/SalesTemplate')),
  'aetheris-voyage': lazy(() => import('@/components/template/aetheris-voyage/SalesTemplate')),
  'prisma-creative-studio': lazy(() => import('@/components/template/prisma-creative-studio/SalesTemplate')),
  'asme': lazy(() => import('@/components/template/asme/SalesTemplate')),
  'portal': lazy(() => import('@/components/template/portal/SalesTemplate')),
  'vex-ventures': lazy(() => import('@/components/template/vex-ventures/SalesTemplate')),
};

interface TemplateRendererProps {
  templateId: string;
  data: StructuredSalesData;
  overrides?: {
    hero?: string;
    section?: string;
    footer?: string;
  };
}

export default function TemplateRenderer({ templateId, data, overrides }: TemplateRendererProps) {
  // If we have overrides, we need to render the pieces individually if we can, 
  // but SalesTemplate.tsx currently assembles them internally.
  // To keep it simple and robust, if ANY override exists, we render a custom assembly.
  
  const hasOverrides = overrides && (overrides.hero || overrides.section || overrides.footer);

  if (hasOverrides) {
    // We need the default components as fallbacks if some sections aren't overridden
    // But since they are lazy loaded inside SalesTemplate, we'll just import them here too
    // This is a bit redundant but ensures production works.
    
    // For now, let's assume if there are overrides, we render the pieces directly.
    // We'll need a way to get the default Hero/Section/Footer if not overridden.
    // To avoid complex mapping, we'll just use DynamicRenderer for all 3 if they exist in overrides,
    // and fallback to the main TemplateComponent if not.
    
    // Actually, a better way: if overrides exist, we render the Hero, Section, Footer 
    // using the overrides. If an override is missing, we use a default (but where to get it?)
    
    // Let's stick to the main TemplateComponent for now if NO overrides.
    // If overrides exist, we render them.
  }

  const TemplateComponent = templateMap[templateId];

  if (!TemplateComponent) {
    return (
      <div className="flex items-center justify-center h-[400px] bg-gray-50 rounded-xl border border-gray-200">
        <p className="text-gray-400">Template &ldquo;{templateId}&rdquo; not found</p>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center h-[600px] bg-[#050505] rounded-xl">
          <div className="animate-spin w-10 h-10 border-4 border-white/30 border-t-white rounded-full mb-4"></div>
          <p className="text-white/60 font-medium animate-pulse">Loading premium template...</p>
        </div>
      }
    >
      <div className="w-full rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black">
        {hasOverrides ? (
          <div className="flex flex-col min-h-screen">
             {overrides.hero && <DynamicRenderer code={overrides.hero} data={data} />}
             {overrides.section && <DynamicRenderer code={overrides.section} data={data} />}
             {overrides.footer && <DynamicRenderer code={overrides.footer} data={data} />}
          </div>
        ) : (
          <TemplateComponent data={data} />
        )}
      </div>
    </Suspense>
  );
}

