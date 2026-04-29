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
      {/* Background Video */}
      <div className="fixed inset-0 w-full h-screen z-0">
        {data.heroImage ? (
          <img className="absolute inset-0 w-full h-full object-cover animate-fade-in" src={data.heroImage} alt="Hero Background" />
        ) : (
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
          </video>
        )}
        <div className="cinematic-bg"></div>
      </div>

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 flex flex-row items-center justify-between px-6 py-6 md:px-12 md:py-8 w-full max-w-7xl mx-auto">
        <div className="text-3xl tracking-tight text-white font-(--font-heading)">
          {data.brandName}<sup className="text-xs ml-0.5">®</sup>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {(data.navLinks || []).map((link, i) => (
            <a key={i} href="#" className={`text-sm transition-colors ${i === 0 ? 'text-white' : 'text-white/50 hover:text-white'}`}>{link}</a>
          ))}
        </nav>
        <button className="hidden md:block liquid-glass rounded-full px-6 py-2 text-sm font-medium hover:scale-[1.03] transition-transform">
          {data.cta}
        </button>
        <button className="md:hidden text-white p-2 -mr-2 relative z-50" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className={`absolute top-0 left-0 w-full bg-black/95 backdrop-blur-xl flex flex-col items-center pt-24 pb-12 gap-8 md:hidden transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'}`}>
          {(data.navLinks || []).map((link, i) => (
            <a key={i} href="#" className="text-lg text-white/60 hover:text-white transition-colors">{link}</a>
          ))}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-24 h-screen pt-20">
        <h1 className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-[-0.04em] max-w-4xl font-normal mb-6 md:mb-8" style={{ fontFamily: "'Instrument Serif', serif" }}>
          {data.headline}
        </h1>
        <p className="animate-fade-rise-delay text-white/60 text-base sm:text-lg max-w-xl leading-relaxed opacity-0">
          {data.subHeadline}
        </p>
        <div className="animate-fade-rise-delay-2 mt-10 md:mt-12 opacity-0">
          <button className="liquid-glass rounded-full px-10 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-medium hover:scale-[1.03] cursor-pointer transition-transform">
            {data.cta}
          </button>
        </div>
      </section>
    </>
  );
}
