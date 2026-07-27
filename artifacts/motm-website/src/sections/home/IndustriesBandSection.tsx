import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Marquee } from '@/components/ui/Marquee';
import { COMPANY } from '@/data/company';
import { Factory, Cog, Settings2, Zap, Building2 } from 'lucide-react';

const ICONS = [Factory, Cog, Settings2, Zap, Building2];

export function IndustriesBandSection() {
  return (
    <section className="py-24 relative bg-[var(--bg-secondary)] border-y border-[var(--border-subtle)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <span className="text-[var(--accent-cyan)] font-mono text-sm tracking-[0.2em] uppercase font-semibold block mb-2">
            SECTORS WE SERVE
          </span>
          <h2 className="text-3xl font-heading font-bold text-white">
            Specialized Industry Focus
          </h2>
        </div>
        <Link href="/industries" className="text-white hover:text-[var(--accent-cyan)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] px-6 py-2.5 rounded-full transition-colors text-sm font-medium whitespace-nowrap">
          View All Industries →
        </Link>
      </div>

      <div className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--bg-secondary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--bg-secondary)] to-transparent z-10 pointer-events-none" />
        
        <Marquee direction="right" speed="normal">
          {COMPANY.industries.map((ind, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div 
                key={i}
                className="flex items-center gap-3 bg-[var(--bg-panel)] border border-[var(--border-subtle)] backdrop-blur-sm rounded-full px-6 py-3 shrink-0 group hover:border-[var(--accent-cyan)] transition-colors"
              >
                <Icon className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent-cyan)] transition-colors" />
                <span className="font-semibold text-white tracking-wide">{ind}</span>
              </div>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
}
