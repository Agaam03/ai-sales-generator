'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface FooterProps {
  data: StructuredSalesData;
}

export default function Footer({ data }: FooterProps) {
  return (
    <section className="bg-black pt-32 pb-8 px-6 text-center">
      <h2 className="text-5xl md:text-7xl italic text-white leading-[0.85] mb-6" style={{ fontFamily: "'Instrument Serif', serif" }}>Your next step starts here.</h2>
      <p className="text-white/60 font-light text-sm max-w-md mx-auto mb-10">{data.description}</p>
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-center mb-24">
        <button className="liquid-glass-strong rounded-full px-6 py-3 text-white font-medium">{data.cta}</button>
        <button className="bg-white text-black rounded-full px-6 py-3 font-medium">{data.pricing?.price ? `View Pricing — ${data.pricing.price}` : 'View Pricing'}</button>
      </div>
      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-xs">© {new Date().getFullYear()} {data.brandName}. All rights reserved.</p>
        <div className="flex gap-6">
          {['Privacy','Terms','Contact'].map(l => <a key={l} href="#" className="text-white/40 text-xs hover:text-white/80">{l}</a>)}
        </div>
      </div>
    </section>
  );
}
