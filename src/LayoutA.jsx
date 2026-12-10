// Version A: one long page (intro, work, About, résumé, contact).
// Project case studies open as their own pages, like Version B.
import { useEffect, useState } from 'react';
import { projects } from './content.js';
import { SkipLink, Header, Hero, Skills, Work, About, CaseStudy, Resume, Contact, Footer } from './components.jsx';

const caseIds = projects.filter((p) => p.sections.length > 0).map((p) => p.id);

function readCase() {
  const r = window.location.hash.replace(/^#\//, '');
  return window.location.hash.startsWith('#/') && caseIds.includes(r) ? r : null;
}

export default function LayoutA() {
  // State: which case study is open, or null for the long page.
  const [open, setOpen] = useState(readCase);
  useEffect(() => {
    const onHash = () => {
      const next = readCase();
      setOpen(next);
      if (next) { window.scrollTo(0, 0); document.getElementById('main')?.focus(); return; }
      // Back on the long page: jump to the section once it has rendered.
      const id = window.location.hash.slice(1);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    document.title = open ? `${projects.find((p) => p.id === open).title} · Mayumi Zurita` : 'Mayumi Zurita · Portfolio (one page)';
  }, [open]);

  const nav = [
    { label: 'Home', href: '#top' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Résumé', href: '#resume' },
  ];
  return (
    <>
      <SkipLink />
      <Header nav={nav} />
      <main id="main" tabIndex={-1} className="wrap">
        {open ? (
          <>
            <CaseStudy project={projects.find((p) => p.id === open)} />
            <p className="back"><a href="#work">← All projects</a></p>
          </>
        ) : (
          <>
            <div id="top"><Hero workHref="#work" /><Skills /></div>
            <div id="work"><Work hrefFor={(p) => (caseIds.includes(p.id) ? `#/${p.id}` : null)} /></div>
            <div id="about"><About /></div>
            <div id="resume" className="divider"><Resume headingLevel={2} /></div>
            <Contact />
          </>
        )}
      </main>
      <Footer other={<>Version A: one long page · <a href="./">See Version B (home page with separate pages)</a></>} />
    </>
  );
}
