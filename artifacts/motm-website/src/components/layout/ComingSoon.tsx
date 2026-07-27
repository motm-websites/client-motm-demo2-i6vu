import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { usePopupForm } from '@/context/PopupFormContext';

export default function ComingSoon() {
  const { openPopup } = usePopupForm();

  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-4 relative overflow-hidden blueprint-grid">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-[var(--accent-cyan)] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full text-center relative z-10"
      >
        <div className="inline-flex items-center gap-1.5 shrink-0 mb-8 opacity-50">
          <span className="font-heading font-bold text-xl tracking-tight text-white flex items-center">
            MOTM
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] ml-0.5 mb-2 block" />
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-gradient pb-2">
          Coming Soon
        </h1>
        
        <p className="text-xl text-[var(--text-secondary)] mb-12 max-w-xl mx-auto">
          We're building this section. In the meantime, book a strategy call to learn more about how we can help your business.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="text-[var(--text-secondary)] hover:text-white transition-colors order-2 sm:order-1 px-6 py-3">
            ← Back to Home
          </Link>
          <Button onClick={() => openPopup()} className="w-full sm:w-auto order-1 sm:order-2">
            Book a Strategy Call
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
