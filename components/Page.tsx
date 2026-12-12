import { Nav, Hero } from "./Shell";
import { skills, projects, contact } from "@/lib/content";
import { dict, type Lang } from "@/lib/i18n";

export function Page({ lang }: { lang: Lang }) {
  const t = dict[lang];

  return (
    <>
      <Nav lang={lang} />
      <main>
        <Hero lang={lang} />

        <section className="section" id="about">
          <div className="wrap">
            <div className="section-head">
              <span className="section-num">01</span>
              <h2>{t.about.heading}</h2>
            </div>
            <div className="about-grid">
              <div className="about-text">
                {t.about.paragraphs.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <ul className="facts">
                {t.about.facts.map((fact) => (
                  <li key={fact.label}>
                    <b>{fact.label}</b>
                    <span>{fact.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap">
            <div className="section-head">
              <span className="section-num">02</span>
              <h2>{t.skills.heading}</h2>
            </div>
            <p className="lead">{t.skills.lead}</p>
            <ul className="skills" style={{ marginTop: 24 }}>
              {skills.map((skill) => (
                <li className="skill" key={skill}>
                  <i aria-hidden="true" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="wrap">
            <div className="section-head">
              <span className="section-num">03</span>
              <h2>{t.projects.heading}</h2>
            </div>
            <p className="lead">{t.projects.lead}</p>
            <div className="projects">
              {projects.map((project) => {
                const body = (
                  <>
                    <span className="card-name">{project.name}</span>
                    <span className="card-role">
                      {project.stack ? project.stack.join(" · ") : t.projects.role}
                    </span>
                    {project.recent ? (
                      <span className="card-flag">{t.projects.recent}</span>
                    ) : null}
                    {project.href ? (
                      <span className="card-link">
                        {t.projects.viewSite}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 4h6v6" />
                          <path d="M20 4 10 14" />
                          <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                        </svg>
                      </span>
                    ) : null}
                  </>
                );

                // The whole card is one link, and the pill keeps the label visible on a phone.
                return project.href ? (
                  <a
                    className="card card-live"
                    key={project.name}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} — ${t.projects.viewSite}`}
                  >
                    {body}
                  </a>
                ) : (
                  <article className="card" key={project.name}>
                    {body}
                  </article>
                );
              })}
            </div>
            <p className="note">{t.projects.note}</p>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap">
            <div className="section-head">
              <span className="section-num">04</span>
              <h2>{t.contact.heading}</h2>
            </div>
            <p className="lead">{t.contact.lead}</p>
            <div className="contact-grid">
              {contact.map((item) => (
                <a
                  className="contact-link"
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer noopener"
                >
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.value}</span>
                </a>
              ))}
            </div>
            <div className="hero-actions" style={{ marginTop: 26 }}>
              <a className="btn btn-primary" href="mailto:kantchiezeckiel@gmail.com">
                {t.contact.cta}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Kantchi Ezéckiel</span>
          <span>{t.footer.line}</span>
        </div>
      </footer>
    </>
  );
}
