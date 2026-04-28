'use client';

import { useEffect, useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Download, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { auth } from '@/lib/firebase';
import { getSalesPage } from '@/lib/db';
import type { SalesPage } from '@/types';

import { parseGeneratedOutput } from '@/lib/parser';
import { exportToNextjs } from '@/lib/exportNextjs';
import SalesPagePreview from '@/components/sales/SalesPagePreview';
import { updateSalesPage } from '@/lib/db';
import { TEMPLATES } from '@/lib/templates';

/** Resolve a template `id` (e.g. "velorah") to its `componentId` (folder name). */
function resolveComponentId(templateUsed?: string): string | undefined {
  if (!templateUsed) return undefined;
  const tmpl = TEMPLATES.find(t => t.id === templateUsed || t.componentId === templateUsed);
  return tmpl?.componentId;
}

export default function PreviewPage() {
  const params = useParams();
  const router = useRouter();
  const [page, setPage] = useState<SalesPage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [editInstruction, setEditInstruction] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showRaw, setShowRaw] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (currentUser && params?.id) {
        try {
          const data = await getSalesPage(currentUser.uid, params.id as string);
          if (data) {
            setPage(data);
          } else {
            router.push('/dashboard');
          }
        } catch (err) {
          console.error(err);
        }
      } else if (!currentUser) {
        router.push('/login');
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [params?.id, router]);

  const parsed = useMemo(() => {
    if (!page?.generatedOutput) return null;
    return parseGeneratedOutput(page.generatedOutput);
  }, [page]);

  const resolvedTemplateId = useMemo(() => {
    return resolveComponentId(page?.templateUsed);
  }, [page?.templateUsed]);

  const handleEdit = async () => {
    if (!editInstruction || !page?.generatedOutput || !auth.currentUser || !page.id) return;
    setIsEditing(true);
    try {
      const res = await fetch('/api/edit-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: page.generatedOutput,
          instruction: editInstruction
        })
      });
      const data = await res.json();
      if (data.updatedContent) {
        await updateSalesPage(auth.currentUser.uid, page.id, {
          generatedOutput: data.updatedContent
        });
        setPage({ ...page, generatedOutput: data.updatedContent });
        setEditInstruction('');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsEditing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-[#7DA78C] border-t-transparent rounded-full mb-4"></div>
        <p className="text-[#505050] font-medium animate-pulse">Loading preview...</p>
      </div>
    );
  }

  if (!page || !parsed) return null;

  return (
    <div className="max-w-7xl mx-auto pb-16">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <button
            onClick={() => router.push('/dashboard')}
            className="flex items-center text-sm font-medium text-[#505050] hover:text-[#0e1311] transition-colors mb-2"
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-[#0e1311] flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-[#7DA78C]" />
            {page.productName}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setShowRaw(!showRaw)}>
            {showRaw ? 'Hide Code' : 'View Raw Code'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => exportToNextjs(parsed, page.productName)}>
            <Download className="mr-2 h-4 w-4" /> Export Next.js
          </Button>
          <Button size="sm" onClick={() => router.push('/generate')}>
            Generate New
          </Button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-[#C0E1D2] shadow-sm mb-6 flex items-center gap-4">
        <Sparkles className="h-5 w-5 text-[#7DA78C]" />
        <input 
          type="text" 
          value={editInstruction}
          onChange={(e) => setEditInstruction(e.target.value)}
          placeholder="Tweak the design... e.g. 'Make the hero background darker' or 'Change the button color to red'"
          className="flex-1 bg-transparent border-none outline-none text-[#0e1311] placeholder:text-gray-400"
          onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
        />
        <Button size="sm" onClick={handleEdit} isLoading={isEditing}>
          Apply Edit
        </Button>
      </div>

      {showRaw ? (
        <pre className="p-4 bg-[#0e1311] text-green-400 overflow-auto h-[800px] text-xs font-mono rounded-xl border border-[#C0E1D2]">
          {page.generatedOutput}
        </pre>
      ) : (
        <div className="relative h-[85vh] overflow-y-auto rounded-xl border border-[#C0E1D2]">
          <SalesPagePreview parsed={parsed} templateId={resolvedTemplateId} />
        </div>
      )}
    </div>
  );
}
