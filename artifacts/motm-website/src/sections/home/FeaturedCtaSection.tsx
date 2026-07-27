import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { InlineEmailForm } from '@/components/forms/InlineEmailForm';
import { fadeUp } from '@/lib/animations';

export function FeaturedCtaSection() {
  return (
    <section className="py-24 md:py-32 relative px-4 md:px-8">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="max-w-5xl mx-auto bg-[var(--bg-secondary)] border border-[var(--border-accent)] rounded-3xl p-8 md:p-16 relative overflow-hidden text-center shadow-[0_0_50px_rgba(0,212,255,0.05)]"
      >
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[var(--accent-cyan)] opacity-[0.04] blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 blueprint-grid opacity-50 pointer-events-none" />
        <div className="absolute inset-0 shadow-[0_0_0_1px_rgba(0,212,255,0.1)_inset] rounded-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <Badge className="mb-6">FREE STRATEGY CONSULTATION</Badge>
          
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
            Get a Free B2B Sales Audit for Your Business
          </h2>
          
          <p className="text-[var(--text-secondary)] text-lg mb-10 leading-relaxed">
            In 30 minutes, we'll identify your biggest lead generation gaps and show you exactly where pipeline is being lost.
          </p>

          <InlineEmailForm />
        </div>
      </motion.div>
    </section>
  );
}
