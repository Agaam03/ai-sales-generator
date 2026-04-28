'use client';

import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import type { StructuredSalesData } from '../../../types';

interface Props { data: StructuredSalesData; }

export default function VelorahTemplate({ data }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-white w-full" style={{ background: 'hsl(201, 100%, 13%)' }}>
      {/* Background Video */}
      <div className="fixed inset-0 w-full h-screen z-0">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
        </video>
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

      {/* Content Section */}
      <section className="relative z-20 bg-black/90 backdrop-blur-3xl px-6 md:px-24 py-24 md:py-32 border-t border-white/5 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 tracking-tight leading-[1.1]" style={{ fontFamily: "'Instrument Serif', serif" }}>
                {data.features?.[0]?.title || 'The Art of Subtraction'}
              </h2>
              <p className="text-white/60 leading-relaxed text-lg md:text-xl mb-10 max-w-lg">
                {data.description}
              </p>
              <button className="flex items-center gap-3 text-white hover:text-white/60 transition-colors group font-medium tracking-wide">
                Learn more <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="aspect-video relative overflow-hidden group rounded-md">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" alt="Feature" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80" referrerPolicy="no-referrer" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {(data.benefits || []).slice(0, 3).map((benefit, i) => (
              <div key={i} className="p-8 md:p-10 border border-white/8 rounded-3xl bg-white/2 hover:bg-white/4 transition-colors relative overflow-hidden group">
                <div className="absolute -inset-px bg-linear-to-b from-white/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                <h3 className="text-3xl mb-4 relative z-10" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  {data.features?.[i]?.title || benefit}
                </h3>
                <p className="text-white/60 leading-relaxed text-base relative z-10">
                  {data.features?.[i]?.description || benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 border-t border-white/5 px-6 md:px-24 py-16 md:py-20" style={{ background: 'hsl(201, 100%, 13%)' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div>
            <div className="text-4xl tracking-tight text-white mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>
              {data.brandName}<sup className="text-sm ml-1">®</sup>
            </div>
            <p className="text-white/50 text-sm max-w-xs leading-relaxed">{data.subHeadline}</p>
          </div>
          <div className="flex gap-6 md:gap-10 text-sm text-white/50">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-white/40 uppercase tracking-[0.2em]">
          <span>© {new Date().getFullYear()} {data.brandName}. All rights reserved.</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
