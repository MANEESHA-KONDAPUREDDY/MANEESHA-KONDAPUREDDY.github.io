import {
  siAngular,
  siBootstrap,
  siCpanel,
  siCss,
  siGit,
  siGithubcopilot,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siPhp,
  siPhpmyadmin,
  siReact,
  siTypescript,
  siVercel,
} from 'simple-icons';

type Icon = { color: string; svg: React.ReactNode };

const logo = (i: { path: string; hex: string }): Icon => ({
  color: `#${i.hex}`,
  svg: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={i.path} fill="currentColor" />
    </svg>
  ),
});

// Hand-drawn line icons for skills that have no logo.
const line = (color: string, body: React.ReactNode): Icon => ({
  color,
  svg: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {body}
    </svg>
  ),
});

const ICONS: Record<string, Icon> = {
  'React.js': logo(siReact),
  TypeScript: logo(siTypescript),
  Angular: logo(siAngular),
  'JavaScript (ES6+)': logo(siJavascript),
  HTML5: logo(siHtml5),
  CSS3: logo(siCss),
  Bootstrap: logo(siBootstrap),
  PHP: logo(siPhp),
  MySQL: logo(siMysql),
  cPanel: logo(siCpanel),
  Vercel: logo(siVercel),
  'GitHub Pages': logo(siGithub),
  phpMyAdmin: logo(siPhpmyadmin),
  'Git & GitHub': logo(siGit),
  'GitHub Copilot': logo(siGithubcopilot),
  SQL: line('#2563eb', (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  )),
  'REST APIs': line('#db2777', (
    <>
      <path d="M8 4H6.5A2.5 2.5 0 0 0 4 6.5V10l-2 2 2 2v3.5A2.5 2.5 0 0 0 6.5 20H8" />
      <path d="M16 4h1.5A2.5 2.5 0 0 1 20 6.5V10l2 2-2 2v3.5a2.5 2.5 0 0 1-2.5 2.5H16" />
      <path d="M9 12h6" />
    </>
  )),
  'Schema design': line('#7c3aed', (
    <>
      <rect x="3" y="3" width="7" height="6" rx="1.5" />
      <rect x="14" y="3" width="7" height="6" rx="1.5" />
      <rect x="14" y="15" width="7" height="6" rx="1.5" />
      <path d="M10 6h4M17.5 9v6" />
    </>
  )),
  'Server-side forms': line('#0891b2', (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2.5" />
      <path d="M8 8h8M8 12h8M8 16h4" />
    </>
  )),
  'C#': {
    color: '#68217a',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <text x="12" y="16.5" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="Sora, sans-serif" fill="currentColor">
          C#
        </text>
      </svg>
    ),
  },
  'VS Code': line('#007acc', <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />),
};

const FALLBACK = line('#2563eb', <circle cx="12" cy="12" r="7" />);

export function skillIcon(name: string): Icon {
  return ICONS[name] ?? FALLBACK;
}
