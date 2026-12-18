import { person } from '../data';
import { scrollToId } from '../hooks/motion';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © 2026 {person.first} {person.last} · Built with React, TypeScript &amp; GSAP
        </p>
        <button onClick={() => scrollToId('home')}>Back to top ↑</button>
      </div>
    </footer>
  );
}
