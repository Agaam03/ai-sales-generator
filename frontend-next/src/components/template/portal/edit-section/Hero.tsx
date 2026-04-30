'use client';

import React from 'react';
import { Star, Clock, Play } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <>
      {data.heroImage ? (
        <img className="fixed inset-0 w-full h-full object-cover z-0 animate-fade-in" src={data.heroImage} alt="Hero Background" />
      ) : (
        <video autoPlay loop muted playsInline className="fixed inset-0 w-full h-full object-cover z-0" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4" />
      )}
      <div className="fixed inset-0 pointer-events-none z-1 backdrop-blur-3xl" style={{ WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 45%)', maskImage: 'linear-gradient(to top, black 0%, transparent 45%)' }} />

      <div className="w-full flex flex-col h-screen relative z-10">
        <div className="flex-1 flex flex-col justify-end px-4 sm:px-6 md:px-12 pb-8 md:pb-16 z-10 w-full mx-auto">
          <div className="flex flex-col md:flex-row items-end gap-8 justify-between w-full">
            <div className="flex-1 w-full relative">
              <div className="flex flex-wrap items-center gap-3 sm:gap-6 mb-6 md:mb-8 text-xs sm:text-sm animate-blur-fade-up" style={{ animationDelay: '300ms' }}>
                <div className="flex items-center gap-1.5"><Star className="w-4 h-4 text-white" fill="currentColor" /><span className="font-medium">{data.pricing?.price || '★ Premium'}</span></div>
                <div className="w-1 h-1 rounded-full bg-white/30 hidden sm:block"></div>
                <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" /><span>Instant Access</span></div>
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.04em] leading-[0.9] mb-4 md:mb-8 animate-blur-fade-up" style={{ animationDelay: '400ms' }}>
                {data.headline}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 md:mb-12 max-w-2xl leading-relaxed animate-blur-fade-up" style={{ animationDelay: '500ms' }}>{data.subHeadline}</p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button className="group flex items-center justify-center gap-2 bg-white text-black rounded-full font-semibold px-6 sm:px-8 py-2.5 sm:py-3 transition-colors hover:bg-gray-200 animate-blur-fade-up text-sm sm:text-base" style={{ animationDelay: '600ms' }}>
                  <Play size={20} className="fill-black" /><span>{data.cta}</span>
                </button>
                <button className="flex items-center justify-center rounded-full font-semibold liquid-glass px-6 sm:px-8 py-2.5 sm:py-3 animate-blur-fade-up text-sm sm:text-base text-white" style={{ animationDelay: '700ms' }}>Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
