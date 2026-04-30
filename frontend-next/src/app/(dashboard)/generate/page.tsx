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
        description: "Alat analitik yang mengutamakan privasi, membantu brand e-commerce melacak perilaku pengguna tanpa cookie. Menyediakan heatmap, funnel konversi, dan pelacakan pengguna aktif real-time dengan kepatuhan GDPR 100%.",
        features: "Cookie-less tracking, Heatmap Generator, Conversion Funnels",
        usp: "Analitik 100% aman privasi tanpa melanggar aturan GDPR",
        audience: "Pemilik toko e-commerce, Digital Marketer",
        price: "$29/bulan",
        tone: "professional",
        customTheme: "ocean-blue"
      },
      {
        productName: "ZenSleep AI",
        description: "Asisten tidur cerdas yang menggunakan biofeedback dan soundscape ambien untuk membantu profesional dengan stres tinggi tertidur dalam kurang dari 10 menit. Termasuk skor kesiapan pagi dan rutinitas wind-down yang dipersonalisasi.",
        features: "Biofeedback Analysis, Ambient Soundscapes, Morning Readiness Score",
        usp: "Tidur nyenyak dalam 10 menit dengan teknologi beraliran saraf",
        audience: "Eksekutif sibuk, Pekerja remote yang stres",
        price: "$9.99/bulan",
        tone: "friendly",
        customTheme: "midnight-purple"
      },
      {
        productName: "CodeGuard Pro",
        description: "Audit keamanan otomatis yang terintegrasi langsung ke dalam pipeline CI/CD Anda. Mendeteksi kerentanan secara real-time, menyarankan perbaikan instan, dan memastikan kode produksi Anda memenuhi standar keamanan kelas perusahaan.",
        features: "CI/CD Integration, Real-time Vulnerability Detection, Instant Fix Suggestions",
        usp: "Keamanan tingkat perusahaan yang otomatis melindungi setiap baris kode",
        audience: "Software Engineer, Tim DevOps",
        price: "$49/developer",
        tone: "professional",
        customTheme: "dark-minimal"
      },
      {
        productName: "FitFuel Gourmet",
        description: "Makanan yang disiapkan koki dan disetujui ahli gizi, dikirim segar ke pintu Anda. Disesuaikan khusus untuk tujuan kebugaran Anda, baik saat bulking, cutting, atau sekadar menjaga gaya hidup sehat tanpa waktu persiapan.",
        features: "Chef-Prepared Meals, Goal-Based Nutrition, Fresh Daily Delivery",
        usp: "Nutrisi koki gourmet yang disesuaikan 100% dengan target fitness Anda",
        audience: "Atlet, Penggemar Kebugaran, Orang Tua Sibuk",
        price: "$12/porsi",
        tone: "enthusiastic",
        customTheme: "sunset-orange"
      },
      {
        productName: "NomadVPN Ultra",
        description: "Satu-satunya VPN yang dibuat untuk pengembara digital. Menampilkan server 'Work-Safe' khusus yang melewati firewall perusahaan dan menyediakan latensi sangat rendah untuk Zoom dan Slack, bahkan di lokasi paling terpencil.",
        features: "Work-Safe Servers, Ultra-low Latency, Zoom & Slack Optimization",
        usp: "Satu-satunya VPN yang menjamin koneksi lancar di pelosok dunia",
        audience: "Digital Nomad, Pekerja Remote, Traveler",
        price: "$5/bulan",
        tone: "urgent",
        customTheme: "ocean-blue"
      },
      {
        productName: "Artify AI Studio",
        description: "Ubah foto smartphone Anda menjadi mahakarya digital berkualitas museum.",
        features: "Transfer Gaya Neural, Ekspor 4K, Filter Historis",
        usp: "Pemrosesan Real-time tanpa Latensi",
        audience: "Kreator Konten, Hobi Fotografi",
        price: "$19 sekali bayar",
        tone: "storytelling",
        customTheme: "midnight-purple"
      },
      {
        productName: "SaaSPro CRM",
        description: "Sistem manajemen hubungan pelanggan terintegrasi untuk UMKM Indonesia. Membantu melacak penjualan, otomatisasi follow-up WhatsApp, dan laporan keuangan harian dalam satu dashboard.",
        features: "WhatsApp Automation, Financial Reporting, Leads Tracking",
        usp: "Dibuat khusus untuk ekosistem UMKM Indonesia",
        audience: "Pemilik UMKM, Manajer Penjualan",
        price: "Rp 150.000/bulan",
        tone: "professional",
        customTheme: "sage-green"
      },
      {
        productName: "EduGenie AI",
        description: "Platform pembelajaran adaptif yang menyesuaikan kurikulum berdasarkan kecepatan belajar siswa. Menggunakan AI untuk memberikan latihan soal yang dipersonalisasi dan penjelasan konsep yang sulit dipahami.",
        features: "Adaptive Learning, AI Tutor 24/7, Progress Analytics",
        usp: "Kurikulum yang menyesuaikan dengan kecepatan otak Anda",
        audience: "Siswa SMA, Orang Tua, Pengajar",
        price: "Gratis Selamanya (Premium Rp 50rb/bln)",
        tone: "friendly",
        customTheme: "sage-green"
      },
      {
        productName: "HealthPulse Wearable",
        description: "Gelang kesehatan yang memantau detak jantung, kadar oksigen, dan kualitas tidur secara real-time. Dilengkapi dengan peringatan dini jika terdeteksi anomali pada ritme jantung.",
        features: "Heart Rate Monitor, SPO2 Tracker, Emergency Alerts",
        usp: "Deteksi dini anomali jantung dengan akurasi medis",
        audience: "Lansia, Atlet, Penggemar Kesehatan",
        price: "Rp 1.299.000 (Sekali Bayar)",
        tone: "urgent",
        customTheme: "sunset-orange"
      }
    ];

    const randomSet = mockDataSets[Math.floor(Math.random() * mockDataSets.length)];

    (form.elements.namedItem('productName') as HTMLInputElement).value = randomSet.productName;
    (form.elements.namedItem('description') as HTMLTextAreaElement).value = randomSet.description;
    (form.elements.namedItem('features') as HTMLTextAreaElement).value = randomSet.features || '';
    (form.elements.namedItem('usp') as HTMLTextAreaElement).value = randomSet.usp || '';
    (form.elements.namedItem('audience') as HTMLInputElement).value = randomSet.audience;
    (form.elements.namedItem('price') as HTMLInputElement).value = randomSet.price;
    (form.elements.namedItem('tone') as HTMLSelectElement).value = randomSet.tone;
    if (randomSet.customTheme) setCustomTheme(randomSet.customTheme as any);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const body: any = {
      productName: fd.get('productName'),
      description: fd.get('description'),
      features: fd.get('features'),
      usp: fd.get('usp'),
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
      let componentOverrides: { navbar?: string; hero?: string; section?: string; footer?: string } | undefined;
      
      const parsed = parseGeneratedOutput(completion);
      const aiGeneratedJson = parsed.json as any;

      if (selectedTemplate?.id === 'custom' && parsed?.json) {
        const json = parsed.json as any;
        componentOverrides = {
          navbar: json.navbarCode,
          hero: json.heroCode,
          section: json.sectionCode,
          footer: json.footerCode,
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
    <div className="max-w-7xl mx-auto pb-16 px-0 sm:px-0">
      {/* Header */}
      <div className="mb-6 px-2 sm:px-0">
        <h1 className="text-xl md:text-2xl font-bold text-[#0e1311] flex items-center gap-2">
          <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-[#7DA78C]" />
          Buat Halaman Penjualan Baru
        </h1>
        <p className="mt-1 text-xs md:text-sm text-[#505050]">
          Pilih template, deskripsikan produk Anda, dan biarkan AI membuat landing page dengan konversi tinggi.
        </p>
      </div>

      {/* Template Selection */}
      <div className="bg-white shadow-sm rounded-xl border border-[#C0E1D2] mb-6 overflow-hidden mx-2 sm:mx-0">
        <button
          type="button"
          onClick={() => setShowTemplates(!showTemplates)}
          className="w-full flex items-center justify-between px-3 sm:px-6 py-4 hover:bg-[#E5EEE4] transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <span className="text-base sm:text-lg font-semibold text-[#0e1311]">
              1. Pilih Template
            </span>
            {selectedTemplate && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium bg-[#7DA78C]/10 text-[#7DA78C] border border-[#7DA78C]/30 w-fit">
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
          <div className="px-2 sm:px-6 pb-6 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">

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
      <div className="bg-white shadow-sm rounded-xl border border-[#C0E1D2] mb-6 mx-2 sm:mx-0">
        <div className="px-3 sm:px-6 py-4 border-b border-[#C0E1D2]/50 flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center">
          <h2 className="text-base sm:text-lg font-semibold text-[#0e1311]">
            2. Deskripsikan Produk Anda
          </h2>
          {process.env.NODE_ENV === 'development' && (
            <Button type="button" variant="outline" size="sm" onClick={handleFillMockData} className="gap-2 text-[#7DA78C] border-[#C0E1D2] hover:bg-[#7DA78C]/10 w-full sm:w-auto">
              <Wand2 className="h-4 w-4" /> Isi Cepat
            </Button>
          )}
        </div>
        <form ref={formRef} onSubmit={handleSubmit} className="p-3 sm:p-6 space-y-4 sm:space-y-5">
          <FormInput
            label="Nama Produk"
            name="productName"
            placeholder="misal: AI Content Writer Pro"
            required
            disabled={isLoading}
          />

          <FormTextarea
            label="Deskripsi Produk"
            name="description"
            placeholder="Apa yang dilakukan produk Anda? Masalah apa yang diselesaikannya?"
            rows={3}
            required
            disabled={isLoading}
          />

          <FormTextarea
            label="Fitur Utama"
            name="features"
            placeholder="misal: Dukungan 24/7, Aplikasi mobile, Sinkronisasi cloud (pisahkan dengan koma)"
            rows={2}
            required
            disabled={isLoading}
          />

          <FormTextarea
            label="USP / Keunggulan Unik"
            name="usp"
            placeholder="Apa yang membuat produk Anda lebih baik dari kompetitor?"
            rows={2}
            required
            disabled={isLoading}
          />

          <FormInput
            label="Target Audiens"
            name="audience"
            placeholder="misal: Penulis lepas, agensi pemasaran"
            required
            disabled={isLoading}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="w-full">
              <label
                htmlFor="tone"
                className="block text-sm font-medium text-[#0e1311]/70 mb-1"
              >
                Nada Copywriting
              </label>
              <select
                id="tone"
                name="tone"
                disabled={isLoading}
                className="flex h-10 w-full rounded-md border border-[#C0E1D2] bg-white px-3 py-2 text-sm text-[#0e1311] focus:outline-none focus:ring-2 focus:ring-[#7DA78C] focus:border-[#7DA78C] disabled:opacity-50"
              >
                <option value="professional">Profesional & Langsung</option>
                <option value="enthusiastic">Antusias & Energik</option>
                <option value="storytelling">Bercerita & Emosional</option>
                <option value="urgent">Mendesak & Persuasif</option>
                <option value="friendly">Ramah & Percakapan</option>
              </select>
            </div>

            <FormInput
              label="Harga (opsional)"
              name="price"
              placeholder="misal: $49/bln atau $199 sekali bayar"
              disabled={isLoading}
            />
          </div>

          {selectedTemplate?.id === 'custom' && (
            <div className="w-full animate-fade-in">
              <label
                htmlFor="customTheme"
                className="block text-sm font-medium text-[#0e1311]/70 mb-1"
              >
                Palet Tema Desain (AI Kustom)
              </label>
              <select
                id="customTheme"
                value={customTheme}
                onChange={(e) => setCustomTheme(e.target.value as any)}
                disabled={isLoading}
                className="flex h-10 w-full rounded-md border border-[#C0E1D2] bg-white px-3 py-2 text-sm text-[#0e1311] focus:outline-none focus:ring-2 focus:ring-[#7DA78C] focus:border-[#7DA78C] disabled:opacity-50 font-medium"
              >
                <option value="sage-green">🌿 Putih & Hijau Sage</option>
                <option value="sunset-orange">🌅 Gelap & Oranye Matahari Terbenam</option>
                <option value="ocean-blue">🌊 Biru Laut & Teal</option>
                <option value="midnight-purple">🔮 Ungu Tengah Malam & Pink Neon</option>
                <option value="dark-minimal">🖤 Gelap Minimalis Monokrom</option>
                <option value="random">🎲 Kejutkan Saya (Warna Acak)</option>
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
              <Loader2 className="h-3 w-3 animate-spin" /> Mengunggah gambar...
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
              className="w-full sm:w-auto sm:px-8"
            >
              {isLoading ? 'Sedang Membuat...' : 'Buat Halaman Penjualan'}
            </Button>
          </div>
        </form>
      </div>

      {/* Generated Preview */}
      {(completion || isLoading) && (
        <div className="bg-white shadow-lg rounded-xl border border-[#C0E1D2] overflow-hidden mx-2 sm:mx-0">
          <div className="bg-[#E5EEE4] border-b border-[#C0E1D2] px-3 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-base sm:text-lg font-semibold text-[#0e1311] flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#7DA78C]" />
              3. Pratinjau Hasil AI
              {isLoading && (
                <Loader2 className="ml-2 h-4 w-4 animate-spin text-[#7DA78C]" />
              )}
            </h2>
            {!isLoading && completion && (
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowFullScreen(true)} className="bg-white text-[#505050] flex-1 sm:flex-none">
                  🌐 Pratinjau Langsung
                </Button>
                <Button variant="outline" size="sm" onClick={() => setShowRaw(!showRaw)} className="bg-white text-[#505050] flex-1 sm:flex-none">
                  {showRaw ? 'Sembunyikan Kode' : 'Lihat Kode'}
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  isLoading={isSaving}
                  className="gap-2 w-full sm:w-auto"
                >
                  <Save className="h-4 w-4" /> Simpan & Pratinjau
                </Button>
              </div>
            )}
          </div>
          <div className="p-2 sm:p-8 bg-gray-50/50">
            {completion || isLoading ? (
              showRaw ? (
                <pre className="p-4 bg-[#0e1311] text-green-400 overflow-auto h-[500px] sm:h-[800px] text-[10px] sm:text-xs font-mono rounded-xl border border-[#C0E1D2]">
                  {completion}
                </pre>
              ) : (
                <div className="relative h-[70vh] sm:h-[85vh] overflow-y-auto rounded-xl border border-white/10 shadow-inner bg-white">
                  <SalesPagePreview
                    parsed={parsed || undefined}
                    isGenerating={isLoading}
                    templateId={selectedTemplate?.componentId}
                    overrides={selectedTemplate?.id === 'custom' && parsed?.json ? {
                      navbar: (parsed.json as any).navbarCode,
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
                Menginisialisasi pembuatan AI...
              </div>
            )}
          </div>
        </div>
      )}


      {/* Full Screen Live Preview Modal */}
      {showFullScreen && (
        <div className="fixed inset-0 z-9999 bg-black flex flex-col">
          <div className="bg-[#0e1311] px-6 py-3 flex items-center justify-between border-b border-white/10">
            <div className="text-white font-medium text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#7DA78C]" /> Mode Pratinjau Langsung
            </div>
            <Button size="sm" variant="outline" onClick={() => setShowFullScreen(false)} className="text-white hover:bg-white/10 border-white/20">
              ✕ Tutup Pratinjau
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
