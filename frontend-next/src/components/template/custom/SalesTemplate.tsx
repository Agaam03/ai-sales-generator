'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../types';
import Hero from './edit-section/Hero';
import Section from './edit-section/Section';
import Footer from './edit-section/Footer';

interface Props { data: StructuredSalesData; }

export default function CustomTemplate({ data }: Props) {
  return (
    <div className="relative min-h-screen w-full bg-[#0d1117] text-white font-sans flex flex-col">
      <Hero data={data} />
      <Section data={data} />
      <Footer data={data} />
    </div>
  );
}
