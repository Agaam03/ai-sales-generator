'use client';

import React, { useState } from 'react';
import { Globe, ArrowRight, Share2, Link2, Menu, X } from 'lucide-react';
import type { StructuredSalesData } from '../../../types';

interface Props { data: StructuredSalesData; }

export default function AsmeTemplate({ data }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-full bg-black overflow-x-hidden font-sans text-white">
      <div className="min-h-[768px] h-screen w-full relative flex flex-col">
        <video src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4" className="absolute inset-0 w-full h-full object-cover translate-y-[17%] opacity-60 pointer-events-none" muted playsInline autoPlay loop />

        <nav className="relative z-20 px-4 py-4 md:px-6 md:py-6 w-full">
          <div className="no-glass-on-mobile liquid-glass rounded-full px-2 py-2 md:px-6 md:py-3 flex items-center justify-between max-w-5xl mx-auto">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 font-semibold text-lg">
                <Globe className="text-white" size={24} />
                <span>{data.brandName}</span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                {(data.navLinks || []).slice(0, 3).map((link, i) => (
                  <a key={i} href="#" className="text-white/80 hover:text-white transition-colors text-sm font-medium">{link}</a>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4">
                <button className="text-white text-sm font-medium">Sign Up</button>
                <button className="liquid-glass rounded-full px-6 py-2 text-sm font-medium">Login</button>
              </div>
              <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </nav>

        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-6 text-center translate-y-[-5%] md:translate-y-[-10%]">
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white mb-6 md:mb-8 tracking-tight leading-[1.1]" style={{ fontFamily: "'Instrument Serif', serif" }}>
            {data.headline}
          </h1>
          <div className="max-w-xl w-full space-y-6">
            <p className="text-white/70 text-sm leading-relaxed px-4 md:px-12">{data.subHeadline}</p>
            <button className="no-glass-on-mobile border border-white/20 md:border-none liquid-glass rounded-full px-8 md:px-10 py-3 text-white text-sm font-medium hover:bg-white/10 transition-colors">
              {data.cta}
            </button>
          </div>
        </main>
      </div>

      {/* Content Section */}
      <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl mb-6 tracking-tight leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
              {data.features?.[0]?.title || 'Elegance in every interaction.'}
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">{data.description}</p>
            <ul className="space-y-4">
              {(data.benefits || []).slice(0, 3).map((benefit, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-white/90 text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop" alt="Abstract" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 w-full relative z-10 border-t border-white/5 bg-linear-to-b from-transparent to-white/2">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl mb-6 tracking-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>{data.pricing?.plan ? `Get ${data.pricing.plan}` : 'Ready to dive in?'}</h2>
          <p className="text-white/70 tracking-wide text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            {data.pricing?.price ? `Starting at ${data.pricing.price}. ` : ''}{data.description}
          </p>
          <button className="liquid-glass rounded-full px-12 py-4 text-white text-base md:text-lg font-medium hover:bg-white/10 transition-colors border border-white/20">
            {data.cta}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-16 pb-12 px-6 border-t border-white/10 relative z-10 w-full bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 font-semibold text-xl opacity-90">
            <Globe className="text-white" size={24} />
            <span>{data.brandName}</span>
          </div>
          <div className="flex justify-center gap-6">
            <button aria-label="Share" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white transition-all border border-white/10"><Share2 size={20} /></button>
            <button aria-label="Link" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white transition-all border border-white/10"><Link2 size={20} /></button>
            <button aria-label="Globe" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white transition-all border border-white/10"><Globe size={20} /></button>
          </div>
          <div className="text-white/50 text-sm">© {new Date().getFullYear()} {data.brandName}. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
