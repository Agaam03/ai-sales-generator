'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface FooterProps {
  data: StructuredSalesData;
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/10 px-4 sm:px-6 md:px-12 py-12 relative z-20">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-bold tracking-tighter">{data.brandName?.toUpperCase()}</div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="text-sm text-gray-500">© {new Date().getFullYear()} {data.brandName}. All rights reserved.</div>
      </div>
    </footer>
  );
}
