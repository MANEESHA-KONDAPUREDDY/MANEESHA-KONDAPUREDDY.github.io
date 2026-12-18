import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { scrollToId } from '../hooks/motion';

const LINKS = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['ask', 'Ask me'],
  ['contact', 'Contact'],
] as const;

export default function Nav() {
  const bar = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useGSAP(() => {
    // Reading progress along the top edge.
    gsap.to(bar.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    // Hide while scrolling down, show again on the way up.
    ScrollTrigger.create({
      start: 120,
      end: 'max',
      onUpdate: (self) => nav.current?.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 400),
      onToggle: (self) => nav.current?.classList.toggle('is-solid', self.isActive),
    });
    // Highlight the section currently in view.
    ['home', ...LINKS.map(([id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) ScrollTrigger.create({ trigger: el, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => s.isActive && setActive(id) });
    });
  });

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header ref={nav} className={`nav ${open ? 'is-open' : ''}`}>
      <div className="nav-progress" ref={bar} />
      <div className="nav-inner">
        <button className="wordmark" onClick={() => go('home')} aria-label="Back to top">
          Maneesha<span>.</span>
        </button>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map(([id, label]) => (
            <button key={id} className={active === id ? 'is-active' : ''} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </nav>
        <button className="btn btn-small nav-cta" onClick={() => go('contact')}>
          Hire me
        </button>
        <button className="nav-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>
      <div className="nav-sheet" aria-hidden={!open}>
        {LINKS.map(([id, label], i) => (
          <button key={id} onClick={() => go(id)} style={{ transitionDelay: `${open ? 60 + i * 40 : 0}ms` }}>
            <small>0{i + 1}</small>
            {label}
          </button>
        ))}
      </div>
    </header>
  );
}
