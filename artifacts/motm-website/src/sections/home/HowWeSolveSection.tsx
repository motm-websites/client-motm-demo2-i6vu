import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { COMPANY } from '@/data/company';
import { fadeUp } from '@/lib/animations';

export function HowWeSolveSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section className="py-32 relative bg-[var(--bg-secondary)] border-y border-[var(--border-subtle)] blueprint-grid overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading 
          eyebrow="OUR PROCESS"
          headline="A Growth System Built to Last"
          className="mb-24"
        />

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Animated Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-[var(--border-subtle)] md:-translate-x-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 right-0 origin-top bg-gradient-accent w-full"
              style={{ scaleY: pathLength, height: '100%' }}
            />
          </div>

          <div className="space-y-24 relative z-10">
            {COMPANY.process.map((step, i) => {
              const isEven = i % 2 !== 0;
              
              return (
                <motion.div 
                  key={step.step}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Content Half */}
                  <div className={`flex-1 w-full pl-20 md:pl-0 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Node */}
                  <div className="absolute left-8 md:relative md:left-auto md:w-16 h-16 flex items-center justify-center shrink-0 -translate-x-1/2 md:translate-x-0">
                    <motion.div 
                      className="w-12 h-12 rounded-full bg-[var(--bg-primary)] border-4 border-[var(--accent-cyan)] shadow-[0_0_20px_var(--accent-cyan)] flex items-center justify-center text-white font-bold text-xl relative z-10"
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {step.step}
                    </motion.div>
                  </div>

                  {/* Empty Spacer Half (Desktop only) */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
