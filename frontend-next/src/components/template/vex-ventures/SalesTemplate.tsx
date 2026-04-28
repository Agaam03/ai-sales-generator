'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../types';
import Hero from './edit-section/Hero';
import Section from './edit-section/Section';
import Footer from './edit-section/Footer';

interface Props { data: StructuredSalesData; }

export default function VexVenturesTemplate({ data }: Props) {
  return (
    <main className="relative min-h-screen w-full bg-black text-white font-sans overflow-x-hidden">
      <Hero data={data} />
      <Section data={data} />
      <Footer data={data} />
    </main>
  );
}
