'use client';

import React from 'react';
import { Sparkles, CheckCircle2, DollarSign, Quote, ArrowRight } from 'lucide-react';
import type { StructuredSalesData } from '@/types';

interface StructuredRendererProps {
  data: StructuredSalesData;
}

export default function StructuredRenderer({ data }: StructuredRendererProps) {
  if (!data) return null;

  return (
    <div className="w-full bg-[#fcfdfc] text-[#0e1311] font-sans rounded-xl overflow-hidden shadow-md border border-[#C0E1D2]">
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-28 bg-linear-to-b from-[#7DA78C]/10 to-transparent text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7DA78C]/20 border border-[#7DA78C]/30 text-[#7DA78C] text-xs font-semibold mb-6 animate-pulse">
          <Sparkles className="w-4 h-4" />
          AI Optimized Copywriting
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-[#0e1311] tracking-tight leading-tight max-w-4xl">
          {data.headline}
        </h1>

        <p className="mt-4 text-lg md:text-xl text-[#505050] font-medium max-w-2xl">
          {data.subHeadline}
        </p>

        <p className="mt-6 text-base text-[#505050]/80 max-w-3xl leading-relaxed">
          {data.description}
        </p>

        {data.cta && (
          <button className="mt-8 px-8 py-4 bg-[#7DA78C] text-white font-semibold rounded-full shadow-lg hover:bg-[#7DA78C]/90 hover:scale-[1.02] transition-all duration-300 flex items-center gap-2">
            {data.cta}
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </section>

      <hr className="border-[#C0E1D2]/30 mx-12" />

      {/* Benefits Section */}
      {data.benefits && data.benefits.length > 0 && (
        <section className="px-6 py-16 md:py-20 max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0e1311] text-center mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.benefits.map((benefit, i) => (
              <div 
                key={i} 
                className="bg-white border border-[#C0E1D2]/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col gap-4 items-start"
              >
                <CheckCircle2 className="w-8 h-8 text-[#7DA78C] shrink-0" />
                <p className="text-[#0e1311] font-semibold text-lg leading-snug">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Features Section */}
      {data.features && data.features.length > 0 && (
        <section className="px-6 py-16 md:py-20 bg-[#7DA78C]/5">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0e1311] text-center mb-12">
              Core Features Breakdown
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.features.map((feature, i) => (
                <div 
                  key={i} 
                  className="bg-white border border-[#C0E1D2]/30 rounded-2xl p-8 shadow-sm hover:-translate-y-1 transition-all duration-300"
                >
                  <h3 className="text-xl font-bold text-[#0e1311] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#505050] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Social Proof / Testimonials */}
      {data.socialProof && data.socialProof.length > 0 && (
        <section className="px-6 py-16 md:py-20 max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0e1311] text-center mb-12">
            Trusted By Industry Leaders
          </h2>
          <div className="flex flex-col gap-8">
            {data.socialProof.map((testimonial, i) => (
              <div 
                key={i} 
                className="bg-white border-l-4 border-[#7DA78C] rounded-xl p-6 shadow-sm relative flex flex-col md:flex-row items-start gap-4"
              >
                <Quote className="w-12 h-12 text-[#7DA78C]/20 absolute right-6 top-6" />
                <div>
                  <p className="text-[#0e1311]/90 italic text-lg leading-relaxed mb-4">
                    "{testimonial.quote}"
                  </p>
                  <h4 className="text-base font-bold text-[#0e1311]">
                    {testimonial.author}
                  </h4>
                  {testimonial.role && (
                    <p className="text-sm text-[#505050]">
                      {testimonial.role}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Pricing Display */}
      {data.pricing && (
        <section className="px-6 py-16 md:py-20 bg-linear-to-b from-transparent to-[#7DA78C]/10 flex justify-center">
          <div className="bg-white border-2 border-[#7DA78C] rounded-3xl p-8 shadow-xl max-w-md w-full text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#7DA78C] text-white text-xs font-bold px-4 py-1 rounded-bl-xl">
              Recommended
            </div>
            
            <h3 className="text-2xl font-bold text-[#0e1311] mb-2 uppercase tracking-wide">
              {data.pricing.plan}
            </h3>
            
            <div className="flex items-center justify-center text-[#7DA78C] my-6">
              <DollarSign className="w-8 h-8 -mt-4" />
              <span className="text-5xl font-extrabold tracking-tight text-[#0e1311]">
                {data.pricing.price.replace('$', '')}
              </span>
              {data.pricing.period && (
                <span className="text-[#505050] text-lg font-semibold self-end ml-1">
                  /{data.pricing.period}
                </span>
              )}
            </div>

            <hr className="border-[#C0E1D2]/30 my-6" />

            <ul className="text-left space-y-4 mb-8">
              {data.pricing.features.map((feat, i) => (
                <li key={i} className="flex items-center gap-3 text-[#505050]">
                  <CheckCircle2 className="w-5 h-5 text-[#7DA78C] shrink-0" />
                  <span className="text-sm font-medium">{feat}</span>
                </li>
              ))}
            </ul>

            {data.cta && (
              <button className="w-full py-3.5 bg-[#7DA78C] text-white font-semibold rounded-xl shadow-md hover:bg-[#7DA78C]/90 hover:shadow-lg transition-all duration-200">
                Select {data.pricing.plan}
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
