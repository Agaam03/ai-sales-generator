import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  direction?: 'bottom' | 'top';
  as?: React.ElementType;
}

export function BlurText({
  text,
  className = '',
  delay = 100,
  direction = 'bottom',
  as: Component = 'h1',
}: BlurTextProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  const initialY = direction === 'bottom' ? 50 : -50;

  const words = text.split(' ');

  const MotionComponent = motion.create(Component);

  return (
    <MotionComponent ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: 'blur(10px)', opacity: 0, y: initialY }}
          animate={
            isInView
              ? { filter: 'blur(0px)', opacity: 1, y: 0 }
              : { filter: 'blur(10px)', opacity: 0, y: initialY }
          }
          transition={{
            duration: 0.35,
            delay: delay / 1000 + i * 0.1, // staggering smoothly
          }}
          className="inline-block mr-[0.25em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </MotionComponent>
  );
}
