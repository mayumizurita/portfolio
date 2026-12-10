import { person, links, projects, resume, about, skills } from './content.js';

const icons = {
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.7V21h-4z" />,
  github: <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />,
  resume: <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5zM8 12h8v1.6H8zm0 3.5h8v1.6H8zm0-7h4v1.6H8z" />,
};

export function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icons[name]}</svg>;
}

export function SkipLink() {
  return <a className="skip" href="#main">Skip to content</a>;
}

export function Header({ nav }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={nav[0].href}>Mayumi Zurita<span className="dot">.</span></a>
        <nav aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} aria-current={n.current ? 'page' : undefined}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <ul className="quick-links" aria-label="Profiles and résumé">
          <li><a href={links.linkedin} aria-label="LinkedIn"><Icon name="linkedin" /></a></li>
          <li><a href={links.github} aria-label="GitHub"><Icon name="github" /></a></li>
          <li><a href={links.resumePdf} aria-label="Résumé (PDF)"><Icon name="resume" /></a></li>
        </ul>
      </div>
    </header>
  );
}

export function Hero({ workHref }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <p className="eyebrow">{person.tagline}</p>
        <h1 id="hero-title">{person.name}</h1>
        <p className="lead">{person.intro}</p>
        <p className="target-line"><span className="label">Target role</span><a href={person.target.url}>{person.target.role}</a></p>
        <div className="actions">
          <a className="button" href={workHref}>See my work</a>
          <a className="button ghost" href={links.resumePdf} download><Icon name="resume" /> Download résumé (PDF)</a>
        </div>
        <ul className="hero-profiles" aria-label="Profiles">
          <li><a className="profile-pill" href={links.linkedin}><Icon name="linkedin" /> Connect on LinkedIn</a></li>
          <li><a className="profile-pill" href={links.github}><Icon name="github" /> See my GitHub</a></li>
        </ul>
        <p className="site-code">Curious how this site was built? <a href={links.portfolioRepo}>See this site’s code</a></p>
      </div>
      <div className="photo-slot">
        {person.photo
          ? <img src={person.photo} alt={`Headshot of ${person.name}`} width="260" height="260" />
          : <div className="photo-placeholder" role="img" aria-label="Photo coming soon"><span>MZ</span></div>}
      </div>
    </section>
  );
}

export function Status({ project }) {
  return <span className={`badge ${project.statusTone}`}>{project.status}</span>;
}

