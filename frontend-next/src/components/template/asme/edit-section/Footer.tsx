'use client';

import React from 'react';
import { Globe, Share2, Link2 } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface FooterProps {
  data: StructuredSalesData;
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="pt-16 pb-12 px-6 border-t border-white/10 relative z-10 w-full bg-black">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2 font-semibold text-xl opacity-90">
          <Globe className="text-white" size={24} />
          <span>{data.brandName}</span>
        </div>
        <div className="flex justify-center gap-6">
          <button aria-label="Share" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white transition-all border border-white/10"><Share2 size={20} /></button>
          <button aria-label="Link" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white transition-all border border-white/10"><Link2 size={20} /></button>
          <button aria-label="Globe" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white transition-all border border-white/10"><Globe size={20} /></button>
        </div>
        <div className="text-white/50 text-sm">© {new Date().getFullYear()} {data.brandName}. All rights reserved.</div>
      </div>
    </footer>
  );
}
