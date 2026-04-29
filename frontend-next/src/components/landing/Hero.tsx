import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Hero = () => {
  return (
    <header className="max-w-[1440px] mx-auto px-6 pt-16 pb-24 md:pt-24 lg:pt-32 flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Text */}
        <div className="max-w-2xl">
          <h1 className="font-display text-5xl md:text-6xl lg:text-[72px] leading-[1.05] font-bold text-[var(--text-primary)] tracking-tight mb-6">
            Ubah Prospek Menjadi <span className="text-[var(--sage-accent)]">Profit</span> <br />
            <span className="text-cinematic-italic text-6xl md:text-7xl lg:text-[78px] tracking-normal font-normal">dengan Sales AI.</span>
          </h1>
          <p className="text-lg text-[var(--text-secondary)] mb-10 leading-relaxed max-w-xl">
            Kami mengubah cold outreach Anda menjadi mesin konversi tinggi. Dari pencarian prospek hingga personalisasi email, AI kami membangun pipeline pertumbuhan Anda.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-[var(--sage-medium)]/40 text-[var(--text-primary)] px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[var(--sage-medium)]/70 transition-colors">
              Mulai Gratis
            </button>
            <button className="bg-[var(--foreground)] text-[var(--background)] px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[var(--text-secondary)] transition-colors flex items-center gap-2 group">
              Eksplorasi Layanan
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Logos */}
          <div className="mt-16 flex items-center gap-8 opacity-60 grayscale font-display">
            <div className="flex items-center gap-2 font-semibold"><span className="text-xl">∞</span> OpenAI</div>
            <div className="flex items-center gap-2 font-semibold">Anthropic</div>
            <div className="flex items-center gap-2 font-semibold">HubSpot</div>
            <div className="flex items-center gap-2 font-semibold">Salesforce</div>
          </div>
        </div>

        {/* Right Bento Grid */}
        <div className="grid grid-cols-2 gap-4 max-w-[590px] w-full mx-auto lg:mx-0 lg:ml-auto">
          {/* Top Left */}
          <div className="bg-white rounded-xl p-6 hidden md:block overflow-hidden relative aspect-[800/591] transition-all duration-500 ease-out shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.01] cursor-pointer">
            <img src="https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif" alt="Pipeline Status" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          {/* Top Right (Dark) */}
          <div className="bg-[var(--foreground)] text-[var(--background)] rounded-xl p-6 flex flex-col justify-end row-span-2 bg-grid-pattern relative overflow-hidden transition-all duration-500 ease-out shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.01] cursor-pointer">
            <img src="https://motionsites.ai/assets/landing-rivr-defi-preview-BPVSgEtB.gif" alt="Automated Outreach" className="absolute inset-0 w-full h-full object-cover object-top" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--sage-accent)]/20 rounded-full blur-3xl"></div>
          </div>
          {/* Bottom Left (Blue) */}
          <div className="bg-[var(--sage-accent)] text-[var(--foreground)] rounded-xl p-6 flex flex-col justify-end overflow-hidden relative aspect-[800/591] transition-all duration-500 ease-out shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.01] cursor-pointer">
            <img src="https://motionsites.ai/assets/hero-shamoni-preview-DfbPWZl9.gif" alt="Speak their language" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-[var(--background)]/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </header>
  );
};
