'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-60 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center">
          <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-8 right-8 text-white p-2"><X size={32} /></button>
          <div className="flex flex-col items-center gap-8 text-2xl font-light">
            {(data.navLinks || []).map((link, i) => (
              <a key={i} href="#" className="hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>{link}</a>
            ))}
          </div>
        </div>
      )}

      <section className="relative h-screen w-full overflow-hidden">
        {data.heroImage ? (
          <img className="absolute inset-0 w-full h-full object-cover z-0 animate-fade-in" src={data.heroImage} alt="Hero Background" />
        ) : (
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" />
        )}
        <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-12 lg:px-16 pt-6">
          <div className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
            <div className="text-2xl font-semibold tracking-tight">{data.brandName?.toUpperCase()}</div>
            <div className="hidden md:flex items-center gap-8 text-sm">
              {(data.navLinks || []).map((link, i) => (
                <a key={i} href="#" className="hover:text-gray-300 transition-colors">{link}</a>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <button className="hidden md:block bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">{data.cta}</button>
              <button className="md:hidden text-white p-1" onClick={() => setIsMobileMenuOpen(true)}><Menu size={24} /></button>
            </div>
          </div>
        </nav>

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
    </>
  );
}
