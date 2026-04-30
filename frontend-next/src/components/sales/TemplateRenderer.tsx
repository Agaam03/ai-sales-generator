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
  'custom': lazy(() => import('@/components/template/custom/SalesTemplate')),
};

interface TemplateRendererProps {
  templateId: string;
  data: StructuredSalesData;
  isGenerating?: boolean;
  overrides?: {
    navbar?: string;
    hero?: string;
    section?: string;
    footer?: string;
  };
}

export default function TemplateRenderer({ templateId, data, overrides, isGenerating }: TemplateRendererProps) {
  const hasOverrides = !!(overrides && (overrides.navbar || overrides.hero || overrides.section || overrides.footer));
  
  if (hasOverrides) {
    return (
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center h-[600px] bg-[#050505] rounded-xl">
            <div className="animate-spin w-10 h-10 border-4 border-white/30 border-t-white rounded-full mb-4"></div>
            <p className="text-white/60 font-medium animate-pulse">Loading custom design...</p>
          </div>
        }
      >
        <div className="w-full text-white rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-[#0d1117] transform-[translate3d(0,0,0)]">
          <div className="flex flex-col min-h-screen">
              {overrides.navbar && <DynamicRenderer code={overrides.navbar} data={data} isGenerating={isGenerating} />}
              {overrides.hero && <DynamicRenderer code={overrides.hero} data={data} isGenerating={isGenerating} />}
              {overrides.section && <DynamicRenderer code={overrides.section} data={data} isGenerating={isGenerating} />}
              {overrides.footer && <DynamicRenderer code={overrides.footer} data={data} isGenerating={isGenerating} />}
          </div>
        </div>
      </Suspense>
    );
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
      <div className="w-full rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black transform-[translate3d(0,0,0)]">
        <TemplateComponent data={data} />
      </div>
    </Suspense>
  );
}

