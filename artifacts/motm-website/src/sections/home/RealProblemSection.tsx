import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Marquee } from '@/components/ui/Marquee';
import { GlassCard } from '@/components/ui/GlassCard';
import { AlertTriangle, PhoneOff, Target, EyeOff, BarChart2, Users } from 'lucide-react';
import { fadeUp } from '@/lib/animations';

const ROW_1 = [
  { icon: AlertTriangle, title: "Inconsistent Pipeline", desc: "No consistent inbound leads for 6+ months" },
  { icon: PhoneOff, title: "Lost Opportunities", desc: "Follow-up gaps costing qualified deals" },
  { icon: Target, title: "Misaligned Focus", desc: "Targeting the wrong industries or titles" }
];

const ROW_2 = [
  { icon: EyeOff, title: "Low Market Presence", desc: "Invisible to the decision-makers that matter" },
  { icon: BarChart2, title: "Unpredictable Growth", desc: "No structured sales process to scale from" },
  { icon: Users, title: "Referral Dependency", desc: "Relying entirely on referrals to survive" }
];

export function RealProblemSection() {
  return (
    <section id="real-problem" className="py-32 relative blueprint-grid">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-20">
        <SectionHeading 
          eyebrow="THE COST OF INACTION"
          headline="The real cost is not stagnant revenue. The real cost is every qualified deal you never knew existed."
          align="center"
        />
      </div>

      <div className="relative flex flex-col gap-6 overflow-hidden py-10">
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        {/* Row 1 - Left */}
        <Marquee direction="left" speed="normal" className="motion-reduce:hidden">
          {ROW_1.map((card, i) => (
            <GlassCard key={i} className="w-[340px] md:w-[420px] p-6 shrink-0 flex items-start gap-4">
              <div className="p-3 bg-[rgba(225,29,72,0.1)] text-[var(--signal-red)] rounded-xl shrink-0">
                <card.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">{card.title}</h4>
                <p className="text-[var(--text-secondary)] text-sm">{card.desc}</p>
              </div>
            </GlassCard>
          ))}
        </Marquee>

        {/* Row 2 - Right */}
        <Marquee direction="right" speed="normal" className="motion-reduce:hidden">
          {ROW_2.map((card, i) => (
            <GlassCard key={i} className="w-[340px] md:w-[420px] p-6 shrink-0 flex items-start gap-4">
              <div className="p-3 bg-[rgba(245,158,11,0.1)] text-[var(--signal-amber)] rounded-xl shrink-0">
                <card.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">{card.title}</h4>
                <p className="text-[var(--text-secondary)] text-sm">{card.desc}</p>
              </div>
            </GlassCard>
          ))}
        </Marquee>

        {/* Fallback grid for reduced motion */}
        <div className="hidden motion-reduce:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
          {[...ROW_1, ...ROW_2].map((card, i) => (
            <GlassCard key={i} className="p-6 flex items-start gap-4">
              <div className="p-3 bg-white/5 rounded-xl shrink-0">
                <card.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">{card.title}</h4>
                <p className="text-[var(--text-secondary)] text-sm">{card.desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-20 text-center">
        <motion.p 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-2xl md:text-3xl font-heading font-medium text-white leading-relaxed"
        >
          Every week without a structured sales system is a week your best prospects are talking to someone else.
        </motion.p>
      </div>
    </section>
  );
}
