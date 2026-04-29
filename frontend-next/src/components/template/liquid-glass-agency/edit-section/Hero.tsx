'use client';

import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <div className="bg-black text-white min-h-[1000px] relative overflow-visible font-sans flex flex-col">
      {/* Hero Background Video / Image */}
      {data.heroImage ? (
        <img 
          className="absolute top-0 left-0 right-0 w-full aspect-video object-cover z-0 animate-fade-in pointer-events-none" 
          src={data.heroImage} 
          alt="Hero Background" 
        />
      ) : (
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute top-0 left-0 right-0 w-full aspect-video object-cover z-0 pointer-events-none" 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" 
        />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/5 z-0 pointer-events-none" />
      
      {/* Bottom gradient fade */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[300px] pointer-events-none z-0" 
        style={{ background: 'linear-gradient(to bottom, transparent, black)' }} 
      />

      {/* NAVBAR (fixed, floating) */}
      <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Left Logo */}
          <div className="text-2xl font-semibold tracking-tight font-heading italic">{data.brandName}</div>
          
          {/* Center Navigation Pill */}
          <div className="hidden md:flex items-center rounded-full px-1.5 py-1 bg-transparent border border-white/10 backdrop-blur-md">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href="#" 
                className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
            <button className="bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium flex items-center gap-1 ml-2 hover:bg-gray-200 transition-colors">
              Get Started <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Placeholder to balance layout */}
          <div className="w-12 h-12 md:hidden"></div>
        </div>
      </nav>

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-4xl mx-auto flex-1 flex flex-col items-center text-center pt-[180px] px-6">
        {/* Badge Pill */}
        <div className="liquid-glass rounded-full px-1 py-1 flex items-center gap-2 pr-4 mb-8 animate-fade-in">
          <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest">New</span>
          <span className="text-white/90 text-sm font-medium">Introducing AI-powered design.</span>
        </div>

        {/* Headline */}
        <h1 
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.85] max-w-3xl tracking-[-3px] mb-6 animate-fade-in" 
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {data.headline}
        </h1>

        {/* Subtext */}
        <p className="text-sm md:text-lg text-white/70 max-w-xl mb-10 leading-relaxed font-light animate-fade-in">
          {data.subHeadline || data.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-20 animate-fade-in">
          <button className="liquid-glass-strong rounded-full px-6 py-3 text-white text-sm font-medium flex items-center gap-2 hover:scale-[1.02] transition-transform">
            {data.cta || 'Explore Now'} <ArrowUpRight className="w-4 h-4 text-white" />
          </button>
          <button className="flex items-center gap-2 text-sm text-white font-medium px-6 py-3 hover:text-gray-300 transition-colors">
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center"><Play className="w-3 h-3 text-white fill-white" /></div>
            Watch the Film
          </button>
        </div>

        {/* Partners Bar */}
        <div className="mt-auto pb-12 pt-16 flex flex-col items-center w-full animate-fade-in">
          <span className="liquid-glass rounded-full px-3.5 py-1.5 text-xs text-white/60 mb-6 border border-white/10">
            Trusted by the teams behind
          </span>
          <div 
            className="flex flex-wrap justify-center items-center gap-10 md:gap-16 text-2xl md:text-3xl italic text-white/40" 
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            <span>Stripe</span>
            <span>Vercel</span>
            <span>Linear</span>
            <span>Notion</span>
            <span>Figma</span>
          </div>
        </div>
      </div>
    </div>
  );
}
