import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = "" }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"]
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        // Calculate progressive scroll window per word
        const start = index / words.length;
        const end = Math.min(1, (index + 2) / words.length); 
        
        return (
          <Word key={index} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
};

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const Word: React.FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.25, 1]);

  return (
    <span className="relative inline-block mr-[0.3em] select-none">
      <span className="opacity-0">{children}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0 whitespace-nowrap">
        {children}
      </motion.span>
    </span>
  );
};
