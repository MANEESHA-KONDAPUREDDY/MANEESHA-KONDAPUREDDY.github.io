import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { startSmoothScroll } from './hooks/motion';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import AskMe from './components/AskMe';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const stop = startSmoothScroll();
    // Fonts and images change heights after first paint; re-measure scroll triggers then.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => {
      stop();
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <AskMe />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
