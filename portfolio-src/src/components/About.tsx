import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { about } from '../data';
import { reducedMotion } from '../hooks/motion';
import SectionTitle from './SectionTitle';

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(q('.about-lead, .about-body p, .about-highlights li, .fact'), { y: 24, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: { trigger: q('.about-grid'), start: 'top 80%', once: true },
      });
    },
    { scope: root }
  );

  return (
    <section className="section" id="about" ref={root}>
      <div className="container">
        <SectionTitle index="01" title="About me" />
        <div className="about-grid">
          <div className="about-body">
            <p className="about-lead">{about.lead}</p>
            {about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul className="about-highlights">
              {about.highlights.map((h) => (
                <li key={h}>
                  <span aria-hidden="true">✓</span> {h}
                </li>
              ))}
            </ul>
          </div>
          <dl className="facts">
            {about.facts.map((f) => (
              <div className="fact" key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
