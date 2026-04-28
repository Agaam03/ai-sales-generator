'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface FooterProps {
  data: StructuredSalesData;
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-black py-12 px-6 border-t border-white/10 text-center">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="italic text-2xl lowercase" style={{ fontFamily: "'Instrument Serif', serif" }}>
          {data.brandName}
        </div>
        <div className="text-white/40 text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} {data.brandName}. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-6 text-xs text-white/60">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
