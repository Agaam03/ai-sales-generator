import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

export function FeaturesChess() {
  return (
    <section id="work" className="bg-transparent py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
            Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            Pro features. Zero complexity.
          </h2>
        </div>

        <div className="space-y-32">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="flex-1 order-2 md:order-1">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white mb-4 leading-tight">
                Designed to convert.<br/>Built to perform.
              </h3>
              <p className="text-white/60 font-body font-light text-sm md:text-base mb-8 max-w-md">
                Every pixel is intentional. Our AI studies what works across thousands of top sites&mdash;then builds yours to outperform them all.
              </p>
              <button className="liquid-glass-strong rounded-full px-6 py-3 inline-flex items-center gap-2 text-white font-body font-medium hover:scale-105 transition-transform duration-300">
                Learn more
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 order-1 md:order-2 w-full">
              <div className="liquid-glass rounded-2xl p-2 w-full max-w-xl mx-auto">
                <img 
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" 
                  alt="Feature Preview" 
                  className="rounded-xl w-full h-auto object-cover aspect-video"
                />
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-24">
             <div className="flex-1 order-2 md:order-1">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white mb-4 leading-tight">
                It gets smarter.<br/>Automatically.
              </h3>
              <p className="text-white/60 font-body font-light text-sm md:text-base mb-8 max-w-md">
                Your site evolves on its own. AI monitors every click, scroll, and conversion&mdash;then optimizes in real time. No manual updates. Ever.
              </p>
              <button className="liquid-glass-strong rounded-full px-6 py-3 inline-flex items-center gap-2 text-white font-body font-medium hover:scale-105 transition-transform duration-300">
                See how it works
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 order-1 md:order-2 w-full">
              <div className="liquid-glass rounded-2xl p-2 w-full max-w-xl mx-auto">
                <img 
                  src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=800&auto=format&fit=crop" 
                  alt="Feature Preview" 
                  className="rounded-xl w-full h-auto object-cover aspect-video"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
