import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { siFreecodecamp } from 'simple-icons';

import { certifications, education } from '../data';
import { reducedMotion } from '../hooks/motion';
import Counter from './Counter';
import SectionTitle from './SectionTitle';

const R = 54;
const C = 2 * Math.PI * R;

/** A progress ring (solid pink or blue) that fills when it scrolls into view. */
function Ring({ value, max, unit, decimals, size, tone }: { value: number; max: number; unit: string; decimals: number; size: 'lg' | 'sm'; tone: 'pink' | 'blue' }) {
  return (
    <div className={`ring ring-${size} ring-${tone}`}>
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <circle className="ring-track" cx="64" cy="64" r={R} />
        <circle
          className="ring-fill"
          cx="64"
          cy="64"
          r={R}
          strokeDasharray={C}
          strokeDashoffset={C * (1 - value / max)}
          data-offset={C * (1 - value / max)}
        />
      </svg>
      <div className="ring-label">
        <strong>
          <Counter value={value} decimals={decimals} suffix={unit === '%' ? '%' : ''} />
        </strong>
        <span>{unit === '%' ? 'Score' : `${unit} / ${max}`}</span>
      </div>
    </div>
  );
}

const Cap = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z" />
    <path d="M6 11.3v4.2c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.2" />
    <path d="M22 9.5v5" />
  </svg>
);

const Award = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="9" r="6" />
    <path d="m8.5 13.8-1.5 7.2 5-2.6 5 2.6-1.5-7.2" />
  </svg>
);

const SCHOOL_NOTE: Record<string, string> = { 'Class XII': 'Higher secondary', 'Class X': 'Secondary school' };

export default function Education() {
  const root = useRef<HTMLElement>(null);
  const [degree, ...schools] = education;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (reducedMotion()) return;
      gsap.fromTo(q('.edu-card, .edu-subtitle, .cert-card'), { y: 40, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
      });
      q('.ring-fill').forEach((c) => {
        gsap.fromTo(c, { strokeDashoffset: C }, {
          strokeDashoffset: Number(c.getAttribute('data-offset')),
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: c, start: 'top 85%', once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="section education" id="education" ref={root}>
      <div className="container">
        <SectionTitle index="06" title="Education" />
        <div className="edu-layout">
          <article className="edu-card edu-degree">
            <div className="edu-degree-text">
              <span className="edu-icon">
                <Cap />
              </span>
              <p className="edu-eyebrow">Degree · {degree.period}</p>
              <h3>{degree.title}</h3>
              <p className="edu-place">{degree.place}</p>
              <div className="edu-chips">
                <span>Computer Science</span>
                <span>2026 graduate</span>
              </div>
            </div>
            <Ring value={degree.value} max={degree.max} unit={degree.unit} decimals={degree.decimals} size="lg" tone="blue" />
          </article>
          {schools.map((e, i) => (
            <article className="edu-card edu-school" key={e.title}>
              <Ring value={e.value} max={e.max} unit={e.unit} decimals={e.decimals} size="sm" tone={i === 0 ? 'pink' : 'blue'} />
              <div>
                <h3>{e.title}</h3>
                <p>{SCHOOL_NOTE[e.title]}</p>
              </div>
            </article>
          ))}
        </div>
        <h3 className="edu-subtitle">Certifications</h3>
        <div className="certs-row">
          {certifications.map((c) => {
            const fcc = c.by === 'freeCodeCamp';
            return (
              <article className="cert-card" key={c.title}>
                <span className={`cert-icon ${fcc ? 'is-fcc' : ''}`}>
                  {fcc ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={siFreecodecamp.path} fill="currentColor" />
                    </svg>
                  ) : (
                    <Award />
                  )}
                </span>
                <div>
                  <h4>{c.title}</h4>
                  <p>
                    {c.by} · {c.when}
                  </p>
                </div>
                <span className="cert-badge">Certified</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