export function Tags({ project }) {
  return <ul className="tags" aria-label="Who did what">{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export function ProjectButtons({ project }) {
  return (
    <div className="project-buttons">
      {project.live
        ? <a className="button small" href={project.live}>Live site</a>
        : <span className="button small disabled" aria-disabled="true">Live site coming soon</span>}
      <a className="button small ghost" href={project.code}><Icon name="github" /> View code</a>
    </div>
  );
}

export function Skills() {
  return (
    <section className="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="label-heading">Tools I’ve used</h2>
      <p>{skills.tools.join(' · ')}</p>
      <h2 className="label-heading">Strengths</h2>
      <p>{skills.strengths.join(' · ')}</p>
    </section>
  );
}

// A component: one project row design reused for every project.
export function ProjectRow({ project, href, flip }) {
  return (
    <article className={`project-row${flip ? ' flip' : ''}`}>
      <a className="project-image" href={href || project.links[0].href} tabIndex={-1} aria-hidden="true">
        <img src={project.image.src} alt="" loading="lazy" />
      </a>
      <div className="project-text">
        <p className="meta">{project.kind} <Status project={project} /></p>
        <h3>{href ? <a href={href}>{project.title}</a> : project.title}</h3>
        <p className="subtitle">{project.subtitle}</p>
        <p>{project.summary}</p>
        <Tags project={project} />
        <ProjectButtons project={project} />
        {href && <p className="case-link"><a className="strong" href={href}>Read the case study →</a></p>}
      </div>
    </article>
  );
}

export function Work({ hrefFor, headingLevel = 2, title = 'Featured Projects' }) {
  const H = `h${headingLevel}`;
  return (
    <section className="section" aria-labelledby="work-title">
      <H id="work-title">{title}</H>
      {headingLevel === 1 && <p className="lead page-intro">Choose a project to see who it was for, what I built and how I checked it.</p>}
      {projects.map((p, i) => <ProjectRow key={p.id} project={p} href={hrefFor(p)} flip={i % 2 === 1} />)}
    </section>
  );
}

export function About({ headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  const t = person.target;
  return (
    <section className="section about" aria-labelledby="about-title">
      <div>
        <H id="about-title">About</H>
        {about.paragraphs.map((p) => <p key={p} className="about-text">{p}</p>)}
        <p className="target">
          <span className="label">Aiming for</span>
          <a href={t.url}>{t.role}</a>, a role where you {t.task}. That’s why each project here starts with the customer.
        </p>
      </div>
      <figure>
        <img src={about.image.src} alt={about.image.alt} />
        <figcaption>{about.image.caption}</figcaption>
      </figure>
    </section>
  );
}

function MeVsAi({ me, ai }) {
  return (
    <div className="me-ai">
      <div><p className="label">Me</p><ul>{me.map((b) => <li key={b}>{b}</li>)}</ul></div>
      <div><p className="label">AI</p><ul>{ai.map((b) => <li key={b}>{b}</li>)}</ul></div>
    </div>
  );
}

export function CaseStudy({ project, headingLevel = 1 }) {
  const H = `h${headingLevel}`;
  const S = `h${headingLevel + 1}`;
  return (
    <article className="case" aria-labelledby={`${project.id}-title`}>
      <header className="case-head">
        <p className="meta">{project.kind} <Status project={project} /></p>
        <H id={`${project.id}-title`}>{project.title}</H>
        <p className="subtitle big">{project.subtitle}</p>
        <Tags project={project} />
        <ProjectButtons project={project} />
        {project.moreLinks.length > 0 && (
          <ul className="link-row">{project.moreLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
        )}
      </header>
      <img className="case-hero" src={project.image.src} alt={project.image.alt} loading="lazy" />
      {project.sections.map((s) => (
        <section key={s.h} className="case-section">
          <S className="label-heading">{s.h}</S>
          <div>
            {s.p && <p>{s.p}</p>}
            {s.me && <MeVsAi me={s.me} ai={s.ai} />}
            {s.links && (
              <>
                {s.linksIntro && <p className="links-intro">{s.linksIntro}</p>}
                <ul className="case-links">{s.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
              </>
            )}
            {s.pending && <p className="pending">{s.pending}</p>}
            {s.gallery && (
              <div className="gallery">{s.gallery.map((g) => (
                <figure key={g.src}><img src={g.src} alt={g.alt} loading="lazy" /><figcaption>{g.caption}</figcaption></figure>
              ))}</div>
            )}
            {s.image && <img className="inline-shot" src={s.image.src} alt={s.image.alt} loading="lazy" />}
          </div>
        </section>
      ))}
    </article>
  );
}

function Entry({ e }) {
  return (
    <div className="entry">
      <p className="entry-top"><strong>{e.org}</strong> <span className="muted">· {e.place}</span></p>
      <p className="entry-role"><span>{e.role}</span><span className="muted">{e.dates}</span></p>
      {e.bullets.length > 0 && <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
    </div>
  );
}

export function Resume({ headingLevel = 1 }) {
  const H = `h${headingLevel}`;
  const S = `h${headingLevel + 1}`;
  return (
    <section className="resume" aria-labelledby="resume-title">
      <div className="resume-head">
        <H id="resume-title">Résumé</H>
        <a className="button" href={links.resumePdf}><Icon name="resume" /> Download PDF</a>
      </div>
      <S className="label-heading">Education</S>{resume.education.map((e) => <Entry key={e.org} e={e} />)}
      <S className="label-heading">Work experience</S>{resume.experience.map((e) => <Entry key={e.org} e={e} />)}
      <S className="label-heading">Extracurriculars</S>{resume.extracurriculars.map((e) => <Entry key={e.org} e={e} />)}
      <S className="label-heading">Skills</S><ul>{resume.skills.map((s) => <li key={s}>{s}</li>)}</ul>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section contact" aria-labelledby="contact-title">
      <p className="label">Contact</p>
      <h2 id="contact-title">Get in touch.</h2>
      <div className="contact-lines">
        <p>Hiring for a summer internship? I’d like to hear about your team and the customers you work with. <a href={links.linkedin}>Message me on LinkedIn</a>.</p>
        <p>Spotted something broken on one of my sites, or have feedback on a project? <a href={links.portfolioRepo + '/issues/new'}>Open an issue on GitHub</a>.</p>
      </div>
      <p className="muted small-note">Issues are public on GitHub and need a sign-in. Please don’t post personal contact details there.</p>
    </section>
  );
}

export function Footer({ other }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p className="footer-name">© {new Date().getFullYear()} {person.name}</p>
        <ul className="footer-icons" aria-label="Profiles">
          <li><a href={links.linkedin} aria-label="LinkedIn"><Icon name="linkedin" /></a></li>
          <li><a href={links.github} aria-label="GitHub"><Icon name="github" /></a></li>
        </ul>
      </div>
      <div className="wrap footer-fine">
        <ul className="link-row small">
          <li><a href={links.portfolioRepo}>Portfolio code</a></li>
          <li><a href={links.buildRecord}>Process notes</a></li>
          <li><a href={links.resumePdf}>Résumé (PDF)</a></li>
        </ul>
        <p className="muted">Course projects for IS117 at NJIT. Built with React; Claude (AI) helped write the code from my plan. {other}</p>
      </div>
    </footer>
  );
}
