import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export interface TextSegment {
  text: string;
  className?: string;
}

interface Props {
  segments: TextSegment[];
  className?: string;
}

export function WordsPullUpMultiStyle({ segments, className }: Props) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  // Flatten segments into individual words with their corresponding className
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
    <div ref={containerRef} className={cn("inline-flex flex-wrap justify-center", className)}>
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
            className={cn("inline-block", item.className)}
          >
            {item.word}
          </motion.span>
          <span className="inline-block w-[0.25em]" />
        </span>
      ))}
    </div>
  );
}
