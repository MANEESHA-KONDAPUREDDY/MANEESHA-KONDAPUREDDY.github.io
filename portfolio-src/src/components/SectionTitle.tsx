import { useRef } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

import { reducedMotion } from '../hooks/motion';

/** "01 — About me": the number slides in and the title rises word by word from a mask. */
export default function SectionTitle({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const h = ref.current!.querySelector('h2')!;
      const split = SplitText.create(h, { type: 'words', mask: 'words' });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } });
      tl.from(ref.current!.querySelector('.st-index'), { x: -24, autoAlpha: 0, duration: 0.6, ease: 'power3.out' })
        .from(split.words, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, '-=0.35');
      const kick = ref.current!.querySelector('.st-kicker');
      if (kick) tl.from(kick, { autoAlpha: 0, y: 12, duration: 0.6 }, '-=0.6');
      return () => split.revert();
    },
    { scope: ref }
  );

  return (
    <div className="section-title" ref={ref}>
      <span className="st-index">{index} <i /></span>
      <h2>{title}</h2>
      {kicker && <p className="st-kicker">{kicker}</p>}
    </div>
  );
}
