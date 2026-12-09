import { person, links, projects, resume, about, aboutSite } from './content.js';

const icons = {
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.7V21h-4z" />,
  github: <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />,
  resume: <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5zM8 12h8v1.6H8zm0 3.5h8v1.6H8zm0-7h4v1.6H8z" />,
};

export function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icons[name]}</svg>;
}

export function QuickLinks() {
  return (
    <ul className="quick-links" aria-label="Profiles and résumé">
      <li><a href={links.linkedin}><Icon name="linkedin" /><span>LinkedIn</span></a></li>
      <li><a href={links.github}><Icon name="github" /><span>GitHub</span></a></li>
      <li><a href={links.resumePdf}><Icon name="resume" /><span>Résumé</span></a></li>
    </ul>
  );
}

export function SkipLink() {
  return <a className="skip" href="#main">Skip to content</a>;
}

export function Header({ nav }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={nav[0].href}>{person.name}<span className="brand-sub">Business &amp; Information Systems · NJIT</span></a>
        <QuickLinks />
      </div>
      <div className="wrap">
        <nav aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} aria-current={n.current ? 'page' : undefined}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Intro({ headingLevel = 1 }) {
  const H = `h${headingLevel}`;
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="intro-text">
        <p className="eyebrow">{person.study}</p>
        <H id="intro-title">{person.name}</H>
        <p className="lead">{person.intro}</p>
        <div className="actions">
          <a className="button" href={links.linkedin}><Icon name="linkedin" /> Connect on LinkedIn</a>
          <a className="button secondary" href={links.resumePdf}><Icon name="resume" /> Résumé (PDF)</a>
        </div>
      </div>
      <div className="photo-slot">
        {person.photo
          ? <img src={person.photo} alt={`Portrait of ${person.name}`} />
          : <div className="photo-placeholder" role="img" aria-label="Photo coming soon"><span>MZ</span></div>}
      </div>
    </section>
  );
}

export function QuickFacts() {
  return (
    <dl className="facts">
      {person.facts.map((f) => (<div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>))}
    </dl>
  );
}

export function AboutMe({ headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <section className="about" aria-labelledby="about-title">
      <H id="about-title">About me</H>
      <div className="about-grid">
        <div>{about.paragraphs.map((t) => <p key={t}>{t}</p>)}
          <ul className="link-list inline"><li><a href={links.linkedin}>LinkedIn</a></li><li><a href={links.github}>GitHub</a></li><li><a href={links.resumePdf}>Résumé (PDF)</a></li></ul>
        </div>
        {about.images.map((im) => (
          <figure key={im.src}><img src={im.src} alt={im.alt} loading="lazy" /><figcaption>{im.caption}</figcaption></figure>
        ))}
      </div>
    </section>
  );
}

export function TargetRole() {
  const t = person.target;
  return (
    <section className="panel" aria-labelledby="target-title">
      <h2 id="target-title">Target role</h2>
      <p><strong>{t.role}</strong> · <a href={t.url}>Employer posting</a></p>
      <p>A task from the posting that shaped this site: {t.task}</p>
      <p>{t.effect}</p>
    </section>
  );
}

export function Status({ project }) {
  return <span className={`status ${project.statusTone}`}>{project.status}</span>;
}

