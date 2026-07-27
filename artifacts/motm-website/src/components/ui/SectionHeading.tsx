import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/animations';

interface SectionHeadingProps {
  eyebrow: string;
  headline: string | React.ReactNode;
  subheadline?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({ eyebrow, headline, subheadline, align = 'center', className = '' }: SectionHeadingProps) {
  return (
    <motion.div 
      className={`flex flex-col gap-4 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} ${className}`}
      variants={fadeUp}
    >
      <span className="text-[var(--accent-cyan)] font-mono text-sm tracking-[0.2em] uppercase font-semibold">
        {eyebrow}
      </span>
      <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight">
        {headline}
      </h2>
      {subheadline && (
        <p className="text-[var(--text-secondary)] text-lg md:text-xl max-w-2xl mt-2 leading-relaxed">
          {subheadline}
        </p>
      )}
    </motion.div>
  );
}
