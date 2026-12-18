import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';

import { skills } from '../data';
import { finePointer, reducedMotion } from '../hooks/motion';
import SectionTitle from './SectionTitle';
import { skillIcon } from './SkillIcon';

const ALL = 'All';
const tiles = skills.flatMap((s) => s.items.map((name) => ({ name, cat: s.title })));

/**
 * Every skill as its own card with its logo. Tabs filter by area; the cards glide into their
 * new places (GSAP Flip) and tilt toward the pointer.
 */
export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const flip = useRef<Flip.FlipState | null>(null);
  const [cat, setCat] = useState(ALL);
  const [bar, setBar] = useState({ left: 0, width: 0 });

  const shown = cat === ALL ? tiles.length : tiles.filter((t) => t.cat === cat).length;
  const note = skills.find((s) => s.title === cat)?.note ?? `${tiles.length} skills across ${skills.length} areas, all from real project work.`;

  const choose = (next: string) => {
    if (next === cat) return;
    if (!reducedMotion() && grid.current) flip.current = Flip.getState(grid.current.querySelectorAll('.skill-tile'));
    setCat(next);
  };

  // Slide the blue pill under the active tab.
  useLayoutEffect(() => {
    const place = () => {
      const el = tabs.current?.querySelector<HTMLElement>('.skills-tab.is-active');
      if (el) setBar({ left: el.offsetLeft, width: el.offsetWidth });
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [cat]);

  useLayoutEffect(() => {
    const state = flip.current;
    if (!state) return;
    flip.current = null;
    Flip.from(state, {
      duration: 0.6,
      ease: 'power3.inOut',
      absolute: true,
      scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.3 }),
    });
  }, [cat]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (!reducedMotion()) {
        gsap.from(q('.skills-tabs, .skills-meta'), { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: q('.skills-tabs'), start: 'top 88%', once: true } });
        gsap.fromTo(q('.skill-tile'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.035, ease: 'power3.out', scrollTrigger: { trigger: grid.current, start: 'top 85%', once: true } });
      }
      if (!finePointer() || reducedMotion()) return;
      // Tilt toward the pointer.
      const move = (e: PointerEvent) => {
        const tile = (e.target as HTMLElement).closest<HTMLElement>('.skill-tile');
        if (!tile) return;
        const r = tile.getBoundingClientRect();
        tile.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
        tile.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`);
      };
      const leave = (e: PointerEvent) => {
        const tile = (e.target as HTMLElement).closest<HTMLElement>('.skill-tile');
        if (tile && !tile.contains(e.relatedTarget as Node)) {
          tile.style.setProperty('--rx', '0deg');
          tile.style.setProperty('--ry', '0deg');
        }
      };
      const el = grid.current!;
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerout', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerout', leave);
      };
    },
    { scope: root }
  );

  return (
    <section className="section section-alt skills" id="skills" ref={root}>
      <div className="container">
        <SectionTitle index="02" title="Technical skills" />
        <div className="skills-tabs" ref={tabs} role="tablist" aria-label="Skill areas">
          <span className="skills-bar" style={{ left: bar.left, width: bar.width }} aria-hidden="true" />
          {[ALL, ...skills.map((s) => s.title)].map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={`skills-tab ${cat === c ? 'is-active' : ''}`} onClick={() => choose(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="skills-meta">
          <p>{note}</p>
          <span>
            <strong>{String(shown).padStart(2, '0')}</strong> skills
          </span>
        </div>
        <div className="skills-tiles" ref={grid}>
          {tiles.map((t) => {
            const icon = skillIcon(t.name);
            const on = cat === ALL || cat === t.cat;
            return (
              <div className={`skill-tile ${on ? '' : 'is-hidden'}`} key={t.name} style={{ '--c': icon.color } as React.CSSProperties} aria-hidden={!on}>
                <span className="skill-icon">{icon.svg}</span>
                <span className="skill-name">{t.name}</span>
                <span className="skill-cat">{t.cat}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
