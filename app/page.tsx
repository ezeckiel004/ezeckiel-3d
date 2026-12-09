import { Hero, Nav } from "@/components/Shell";
import { skills, projectNames, contact } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <section className="section" id="about">
          <div className="wrap">
            <div className="section-head">
              <span className="section-num">01</span>
              <h2>About</h2>
            </div>
            <div className="about-grid">
              <div className="about-text">
                <p>
                  I am Kantchi Ezéckiel, a full stack and mobile developer in
                  Cotonou, Bénin.
                </p>
                <p>
                  I build APIs and web apps with NestJS, Laravel, React and
                  Next.js.
                </p>
                <p>I build mobile apps with Flutter and Firebase.</p>
                <p>
                  I ship with TypeScript, PostgreSQL, Docker and CI/CD, and I
                  take payments with Stripe.
                </p>
              </div>
              <ul className="facts">
                <li>
                  <b>Based in</b>
                  <span>Cotonou, Bénin</span>
                </li>
                <li>
                  <b>Focus</b>
                  <span>Full stack &amp; mobile</span>
                </li>
                <li>
                  <b>Stack</b>
                  <span>NestJS, Laravel, Flutter, React</span>
                </li>
                <li>
                  <b>Status</b>
                  <span>Open to work</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap">
            <div className="section-head">
              <span className="section-num">02</span>
              <h2>Skills</h2>
            </div>
            <p className="lead">
              Tools I use to build and ship web and mobile products.
            </p>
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
              <h2>Projects</h2>
            </div>
            <p className="lead">Products I work on as a developer.</p>
            <div className="projects">
              {projectNames.map((name) => (
                <article className="card" key={name}>
                  <span className="card-name">{name}</span>
                  <span className="card-role">
                    Full stack &amp; mobile developer
                  </span>
                </article>
              ))}
            </div>
            <p className="note">
              Only the name and my role are listed here. Project details,
              stacks and links are not confirmed yet, so I left them out.
            </p>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap">
            <div className="section-head">
              <span className="section-num">04</span>
              <h2>Contact</h2>
            </div>
            <p className="lead">
              Have a project, a role or a question? Write to me. I answer fast.
            </p>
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
              <a
                className="btn btn-primary"
                href="mailto:kantchiezeckiel@gmail.com"
              >
                Send an email
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Kantchi Ezéckiel</span>
          <span>Cotonou, Bénin · Built with Next.js and React Three Fiber</span>
        </div>
      </footer>
    </>
  );
}
