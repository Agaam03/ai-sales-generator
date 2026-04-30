'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, ExternalLink, Trash2, Loader2, FileText, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { getSalesPages, deleteSalesPage } from '@/lib/db';
import type { SalesPage } from '@/types';
import { parseGeneratedOutput } from '@/lib/parser';
import TemplateRenderer from '@/components/sales/TemplateRenderer';
import { TEMPLATES } from '@/lib/templates';

export default function HistoryPage() {
  const { user } = useAuth();
  const [pages, setPages] = useState<SalesPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const fetchPages = async () => {
      try {
        const data = await getSalesPages(user.uid);
        setPages(data);
      } catch (err) {
        console.error('Failed to fetch:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPages();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!user || !confirm('Delete this sales page?')) return;

    setDeletingId(id);
    try {
      await deleteSalesPage(user.uid, id);
      setPages(pages.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    } finally {
      setDeletingId(null);
    }
  };
  
  function resolveComponentId(templateUsed?: string): string {
    if (!templateUsed) return 'velorah';
    const tmpl = TEMPLATES.find(t => t.id === templateUsed || t.componentId === templateUsed);
    return tmpl?.componentId || 'velorah';
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-[#0e1311]">Generation History</h1>
        <Link href="/generate">
          <Button size="sm" className="gap-2 w-full sm:w-auto">
            <Sparkles className="h-4 w-4" /> New Page
          </Button>
        </Link>
      </div>


      {isLoading ? (
        <div className="bg-white rounded-2xl shadow-sm border border-[#C0E1D2] p-12 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-[#7DA78C] mb-3" />
          <p className="text-[#505050]">Loading history...</p>
        </div>
      ) : pages.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-[#C0E1D2] p-12 text-center">
          <FileText className="h-12 w-12 text-[#C0E1D2] mx-auto mb-4" />
          <h3 className="text-lg font-medium text-[#0e1311]">No pages yet</h3>
          <p className="text-sm text-[#505050] mt-1 mb-6">
            Generate your first sales page to see it here.
          </p>
          <Link href="/generate">
            <Button>Generate Your First Page</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {pages.map((page) => {
            const parsed = parseGeneratedOutput(page.generatedOutput);
            const resolvedId = resolveComponentId(page.templateUsed);
            
            return (
              <div
                key={page.id}
                className="bg-white rounded-2xl shadow-sm border border-[#C0E1D2] p-5 hover:border-[#7DA78C] transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 flex-1">
                    {/* Real Website Preview */}
                    <div className="w-full sm:w-40 aspect-video rounded-xl bg-black overflow-hidden relative shrink-0 border border-[#C0E1D2]/60 shadow-md">
                      <div className="absolute top-0 left-0 w-[1440px] h-[810px] origin-top-left scale-[0.25] sm:scale-[0.111] pointer-events-none">
                        {parsed.json && (
                          <TemplateRenderer templateId={resolvedId} data={parsed.json as any} />
                        )}
                      </div>
                    </div>



                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#0e1311] truncate text-base sm:text-lg">
                        {page.productName}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-1 text-[10px] sm:text-xs">
                        <span className="text-[#505050]/70 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(page.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                        {page.inputData?.audience && (
                          <span className="text-[#505050]/70">
                            • {page.inputData.audience}
                          </span>
                        )}
                        {page.templateUsed && (
                          <span className="px-2 py-0.5 rounded-full bg-[#7DA78C]/10 text-[#7DA78C] text-[10px] sm:text-xs font-medium border border-[#7DA78C]/30">
                            {page.templateUsed}
                          </span>
                        )}
                      </div>
                      
                      {/* Only show on desktop/tablet */}
                      {page.generatedOutput && (
                        <p className="mt-2 text-xs sm:text-sm text-[#505050]/70 line-clamp-2 hidden sm:block">
                          {page.generatedOutput.slice(0, 150)}...
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 justify-end lg:ml-4 pt-4 lg:pt-0 border-t lg:border-0 border-[#C0E1D2]/30">
                    <Link href={`/preview/${page.id}`} className="flex-1 sm:flex-none">
                      <Button variant="outline" size="sm" className="gap-1.5 w-full">
                        <ExternalLink className="h-3.5 w-3.5" /> View
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(page.id!)}
                      disabled={deletingId === page.id}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3"
                    >
                      {deletingId === page.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

