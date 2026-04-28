'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  return (
    <section className="relative z-10 w-full bg-neutral-950 py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-light mb-12 tracking-tight">{data.features?.[0]?.title ? 'Our Features' : 'Our Focus'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(data.features || []).slice(0, 3).map((feat, i) => (
            <div key={i} className="p-8 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
              <h3 className="text-xl font-medium mb-4 tracking-tight">{feat.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
