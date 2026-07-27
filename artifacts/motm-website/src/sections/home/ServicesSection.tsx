import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { COMPANY } from '@/data/company';
import { Target, Radio, TrendingUp, Users } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/lib/animations';

const ICONS = {
  "abm": Target,
  "omnichannel": Radio,
  "lead-gen": TrendingUp,
  "embedded-team": Users
};

export function ServicesSection() {
  const displayServices = COMPANY.services.filter(s => Object.keys(ICONS).includes(s.id));

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading 
          eyebrow="WHAT WE DO"
          headline="Full-Spectrum B2B Growth Services"
          className="mb-20"
        />

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {displayServices.map((service) => {
            const Icon = ICONS[service.id as keyof typeof ICONS];
            
            return (
              <motion.div key={service.id} variants={fadeUp}>
                <Link href="/services">
                  <GlassCard interactive className="group h-full p-8 md:p-10 flex flex-col relative overflow-hidden min-h-[320px]">
                    {/* Background Texture Icon */}
                    <Icon className="absolute -bottom-10 -right-10 w-64 h-64 text-white opacity-[0.03] group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
                    
                    <div className="relative z-10 flex-1">
                      <div className="p-4 bg-[rgba(255,255,255,0.05)] rounded-2xl inline-flex mb-8 group-hover:bg-[rgba(0,212,255,0.1)] group-hover:text-[var(--accent-cyan)] transition-colors">
                        <Icon className="w-8 h-8" />
                      </div>
                      
                      <h3 className="text-2xl font-heading font-bold text-white mb-4 pr-12">
                        {service.title}
                      </h3>
                      
                      <p className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-sm">
                        {service.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-8 flex items-center text-[var(--accent-cyan)] font-medium opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0">
                      Explore Service <span className="ml-2">→</span>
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
