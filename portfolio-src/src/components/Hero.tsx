import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

import { person, questions, stats } from '../data';
import { reducedMotion, scrollToId } from '../hooks/motion';
import Avatar, { type AvatarHandle } from './Avatar';
import Counter from './Counter';
import Magnetic from './Magnetic';

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const avatar = useRef<AvatarHandle>(null);
  const [talking, setTalking] = useState(false);
  const intro = questions.find((q) => q.id === 'intro' && q.video);
  const toggleIntro = () => {
    if (!intro?.video) return;
    if (talking) avatar.current?.stop();
    else avatar.current?.play(intro.video, intro.a);
  };

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      const name = SplitText.create(q('.hero-name .line'), { type: 'chars', mask: 'chars' });

      // Entrance: the name rises letter by letter, everything else follows.
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
      tl.from(q('.hero-status'), { y: -16, autoAlpha: 0, duration: 0.8 })
        .from(q('.hero-hello'), { y: 20, autoAlpha: 0, duration: 0.8 }, '<0.1')
        .from(name.chars, { yPercent: 115, duration: 1.1, stagger: 0.028 }, '<0.1')
        .from(q('.hero-role > *'), { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, '-=0.8')
        .from(q('.hero-intro, .hero-ctas, .hero-stats'), { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, '-=0.7')
        .from(q('.hero-visual'), { scale: 0.92, autoAlpha: 0, duration: 1.4, ease: 'power3.out' }, 0.2)
        .from(q('.hero-badge'), { scale: 0.6, autoAlpha: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(2)' }, 0.9)
        .from(q('.scroll-cue'), { autoAlpha: 0, duration: 0.8 }, 1.2);

      // Floating badges.
      q('.hero-badge').forEach((b, i) =>
        gsap.to(b, { y: i % 2 ? 10 : -10, duration: 3 + i, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      );

      // Scrolling away: text drifts up faster than the photo, the photo tilts back slightly.
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        .to(q('.hero-copy'), { yPercent: -18, autoAlpha: 0.15, ease: 'none' }, 0)
        .to(q('.hero-visual'), { yPercent: 12, scale: 0.94, rotate: -2, ease: 'none' }, 0)
        .to(q('.hero-aurora'), { yPercent: 30, ease: 'none' }, 0);

      return () => name.revert();
    },
    { scope: root }
  );

  return (
    <section className="hero" id="home" ref={root}>
      <div className="hero-aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-status">
            <span className="pulse" /> {person.status}
          </p>
          <p className="hero-hello">Hello, I'm</p>
          <h1 className="hero-name" aria-label={`${person.first} ${person.last}`}>
            <span className="line">{person.first}</span>
            <span className="line outline">{person.last}</span>
          </h1>
          <div className="hero-role">
            <span>{person.role}</span>
            <span className="dot" aria-hidden="true" />
            <span className="muted">{person.stack}</span>
          </div>
          <p className="hero-intro">{person.intro}</p>
          <div className="hero-ctas">
            <Magnetic>
              <button className="btn btn-primary" onClick={() => scrollToId('projects')}>
                View my work <span aria-hidden="true">→</span>
              </button>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={person.resume} download>
                Download resume <span aria-hidden="true">↓</span>
              </a>
            </Magnetic>
          </div>
          <dl className="hero-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={`hero-visual ${talking ? 'is-talking' : ''}`}>
          <Avatar ref={avatar} size="hero" label={Boolean(intro)} onTalkingChange={setTalking}>
            {intro && (
              <button className={`avatar-play ${talking ? 'is-on' : ''}`} onClick={toggleIntro} aria-pressed={talking}>
                <span className="avatar-play-icon" aria-hidden="true">
                  {talking ? '■' : '▶'}
                </span>
                {talking ? 'Stop' : 'Hear my intro'}
              </button>
            )}
          </Avatar>
          <div className="hero-badge badge-a">
            <strong>Full-Stack</strong>
            <span>React · PHP</span>
          </div>
          <div className="hero-badge badge-b">
            <strong>4 Live Apps</strong>
            <span>In production</span>
          </div>
        </div>
      </div>
      <button className="scroll-cue" onClick={() => scrollToId('about')} aria-label="Scroll to About">
        <span>Scroll</span>
        <i />
      </button>
    </section>
  );
}
