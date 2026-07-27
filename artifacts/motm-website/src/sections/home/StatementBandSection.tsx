import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, blurReveal } from '@/lib/animations';

export function StatementBandSection() {
  const statement = [
    { text: "We don't generate reports. ", highlight: false },
    { text: "We generate pipeline. ", highlight: true },
    { text: "Not another agency. ", highlight: false },
    { text: "An embedded growth engine.", highlight: true }
  ];

  return (
    <section className="py-40 relative bg-[radial-gradient(circle_at_center,var(--bg-secondary)_0%,var(--bg-primary)_100%)] border-y border-[var(--border-subtle)] overflow-hidden">
      <div className="absolute inset-0 blueprint-grid pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <span className="text-[var(--accent-cyan)] font-mono text-sm tracking-[0.2em] uppercase font-semibold mb-8 block">
            WHY TEAMS PICK MOTM
          </span>
          
          <h2 className="text-[clamp(32px,5vw,64px)] font-heading leading-tight tracking-tight mt-8">
            {statement.map((part, i) => (
              <motion.span
                key={i}
                variants={blurReveal}
                className={part.highlight ? "text-gradient font-bold" : "text-[var(--text-secondary)] font-medium"}
              >
                {part.text}
              </motion.span>
            ))}
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
