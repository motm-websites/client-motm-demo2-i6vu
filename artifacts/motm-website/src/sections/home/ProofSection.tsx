import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/badge';
import { COMPANY } from '@/data/company';
import { staggerContainer, fadeUp } from '@/lib/animations';

export function ProofSection() {
  return (
    <section className="py-32 relative blueprint-grid">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading 
          eyebrow="CLIENT OUTCOMES"
          headline="Real Results from Real Partnerships"
          className="mb-20"
        />

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {COMPANY.caseStudies.map((study, i) => (
            <motion.div key={study.id} variants={fadeUp}>
              <GlassCard interactive className="h-full flex flex-col overflow-hidden">
                {/* Image Placeholder Panel */}
                <div className="h-48 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)] relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.05)_0%,transparent_100%)]" />
                  <svg className="w-16 h-16 text-[var(--border-subtle)] absolute opacity-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>
                  <Badge className="absolute top-4 left-4 border-none bg-black/60 backdrop-blur-md">{study.clientType}</Badge>
                </div>

                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-xl font-heading font-bold text-white mb-4 leading-tight">
                    {study.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-8 flex-1">
                    "{study.outcome}"
                  </p>
                  
                  <Link href="/projects" className="inline-flex items-center text-sm font-semibold text-white hover:text-[var(--accent-cyan)] transition-colors mt-auto">
                    View Case Study <span className="ml-2">→</span>
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
