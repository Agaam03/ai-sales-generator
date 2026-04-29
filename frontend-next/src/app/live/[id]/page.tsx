'use client';

import { useEffect, useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { getPublicSalesPage } from '@/lib/db';
import type { SalesPage } from '@/types';
import { parseGeneratedOutput } from '@/lib/parser';
import SalesPagePreview from '@/components/sales/SalesPagePreview';
import { TEMPLATES } from '@/lib/templates';

export default function LivePreviewPage() {
  const params = useParams();
  const [page, setPage] = useState<SalesPage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (params?.id) {
      getPublicSalesPage(params.id as string)
        .then((data) => {
          if (data) setPage(data);
        })
        .catch((err) => console.error('Error fetching live page:', err))
        .finally(() => setIsLoading(false));
    }
  }, [params?.id]);

  const parsed = useMemo(() => {
    if (!page?.generatedOutput) return null;
    const result = parseGeneratedOutput(page.generatedOutput);
    if (result.json && page.referenceImage) {
      (result.json as any).heroImage = page.referenceImage;
    }
    return result;
  }, [page]);

  const resolvedTemplateId = useMemo(() => {
    if (!page?.templateUsed) return undefined;
    const tmpl = TEMPLATES.find(
      (t) => t.id === page.templateUsed || t.componentId === page.templateUsed
    );
    return tmpl?.componentId;
  }, [page?.templateUsed]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505]">
        <div className="animate-spin w-10 h-10 border-4 border-white/20 border-t-white rounded-full mb-4"></div>
        <p className="text-white/60 font-medium animate-pulse">Loading Live Preview...</p>
      </div>
    );
  }

  if (!page || !parsed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white">
        <p className="text-white/40 text-lg">Live page not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black">
      <SalesPagePreview 
        parsed={parsed} 
        templateId={resolvedTemplateId} 
        overrides={page.componentOverrides}
      />
    </div>
  );
}
