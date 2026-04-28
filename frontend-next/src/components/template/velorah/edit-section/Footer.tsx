'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface FooterProps {
  data: StructuredSalesData;
}

export default function Footer({ data }: FooterProps) {
  return (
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
  );
}
