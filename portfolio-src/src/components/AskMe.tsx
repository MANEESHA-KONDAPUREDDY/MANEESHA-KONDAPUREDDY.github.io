import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { questions } from '../data';
import { reducedMotion } from '../hooks/motion';
import Avatar, { type AvatarHandle } from './Avatar';
import SectionTitle from './SectionTitle';

/**
 * Fixed questions a recruiter might ask. With a clip, the avatar answers out loud (AI voice);
 * without one, the answer types itself out.
 */
export default function AskMe() {
  const root = useRef<HTMLElement>(null);
  const avatar = useRef<AvatarHandle>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [typed, setTyped] = useState('');
  const hasVideos = questions.some((q) => q.video);
  const active = questions.find((q) => q.id === activeId) ?? null;

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q('.ask-avatar'), { x: -40, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } });
      gsap.fromTo(q('.ask-q'), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: q('.ask-list'), start: 'top 85%', once: true } });
    },
    { scope: root }
  );

  // Typewriter for the text answer.
  useEffect(() => {
    if (!active) return;
    if (reducedMotion()) {
      setTyped(active.a);
      return;
    }
    setTyped('');
    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      setTyped(active.a.slice(0, i));
      if (i >= active.a.length) window.clearInterval(id);
    }, 18);
    return () => window.clearInterval(id);
  }, [active]);

  const ask = (id: string) => {
    const q = questions.find((x) => x.id === id)!;
    setActiveId(id);
    if (q.video) avatar.current?.play(q.video, q.a);
    else avatar.current?.stop();
  };

  return (
    <section className="section section-alt" id="ask" ref={root}>
      <div className="container">
        <SectionTitle index="05" title="Ask me" kicker="Pick a question. I'll answer it." />
        <div className="ask-grid">
          <div className="ask-avatar">
            <Avatar ref={avatar} size="small" label={hasVideos} />
          </div>
          <div className="ask-panel">
            <div className="ask-list" role="list">
              {questions.map((q) => (
                <button
                  key={q.id}
                  role="listitem"
                  className={`ask-q ${activeId === q.id ? 'is-active' : ''}`}
                  onClick={() => ask(q.id)}
                  aria-pressed={activeId === q.id}
                >
                  <span aria-hidden="true">{activeId === q.id ? '●' : '○'}</span> {q.q}
                </button>
              ))}
            </div>
            <div className="ask-answer" aria-live="polite">
              {active ? (
                <>
                  <p className="ask-question">“{active.q}”</p>
                  <p className="ask-text">
                    {typed}
                    {typed.length < active.a.length && <span className="caret" />}
                  </p>
                </>
              ) : (
                <p className="ask-empty">Pick a question above to see my answer.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
