// Version A: one long page with the same content as Version B.
import { projects } from './content.js';
import { SkipLink, Header, Hero, Work, About, CaseStudy, Resume, Contact, Footer } from './components.jsx';

export default function LayoutA() {
  const nav = [
    { label: 'Home', href: '#top' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Résumé', href: '#resume' },
  ];
  const caseIds = ['tshirt', 'fixwise'];
  return (
    <>
      <SkipLink />
      <Header nav={nav} />
      <main id="main" tabIndex={-1} className="wrap">
        <div id="top"><Hero workHref="#work" /></div>
        <div id="work"><Work hrefFor={(p) => (caseIds.includes(p.id) ? `#case-${p.id}` : null)} /></div>
        {caseIds.map((id) => (
          <div id={`case-${id}`} key={id} className="divider">
            <CaseStudy project={projects.find((p) => p.id === id)} headingLevel={2} />
          </div>
        ))}
        <div id="about" className="divider"><About /></div>
        <div id="resume" className="divider"><Resume headingLevel={2} /></div>
        <Contact />
      </main>
      <Footer other={<>Version A: one long page · <a href="./">See Version B (home page with separate pages)</a></>} />
    </>
  );
}
