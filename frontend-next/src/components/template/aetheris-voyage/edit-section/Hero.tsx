'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-6 left-0 right-0 px-6 lg:px-16 z-50 flex justify-between items-center">
        <div className="w-12 h-12 liquid-glass rounded-full flex items-center justify-center">
          <span className="italic text-3xl lowercase leading-none mt-1" style={{ fontFamily: "'Instrument Serif', serif" }}>{data.brandName?.[0]?.toLowerCase() || 'a'}</span>
        </div>
        <div className="hidden lg:flex items-center p-1.5 liquid-glass rounded-full">
          {(data.navLinks || []).map((link, i) => (
            <a key={i} href="#" className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors">{link}</a>
          ))}
          <button className="bg-white text-black px-4 py-2 text-sm font-medium rounded-full ml-2">{data.cta}</button>
        </div>
        <div className="hidden lg:block w-12 h-12 invisible"></div>
      </nav>

      {/* Hero */}
      <section className="relative w-full h-dvh min-h-[700px] overflow-hidden flex flex-col items-center bg-black">
        {data.heroImage ? (
          <img className="absolute inset-0 w-full h-full object-cover z-0 animate-fade-in" src={data.heroImage} alt="Hero Background" />
        ) : (
          <video autoPlay loop muted playsInline className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0" style={{ width: '120%', height: '120%' }} src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4" />
        )}
        <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center pt-24 pb-32 px-4 text-center">
          <div className="liquid-glass rounded-full flex items-center p-1 pr-4 mb-6 gap-2">
            <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full">New</span>
            <span className="text-sm text-white/90">{data.subHeadline}</span>
          </div>
          <h1 className="text-[2.75rem] md:text-7xl lg:text-[5.5rem] italic text-white leading-none md:leading-[0.8] max-w-2xl tracking-tight md:tracking-[-4px]" style={{ fontFamily: "'Instrument Serif', serif" }}>
            {data.headline}
          </h1>
          <p className="mt-4 text-sm md:text-base text-white/90 max-w-2xl font-light leading-relaxed">{data.description}</p>
          <button className="mt-6 liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2 hover:bg-white/10 transition-colors">{data.cta}</button>
        </div>
      </section>
    </>
  );
}
