'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="h-screen p-4 md:p-6 w-full relative">
      <div className="w-full h-full relative rounded-4xl overflow-hidden bg-white">
        {data.heroImage ? (
          <img className="absolute inset-0 w-full h-full object-cover animate-fade-in" src={data.heroImage} alt="Hero Background" />
        ) : (
          <video src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-linear-to-b from-white/30 via-transparent to-white/60 pointer-events-none" />
        <nav className="absolute top-0 left-1/2 -translate-x-1/2 bg-white rounded-b-3xl px-6 py-2 md:px-8 z-10 hidden md:flex items-center gap-12">
          {(data.navLinks || []).map((item, i) => (
            <a key={i} href="#" className="text-xs md:text-sm text-[rgba(0,0,0,0.8)] hover:text-black">{item}</a>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
          <h1 className="text-[18vw] md:text-[14vw] font-medium leading-[0.85] tracking-[-0.07em]">{data.brandName}</h1>
          <div className="mt-4 max-w-md">
            <p className="text-[rgba(0,0,0,0.7)] text-sm mb-8">{data.subHeadline}</p>
            <button className="inline-flex items-center gap-2 bg-[#DEDBC8] text-black font-medium rounded-full pl-6 pr-1.5 py-1.5">
              {data.cta}
              <div className="bg-black rounded-full w-9 h-9 flex items-center justify-center ml-1"><ArrowRight className="w-4 h-4 text-[#E1E0CC]" /></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}