import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'outline' | 'ghost';
  magnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = 'primary', magnetic = false, className = '', ...props }, ref) => {
    
    const baseStyles = "relative inline-flex items-center justify-center font-medium rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)] overflow-hidden text-sm sm:text-base px-6 py-3";
    
    const variants = {
      primary: "bg-[#ffffff] text-[#050B16] hover:bg-[#F1F5F9]",
      outline: "border border-[rgba(255,255,255,0.15)] text-white hover:bg-[rgba(255,255,255,0.05)]",
      ghost: "text-white hover:bg-[rgba(255,255,255,0.05)]"
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      >
        {variant === 'primary' && (
          <span className="absolute inset-0 z-0 animate-sheen pointer-events-none opacity-20 bg-gradient-to-r from-transparent via-[var(--accent-cyan)] to-transparent" />
        )}
        <span className="relative z-10 flex items-center gap-2">{children as React.ReactNode}</span>
      </motion.button>
    );
  }
);
Button.displayName = 'Button';
