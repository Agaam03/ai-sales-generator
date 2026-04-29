'use client';

import React from 'react';
import { ArrowRight, Check } from "lucide-react";
import type { StructuredSalesData } from '../../../../types';
import { FeatureCard, WordsPullUpMultiStyle, AnimatedParagraph } from '../lib/animations';

interface SectionProps {
  data: StructuredSalesData;
}

export default function Section({ data }: SectionProps) {
  // Prepare features: at least 4 items. Use generic placeholders if fewer than 4 provided
  const defaultFeatures = [
    { title: "Project Storyboard", description: "Visual node-based planning & moods" },
    { title: "Smart Critiques", description: "AI composition & grading analysis" },
    { title: "Immersion Capsule", description: "Ambient schedule syncing focus" },
    { title: "Art Canvas", description: "Infinite studio layout creation" }
  ];
  
  const featuresToRender = data.features && data.features.length > 0
    ? [...data.features, ...defaultFeatures].slice(0, 4)
    : defaultFeatures;

  const featureVideos = [
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4",
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4",
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4",
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
  ];

  return (
    <div className="w-full bg-black text-[#E1E0CC]">
      {/* ABOUT SECTION */}
      <section className="px-4 py-24 md:py-32 w-full flex justify-center">
        <div className="bg-[#101010] p-8 sm:p-12 md:p-16 lg:p-24 rounded-3xl md:rounded-[2.5rem] max-w-6xl w-full text-center relative overflow-hidden">
          <div className="text-[rgb(222,219,200)] font-medium text-[10px] sm:text-xs tracking-widest uppercase mb-16">
            {data.subHeadline || "Exclusive Studio"}
          </div>
          
          <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] max-w-5xl mx-auto leading-[0.95] sm:leading-[0.9] mb-20 text-[#E1E0CC]">
            <WordsPullUpMultiStyle 
              segments={[
                { text: data.headline || "Craft Cinema, ", className: "font-normal" },
                { text: "Design Narratives. ", className: "font-serif italic" },
                { text: "Create work that earns global recognition.", className: "font-normal" }
              ]} 
            />
          </div>
          
          <div className="max-w-2xl mx-auto text-[#DEDBC8] text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed">
            <AnimatedParagraph text={data.description || "We design cinematic production schemas that amplify potential. Experience elevated artistic control."} />
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="min-h-screen bg-black relative py-24 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-16 md:mb-24 text-center lg:text-left ml-2 lg:ml-0">
            <WordsPullUpMultiStyle 
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-[1.1] max-w-3xl"
              segments={[
                { text: "Studio-grade workflows for visionary creators. ", className: "text-[#E1E0CC]" },
                { text: "Built for pure vision. Powered by art.", className: "text-gray-500" }
              ]}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4 md:gap-3 lg:gap-2">
            {featuresToRender.map((feature, index) => {
              // Make first feature a video card
              if (index === 0) {
                return (
                  <FeatureCard key={index} delay={0} className="relative rounded-2xl md:rounded-3xl overflow-hidden h-[400px] lg:h-[480px] bg-[#101010] group text-[#E1E0CC]">
                    <video 
                      src={featureVideos[0]}
                      autoPlay loop muted playsInline
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                    <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-xl sm:text-2xl font-medium">
                      {feature.title}
                    </div>
                  </FeatureCard>
                );
              }

              return (
                <FeatureCard key={index} delay={index * 0.15} className="bg-[#212121] rounded-2xl md:rounded-3xl flex flex-col p-6 md:p-8 h-full min-h-[400px] text-[#E1E0CC]">
                  <div className="flex justify-between items-start mb-12">
                    <span className="text-[#DEDBC8] font-serif text-3xl">(0{index + 1})</span>
                    <span className="text-gray-500 font-mono text-sm">/{index + 1}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium mb-4">{feature.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-tight mb-auto">
                    {feature.description}
                  </p>
                  <div className="mt-12 pt-6 border-t border-white/5">
                    <a href="#" className="inline-flex items-center gap-2 group text-sm font-medium hover:text-white transition-colors">
                      Learn more <ArrowRight className="w-4 h-4 -rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </FeatureCard>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
