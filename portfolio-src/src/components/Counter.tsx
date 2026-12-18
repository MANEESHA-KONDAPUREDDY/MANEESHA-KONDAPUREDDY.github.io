import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { reducedMotion } from '../hooks/motion';

/** Counts up from 0 when it scrolls into view. Shows the final number without JS motion. */
export default function Counter({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = value.toFixed(decimals);

  useGSAP(() => {
    if (reducedMotion()) return;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: value,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
      onUpdate: () => { if (ref.current) ref.current.textContent = obj.v.toFixed(decimals); },
    });
    if (ref.current) ref.current.textContent = (0).toFixed(decimals);
  });

  return (
    <span className="counter">
      <span ref={ref}>{final}</span>
      {suffix}
    </span>
  );
}
