'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {data.heroImage ? (
        <img className="absolute inset-0 w-full h-full object-cover z-0 animate-fade-in" src={data.heroImage} alt="Hero Background" />
      ) : (
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" />
      )}

      <div className="relative z-10 w-full h-screen px-6 md:px-12 lg:px-16 flex flex-col justify-end pb-12 lg:pb-16 pointer-events-none">
        <div className="lg:grid lg:grid-cols-2 lg:items-end gap-12 w-full">
          <div className="pointer-events-auto flex flex-col">
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4" style={{ letterSpacing: '-0.04em' }}>{data.headline}</h1>
            <p className="text-base md:text-lg text-gray-300 max-w-xl mb-5">{data.subHeadline}</p>
            <div className="flex flex-wrap gap-4">
              <button className="hidden md:block bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">{data.cta}</button>
              <button className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-colors duration-300">Explore Now</button>
            </div>
          </div>
          <div className="pointer-events-auto hidden lg:flex justify-end mt-12 lg:mt-0">
            <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl whitespace-nowrap">
              <span className="text-lg md:text-xl lg:text-2xl font-light">{data.benefits?.slice(0, 3).join('. ') || 'Investing. Building. Advisory.'}.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

