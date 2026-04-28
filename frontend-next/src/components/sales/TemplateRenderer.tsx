'use client';

import React, { Suspense, lazy } from 'react';
import type { StructuredSalesData } from '@/types';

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
}

export default function TemplateRenderer({ templateId, data }: TemplateRendererProps) {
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
      <div className="w-full rounded-xl overflow-hidden shadow-2xl border border-white/10">
        <TemplateComponent data={data} />
      </div>
    </Suspense>
  );
}
