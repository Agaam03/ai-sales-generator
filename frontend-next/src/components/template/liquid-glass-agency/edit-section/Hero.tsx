'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <div className="relative overflow-hidden">
      <nav className="bg-transparent py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <h2 className="text-lg font-bold text-white font-jakarta-sans">{data.brandName}</h2>
          <ul className="flex items-center gap-4">
            {data.navLinks.map((link, index) => (
              <li key={index}>
                <a href="#" className="text-white/50 hover:text-white transition-colors font-jakarta-sans">{link}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <section className="relative overflow-hidden h-[800px] w-full">
        <img src="https://i.pinimg.com/1200x/de/22/56/de2256a9c0255846645697fae832c413.jpg" alt="Hero Image" className="absolute inset-0 w-full h-full object-cover z-0" />
        <div className="absolute inset-0 bg-black/5 z-0" />
        <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-linear-to-b from-transparent to-black z-0" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full pt-20 px-6 text-center">
          <div className="liquid-glass rounded-full px-1 py-1 flex items-center gap-2 pr-4 mb-8">
            <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">New</span>
            <span className="text-white text-sm">{data.subHeadline}</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] italic text-white leading-[0.8] max-w-2xl tracking-[-4px] mb-6" style={{ fontFamily: "'Instrument Serif', serif" }}>{data.headline}</h1>
          <p className="text-sm md:text-base text-white/80 font-light max-w-lg mb-10">{data.description}</p>
          <button className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-white font-medium hover:scale-105 transition-transform">{data.cta}</button>
          <div className="mt-auto pb-8 pt-16 flex flex-col items-center w-full">
            <span className="liquid-glass rounded-full px-3.5 py-1 text-xs text-white mb-8">Trusted by the best</span>
            <div className="flex flex-wrap justify-center gap-12 text-2xl italic text-white/50" style={{ fontFamily: "'Instrument Serif', serif" }}>
              {(data.navLinks || ['Stripe','Vercel','Linear','Notion','Figma']).map((n,i) => <span key={i}>{n}</span>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}