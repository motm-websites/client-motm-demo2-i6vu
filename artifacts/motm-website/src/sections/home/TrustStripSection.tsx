import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY } from '@/data/company';
import { Counter } from '@/components/ui/Counter';
import { Marquee } from '@/components/ui/Marquee';
import { staggerContainer, fadeUp } from '@/lib/animations';

export function TrustStripSection() {
  return (
    <section className="relative py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
        >
          {COMPANY.stats.map((stat, i) => (
            <motion.div 
              key={i} 
              variants={fadeUp}
              className="bg-[var(--bg-panel)] backdrop-blur-sm border border-[var(--border-subtle)] rounded-2xl p-6 md:p-8 flex flex-col items-center text-center"
            >
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2 tracking-tight">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm md:text-base text-[var(--text-secondary)] font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="relative w-full">
        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        
        <Marquee direction="left" speed="slow">
          {[...COMPANY.industries, "B2B Sales Teams", "Manufacturing MNCs", "Growth-Stage Industrials"].map((text, i) => (
            <div 
              key={i}
              className="text-2xl md:text-4xl font-heading font-bold uppercase tracking-wider text-[var(--text-muted)] opacity-55 hover:opacity-100 hover:text-white transition-all duration-300 cursor-default grayscale hover:grayscale-0 whitespace-nowrap"
            >
              {text}
              <span className="text-[var(--accent-cyan)] mx-8 opacity-30">•</span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
