'use client';

import { motion, useInView, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";

// ─── Feature Card ───
export function FeatureCard({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Words Pull Up ───
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}

export function WordsPullUp({ text, className, showAsterisk }: WordsPullUpProps) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  const words = text.split(" ");
  
  return (
    <span ref={containerRef} className={`inline-flex flex-wrap ${className || ""}`}>
      {words.map((word, i) => {
        const isLastWord = i === words.length - 1;
        return (
          <span key={i} className="inline-flex overflow-hidden">
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
              transition={{
                delay: i * 0.08,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="inline-block relative"
            >
              {word}
              {isLastWord && showAsterisk && (
                <span className="absolute top-[0.65em] right-[-0.3em] text-[0.31em]">
                  *
                </span>
              )}
            </motion.span>
            <span className="inline-block w-[0.25em]" />
          </span>
        );
      })}
    </span>
  );
}

// ─── Words Pull Up Multi Style ───
export interface TextSegment {
  text: string;
  className?: string;
}

interface MultiStyleProps {
  segments: TextSegment[];
  className?: string;
}

export function WordsPullUpMultiStyle({ segments, className }: MultiStyleProps) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  const words: { word: string; className?: string; globalIndex: number }[] = [];
  let globalIndex = 0;
  
  segments.forEach((segment) => {
    const splitWords = segment.text.split(" ");
    splitWords.forEach((word) => {
      if (word) {
        words.push({ word, className: segment.className, globalIndex });
        globalIndex++;
      }
    });
  });

  return (
    <div ref={containerRef} className={`inline-flex flex-wrap justify-center ${className || ""}`}>
      {words.map((item, i) => (
        <span key={i} className="inline-flex overflow-hidden">
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
            transition={{
              delay: item.globalIndex * 0.08,
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block ${item.className || ""}`}
          >
            {item.word}
          </motion.span>
          <span className="inline-block w-[0.25em]" />
        </span>
      ))}
    </div>
  );
}

// ─── Animated Paragraph ───
interface CharProps {
  char: string;
  index: number;
  total: number;
  scrollYProgress: any;
}

function Char({ char, index, total, scrollYProgress }: CharProps) {
  const charProgress = index / total;
  const range = [Math.max(0, charProgress - 0.1), Math.min(1, charProgress + 0.05)];
  const opacity = useTransform(scrollYProgress, range, [0.2, 1]);

  return (
    <motion.span style={{ opacity }}>
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

interface AnimatedParagraphProps {
  text: string;
  className?: string;
}

export function AnimatedParagraph({ text, className }: AnimatedParagraphProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const chars = text.split("");

  return (
    <p ref={containerRef} className={`inline-flex flex-wrap ${className || ""}`}>
      {chars.map((char, index) => (
        <Char 
          key={index} 
          char={char} 
          index={index} 
          total={chars.length} 
          scrollYProgress={scrollYProgress} 
        />
      ))}
    </p>
  );
}
