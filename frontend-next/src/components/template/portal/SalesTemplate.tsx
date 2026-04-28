'use client';

import React, { useState } from 'react';
import { Search, User, Menu, X, Star, Clock, Calendar, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import type { StructuredSalesData } from '../../../types';

interface Props { data: StructuredSalesData; }

export default function PortalTemplate({ data }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-black text-white font-sans flex flex-col">
      <video autoPlay loop muted playsInline className="fixed inset-0 w-full h-full object-cover z-0" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4" />
      <div className="fixed inset-0 pointer-events-none z-1 backdrop-blur-3xl" style={{ WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 45%)', maskImage: 'linear-gradient(to top, black 0%, transparent 45%)' }} />

      <div className="relative z-10 flex flex-col w-full">
        <header className="w-full flex flex-col min-h-screen">
          <nav className="relative z-50 flex justify-between items-center px-4 sm:px-6 md:px-12 py-4 md:py-6">
            <div className="text-xl md:text-2xl font-bold tracking-tighter animate-blur-fade-up h-8 md:h-10 flex items-center">{data.brandName?.toUpperCase()}</div>
            <div className="hidden lg:flex items-center gap-10">
              {(data.navLinks || []).map((link, i) => (
                <a key={i} href="#" className="text-sm font-medium text-white hover:text-gray-300 transition-colors animate-blur-fade-up" style={{ animationDelay: `${(i + 1) * 50 + 100}ms` }}>{link}</a>
              ))}
            </div>
            <div className="flex items-center gap-3 md:gap-4">
              <button className="hidden sm:flex items-center gap-2 rounded-full liquid-glass px-4 md:px-6 py-2 text-sm font-medium animate-blur-fade-up" style={{ animationDelay: '350ms' }}><Search size={18} /><span>Search</span></button>
              <button className="lg:hidden relative flex items-center justify-center w-10 h-10 rounded-full liquid-glass animate-blur-fade-up" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>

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
        </header>

        {/* Content Section */}
        <section className="w-full bg-black/80 backdrop-blur-xl px-4 sm:px-6 md:px-12 py-16 lg:py-24 border-t border-white/5 relative z-20">
          <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">{data.features?.[0]?.title || 'The Vision'}</h2>
              <p className="text-gray-400 text-base sm:text-lg leading-relaxed">{data.description}</p>
              {data.benefits?.map((b, i) => (
                <p key={i} className="text-gray-400 text-base sm:text-lg leading-relaxed">• {b}</p>
              ))}
              <button className="rounded-full liquid-glass px-8 py-3 text-white font-medium hover:opacity-80 transition-opacity mt-4 inline-block">{data.cta}</button>
            </div>
          </div>
        </section>

        <footer className="w-full bg-[#050505] border-t border-white/10 px-4 sm:px-6 md:px-12 py-12 relative z-20">
          <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xl font-bold tracking-tighter">{data.brandName?.toUpperCase()}</div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="text-sm text-gray-500">© {new Date().getFullYear()} {data.brandName}. All rights reserved.</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
