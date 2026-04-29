'use client';

import React from 'react';
import { Zap, Palette, BarChart3, Shield, ArrowUpRight } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  const icons = [Zap, Palette, BarChart3, Shield];

  return (
    <div className="w-full bg-black text-white relative z-20">
      {/* START SECTION (How It Works) */}
      <section className="relative w-full overflow-hidden py-32 bg-transparent">
        <div className="absolute top-0 left-0 right-0 h-[200px] bg-linear-to-b from-black to-transparent z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-linear-to-t from-black to-transparent z-0 pointer-events-none" />
        
        <div className="relative z-10 min-h-[500px] flex flex-col items-center justify-center text-center px-6">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-6">
            How It Works
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-6" style={{ fontFamily: "'Instrument Serif', serif" }}>
            You dream it. We ship it.
          </h2>
          <p className="text-white/60 font-body font-light text-sm md:text-base max-w-md mx-auto mb-10">
            {data.description}
          </p>
          <button className="liquid-glass-strong rounded-full px-6 py-3 flex items-center gap-2 text-white font-body font-medium hover:scale-105 transition-transform duration-300">
            {data.cta}
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* FEATURES CHESS (Alternating Rows) */}
      <section className="bg-transparent py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
              Capabilities
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Pro features. Zero complexity.
            </h2>
          </div>

          <div className="space-y-32">
            {(data.features || []).slice(0, 2).map((feature, index) => (
              <div 
                key={index} 
                className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 order-2 md:order-1">
                  <h3 className="text-3xl md:text-4xl font-heading italic text-white mb-4 leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    {feature.title}
                  </h3>
                  <p className="text-white/60 font-body font-light text-sm md:text-base mb-8 max-w-md">
                    {feature.description}
                  </p>
                  <button className="liquid-glass-strong rounded-full px-6 py-3 inline-flex items-center gap-2 text-white font-body font-medium hover:scale-105 transition-transform duration-300">
                    Learn more <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 order-1 md:order-2 w-full">
                  <div className="liquid-glass rounded-2xl p-2 w-full max-w-xl mx-auto">
                    <img 
                      src={index === 0 
                        ? "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" 
                        : "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=800&auto=format&fit=crop"
                      } 
                      alt="Feature Preview" 
                      className="rounded-xl w-full h-auto object-cover aspect-video"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES GRID (Why Us) */}
      <section className="bg-transparent py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
              Why Us
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>
              The difference is everything.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(data.features || []).slice(0, 4).map((feature, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div key={idx} className="liquid-glass rounded-2xl p-6 flex flex-col items-start hover:scale-[1.02] transition-transform duration-300">
                  <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-body font-medium text-lg mb-2">{feature.title}</h3>
                  <p className="text-white/60 font-body font-light text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="relative w-full overflow-hidden bg-transparent py-32 px-6">
        <div className="absolute top-0 left-0 right-0 h-[200px] bg-linear-to-b from-black to-transparent z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-linear-to-t from-black to-transparent z-0 pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto w-full">
          <div className="liquid-glass rounded-3xl p-12 md:p-16 w-full">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
              <div className="flex flex-col gap-2">
                <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white drop-shadow-md" style={{ fontFamily: "'Instrument Serif', serif" }}>200+</span>
                <span className="text-white/60 font-body font-light text-sm">Sites launched</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white drop-shadow-md" style={{ fontFamily: "'Instrument Serif', serif" }}>98%</span>
                <span className="text-white/60 font-body font-light text-sm">Client satisfaction</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white drop-shadow-md" style={{ fontFamily: "'Instrument Serif', serif" }}>3.2x</span>
                <span className="text-white/60 font-body font-light text-sm">More conversions</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white drop-shadow-md" style={{ fontFamily: "'Instrument Serif', serif" }}>5 days</span>
                <span className="text-white/60 font-body font-light text-sm">Average delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-transparent py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
              What They Say
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Don't take our word for it.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(data.socialProof || []).slice(0, 3).map((test, idx) => (
              <div key={idx} className="liquid-glass rounded-2xl p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
                <p className="text-white/80 font-body font-light text-sm italic mb-8 leading-relaxed">
                  "{test.quote}"
                </p>
                <div>
                  <p className="text-white font-body font-medium text-sm">{test.author}</p>
                  <p className="text-white/50 font-body font-light text-xs">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
