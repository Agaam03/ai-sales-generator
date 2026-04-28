'use client';

import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { StructuredSalesData } from '../../../types';

interface Props { data: StructuredSalesData; }

export default function PrismaTemplate({ data }: Props) {
  return (
    <main className="w-full bg-black min-h-screen text-[#E1E0CC] overflow-x-hidden" style={{ fontFamily: "'Almarai', sans-serif" }}>
      <section className="h-screen p-4 md:p-6 w-full relative">
        <div className="w-full h-full relative rounded-4xl overflow-hidden bg-[#101010]">
          <video src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />
          <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
          <nav className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-3xl px-6 py-2 md:px-8 z-10 hidden md:flex items-center gap-12">
            {(data.navLinks || []).map((item, i) => (
              <a key={i} href="#" className="text-xs md:text-sm text-[rgba(225,224,204,0.8)] hover:text-[#E1E0CC]">{item}</a>
            ))}
          </nav>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
            <h1 className="text-[18vw] md:text-[14vw] font-medium leading-[0.85] tracking-[-0.07em]">{data.brandName}</h1>
            <div className="mt-4 max-w-md">
              <p className="text-[rgba(222,219,200,0.7)] text-sm mb-8">{data.subHeadline}</p>
              <button className="inline-flex items-center gap-2 bg-[#DEDBC8] text-black font-medium rounded-full pl-6 pr-1.5 py-1.5">
                {data.cta}
                <div className="bg-black rounded-full w-9 h-9 flex items-center justify-center ml-1"><ArrowRight className="w-4 h-4 text-[#E1E0CC]" /></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-4 py-24 flex justify-center">
        <div className="bg-[#101010] p-8 md:p-16 lg:p-24 rounded-[2.5rem] max-w-6xl w-full text-center">
          <div className="text-[10px] tracking-widest uppercase mb-16">About</div>
          <h2 className="text-3xl md:text-6xl max-w-5xl mx-auto leading-[0.95] mb-20">{data.headline}</h2>
          <p className="max-w-2xl mx-auto text-sm md:text-base leading-relaxed">{data.description}</p>
        </div>
      </section>

      <section className="bg-black py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(data.features || []).slice(0, 3).map((feat, i) => (
              <div key={i} className="bg-[#212121] rounded-3xl p-6 md:p-8 min-h-[300px] flex flex-col">
                <div className="flex justify-between mb-12">
                  <Check className="w-5 h-5 text-[#DEDBC8]" />
                  <span className="text-gray-500 font-mono text-sm">({String(i+1).padStart(2,'0')})</span>
                </div>
                <h3 className="text-xl font-medium mb-4">{feat.title}</h3>
                <p className="text-gray-400 text-sm mb-auto">{feat.description}</p>
                <div className="mt-8 pt-6 border-t border-white/5">
                  <a href="#" className="inline-flex items-center gap-2 text-sm hover:text-white">Learn more <ArrowRight className="w-4 h-4 -rotate-45" /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black py-12 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <h2 className="text-2xl font-bold">{data.brandName}</h2>
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} {data.brandName}. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
