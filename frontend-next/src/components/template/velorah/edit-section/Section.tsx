'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  return (
    <section className="relative z-20 bg-black/90 backdrop-blur-3xl px-6 md:px-24 py-24 md:py-32 border-t border-white/5 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 tracking-tight leading-[1.1]" style={{ fontFamily: "'Instrument Serif', serif" }}>
              {data.features?.[0]?.title || 'The Art of Subtraction'}
            </h2>
            <p className="text-white/60 leading-relaxed text-lg md:text-xl mb-10 max-w-lg">
              {data.description}
            </p>
            <button className="flex items-center gap-3 text-white hover:text-white/60 transition-colors group font-medium tracking-wide">
              Learn more <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="aspect-video relative overflow-hidden group rounded-md">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" alt="Feature" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {(data.benefits || []).slice(0, 3).map((benefit, i) => (
            <div key={i} className="p-8 md:p-10 border border-white/8 rounded-3xl bg-white/2 hover:bg-white/4 transition-colors relative overflow-hidden group">
              <div className="absolute -inset-px bg-linear-to-b from-white/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <h3 className="text-3xl mb-4 relative z-10" style={{ fontFamily: "'Instrument Serif', serif" }}>
                {data.features?.[i]?.title || benefit}
              </h3>
              <p className="text-white/60 leading-relaxed text-base relative z-10">
                {data.features?.[i]?.description || benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
