'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../types';
import Hero from './edit-section/Hero';
import Section from './edit-section/Section';
import Footer from './edit-section/Footer';

interface Props { data: StructuredSalesData; }

export default function VelorahTemplate({ data }: Props) {
  return (
    <div className="relative min-h-screen text-white w-full" style={{ background: 'hsl(201, 100%, 13%)' }}>
      <Hero data={data} />
      <Section data={data} />
      <Footer data={data} />
    </div>
  );
}
