import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { usePopupForm } from '@/context/PopupFormContext';
import { staggerContainer, fadeUp } from '@/lib/animations';

export function FinalCtaBandSection() {
  const { openPopup } = usePopupForm();

  return (
    <section className="py-32 md:py-48 relative overflow-hidden bg-[var(--bg-primary)] border-t border-[var(--border-subtle)]">
      {/* Drifting Orbs Background */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-[var(--accent-cyan)] rounded-full mix-blend-screen filter blur-[100px] opacity-[0.05] animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] bg-[var(--accent-blue)] rounded-full mix-blend-screen filter blur-[100px] opacity-[0.06] animate-pulse" style={{ animationDuration: '10s' }} />
      
      <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center"
        >
          <motion.h2 
            variants={fadeUp}
            className="text-[clamp(40px,6vw,72px)] font-heading font-extrabold leading-[1.1] tracking-tight mb-6 text-gradient"
          >
            Don't wait for the next quarter to fix your pipeline.
          </motion.h2>
          
          <motion.p 
            variants={fadeUp}
            className="text-xl md:text-2xl text-[var(--text-secondary)] mb-12 leading-relaxed max-w-3xl"
          >
            Every week without a structured sales system is a week your best prospects are talking to someone else. Let's change that.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button 
              onClick={() => openPopup()} 
              className="w-full sm:w-auto h-16 text-lg px-10 shadow-[0_0_30px_rgba(0,212,255,0.2)] hover:shadow-[0_0_40px_rgba(0,212,255,0.3)]"
            >
              Book a Free Strategy Call
            </Button>
            <Link href="/services" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full h-16 text-lg px-10">
                Explore Our Services
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
