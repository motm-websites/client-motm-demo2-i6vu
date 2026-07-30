import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/badge';
import { COMPANY } from '@/data/company';
import { staggerContainer, fadeUp } from '@/lib/animations';

const PROOF_IMAGES: Record<string, string> = {
  "epc-pipeline":    "/images/proof-epc.webp",
  "precision-growth":"/images/proof-precision.webp",
  "abm-automation":  "/images/proof-automation.webp",
};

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
              <GlassCard interactive className="h-full flex flex-col overflow-hidden group">
                {/* Case study image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={PROOF_IMAGES[study.id]}
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-panel)]" />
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
