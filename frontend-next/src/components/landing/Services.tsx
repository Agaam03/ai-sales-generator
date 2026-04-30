'use client';

import React, { useState } from 'react';
import { Check, X, ArrowUpRight } from 'lucide-react';

const tabData = {
  'Instant Gen': {
    theme: 'bg-(--foreground) text-(--sage-light)',
    title: 'Generasi\nInstan',
    subtitle: 'Ubah deskripsi produk menjadi landing page lengkap.',
    target: 'SaaS, Solopreneur, dan Marketer yang butuh kecepatan.',
    detailTitle: 'AI Sales Page Generation',
    detailDesc: 'Gunakan kekuatan Llama 3.3 untuk membuat Headline, Benefit, dan CTA yang persuasif. Cukup masukkan detail produk, dan AI kami akan menyusun struktur landing page yang menjual.',
    features: [
      'Headline & Sub-headline Persuasif',
      'Feature Breakdown Otomatis',
      'Social Proof Placeholder',
      'Optimasi Struktur Konversi',
      'Copywriting Berbasis Psikologi Sales'
    ],
    limitations: [
      'Membutuhkan deskripsi produk awal',
      'Batas token bergantung pada provider AI'
    ],
    tags: ['Powered by Groq', 'Llama 3.3 70B', 'High Performance'],
    price: 'Free',
    priceUnit: '/ 3 pages',
    monthlyPrice: '$0',
    monthlyUnit: '/ bln',
    time: '3 Detik Proses'
  },
  'Multi-Template': {
    theme: 'bg-(--sage-accent) text-white',
    title: 'Desain\nPremium',
    subtitle: 'Pilih dari berbagai template desain kelas dunia.',
    target: 'Brand yang ingin tampil profesional dan estetik.',
    detailTitle: 'Multiple Design Templates',
    detailDesc: 'Kami menyediakan berbagai gaya desain, mulai dari Glassmorphism yang modern hingga Minimalist yang bersih. Semua template responsif dan siap pakai.',
    features: [
      '7+ Template Desain Eksklusif',
      'Layout Mobile-Responsive',
      'Tema Warna Customizable',
      'Tipografi Modern & Terkurasi',
      'Animasi Smooth & Cinematic'
    ],
    limitations: [
      'Custom CSS terbatas pada editor',
      'Aset gambar harus disediakan user'
    ],
    tags: ['Glassmorphism', 'Minimalist', 'Premium UI'],
    price: '$19',
    priceUnit: '/ setup',
    monthlyPrice: '$19',
    monthlyUnit: '/ bln',
    time: 'Instant Switch'
  },
  'Section Edit': {
    theme: 'bg-(--sage-medium) text-(--foreground)',
    title: 'Edit\nCerdas',
    subtitle: 'Regenerasi bagian tertentu tanpa mengubah seluruh halaman.',
    target: 'Marketer yang ingin melakukan A/B testing copy dengan cepat.',
    detailTitle: 'Section-by-Section Regeneration',
    detailDesc: 'Tidak suka dengan headline-nya? Klik satu tombol untuk meminta AI menulis ulang bagian tersebut saja, menjaga bagian lain tetap utuh.',
    features: [
      'Regenerasi Headline & CTA',
      'Penyempurnaan Benefit List',
      'Iterasi Copy Tanpa Batas',
      'Kontrol Penuh Per Section',
      'History Perubahan Section'
    ],
    limitations: [
      'Membutuhkan koneksi internet aktif',
      'Regenerasi memakan kuota token'
    ],
    tags: ['Granular Edit', 'AI Refinement', 'Fast Iteration'],
    price: '$29',
    priceUnit: '/ setup',
    monthlyPrice: '$29',
    monthlyUnit: '/ bln',
    time: 'Real-time Edit'
  },
  'Export & Live': {
    theme: 'bg-[#FFFDF5] text-(--foreground) border border-(--sage-medium)/30',
    title: 'Export\n& Live',
    subtitle: 'Gunakan landing page Anda di mana saja.',
    target: 'Developer dan Business Owner yang ingin hosting mandiri.',
    detailTitle: 'Live Preview & HTML Export',
    detailDesc: 'Lihat hasil secara langsung dengan Live Preview, lalu ekspor halaman Anda sebagai file HTML mandiri yang siap di-upload ke server Anda.',
    features: [
      'Export Standalone HTML',
      'Live Preview Interaktif',
      'Optimasi SEO On-Page',
      'Clean Code Output',
      'Integrasi Firebase Hosting'
    ],
    limitations: [
      'Form handling eksternal',
      'Export tidak termasuk backend'
    ],
    tags: ['HTML Export', 'SEO Ready', 'No-Code'],
    price: '$49',
    priceUnit: '/ setup',
    monthlyPrice: '$49',
    monthlyUnit: '/ bln',
    time: 'One-Click Export'
  }
};

type TabKey = keyof typeof tabData;