// A component: one card design reused for every project.
export function ProjectCard({ project, href }) {
  return (
    <article className="card">
      {project.image && <img src={project.image.src} alt={project.image.alt} loading="lazy" />}
      <div className="card-body">
        <p className="kind">{project.kind}</p>
        <h3>{href ? <a href={href}>{project.title}</a> : project.title}</h3>
        <Status project={project} />
        <p>{project.summary}</p>
        <ul className="link-list">
          {href && <li><a href={href}>Read the case study</a></li>}
          {project.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </div>
    </article>
  );
}

export function ProjectGrid({ hrefFor, resumeHref }) {
  return (
    <section aria-labelledby="projects-title">
      <h2 id="projects-title">Explore my work</h2>
      <p className="muted">Three course projects. Each case study starts with the customer, then shows what I built and how I checked it.</p>
      <div className="grid">
        {projects.map((p) => <ProjectCard key={p.id} project={p} href={hrefFor(p)} />)}
      </div>
      <p className="resume-strip"><Icon name="resume" /> <span>Want the short version? <a href={resumeHref}>Read my résumé</a> or <a href={links.resumePdf}>download the PDF</a>.</span></p>
    </section>
  );
}

function BuiltVsAi({ built, ai }) {
  return (
    <div className="two-col">
      <div><h4>What I did</h4><ul>{built.map((b) => <li key={b}>{b}</li>)}</ul></div>
      <div><h4>How AI helped</h4><ul>{ai.map((b) => <li key={b}>{b}</li>)}</ul></div>
    </div>
  );
}

export function CaseStudy({ project, headingLevel = 1 }) {
  const H = `h${headingLevel}`;
  const S = `h${headingLevel + 1}`;
  return (
    <article className="case" aria-labelledby={`${project.id}-title`}>
      <p className="kind">{project.kind}</p>
      <H id={`${project.id}-title`}>{project.title}</H>
      <Status project={project} />
      <p className="lead">{project.summary}</p>
      <ul className="link-list inline">
        {project.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
      </ul>
      {project.image && <img className="shot" src={project.image.src} alt={project.image.alt} loading="lazy" />}
      {project.sections.map((s) => (
        <section key={s.h}>
          <S>{s.h}</S>
          {s.p && s.p.map((t) => <p key={t}>{t}</p>)}
          {s.gallery && (
            <div className="gallery">{s.gallery.map((g) => (
              <figure key={g.src}><img src={g.src} alt={g.alt} loading="lazy" /><figcaption>{g.caption}</figcaption></figure>
            ))}</div>
          )}
          {s.p2 && s.p2.map((t) => <p key={t}>{t}</p>)}
          {s.built && <BuiltVsAi built={s.built} ai={s.ai} />}
          {s.pending && <p className="pending"><strong>Pending.</strong> {s.pending.replace(/^Pending: /, '')}</p>}
          {s.image && <img className="shot" src={s.image.src} alt={s.image.alt} loading="lazy" />}
        </section>
      ))}
    </article>
  );
}

export function AboutSite({ headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <section className="panel" aria-labelledby="about-site-title">
      <H id="about-site-title">How this site was made</H>
      <BuiltVsAi built={aboutSite.built} ai={aboutSite.ai} />
      <p>Process notes: <a href={links.researchSite}>research, plan and build record</a> · <a href={links.portfolioRepo}>this site’s code</a></p>
    </section>
  );
}

function Entry({ e }) {
  return (
    <div className="entry">
      <p className="entry-top"><strong>{e.org}</strong> · {e.place}</p>
      <p className="entry-role"><span>{e.role}</span><span>{e.dates}</span></p>
      {e.bullets.length > 0 && <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
    </div>
  );
}

export function Resume({ headingLevel = 1 }) {
  const H = `h${headingLevel}`;
  const S = `h${headingLevel + 1}`;
  return (
    <section className="resume" aria-labelledby="resume-title">
      <H id="resume-title">Résumé</H>
      <p><a className="button" href={links.resumePdf}>Download PDF</a> <span className="muted">Draft · contact through LinkedIn</span></p>
      <S>Education</S>{resume.education.map((e) => <Entry key={e.org} e={e} />)}
      <S>Work experience</S>{resume.experience.map((e) => <Entry key={e.org} e={e} />)}
      <S>Extracurriculars</S>{resume.extracurriculars.map((e) => <Entry key={e.org} e={e} />)}
      <S>Skills</S><ul>{resume.skills.map((s) => <li key={s}>{s}</li>)}</ul>
    </section>
  );
}

export function Contact({ headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <section className="panel" aria-labelledby="contact-title">
      <H id="contact-title">Contact and links</H>
      <p>The best way to reach me is a LinkedIn message.</p>
      <ul className="link-list">
        <li><a href={links.linkedin}>LinkedIn: Mayumi Zurita</a></li>
        <li><a href={links.github}>GitHub: mayumizurita</a></li>
        <li><a href="https://github.com/mayumizurita/is117brand_studio">T-shirt store repository</a></li>
        <li><a href="https://github.com/mayumizurita/fixwise-car-repair-research">FixWise group repository</a></li>
        <li><a href={links.portfolioRepo}>Portfolio repository (this site)</a></li>
        <li><a href={links.resumePdf}>Résumé (PDF)</a></li>
      </ul>
    </section>
  );
}

export function Footer({ other }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© 2026 {person.name} · Course projects for IS117 at NJIT, not employment. · <a href={links.portfolioRepo}>Source</a></p>
        <p className="muted">{other}</p>
      </div>
    </footer>
  );
}
