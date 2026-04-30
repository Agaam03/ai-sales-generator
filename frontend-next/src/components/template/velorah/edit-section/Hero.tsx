'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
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

      {/* Hero Section */}

      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-24 h-screen">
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
