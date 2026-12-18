import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { experience } from '../data';
import { reducedMotion } from '../hooks/motion';
import SectionTitle from './SectionTitle';

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      // The timeline rail fills as you scroll through the jobs.
      gsap.fromTo(q('.rail-fill'), { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: q('.timeline'), start: 'top 70%', end: 'bottom 60%', scrub: true },
      });
      q('.job').forEach((job) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: job, start: 'top 80%', once: true } });
        tl.from(job.querySelector('.job-dot'), { scale: 0, duration: 0.5, ease: 'back.out(3)' })
          .fromTo(job.querySelector('.job-card'), { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }, '<0.1')
          .from(job.querySelectorAll('li, .tag'), { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.05 }, '-=0.5');
      });
    },
    { scope: root }
  );

  return (
    <section className="section" id="experience" ref={root}>
      <div className="container">
        <SectionTitle index="03" title="Experience" />
        <div className="timeline">
          <div className="rail" aria-hidden="true">
            <div className="rail-fill" />
          </div>
          {experience.map((job) => (
            <article className="job" key={job.company}>
              <span className="job-dot" aria-hidden="true" />
              <div className="job-card">
                <header>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="job-company">
                      {job.company} <span>· {job.place}</span>
                    </p>
                  </div>
                  <time>{job.period}</time>
                </header>
                <ul>
                  {job.points.map((p) => (
                    <li key={p.text}>
                      {p.text}
                      {p.link && (
                        <>
                          {' '}
                          <a href={p.link.href} target="_blank" rel="noreferrer">
                            {p.link.label} ↗
                          </a>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="tags">
                  {job.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
