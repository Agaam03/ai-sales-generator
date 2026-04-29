'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface Props { data: StructuredSalesData; }

export default function Footer({ data }: Props) {
  return (
    <footer className="relative bg-[#0a0e14] text-gray-400 py-12 px-6 md:px-12 border-t border-slate-800 text-center">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-white font-bold text-lg">{data.brandName}</div>
        <div className="flex flex-wrap gap-6 justify-center">
          {(data.navLinks || []).map((link, i) => (
            <a key={i} href="#" className="hover:text-purple-400 transition-colors">{link}</a>
          ))}
        </div>
        <div className="text-sm">&copy; {new Date().getFullYear()} {data.brandName}. All rights reserved.</div>
      </div>
    </footer>
  );
}
