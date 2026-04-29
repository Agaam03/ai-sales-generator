'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface Props { data: StructuredSalesData; }

export default function Hero({ data }: Props) {
  return (
    <header className="relative bg-[#0d1117] text-white py-24 px-6 md:px-12 text-center flex flex-col items-center justify-center min-h-[60vh]">
      {data.heroImage ? (
        <img className="absolute inset-0 w-full h-full object-cover z-0 animate-fade-in opacity-40" src={data.heroImage} alt="Hero Background" />
      ) : (
        <div className="absolute inset-0 bg-linear-to-r from-purple-900/30 via-slate-900 to-indigo-900/30 opacity-70 z-0 pointer-events-none" />
      )}
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4">{data.brandName}</div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 bg-clip-text text-transparent bg-linear-to-r from-white via-gray-200 to-purple-200">{data.headline}</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">{data.subHeadline}</p>
        {data.cta && (
          <button className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl shadow-lg shadow-purple-600/30 transition-all duration-200 hover:scale-[1.02]">
            {data.cta}
          </button>
        )}
      </div>
    </header>
  );
}
