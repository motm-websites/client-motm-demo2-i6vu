import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { COMPANY } from '@/data/company';
import { TrendingDown, Target, PhoneOff } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/lib/animations';

const ICONS = [TrendingDown, Target, PhoneOff];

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
            const Icon = ICONS[i];
            
            return (
              <motion.div key={insight.id} variants={fadeUp}>
                <Link href="/insights">
                  <GlassCard interactive className="h-full flex flex-col group">
                    {/* Icon Panel Graphic */}
                    <div className="h-56 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)] relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.1)_0%,transparent_100%)] group-hover:opacity-50 transition-opacity duration-500" />
                      <Icon className="w-24 h-24 text-[var(--border-subtle)] opacity-20 group-hover:scale-110 group-hover:text-[var(--accent-blue)] group-hover:opacity-40 transition-all duration-700" />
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
