'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col bg-black">
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4" />
      <div className="relative z-10 px-6 md:px-16 pt-24 pb-10 flex flex-col min-h-screen">
        <header className="mb-auto">
          <div className="text-sm text-white/80 mb-6">// Features</div>
          <h2 className="italic text-white text-5xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]" style={{ fontFamily: "'Instrument Serif', serif" }}>
            {data.features?.[0]?.title || 'Production'}<br/>evolved
          </h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {(data.features || []).slice(0, 3).map((feat, i) => (
            <div key={i} className="liquid-glass rounded-[1.25rem] p-6 min-h-[300px] flex flex-col">
              <div className="flex-1"></div>
              <h3 className="italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none" style={{ fontFamily: "'Instrument Serif', serif" }}>{feat.title}</h3>
              <p className="mt-3 text-sm text-white/90 font-light leading-snug max-w-[32ch]">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
