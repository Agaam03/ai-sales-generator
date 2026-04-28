'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../types';
import Hero from './edit-section/Hero';
import Section from './edit-section/Section';
import Footer from './edit-section/Footer';

interface Props { data: StructuredSalesData; }

export default function AetherisVoyageTemplate({ data }: Props) {
  return (
    <div className="bg-black min-h-screen text-white pb-20" style={{ fontFamily: "'Barlow', sans-serif" }}>
      <Hero data={data} />
      <Section data={data} />
      <Footer data={data} />
    </div>
  );
}
