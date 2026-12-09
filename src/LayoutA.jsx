// Version A: one long page with the same content as Version B.
import { projects } from './content.js';
import { SkipLink, Header, Intro, QuickFacts, AboutMe, TargetRole, ProjectGrid, CaseStudy, AboutSite, Resume, Contact, Footer } from './components.jsx';

export default function LayoutA() {
  const nav = [
    { label: 'Home', href: '#top' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Résumé', href: '#resume' },
    { label: 'Contact', href: '#contact' },
  ];
  const caseIds = ['tshirt', 'fixwise'];
  return (
    <>
      <SkipLink />
      <Header nav={nav} />
      <main id="main" tabIndex={-1} className="wrap">
        <div id="top"><Intro /><QuickFacts /></div>
        <div id="projects"><ProjectGrid hrefFor={(p) => (caseIds.includes(p.id) ? `#case-${p.id}` : null)} resumeHref="#resume" /></div>
        <div id="about"><AboutMe /><TargetRole /></div>
        {caseIds.map((id) => (
          <div id={`case-${id}`} key={id} className="section-block">
            <CaseStudy project={projects.find((p) => p.id === id)} headingLevel={2} />
          </div>
        ))}
        <AboutSite />
        <div id="resume" className="section-block"><Resume headingLevel={2} /></div>
        <div id="contact"><Contact /></div>
      </main>
      <Footer other={<>Version A: one long page. <a href="./">See Version B (home page with separate pages)</a></>} />
    </>
  );
}
