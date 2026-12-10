// Version B: home page plus a separate page for each project (preferred).
import { useEffect, useState } from 'react';
import { projects } from './content.js';
import { SkipLink, Header, Hero, Skills, Work, About, CaseStudy, Resume, Contact, Footer } from './components.jsx';

const caseIds = projects.filter((p) => p.sections.length > 0).map((p) => p.id);
const pages = ['about', 'projects', ...caseIds, 'resume'];

function readRoute() {
  const r = window.location.hash.replace(/^#\/?/, '');
  return pages.includes(r) ? r : 'home';
}

export default function LayoutB() {
  // State: which page is showing. The UI is a function of this value.
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const onHash = () => {
      const next = readRoute();
      setRoute(next);
      if (window.location.hash === '#work') return;
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus();
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    const titles = { home: 'Mayumi Zurita · Portfolio', about: 'About · Mayumi Zurita', projects: 'Projects · Mayumi Zurita', tshirt: 'Cotton Fold · Mayumi Zurita', fixwise: 'FixWise · Mayumi Zurita', portfolio: 'This portfolio · Mayumi Zurita', resume: 'Résumé · Mayumi Zurita' };
    document.title = titles[route];
  }, [route]);

  const nav = [
    { label: 'Home', href: '#/', current: route === 'home' },
    { label: 'About', href: '#/about', current: route === 'about' },
    { label: 'Projects', href: '#/projects', current: ['projects', ...caseIds].includes(route) },
    { label: 'Résumé', href: '#/resume', current: route === 'resume' },
  ];
  const hrefFor = (p) => (caseIds.includes(p.id) ? `#/${p.id}` : null);
  const byId = (id) => projects.find((p) => p.id === id);

  return (
    <>
      <SkipLink />
      <Header nav={nav} />
      <main id="main" tabIndex={-1} className="wrap">
        {route === 'home' && (<><Hero workHref="#/projects" /><Skills /><div id="work"><Work hrefFor={hrefFor} /></div><About /><Contact /></>)}
        {route === 'projects' && <div className="page-top"><Work hrefFor={hrefFor} headingLevel={1} title="Projects" /></div>}
        {route === 'about' && (<><div className="page-top"><About headingLevel={1} /></div><Contact /></>)}
        {caseIds.includes(route) && (<><CaseStudy project={byId(route)} /><p className="back"><a href="#/projects">← All projects</a></p></>)}
        {route === 'resume' && <Resume />}
      </main>
      <Footer other={<>Version B: home page with separate pages · <a href="one-page.html">See Version A (one page)</a></>} />
    </>
  );
}
