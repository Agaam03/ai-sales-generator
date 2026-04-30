'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <div className="min-h-[768px] h-screen w-full relative flex flex-col">
      {data.heroImage ? (
        <img className="absolute inset-0 w-full h-full object-cover z-0 animate-fade-in opacity-80" src={data.heroImage} alt="Hero Background" />
      ) : (
        <video src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4" className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none" muted playsInline autoPlay loop />
      )}


      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-6 text-center">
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
