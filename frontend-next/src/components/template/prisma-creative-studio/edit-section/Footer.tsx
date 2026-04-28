'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../../types';

interface FooterProps {
  data: StructuredSalesData;
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-black py-12 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <h2 className="text-2xl font-bold">{data.brandName}</h2>
        <p className="text-gray-600 text-xs">© {new Date().getFullYear()} {data.brandName}. All rights reserved. </p>
      </div>
    </footer>
  );
}
