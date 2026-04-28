'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  return (
    <section className="w-full bg-black/80 backdrop-blur-xl px-4 sm:px-6 md:px-12 py-16 lg:py-24 border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">{data.features?.[0]?.title || 'The Vision'}</h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">{data.description}</p>
          {data.benefits?.map((b, i) => (
            <p key={i} className="text-gray-400 text-base sm:text-lg leading-relaxed">• {b}</p>
          ))}
          <button className="rounded-full liquid-glass px-8 py-3 text-white font-medium hover:opacity-80 transition-opacity mt-4 inline-block">{data.cta}</button>
        </div>
      </div>
    </section>
  );
}
