import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { COMPANY } from '@/data/company';
import { staggerContainer, fadeUp } from '@/lib/animations';

// Insight images mapped in the same order as COMPANY.insights
const INSIGHT_IMAGES = [
  "/images/insight-lead-gen.webp",
  "/images/insight-abm.webp",
  "/images/insight-followup.webp",
];

export function InsightsSection() {
  return (
    <section className="py-32 relative bg-[var(--bg-secondary)] border-y border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading 
          eyebrow="FROM THE FIELD"
          headline="Industrial Sales Intelligence"
          className="mb-20"
        />

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {COMPANY.insights.map((insight, i) => {
            const imgSrc = INSIGHT_IMAGES[i];
            
            return (
              <motion.div key={insight.id} variants={fadeUp}>
                <Link href="/insights">
                  <GlassCard interactive className="h-full flex flex-col group">
                    {/* Insight image panel */}
                    <div className="relative h-56 overflow-hidden border-b border-[var(--border-subtle)]">
                      <img
                        src={imgSrc}
                        alt={insight.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-panel)] opacity-80" />
                      <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md border border-[var(--border-subtle)] rounded-full px-3 py-1 text-xs font-semibold text-white">
                        {insight.category}
                      </div>
                    </div>

                    <div className="p-8 flex flex-col flex-1">
                      <div className="text-[var(--text-muted)] text-sm font-medium mb-4">{insight.readTime}</div>
                      <h3 className="text-xl font-heading font-bold text-white leading-snug mb-6 group-hover:text-[var(--accent-cyan)] transition-colors">
                        {insight.title}
                      </h3>
                      
                      <div className="mt-auto inline-flex items-center text-sm font-semibold text-[var(--text-secondary)] group-hover:text-white transition-colors">
                        Read Article <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
