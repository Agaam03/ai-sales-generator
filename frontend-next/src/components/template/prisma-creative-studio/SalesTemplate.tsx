'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../types';
import Hero from './edit-section/Hero';
import Section from './edit-section/Section';
import Footer from './edit-section/Footer';

interface Props { 
  data: StructuredSalesData; 
}

export default function PrismaTemplate({ data }: Props) {
  return (
    <div className="relative min-h-screen bg-black text-[#E1E0CC] w-full font-sans">
      <Hero data={data} />
      <Section data={data} />
      <Footer data={data} />
    </div>
  );
}
