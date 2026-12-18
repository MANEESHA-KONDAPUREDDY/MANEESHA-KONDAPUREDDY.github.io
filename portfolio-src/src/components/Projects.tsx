import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { person, projects, type Project } from '../data';
import { reducedMotion } from '../hooks/motion';
import SectionTitle from './SectionTitle';

function Shot({ p }: { p: Project }) {
  if (!p.shot) {
    // Kiyaraa has no public deployment, so show a small illustration of its booking flow.
    return (
      <div className="shot shot-mock" aria-hidden="true">
        <div className="mock-head">
          <strong>Kiyaraa</strong>
          <span>Check-in → Check-out</span>
        </div>
        <div className="mock-room">Deluxe <em>Available</em></div>
        <div className="mock-room is-picked">Suite <em>Selected</em></div>
        <div className="mock-room">Villa <em>2 left</em></div>
        <div className="mock-pay">Pay with Razorpay →</div>
        <div className="mock-ok">✓ Booking confirmed</div>
      </div>
    );
  }
  return (
    <div className="shot">
      <div className="shot-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{p.urlLabel}</span>
      </div>
      <div className="shot-view">
        <img src={p.shot} alt={`Screenshot of ${p.title}`} loading="lazy" decoding="async" />
      </div>
      <span className="shot-hint">Hover to scroll ↓</span>
    </div>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  const href = p.url ?? p.code;
  return (
    <article className="project-card">
      <span className="project-no">{String(i + 1).padStart(2, '0')}</span>
      <Shot p={p} />
      <div className="project-body">
        <p className="project-kind">{p.kind}</p>
        <h3>{p.title}</h3>
        <p className="project-desc">{p.description}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        {href && (
          <a className="project-link" href={href} target="_blank" rel="noreferrer">
            {p.url ? 'Visit live site' : 'View code on GitHub'} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

const AUTO_MS = 3800;

const Arrow = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === 'left' ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
  </svg>
);

/**
 * A carousel of equal-size project cards: arrows on both sides, swipe or trackpad, and an
 * auto-scroll that moves one card at a time. Auto-scroll pauses while the pointer or focus is on
 * the cards, while the section is off screen, and can be switched off.
 */
export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(1);
  const [thumb, setThumb] = useState({ left: 0, width: 100 });
  const [auto, setAuto] = useState(() => !reducedMotion());
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(false);
  const [tick, setTick] = useState(0);
  const touchTimer = useRef<number>(0);

  // Scroll positions where each card lines up with the left edge (clamped to the end).
  const stops = useCallback(() => {
    const v = view.current!;
    const cards = [...v.querySelectorAll<HTMLElement>('.project-card')];
    const max = v.scrollWidth - v.clientWidth;
    const first = cards[0]?.offsetLeft ?? 0;
    return { v, max, at: cards.map((c) => Math.min(max, c.offsetLeft - first)) };
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      const { v, max, at } = stops();
      const x = v.scrollLeft;
      let to: number;
      if (dir === 1) to = x >= max - 4 ? 0 : (at.find((p) => p > x + 4) ?? max);
      else to = x <= 4 ? max : ([...at].reverse().find((p) => p < x - 4) ?? 0);
      v.scrollTo({ left: to, behavior: reducedMotion() ? 'auto' : 'smooth' });
      setTick((t) => t + 1);
    },
    [stops]
  );

  const onScroll = () => {
    const { v, max, at } = stops();
    const x = v.scrollLeft;
    let i = 0;
    at.forEach((p, k) => {
      if (Math.abs(p - x) < Math.abs(at[i] - x)) i = k;
    });
    setCurrent(Math.min(projects.length, i + 1));
    setThumb({ left: (x / v.scrollWidth) * 100, width: (v.clientWidth / v.scrollWidth) * 100 });
    if (max <= 0) setThumb({ left: 0, width: 100 });
  };

  // Auto-scroll: one card every few seconds.
  useEffect(() => {
    if (!auto || hold || !inView) return;
    const id = window.setTimeout(() => go(1), AUTO_MS);
    return () => window.clearTimeout(id);
  }, [auto, hold, inView, tick, go]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (view.current) io.observe(view.current);
    onScroll();
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(touchTimer.current);
    };
  }, []);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo(gsap.utils.selector(root)('.project-card, .projects-controls'), { y: 50, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: view.current, start: 'top 85%', once: true },
      });
    },
    { scope: root }
  );

  const touch = () => {
    setHold(true);
    window.clearTimeout(touchTimer.current);
    touchTimer.current = window.setTimeout(() => setHold(false), 5000);
  };

  return (
    <section className="section projects" id="projects" ref={root}>
      <div className="container projects-head">
        <SectionTitle index="04" title="Projects" kicker="Live sites. Hover a screenshot to scroll through the real page, or open it." />
        <div className="projects-count" aria-live="polite">
          <strong>{String(current).padStart(2, '0')}</strong> / {String(projects.length).padStart(2, '0')}
        </div>
      </div>
      <div
        className="projects-stage"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
        onTouchStart={touch}
      >
        <button className="proj-arrow prev" onClick={() => go(-1)} aria-label="Previous project">
          <Arrow dir="left" />
        </button>
        <div className="projects-view" ref={view} onScroll={onScroll} tabIndex={-1}>
          <div className="projects-track">
            {projects.map((p, i) => (
              <Card key={p.title} p={p} i={i} />
            ))}
            <a className="project-card project-more" href={person.github} target="_blank" rel="noreferrer">
              <span>More on GitHub</span>
              <strong>↗</strong>
              <small>{person.githubLabel}</small>
            </a>
          </div>
        </div>
        <button className="proj-arrow next" onClick={() => go(1)} aria-label="Next project">
          <Arrow dir="right" />
        </button>
      </div>
      <div className="container projects-controls">
        <div className="proj-progress" aria-hidden="true">
          <i style={{ left: `${thumb.left}%`, width: `${thumb.width}%` }} />
        </div>
        <button className={`proj-auto ${auto ? 'is-on' : ''}`} onClick={() => setAuto((a) => !a)} aria-pressed={auto}>
          <span className="proj-auto-icon" aria-hidden="true">
            {auto ? '❚❚' : '▶'}
          </span>
          Auto-scroll {auto ? 'on' : 'off'}
          {auto && <i key={tick} className={`proj-auto-timer ${hold || !inView ? 'is-paused' : ''}`} style={{ animationDuration: `${AUTO_MS}ms` }} />}
        </button>
      </div>
    </section>
  );
}
