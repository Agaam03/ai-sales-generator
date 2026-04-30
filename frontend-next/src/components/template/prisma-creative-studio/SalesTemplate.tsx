'use client';

import React from 'react';
import type { StructuredSalesData } from '../../../types';
import Hero from './edit-section/Hero';
import Navbar from './edit-section/Navbar';
import Section from './edit-section/Section';
import Footer from './edit-section/Footer';

interface Props { 
  data: StructuredSalesData; 
}

export default function PrismaTemplate({ data }: Props) {
  return (
    <div className="w-full bg-black overflow-x-hidden font-sans text-white relative">
      <Navbar data={data} />
      <Hero data={data} />
      <Section data={data} />
      <Footer data={data} />
    </div>
  );
}
