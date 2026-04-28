import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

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
    <p ref={containerRef} className={cn("inline-flex flex-wrap", className)}>
      {chars.map((char, index) => {
        const charProgress = index / chars.length;
        const range = [Math.max(0, charProgress - 0.1), Math.min(1, charProgress + 0.05)];
        const opacity = useTransform(scrollYProgress, range, [0.2, 1]);
        
        return (
          <motion.span key={index} style={{ opacity }}>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        );
      })}
    </p>
  );
}
