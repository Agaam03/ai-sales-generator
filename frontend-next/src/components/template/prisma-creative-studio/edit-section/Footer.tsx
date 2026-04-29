'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface FooterProps {
  data: StructuredSalesData;
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-black text-[#E1E0CC] py-12 px-4 md:px-6 md:py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">
            {data.brandName || "Prisma"}
          </h2>
          <p className="text-gray-500 text-sm max-w-sm">
            {data.subHeadline || "A worldwide network of visual artists and storytellers."}
          </p>
        </div>
        
        <div className="flex gap-6 sm:gap-8 text-sm text-gray-400">
          <a href="#" className="hover:text-[#E1E0CC] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#E1E0CC] transition-colors">Twitter</a>
          <a href="#" className="hover:text-[#E1E0CC] transition-colors">Vimeo</a>
          <a href="#" className="hover:text-[#E1E0CC] transition-colors">Contact</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-600">
        <p>{data.brandName || "Prisma"} Studio &copy; {new Date().getFullYear()}. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
