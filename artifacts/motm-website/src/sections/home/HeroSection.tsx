import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePopupForm } from '@/context/PopupFormContext';
import { blurReveal, staggerContainer, fadeUp } from '@/lib/animations';

export function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 350]);
  const { openPopup } = usePopupForm();

  const handleScrollToProblem = () => {
    document.getElementById('real-problem')?.scrollIntoView({ behavior: 'smooth' });
  };

  const titleWords = "Predictable Growth.".split(" ");

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      
      {/* Background layer */}
      <motion.div 
        className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,#050B16_0%,#000308_100%)]"
        style={{ y }}
      >
        {/* Hero poster image */}
        <div id="hero-media-layer" className="absolute inset-0 w-full h-full">
          <img
            src="/images/hero-poster.webp"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        {/* Dark overlay so text remains legible */}
        <div className="absolute inset-0 bg-[var(--bg-primary)] opacity-70 z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,11,22,0.25)_0%,rgba(5,11,22,0.75)_100%)] z-20" />
      </motion.div>

      {/* Content Stack */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 text-center mt-12 md:mt-0">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6 md:gap-8"
        >
          <motion.div variants={fadeUp}>
            <Badge dot dotColor="cyan" className="mb-4">
              B2B Lead Generation Partner for Industrial &amp; Engineering Companies
            </Badge>
          </motion.div>

          <motion.div variants={fadeUp}>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium">
              Most industrial businesses are busy. Few build pipelines.
            </p>
          </motion.div>

          <h1 className="text-[clamp(52px,8vw,110px)] font-heading font-extrabold leading-[1.1] tracking-tight">
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                variants={blurReveal}
                className="inline-block mr-[0.2em] text-gradient last:mr-0 pb-4"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed mt-4">
            We build structured sales systems for engineering and manufacturing businesses — so your pipeline grows predictably, not by chance.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full sm:w-auto">
            <Button onClick={() => openPopup()} className="w-full sm:w-auto h-14 text-lg px-8">
              Book a Free Strategy Call
            </Button>
            <Button variant="outline" onClick={handleScrollToProblem} className="w-full sm:w-auto h-14 text-lg px-8">
              See How We Work
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[var(--text-muted)]"
      >
        <span className="text-xs tracking-widest uppercase font-mono">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

    </section>
  );
}