export const Services = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('Instant Gen');
  const currentTab = tabData[activeTab];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-widest text-(--text-secondary) uppercase mb-3">KEAHLIAN KAMI</p>
          <h2 className="text-4xl md:text-5xl font-semibold mb-4 tracking-tight text-(--text-primary)">layanan <span className="text-cinematic-italic font-normal lowercase">ai sales</span></h2>
          <p className="text-(--text-secondary) text-sm max-w-2xl mx-auto">
            Pilih paket yang sesuai kebutuhan pertumbuhan bisnis Anda. Semua paket termasuk setup sistem, integrasi CRM, dan optimasi prompt.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {Object.keys(tabData).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as TabKey)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium border transition-all ${activeTab === tab
                ? 'border-(--sage-accent) text-(--text-primary) bg-(--sage-medium)/20 shadow-sm'
                : 'border-transparent text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--sage-light)/50'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Detailed Pricing Card */}
        <div className="bg-white rounded-xl  shadow-xl shadow-(--sage-medium)/20 border border-(--sage-medium)/30 w-full mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8">
            {/* Left Side: Image/Preview */}
            <div className={`${currentTab.theme} rounded-xl p-10 relative overflow-hidden h-[450px] lg:h-auto flex flex-col justify-between transition-colors duration-500`}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
              <div className="relative z-10 flex justify-between items-start">
                <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-medium border border-white/10 flex items-center gap-2">
                  <ClockIcon /> {currentTab.time}
                </div>
              </div>
              <div className="relative z-10">
                <h3 className="font-display text-4xl font-semibold mb-3 whitespace-pre-line leading-tight">{currentTab.title}</h3>
                <p className="opacity-80 text-sm max-w-xs">{currentTab.subtitle}</p>
              </div>

              {/* Target Client overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 z-10 hidden md:block">
                <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-1 flex items-center gap-2">
                  <TargetIcon /> TARGET KLIEN
                </p>
                <p className="text-sm opacity-90">{currentTab.target}</p>
              </div>
            </div>

            {/* Right Side: Content */}
            <div className="p-4 lg:p-10 flex flex-col">
              <p className="text-xs font-bold tracking-widest text-(--text-secondary) uppercase mb-2">DETAIL LAYANAN</p>
              <h3 className="text-2xl font-semibold mb-2 text-(--text-primary) font-display">{currentTab.detailTitle}</h3>
              <p className="text-(--text-secondary) text-sm mb-8 leading-relaxed">{currentTab.detailDesc}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Column 1 */}
                <div className="bg-(--sage-light)/50 rounded-xl p-5 border border-(--sage-medium)/30">
                  <h4 className="text-xs font-bold tracking-wider text-(--text-secondary) uppercase mb-4 flex items-center gap-2">
                    <CpuIcon /> FITUR UTAMA
                  </h4>
                  <ul className="space-y-3 text-sm text-(--text-secondary)">
                    {currentTab.features.map((feature, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2 */}
                <div className="bg-red-50/50 rounded-xl p-5 border border-red-100/50">
                  <h4 className="text-xs font-bold tracking-wider text-(--text-secondary) uppercase mb-4 flex items-center gap-2">
                    <SettingsIcon /> BATASAN
                  </h4>
                  <ul className="space-y-3 text-sm text-(--text-secondary)">
                    {currentTab.limitations.map((limit, idx) => (
                      <li key={idx} className="flex gap-2 items-start opacity-70">
                        <X className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                        <span>{limit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {currentTab.tags.map((tag, idx) => (
                    <span key={idx} className="flex items-center gap-1.5 px-3 py-1 bg-(--sage-medium)/30 rounded text-xs font-medium text-(--text-primary)">
                      <Check className="w-3 h-3" /> {tag}
                    </span>
                  ))}
                </div>

                <div className="bg-[#FFFDF5] border border-amber-100 rounded-xl p-4 flex items-center justify-between mt-6 md:hidden">
                  <div>
                    <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-1">DARI</p>
                    <p className="font-display text-lg font-bold text-(--text-primary)">{currentTab.price} <span className="font-sans text-xs font-normal text-(--text-secondary)">{currentTab.priceUnit}</span></p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-amber-700">
                    <ClockIcon /> {currentTab.time}
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button className="flex-1 bg-(--sage-medium)/30 text-(--text-primary) py-3.5 rounded-xl text-sm font-semibold hover:bg-(--sage-medium)/50 transition-colors hidden md:block">
                    Unduh Proposal
                  </button>
                  <button className="flex-1 bg-(--foreground) text-(--background) py-3.5 rounded-xl text-sm font-semibold hover:bg-(--text-secondary) transition-colors">
                    Pesan Ini
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:flex bg-(--sage-light)/50 border-t border-(--sage-medium)/30 rounded-b-xl px-8 py-4 items-center justify-between mt-2">
            <div>
              <p className="text-[10px] font-bold text-(--sage-accent) uppercase tracking-wider mb-0.5">DARI</p>
              <p className="font-display text-xl font-bold text-(--text-primary)">{currentTab.monthlyPrice} <span className="font-sans text-sm font-normal text-(--text-secondary)">{currentTab.monthlyUnit}</span></p>
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-(--sage-accent)">
              <ClockIcon /> {currentTab.time}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Small icon components
function ClockIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>;
}
function TargetIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;
}
function CpuIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2" /><rect width="6" height="6" x="9" y="9" rx="1" /><path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 15h2" /><path d="M2 9h2" /><path d="M20 15h2" /><path d="M20 9h2" /><path d="M9 2v2" /><path d="M9 20v2" /></svg>;
}
function SettingsIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>;
}
