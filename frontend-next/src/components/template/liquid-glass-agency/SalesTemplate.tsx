'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../types';

interface Props { data: StructuredSalesData; }

export default function LiquidGlassTemplate({ data }: Props) {
  return (
    <div className="bg-black min-h-screen text-white" style={{ fontFamily: "'Barlow', sans-serif" }}>
      {/* Hero */}
      <section className="relative overflow-hidden h-[800px] w-full">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" />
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

      {/* Features */}
      <section className="bg-black py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center mb-24">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs text-white mb-4">Capabilities</div>
          <h2 className="text-4xl md:text-6xl italic text-white tracking-tight leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>Pro features. Zero complexity.</h2>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(data.features || []).map((f, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-6 flex flex-col items-start hover:scale-[1.02] transition-transform">
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center mb-6 text-white">✦</div>
              <h3 className="text-white font-medium text-lg mb-2">{f.title}</h3>
              <p className="text-white/60 font-light text-sm">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-black py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs text-white mb-4">What They Say</div>
          <h2 className="text-4xl md:text-6xl italic text-white tracking-tight leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>Don&apos;t take our word for it.</h2>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {(data.socialProof || []).map((t, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform">
              <p className="text-white/80 font-light text-sm italic mb-8">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <p className="text-white font-medium text-sm">{t.author}</p>
                <p className="text-white/50 font-light text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / Footer */}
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
    </div>
  );
}
