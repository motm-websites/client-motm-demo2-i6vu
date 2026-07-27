import React, { useEffect, useState } from 'react';
import { useInView } from 'framer-motion';

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export function Counter({ value, suffix = '', prefix = '', duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isInView) {
      let start = 0;
      const end = value;
      const totalSteps = 30; // 30 steps
      const stepTime = Math.abs(Math.floor((duration * 1000) / totalSteps));
      const increment = end / totalSteps;

      timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, stepTime);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [value, duration, isInView]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
}
