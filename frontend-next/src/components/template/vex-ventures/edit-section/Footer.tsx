'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface FooterProps {
  data: StructuredSalesData;
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full bg-black py-12 px-6 md:px-12 lg:px-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-2xl font-semibold tracking-tight">{data.brandName?.toUpperCase()}</div>
        <div className="flex items-center gap-6 text-sm text-gray-500 font-light">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        <p className="text-sm text-gray-600 font-light">© {new Date().getFullYear()} {data.brandName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
