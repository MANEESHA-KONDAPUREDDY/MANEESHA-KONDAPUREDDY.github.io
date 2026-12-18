import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

import { contactBlurb, person } from '../data';
import { reducedMotion } from '../hooks/motion';
import Magnetic from './Magnetic';

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      const split = SplitText.create(q('.contact-title'), { type: 'words,chars', mask: 'chars' });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } });
      tl.from(split.chars, { yPercent: 120, duration: 1, ease: 'expo.out', stagger: 0.012 })
        .from(q('.contact-blurb, .contact-actions'), { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, '-=0.6')
        .from(q('.contact-card'), { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, '-=0.5');
      return () => split.revert();
    },
    { scope: root }
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const cards = [
    { label: 'Email', value: person.email, href: `mailto:${person.email}` },
    { label: 'Phone', value: person.phone, href: person.phoneHref },
    { label: 'GitHub', value: person.githubLabel, href: person.github },
    { label: 'LinkedIn', value: person.linkedinLabel, href: person.linkedin },
  ];

  return (
    <section className="section contact" id="contact" ref={root}>
      <div className="contact-glow" aria-hidden="true" />
      <div className="container">
        <p className="st-index">07 <i /></p>
        <h2 className="contact-title">Let's build something great together.</h2>
        <p className="contact-blurb">{contactBlurb}</p>
        <div className="contact-actions">
          <Magnetic>
            <a className="btn btn-primary btn-big" href={`mailto:${person.email}`}>
              Say hello <span aria-hidden="true">→</span>
            </a>
          </Magnetic>
          <Magnetic>
            <button className="btn btn-ghost btn-big" onClick={copy}>
              {copied ? 'Email copied ✓' : 'Copy email'}
            </button>
          </Magnetic>
        </div>
        <div className="contact-cards">
          {cards.map((c) => (
            <a className="contact-card" key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <span>{c.label}</span>
              <strong>{c.value}</strong>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
