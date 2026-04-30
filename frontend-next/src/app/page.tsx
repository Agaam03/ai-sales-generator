'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Services } from '@/components/landing/Services';
import { FAQ } from '@/components/landing/FAQ';
import { Footer } from '@/components/landing/Footer';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LandingPage() {
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    const ctx = gsap.context(() => {
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    });

    return () => ctx.revert(); // Clean up all GSAP animations and triggers
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-(--sage-accent) selection:text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <FAQ />
      <Footer />
    </div>
  );
}
