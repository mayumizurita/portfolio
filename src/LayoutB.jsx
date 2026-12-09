// Version B: home page plus a separate page for each project (preferred).
import { useEffect, useState } from 'react';
import { projects } from './content.js';
import { SkipLink, Header, Intro, QuickFacts, AboutMe, TargetRole, ProjectGrid, CaseStudy, AboutSite, Resume, Contact, Footer } from './components.jsx';

const pages = { about: 'about', tshirt: 'tshirt', fixwise: 'fixwise', resume: 'resume' };

function readRoute() {
  const r = window.location.hash.replace(/^#\/?/, '');
  return pages[r] ? r : 'home';
}

export default function LayoutB() {
  // State: which page is showing. The UI is a function of this value.
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const onHash = () => { setRoute(readRoute()); window.scrollTo(0, 0); document.getElementById('main')?.focus(); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    const titles = { home: 'Mayumi Zurita · Portfolio', about: 'About · Mayumi Zurita', tshirt: 'Cotton Fold case study · Mayumi Zurita', fixwise: 'FixWise case study · Mayumi Zurita', resume: 'Résumé · Mayumi Zurita' };
    document.title = titles[route];
  }, [route]);

  const nav = [
    { label: 'Home', href: '#/', current: route === 'home' },
    { label: 'About', href: '#/about', current: route === 'about' },
    { label: 'T-shirt store', href: '#/tshirt', current: route === 'tshirt' },
    { label: 'FixWise', href: '#/fixwise', current: route === 'fixwise' },
    { label: 'Résumé', href: '#/resume', current: route === 'resume' },
  ];
  const byId = (id) => projects.find((p) => p.id === id);
  const hrefFor = (p) => (pages[p.id] ? `#/${p.id}` : null);

  return (
    <>
      <SkipLink />
      <Header nav={nav} />
      <main id="main" tabIndex={-1} className="wrap">
        {route === 'home' && (<><Intro /><QuickFacts /><ProjectGrid hrefFor={hrefFor} resumeHref="#/resume" /><AboutMe /><TargetRole /><AboutSite /><Contact /></>)}
        {route === 'about' && (<><AboutMe headingLevel={1} /><TargetRole /><Contact /></>)}
        {(route === 'tshirt' || route === 'fixwise') && (<><CaseStudy project={byId(route)} /><p><a href="#/">← Back to all projects</a></p></>)}
        {route === 'resume' && <Resume />}
      </main>
      <Footer other={<>Version B: home page with separate pages. <a href="one-page.html">See Version A (one long page)</a></>} />
    </>
  );
}
