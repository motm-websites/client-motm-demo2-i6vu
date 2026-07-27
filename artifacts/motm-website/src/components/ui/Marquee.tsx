import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  speed?: 'normal' | 'slow' | 'fast';
  pauseOnHover?: boolean;
  className?: string;
}

export function Marquee({ children, direction = 'left', speed = 'normal', pauseOnHover = true, className = '' }: MarqueeProps) {
  const speedClass = speed === 'slow' ? 'duration-[60s]' : speed === 'fast' ? 'duration-[15s]' : 'duration-[30s]';
  const animationClass = direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse';
  const pauseClass = pauseOnHover ? 'group-hover:[animation-play-state:paused]' : '';

  return (
    <div className={`flex overflow-hidden group w-full ${className}`}>
      <div className={`flex min-w-full shrink-0 items-center justify-around gap-6 py-4 ${animationClass} ${speedClass} ${pauseClass}`}>
        {children}
      </div>
      <div className={`flex min-w-full shrink-0 items-center justify-around gap-6 py-4 ${animationClass} ${speedClass} ${pauseClass}`} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
