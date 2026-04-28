'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  return (
    <>
      {/* Features */}
      <section className="bg-black py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center mb-24">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs text-white mb-4">Capabilities</div>
          <h2 className="text-4xl md:text-6xl italic text-white tracking-tight leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>Pro features. Zero complexity.</h2>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(data.features || []).map((f, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-6 flex flex-col items-start hover:scale-[1.02] transition-transform">
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center mb-6 text-white">✦</div>
              <h3 className="text-white font-medium text-lg mb-2">{f.title}</h3>
              <p className="text-white/60 font-light text-sm">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-black py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs text-white mb-4">What They Say</div>
          <h2 className="text-4xl md:text-6xl italic text-white tracking-tight leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>Don&apos;t take our word for it.</h2>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(data.socialProof || []).map((t, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform">
              <p className="text-white/80 font-light text-sm italic mb-8">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <p className="text-white font-medium text-sm">{t.author}</p>
                <p className="text-white/50 font-light text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}