import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { COMPANY } from '@/data/company';
import { Factory, Building2, Settings2, Zap, CheckCircle2 } from 'lucide-react';
import { usePopupForm } from '@/context/PopupFormContext';

const CATEGORIES = [
  { id: 'industrial', title: "Industrial Manufacturer", icon: Factory },
  { id: 'epc', title: "EPC / Engineering Firm", icon: Building2 },
  { id: 'precision', title: "Precision Components / MNC", icon: Settings2 },
  { id: 'automation', title: "Automation Company", icon: Zap }
];

export function AssessmentSection() {
  const { openPopup } = usePopupForm();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("");
  const [symptoms, setSymptoms] = useState<string[]>([]);

  const toggleSymptom = (s: string) => {
    setSymptoms(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const getResultBand = () => {
    if (symptoms.length === 0) return { band: 'LOW', color: 'cyan', text: "Your sales foundation looks solid. A quick audit could reveal hidden growth." };
    if (symptoms.length <= 2) return { band: 'ELEVATED', color: 'amber', text: "These gaps are costing you qualified deals. Action recommended." };
    return { band: 'HIGH', color: 'red', text: "Your sales system needs urgent attention. A specialist review is advised." };
  };

  const band = getResultBand();
  // We want to fill 0%, 50%, or 100% of the half-circle depending on symptoms.
  // We have 6 pain points, let's say max is 5 for the gauge logic.
  const percentage = Math.min(symptoms.length / 5, 1);

  return (
    <section className="py-32 relative bg-[var(--bg-secondary)] border-y border-[var(--border-subtle)]">
      <div className="max-w-4xl mx-auto px-4">
        <SectionHeading 
          eyebrow="THE CONVERSION ENGINE"
          headline="Is Your Business Missing Growth Opportunities?"
          subheadline="Answer 3 quick questions — get an honest read on your sales system."
          className="mb-16"
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h3 className="text-xl font-semibold text-center mb-6">Select your primary business category:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CATEGORIES.map(cat => (
                    <GlassCard 
                      key={cat.id} 
                      interactive 
                      className={`p-6 cursor-pointer flex items-center gap-4 transition-colors ${category === cat.title ? 'border-[var(--accent-cyan)] bg-[rgba(0,212,255,0.05)]' : ''}`}
                      onClick={() => {
                        setCategory(cat.title);
                        setTimeout(() => setStep(2), 400);
                      }}
                    >
                      <div className={`p-4 rounded-xl ${category === cat.title ? 'bg-[var(--accent-cyan)] text-black' : 'bg-[rgba(255,255,255,0.05)] text-[var(--accent-cyan)]'}`}>
                        <cat.icon className="w-8 h-8" />
                      </div>
                      <span className="font-heading font-semibold text-lg">{cat.title}</span>
                    </GlassCard>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Select all current challenges:</h3>
                  <p className="text-[var(--text-secondary)] text-sm">Be honest. {symptoms.length} selected.</p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-3">
                  {COMPANY.painPoints.slice(0, 5).map(s => (
                    <button
                      key={s}
                      onClick={() => toggleSymptom(s)}
                      className={`px-6 py-4 rounded-xl text-left border transition-all text-sm md:text-base font-medium ${symptoms.includes(s) ? 'border-[var(--signal-amber)] bg-[rgba(245,158,11,0.1)] text-white shadow-[0_0_15px_rgba(245,158,11,0.2)]' : 'border-[var(--border-subtle)] hover:border-gray-500 text-[var(--text-secondary)] bg-[var(--bg-panel)]'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-8 border-t border-[var(--border-subtle)]">
                  <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
                  <Button onClick={() => setStep(3)}>Analyze Results →</Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[var(--bg-panel)] border border-[var(--border-subtle)] rounded-3xl p-8 md:p-12 text-center"
              >
                {/* SVG Gauge using pathLength */}
                <div className="relative w-48 h-24 mx-auto mb-8 overflow-hidden">
                  <svg className="w-full h-full" viewBox="0 0 160 80">
                    <path d="M 10,80 A 70,70 0 0,1 150,80" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" strokeLinecap="round" />
                    <motion.path 
                      d="M 10,80 A 70,70 0 0,1 150,80" 
                      fill="none" 
                      stroke={`var(--${band.color === 'cyan' ? 'accent-cyan' : band.color === 'amber' ? 'signal-amber' : 'signal-red'})`} 
                      strokeWidth="12" 
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: percentage || 0.05 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute bottom-0 left-0 right-0 text-center">
                    <span className="text-3xl font-heading font-bold block leading-none">{band.band}</span>
                    <span className="text-xs tracking-widest text-[var(--text-muted)] uppercase">Risk Level</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4">{band.text}</h3>
                
                {symptoms.length > 0 && (
                  <div className="bg-[rgba(0,0,0,0.3)] rounded-xl p-6 mb-8 text-left inline-block w-full max-w-md mx-auto">
                    <h4 className="text-sm font-semibold mb-3 text-[var(--text-secondary)] uppercase tracking-wider">Identified Gaps:</h4>
                    <ul className="space-y-2">
                      {symptoms.map(s => (
                        <li key={s} className="flex items-start gap-2 text-sm text-white">
                          <CheckCircle2 className="w-4 h-4 text-[var(--accent-cyan)] shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-xs text-[var(--text-muted)] mb-8">
                  Based on what you selected. A real assessment confirms actual condition.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button variant="ghost" onClick={() => { setStep(1); setSymptoms([]); setCategory(""); }}>
                    ↻ Restart
                  </Button>
                  <Button onClick={() => openPopup("Lead Generation", { category, symptoms })}>
                    Get a Free Sales Assessment
                  </Button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
