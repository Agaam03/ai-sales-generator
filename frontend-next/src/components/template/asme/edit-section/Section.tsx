'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  return (
    <>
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
            <div className="aspect-video rounded-3xl overflow-hidden relative">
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
    </>
  );
}