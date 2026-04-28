'use client';

import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  return (
    <>
      <section className="bg-white px-4 py-24 flex justify-center">
        <div className="bg-[#f7f7f7] p-8 md:p-16 lg:p-24 rounded-[2.5rem] max-w-6xl w-full text-center">
          <div className="text-[10px] tracking-widest uppercase mb-16">About</div>
          <h2 className="text-3xl md:text-6xl max-w-5xl mx-auto leading-[0.95] mb-20">{data.headline}</h2>
          <p className="max-w-2xl mx-auto text-sm md:text-base leading-relaxed">{data.description}</p>
        </div>
      </section>

      <section className="bg-white py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(data.features || []).slice(0, 3).map((feat, i) => (
              <div key={i} className="bg-[#ffffff] rounded-3xl p-6 md:p-8 min-h-[300px] flex flex-col">
                <div className="flex justify-between mb-12">
                  <Check className="w-5 h-5 text-[#DEDBC8]" />
                  <span className="text-gray-500 font-mono text-sm">({String(i+1).padStart(2,'0')})</span>
                </div>
                <h3 className="text-xl font-medium mb-4">{feat.title}</h3>
                <p className="text-gray-400 text-sm mb-auto">{feat.description}</p>
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <a href="#" className="inline-flex items-center gap-2 text-sm hover:text-gray-900">Learn more <ArrowRight className="w-4 h-4 -rotate-45" /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}