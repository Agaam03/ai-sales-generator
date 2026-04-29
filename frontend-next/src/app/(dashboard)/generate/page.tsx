'use client';

import { useState, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useCompletion } from '@ai-sdk/react';
import { FormInput } from '@/components/ui/FormInput';
import { FormTextarea } from '@/components/ui/FormTextarea';
import { Button } from '@/components/ui/Button';
import { FileUpload } from '@/components/ui/FileUpload';
import { TemplateCard } from '@/components/ui/TemplateCard';
import { Loader2, Sparkles, Save, ChevronDown, ChevronUp, Wand2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { createSalesPage } from '@/lib/db';
import { uploadToR2 } from '@/lib/r2';
import { TEMPLATES } from '@/lib/templates';
import type { Template } from '@/types';
import { parseGeneratedOutput } from '@/lib/parser';
import SalesPagePreview from '@/components/sales/SalesPagePreview';
import { loadTemplateComponents } from '@/lib/loadTemplateCode';

export default function GeneratePage() {
  const router = useRouter();
  const { user } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [aiProvider, setAiProvider] = useState<'groq' | 'openrouter' | 'gemini'>('groq');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [customTheme, setCustomTheme] = useState<'sage-green' | 'sunset-orange' | 'ocean-blue' | 'midnight-purple' | 'dark-minimal' | 'random'>('sage-green');
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [referenceUrl, setReferenceUrl] = useState<string | null>(null);
  const [showTemplates, setShowTemplates] = useState(true);
  const [formSnapshot, setFormSnapshot] = useState<any>(null);
  const [showRaw, setShowRaw] = useState(false);
  const [showFullScreen, setShowFullScreen] = useState(false);

  const { completion, isLoading, complete, error } = useCompletion({
    api: '/api/generate',
    streamProtocol: 'text',
    onFinish: (prompt: string, completion: string) => {
      console.log("[Frontend] Stream finished successfully. Total length:", completion.length);
    },
    onError: (err: Error) => {
      console.error("[Frontend] Stream error:", err);
    }
  });

  const parsed = useMemo(() => {
    if (!completion) return null;
    // Parse the partial JSON stream in real-time instead of blocking until finished.
    const result = parseGeneratedOutput(completion);
    if (result.json && referenceUrl) {
      (result.json as any).heroImage = referenceUrl;
    }
    return result;
  }, [completion, isLoading, referenceUrl]);

  const handleFileSelect = async (file: File) => {
    setReferenceFile(file);
    setReferencePreview(URL.createObjectURL(file));

    try {
      setIsUploading(true);
      const url = await uploadToR2(file);
      setReferenceUrl(url);
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const clearFile = () => {
    setReferenceFile(null);
    setReferencePreview(null);
    setReferenceUrl(null);
  };

  const handleFillMockData = () => {
    if (!formRef.current) return;
    const form = formRef.current;

    const mockDataSets = [
      {
        productName: "EcoTrack Analytics",
        description: "A privacy-first analytics tool that helps ecommerce brands track user behavior without using cookies. It provides heatmaps, conversion funnels, and real-time active user tracking while remaining 100% GDPR compliant.",
        audience: "Ecommerce store owners, Digital Marketers",
        price: "$29/month",
        tone: "professional"
      },
      {
        productName: "ZenSleep AI",
        description: "An intelligent sleep assistant that uses biofeedback and ambient soundscapes to help high-stress professionals fall asleep in under 10 minutes. Includes morning readiness scores and personalized wind-down routines.",
        audience: "Busy executives, Stressed remote workers",
        price: "$9.99/month",
        tone: "friendly"
      },
      {
        productName: "CodeGuard Pro",
        description: "Automated security auditing that integrates directly into your CI/CD pipeline. It detects vulnerabilities in real-time, suggests instant fixes, and ensures your production code meets enterprise-grade security standards.",
        audience: "Software Engineers, DevOps Teams",
        price: "$49/developer",
        tone: "professional"
      },
      {
        productName: "FitFuel Gourmet",
        description: "Chef-prepared, nutritionist-approved meals delivered fresh to your door. Tailored specifically for your fitness goals, whether you're bulking, cutting, or just maintaining a healthy lifestyle without the prep time.",
        audience: "Athletes, Fitness Enthusiasts, Busy Parents",
        price: "$12/meal",
        tone: "enthusiastic"
      },
      {
        productName: "NomadVPN Ultra",
        description: "The only VPN built for digital nomads. Features specialized 'Work-Safe' servers that bypass corporate firewalls and provide ultra-low latency for Zoom and Slack, even in the most remote locations.",
        audience: "Digital Nomads, Remote Workers, Travelers",
        price: "$5/month",
        tone: "urgent"
      },
      {
        productName: "Artify AI Studio",
        description: "Transform your smartphone photos into museum-quality digital masterpieces. Using advanced neural style transfer, Artify applies the brushstrokes of history's greatest painters to your modern memories.",
        audience: "Content Creators, Photography Hobbyists",
        price: "$19 one-time",
        tone: "storytelling"
      }
    ];

    const randomSet = mockDataSets[Math.floor(Math.random() * mockDataSets.length)];

    (form.elements.namedItem('productName') as HTMLInputElement).value = randomSet.productName;
    (form.elements.namedItem('description') as HTMLTextAreaElement).value = randomSet.description;
    (form.elements.namedItem('audience') as HTMLInputElement).value = randomSet.audience;
    (form.elements.namedItem('price') as HTMLInputElement).value = randomSet.price;
    (form.elements.namedItem('tone') as HTMLSelectElement).value = randomSet.tone;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const body: any = {
      productName: fd.get('productName'),
      description: fd.get('description'),
      audience: fd.get('audience'),
      tone: fd.get('tone'),
      price: fd.get('price'),
    };

    if (referenceUrl) body.referenceImage = referenceUrl;
    body.aiProvider = aiProvider;
    body.templateId = selectedTemplate?.id;
    
    if (selectedTemplate?.id === 'custom') {
      body.customTheme = customTheme;
    }

    setFormSnapshot(body);
    complete('', { body });
  };

  const handleSave = async () => {
    if (!user || !completion || !formSnapshot) return;

    setIsSaving(true);
    try {
      // Load the template component code to save alongside the data
      let componentOverrides: { hero?: string; section?: string; footer?: string } | undefined;
      
      const parsed = parseGeneratedOutput(completion);
      const aiGeneratedJson = parsed.json as any;

      if (selectedTemplate?.id === 'custom' && aiGeneratedJson) {
        // If custom, use the AI generated code
        componentOverrides = {
          hero: aiGeneratedJson.heroCode,
          section: aiGeneratedJson.sectionCode,
          footer: aiGeneratedJson.footerCode,
        };
      } else if (selectedTemplate?.componentId) {
        // If standard template, load default code
        const code = await loadTemplateComponents(selectedTemplate.componentId);
        if (code) {
          componentOverrides = code;
        }
      }

      const id = await createSalesPage({
        userId: user.uid,
        productName: formSnapshot.productName,
        inputData: formSnapshot,
        generatedOutput: completion,
        referenceImage: referenceUrl || undefined,
        templateUsed: selectedTemplate?.id,
        componentOverrides,
      });
      router.push(`/preview/${id}`);
    } catch (err) {
      console.error('Save failed:', err);
      alert('Failed to save. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0e1311] flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-[#7DA78C]" />
          Generate New Sales Page
        </h1>
        <p className="mt-2 text-sm text-[#505050]">
          Choose a template, describe your product, and let AI create a high-converting landing page.
        </p>
      </div>

      {/* Template Selection */}
      <div className="bg-white shadow-sm rounded-xl border border-[#C0E1D2] mb-6 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowTemplates(!showTemplates)}
          className="w-full flex items-center justify-between px-6 py-4 hover:bg-[#E5EEE4] transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-[#0e1311]">
              1. Choose a Template
            </span>
            {selectedTemplate && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#7DA78C]/10 text-[#7DA78C] border border-[#7DA78C]/30">
                {selectedTemplate.name}
              </span>
            )}
          </div>
          {showTemplates ? (
            <ChevronUp className="h-5 w-5 text-[#505050]" />
          ) : (
            <ChevronDown className="h-5 w-5 text-[#505050]" />
          )}
        </button>

        {showTemplates && (
          <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {TEMPLATES.map((t) => (
              <TemplateCard
                key={t.id}
                template={t}
                isSelected={selectedTemplate?.id === t.id}
                onSelect={(tmpl) =>
                  setSelectedTemplate(
                    selectedTemplate?.id === tmpl.id ? null : tmpl
                  )
                }
                disabled={isLoading}
              />
            ))}
          </div>
        )}
      </div>

      {/* Form */}
      <div className="bg-white shadow-sm rounded-xl border border-[#C0E1D2] mb-6">
        <div className="px-6 py-4 border-b border-[#C0E1D2]/50 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-[#0e1311]">
            2. Describe Your Product
          </h2>
          {process.env.NODE_ENV === 'development' && (
            <Button type="button" variant="outline" size="sm" onClick={handleFillMockData} className="gap-2 text-[#7DA78C] border-[#C0E1D2] hover:bg-[#7DA78C]/10">
              <Wand2 className="h-4 w-4" /> Quick Fill
            </Button>
          )}
        </div>
        <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-5">
          <FormInput
            label="Product Name"
            name="productName"
            placeholder="e.g. AI Content Writer Pro"
            required
            disabled={isLoading}
          />

          <FormTextarea
            label="Product Description"
            name="description"
            placeholder="What does your product do? What problems does it solve?"
            rows={4}
            required
            disabled={isLoading}
          />

          <FormInput
            label="Target Audience"
            name="audience"
            placeholder="e.g. Freelance writers, marketing agencies"
            required
            disabled={isLoading}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="w-full">
              <label
                htmlFor="tone"
                className="block text-sm font-medium text-[#0e1311]/70 mb-1"
              >
                Copywriting Tone
              </label>
              <select
                id="tone"
                name="tone"
                disabled={isLoading}
                className="flex h-10 w-full rounded-md border border-[#C0E1D2] bg-white px-3 py-2 text-sm text-[#0e1311] focus:outline-none focus:ring-2 focus:ring-[#7DA78C] focus:border-[#7DA78C] disabled:opacity-50"
              >
                <option value="professional">Professional & Direct</option>
                <option value="enthusiastic">Enthusiastic & Energetic</option>
                <option value="storytelling">Storytelling & Emotional</option>
                <option value="urgent">Urgent & Persuasive</option>
                <option value="friendly">Friendly & Conversational</option>
              </select>
            </div>

            <FormInput
              label="Price (optional)"
              name="price"
              placeholder="e.g. $49/mo or $199 one-time"
              disabled={isLoading}
            />
          </div>

          <div className="w-full">
            <label
              htmlFor="aiProvider"
              className="block text-sm font-medium text-[#0e1311]/70 mb-1"
            >
              AI Model Provider
            </label>
            <select
              id="aiProvider"
              value={aiProvider}
              onChange={(e) => setAiProvider(e.target.value as 'groq' | 'openrouter' | 'gemini')}
              disabled={isLoading}
              className="flex h-10 w-full rounded-md border border-[#C0E1D2] bg-white px-3 py-2 text-sm text-[#0e1311] focus:outline-none focus:ring-2 focus:ring-[#7DA78C] focus:border-[#7DA78C] disabled:opacity-50"
            >
              <option value="groq">GroqCloud (Llama 4 Scout)</option>
              <option value="openrouter">OpenRouter (Free Models)</option>
              <option value="gemini">Google Gemini Pro</option>
            </select>
          </div>

          {selectedTemplate?.id === 'custom' && (
            <div className="w-full animate-fade-in">
              <label
                htmlFor="customTheme"
                className="block text-sm font-medium text-[#0e1311]/70 mb-1"
              >
                Design Theme Palette (Custom AI)
              </label>
              <select
                id="customTheme"
                value={customTheme}
                onChange={(e) => setCustomTheme(e.target.value as any)}
                disabled={isLoading}
                className="flex h-10 w-full rounded-md border border-[#C0E1D2] bg-white px-3 py-2 text-sm text-[#0e1311] focus:outline-none focus:ring-2 focus:ring-[#7DA78C] focus:border-[#7DA78C] disabled:opacity-50 font-medium"
              >
                <option value="sage-green">🌿 White & Sage Green</option>
                <option value="sunset-orange">🌅 Dark & Sunset Orange</option>
                <option value="ocean-blue">🌊 Ocean Blue & Teal</option>
                <option value="midnight-purple">🔮 Midnight Purple & Neon Pink</option>
                <option value="dark-minimal">🖤 Minimalist Monochrome Dark</option>
                <option value="random">🎲 Surprise Me (Random Colors)</option>
              </select>
            </div>
          )}

          {/* File Upload */}
          <FileUpload
            onFileSelect={handleFileSelect}
            previewUrl={referencePreview}
            onClear={clearFile}
            disabled={isLoading}
          />
          {isUploading && (
            <p className="text-xs text-[#7DA78C] flex items-center gap-1">
              <Loader2 className="h-3 w-3 animate-spin" /> Uploading image...
            </p>
          )}

          {error && (
            <div className="p-4 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm">
              <strong>Error:</strong> {error.message}
              <p className="mt-1 text-xs text-red-500">
                This may be caused by: invalid API key, model unavailable, or network issues. Check your .env.local OPENROUTER_API_KEY and verify the model is available on OpenRouter.
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-[#C0E1D2]/50 flex justify-end gap-3">
            <Button
              type="submit"
              isLoading={isLoading}
              disabled={isUploading}
              className="px-8"
            >
              {isLoading ? 'Generating...' : 'Generate Sales Page'}
            </Button>
          </div>
        </form>
      </div>

      {/* Generated Preview */}
      {(completion || isLoading) && (
        <div className="bg-white shadow-lg rounded-xl border border-[#C0E1D2] overflow-hidden">
          <div className="bg-[#E5EEE4] border-b border-[#C0E1D2] px-6 py-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#0e1311] flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#7DA78C]" />
              3. Generated Preview
              {isLoading && (
                <Loader2 className="ml-2 h-4 w-4 animate-spin text-[#7DA78C]" />
              )}
            </h2>
            {!isLoading && completion && (
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowFullScreen(true)} className="bg-white text-[#505050]">
                  🌐 Live Preview
                </Button>
                <Button variant="outline" size="sm" onClick={() => setShowRaw(!showRaw)} className="bg-white text-[#505050]">
                  {showRaw ? 'Hide Code' : 'View Raw Code'}
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  isLoading={isSaving}
                  className="gap-2"
                >
                  <Save className="h-4 w-4" /> Save & Preview
                </Button>
              </div>
            )}
          </div>
          <div className="p-8 bg-gray-50/50">
            {completion || isLoading ? (
              showRaw ? (
                <pre className="p-4 bg-[#0e1311] text-green-400 overflow-auto h-[800px] text-xs font-mono rounded-xl border border-[#C0E1D2]">
                  {completion}
                </pre>
              ) : (
                <div className="relative h-[85vh] overflow-y-auto rounded-xl border border-white/10">
                  <SalesPagePreview
                    parsed={parsed || undefined}
                    isGenerating={isLoading}
                    templateId={selectedTemplate?.componentId}
                    overrides={selectedTemplate?.id === 'custom' && parsed?.json ? {
                      hero: (parsed.json as any).heroCode,
                      section: (parsed.json as any).sectionCode,
                      footer: (parsed.json as any).footerCode,
                    } : undefined}
                  />
                </div>
              )
            ) : (
              <div className="flex items-center justify-center py-12 text-[#505050] gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Initializing AI generation...
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full Screen Live Preview Modal */}
      {showFullScreen && (
        <div className="fixed inset-0 z-[9999] bg-black flex flex-col">
          <div className="bg-[#0e1311] px-6 py-3 flex items-center justify-between border-b border-white/10">
            <div className="text-white font-medium text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#7DA78C]" /> Live Preview Mode
            </div>
            <Button size="sm" variant="outline" onClick={() => setShowFullScreen(false)} className="text-white hover:bg-white/10 border-white/20">
              ✕ Close Preview
            </Button>
          </div>
          <div className="flex-1 w-full overflow-y-auto">
            <SalesPagePreview
              parsed={parsed || undefined}
              isGenerating={isLoading}
              templateId={selectedTemplate?.componentId}
              overrides={selectedTemplate?.id === 'custom' && parsed?.json ? {
                hero: (parsed.json as any).heroCode,
                section: (parsed.json as any).sectionCode,
                footer: (parsed.json as any).footerCode,
              } : undefined}
            />
          </div>
        </div>
      )}
    </div>
  );
}
