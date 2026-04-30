'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Download, Sparkles, Code2, Layout, Type, Footprints } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { auth } from '@/lib/firebase';
import { getSalesPage } from '@/lib/db';
import type { SalesPage } from '@/types';

import { parseGeneratedOutput } from '@/lib/parser';
import { exportToNextjs } from '@/lib/exportNextjs';
import SalesPagePreview from '@/components/sales/SalesPagePreview';
import { updateSalesPage } from '@/lib/db';
import { TEMPLATES } from '@/lib/templates';
import { FileUpload } from '@/components/ui/FileUpload';
import { uploadToR2 } from '@/lib/r2';

type EditMode = 'navbar' | 'hero' | 'section' | 'footer' | 'json';

const SECTION_TABS: { id: EditMode; label: string; icon: React.ReactNode; description: string }[] = [
  { id: 'navbar', label: 'Navbar', icon: <Layout className="w-4 h-4" />, description: 'Edit branding, links, and navigation' },
  { id: 'hero', label: 'Hero', icon: <Layout className="w-4 h-4" />, description: 'Edit main hero title, image, and CTA' },
  { id: 'section', label: 'Section', icon: <Type className="w-4 h-4" />, description: 'Edit features, benefits, and content' },
  { id: 'footer', label: 'Footer', icon: <Footprints className="w-4 h-4" />, description: 'Edit footer and bottom CTA' },
  { id: 'json', label: 'JSON Data', icon: <Code2 className="w-4 h-4" />, description: 'Edit text content (headline, CTA, etc.)' },
];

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
  const [activeTab, setActiveTab] = useState<EditMode>('hero');
  const [refreshKey, setRefreshKey] = useState(0);
  const [editStatus, setEditStatus] = useState<string | null>(null);
  const [referenceUrl, setReferenceUrl] = useState<string | null>(null);
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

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
    const result = parseGeneratedOutput(page.generatedOutput);
    if (result.json && page.referenceImage) {
      (result.json as any).heroImage = page.referenceImage;
    }
    return result;
  }, [page]);

  const resolvedTemplateId = useMemo(() => {
    return resolveComponentId(page?.templateUsed);
  }, [page?.templateUsed]);

  const handleFileSelect = async (file: File) => {
    setReferencePreview(URL.createObjectURL(file));
    setIsUploading(true);
    try {
      const url = await uploadToR2(file);
      if (url) setReferenceUrl(url);
    } catch (err) {
      console.error(err);
      setEditStatus('❌ Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const clearFile = () => {
    setReferenceUrl(null);
    setReferencePreview(null);
  };

  const handleEdit = useCallback(async () => {
    if (!editInstruction || !page || !auth.currentUser || !page.id) return;
    setIsEditing(true);
    setEditStatus(null);

    try {
      if (activeTab === 'json') {
        // ─── JSON Mode: Edit data only ───
        const res = await fetch('/api/edit-section', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: 'json',
            content: page.generatedOutput,
            instruction: editInstruction,
          }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);

        if (data.updatedContent) {
          await updateSalesPage(auth.currentUser.uid, page.id, {
            generatedOutput: data.updatedContent,
          });
          setPage({ ...page, generatedOutput: data.updatedContent });
          setEditInstruction('');
          setEditStatus('✅ JSON data updated successfully!');
          setRefreshKey(k => k + 1);
        }
      } else {
        // ─── Component Mode: Edit React TSX code ───
        const sectionKey = activeTab as 'navbar' | 'hero' | 'section' | 'footer';
        const sectionFileName = activeTab.charAt(0).toUpperCase() + activeTab.slice(1); // Navbar, Hero, Section, Footer

        // Get current code from DB, or let API read from file
        const currentCode = page.componentOverrides?.[sectionKey];

        const res = await fetch('/api/edit-section', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: 'component',
            templateId: resolvedTemplateId,
            section: sectionFileName,
            instruction: editInstruction,
            currentCode,
            jsonData: parsed?.json,
            referenceImage: referenceUrl,
          }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);

        if (data.updatedCode) {
          // Save updated code back to DB
          const newOverrides = {
            ...(page.componentOverrides || {}),
            [sectionKey]: data.updatedCode,
          };

          await updateSalesPage(auth.currentUser.uid, page.id, {
            componentOverrides: newOverrides,
          });

          setPage({
            ...page,
            componentOverrides: newOverrides,
          });
          setEditInstruction('');
          setEditStatus(`✅ ${sectionFileName} component updated!`);
          // Force re-render with new key to pick up HMR changes
          setRefreshKey(k => k + 1);
        }
      }
    } catch (e: any) {
      console.error(e);
      setEditStatus(`❌ Error: ${e.message}`);
    } finally {
      setIsEditing(false);
    }
  }, [editInstruction, page, activeTab, resolvedTemplateId, parsed]);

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
    <div className="max-w-7xl mx-auto pb-16 px-4 sm:px-0">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <div className="w-full lg:w-auto">
          <button
            onClick={() => router.push('/dashboard')}
            className="flex items-center text-xs sm:text-sm font-medium text-[#505050] hover:text-[#0e1311] transition-colors mb-3"
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> Back to Dashboard
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0e1311] flex items-center gap-2">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-[#7DA78C]" />
            {page.productName}
          </h1>
          {resolvedTemplateId && (
            <p className="text-[10px] sm:text-xs text-[#7DA78C] mt-1">
              Template: {TEMPLATES.find(t => t.componentId === resolvedTemplateId)?.name || resolvedTemplateId}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full lg:w-auto">
          <Button variant="outline" size="sm" onClick={() => window.open(`/live/${page.id}`, '_blank')} className="text-xs">
            🌐 Live Page
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowRaw(!showRaw)} className="text-xs">
            {showRaw ? 'Hide Code' : 'View Code'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => exportToNextjs(parsed, page.productName, resolvedTemplateId, page.componentOverrides)} className="text-xs">
            <Download className="mr-2 h-4 w-4 hidden sm:block" /> Export
          </Button>
          <Button size="sm" onClick={() => router.push('/generate')} className="text-xs">
            New Page
          </Button>
        </div>
      </div>


      {/* Section Tabs */}
      {resolvedTemplateId && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-[#7DA78C] text-white shadow-md shadow-[#7DA78C]/20'
                  : 'bg-white text-[#505050] border border-[#C0E1D2] hover:border-[#7DA78C]/50 hover:text-[#0e1311]'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Edit Bar */}
      <div className="bg-white p-3 sm:p-4 rounded-xl border border-[#C0E1D2] shadow-sm mb-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-[#7DA78C] shrink-0" />
            <div className="flex-1">
              <input
                type="text"
                value={editInstruction}
                onChange={(e) => setEditInstruction(e.target.value)}
                placeholder={
                  activeTab === 'json'
                    ? "Edit text content..."
                    : `Edit ${activeTab}...`
                }
                className="w-full bg-transparent border-none outline-none text-sm text-[#0e1311] placeholder:text-gray-400"
                onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
                disabled={isEditing || isUploading}
              />
            </div>
            <Button 
              size="sm" 
              onClick={handleEdit} 
              isLoading={isEditing || isUploading} 
              disabled={!editInstruction.trim() && !referenceUrl}
              className="text-xs px-3 sm:px-4"
            >
              {activeTab === 'json' ? 'Edit Data' : `Update`}
            </Button>
          </div>
          
          {activeTab !== 'json' && activeTab !== 'navbar' && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-t border-[#C0E1D2]/30 pt-4">
              <div className="flex-1">
                <p className="text-[10px] sm:text-xs text-[#505050]/60">
                  {SECTION_TABS.find(t => t.id === activeTab)?.description} — AI will modify code directly.
                </p>
              </div>
              <div className="w-full sm:w-64">
                <FileUpload 
                  onFileSelect={handleFileSelect}
                  previewUrl={referencePreview}
                  onClear={clearFile}
                  disabled={isEditing || isUploading}
                  compact
                />
              </div>
            </div>
          )}

          {activeTab === 'navbar' && (
            <div className="border-t border-[#C0E1D2]/30 pt-4">
              <p className="text-[10px] sm:text-xs text-[#505050]/60">
                {SECTION_TABS.find(t => t.id === activeTab)?.description} — AI will modify code directly.
              </p>
            </div>
          )}
        </div>
      </div>


      {/* Edit Status */}
      {editStatus && (
        <div className={`mb-4 px-4 py-3 rounded-xl text-sm font-medium ${
          editStatus.startsWith('✅')
            ? 'bg-[#7DA78C]/10 text-[#7DA78C] border border-[#7DA78C]/30'
            : 'bg-red-50 text-red-600 border border-red-200'
        }`}>
          {editStatus}
        </div>
      )}

      {/* Preview */}
      {showRaw ? (
        <pre className="p-4 bg-[#0e1311] text-green-400 overflow-auto h-[800px] text-xs font-mono rounded-xl border border-[#C0E1D2]">
          {page.generatedOutput}
        </pre>
      ) : (
        <div className="relative h-[85vh] overflow-y-auto rounded-xl border border-[#C0E1D2]" key={refreshKey}>
          <SalesPagePreview 
            parsed={parsed} 
            templateId={resolvedTemplateId} 
            overrides={page.componentOverrides}
          />
        </div>
      )}
    </div>
  );
}
