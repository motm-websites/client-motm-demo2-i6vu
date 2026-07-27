import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  dot?: boolean;
  dotColor?: 'cyan' | 'amber';
  className?: string;
}

export function Badge({ children, dot = false, dotColor = 'cyan', className = '' }: BadgeProps) {
  const colorClass = dotColor === 'cyan' ? 'bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan)]' : 'bg-[var(--signal-amber)] shadow-[0_0_8px_var(--signal-amber)]';
  
  return (
    <div className={`inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-3 py-1 text-xs md:text-sm font-medium ${className}`}>
      {dot && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${colorClass}`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${colorClass}`}></span>
        </span>
      )}
      <span>{children}</span>
    </div>
  );
}
