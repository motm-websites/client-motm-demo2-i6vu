import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className = '', interactive = false, ...props }, ref) => {
    
    return (
      <motion.div
        ref={ref}
        className={`bg-[var(--bg-panel)] backdrop-blur-md border border-[var(--border-subtle)] rounded-2xl overflow-hidden relative ${className}`}
        {...(interactive ? {
          whileHover: { y: -4, rotateX: 2, rotateY: -2, transition: { duration: 0.2 } }
        } : {})}
        {...props}
      >
        {interactive && (
          <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 transition-opacity duration-300 hover:opacity-100 shadow-[0_0_20px_var(--border-accent)_inset]" />
        )}
        {children}
      </motion.div>
    );
  }
);
GlassCard.displayName = 'GlassCard';
