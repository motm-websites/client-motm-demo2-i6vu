import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { COMPANY } from '@/data/company';
import { Users, BarChart2, Target, Radio, Award, Eye, Factory } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/lib/animations';

const ICONS = [Users, BarChart2, Target, Radio, Award, Eye, Factory];

export function WhyChooseUsSection() {
  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading 
          eyebrow="OUR EDGE"
          headline="The MOTM Difference"
          className="mb-20"
        />

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {COMPANY.differentiators.map((diff, i) => {
            const Icon = ICONS[i];
            const isLast = i === COMPANY.differentiators.length - 1;
            
            return (
              <motion.div key={i} variants={fadeUp} className={isLast ? "lg:col-start-2" : ""}>
                <GlassCard interactive className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 h-full">
                  <div className="p-3 bg-[rgba(0,212,255,0.1)] text-[var(--accent-cyan)] rounded-xl shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-white leading-tight">{diff}</h4>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
