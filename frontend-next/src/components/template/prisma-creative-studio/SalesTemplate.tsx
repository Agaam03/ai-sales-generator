'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../types';
import Hero from './edit-section/Hero';
import Section from './edit-section/Section';
import Footer from './edit-section/Footer';

interface Props { data: StructuredSalesData; }

export default function PrismaTemplate({ data }: Props) {
  return (
    <main className="w-full bg-black min-h-screen text-[#E1E0CC] overflow-x-hidden" style={{ fontFamily: "'Almarai', sans-serif" }}>
      <Hero data={data} />
      <Section data={data} />
      <Footer data={data} />
    </main>
  );
}
