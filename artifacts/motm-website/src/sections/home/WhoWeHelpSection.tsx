import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Factory, Cog, Settings, Zap, Building } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { staggerContainer, fadeUp } from '@/lib/animations';

const ICONS = [Factory, Cog, Settings, Zap, Building];

// Industry images mapped by targetCustomer index order
const INDUSTRY_IMAGES = [
  "/images/industry-manufacturing.webp",
  "/images/industry-engineering.webp",
  "/images/industry-precision.webp",
  "/images/industry-automation.webp",
  "/images/industry-epc.webp",
];

export function WhoWeHelpSection() {
  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading 
          eyebrow="IDEAL CLIENTS"
          headline="Built for Industrial and Engineering Businesses"
          className="mb-20"
        />

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {COMPANY.targetCustomers.map((customer, i) => {
            const Icon = ICONS[i % ICONS.length];
            const imgSrc = INDUSTRY_IMAGES[i];
            // Center the last item if 5 items on large screen (3 col)
            const isLast = i === COMPANY.targetCustomers.length - 1;
            
            return (
              <motion.div key={customer.id} variants={fadeUp} className={isLast ? "lg:col-start-2" : ""}>
                <GlassCard interactive className="h-full flex flex-col overflow-hidden group">
                  {/* Industry image panel */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={customer.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-panel)]" />
                  </div>

                  <div className="p-8 flex flex-col items-start text-left flex-1">
                    <div className="p-4 bg-[rgba(0,212,255,0.1)] rounded-2xl mb-6">
                      <Icon className="w-8 h-8 text-[var(--accent-cyan)]" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-3">{customer.title}</h3>
                    <p className="text-[var(--text-secondary)] leading-relaxed">{customer.desc}</p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
