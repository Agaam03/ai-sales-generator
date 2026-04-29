'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface Props { data: StructuredSalesData; }

export default function Section({ data }: Props) {
  return (
    <section className="relative bg-[#0d1117] text-white py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features & Benefits</h2>
        
        {data.features && data.features.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.features.map((feat, i) => (
              <div key={i} className="p-6 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-purple-500/50 transition-colors duration-300">
                <h3 className="text-xl font-semibold mb-3 text-purple-300">{feat.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
