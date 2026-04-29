'use client';

import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-[768px] h-screen w-full relative flex flex-col">
      {data.heroImage ? (
        <img className="absolute inset-0 w-full h-full object-cover z-0 animate-fade-in opacity-60" src={data.heroImage} alt="Hero Background" />
      ) : (
        <video src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4" className="absolute inset-0 w-full h-full object-cover translate-y-[17%] opacity-60 pointer-events-none" muted playsInline autoPlay loop />
      )}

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
  );
}
