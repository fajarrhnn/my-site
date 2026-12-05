import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Network,
  Terminal,
} from "lucide-react";
import {
  articles,
  education,
  experience,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> OPEN TO LEARNING & OPPORTUNITIES
            </p>
            <h1>
              Curious by nature.
              <br />
              <span>Practical by design.</span>
            </h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/projects">
                Explore my work <ArrowUpRight size={16} />
              </Link>
              <a
                className="button button-light"
                href={`mailto:${profile.email}`}
              >
                Get in touch <Mail size={16} />
              </a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn
              </a>
              <span className="social-divider" />
              <span className="location-label">Based in Indonesia</span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract technical illustration"
          >
            <div className="art-topline">
              <span>FIELD NOTES / 001</span>
              <span>EST. 2024</span>
            </div>
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core">
              <Code2 size={48} strokeWidth={1.2} />
            </div>
            <div className="art-chip chip-one">
              <Terminal size={15} /> BUILD
            </div>
            <div className="art-chip chip-two">
              <Cpu size={15} /> SYSTEMS
            </div>
            <div className="art-chip chip-three">
              <Network size={15} /> CONNECT
            </div>
            <div className="art-bottomline">
              <span>SOFTWARE × HARDWARE</span>
              <span>01 — 04</span>
            </div>
          </div>
        </div>
        <div className="container hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </div>
      </section>

      <section className="section section-about" id="about">
        <div className="container section-grid">
          <div className="section-heading">
            <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
            <h2>
              Technology makes more sense when you understand{" "}
              <em>how things work.</em>
            </h2>
          </div>
          <div className="about-copy">
            <p className="lead-copy">
              My path into software is hands-on. I started with computer
              networking and hardware, then gained practical experience in
              computer manufacturing across assembly, quality control, and
              system injection.
            </p>
            <p>
              That experience shaped how I approach problems: understand the
              system, pay attention to details, and build solutions that are
              useful in real situations. I’m now developing my software skills
              through personal projects and formal study in Information Systems.
            </p>
            <div className="about-facts">
              <div>
                <strong>2024</strong>
                <span>Started professional journey</span>
              </div>
              <div>
                <strong>TKJ</strong>
                <span>Technical foundation</span>
              </div>
              <div>
                <strong>Curious</strong>
                <span>Always learning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-skills" id="skills">
        <div className="container">
          <div className="section-topline">
            <div>
              <p className="eyebrow">02 / TOOLKIT</p>
              <h2>
                Things I work with<span className="blue-period">.</span>
              </h2>
            </div>
            <p className="section-aside">
              A growing toolkit shaped by practical work, experimentation, and
              continuous learning.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <article className="skill-card" key={group.group}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.group}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-projects" id="projects">
        <div className="container">
          <div className="section-topline">
            <div>
              <p className="eyebrow">03 / SELECTED WORK</p>
              <h2>
                Projects & experiments<span className="blue-period">.</span>
              </h2>
            </div>
            <Link className="text-link" href="/projects">
              All projects <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 3).map((project) => (
              <Link
                className="project-card project-card-link"
                href={`/projects/${project.slug}`}
                key={project.slug}
              >
                <div
                  className={`project-visual project-visual-${project.number}`}
                >
                  <span className="project-number">
                    {project.number} / PROJECT
                  </span>
                  <div className="visual-symbol">
                    {project.number === "01" ? (
                      <Braces />
                    ) : project.number === "02" ? (
                      <Network />
                    ) : (
                      <Cpu />
                    )}
                  </div>
                  <span className="visual-caption">{project.type}</span>
                </div>
                <div className="project-content">
                  <div className="project-meta">
                    <span>{project.type}</span>
                    <span>{project.note}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.stack.slice(0, 4).map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="text-link">
                    View project <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="project-footnote">
            A selection of personal builds, experiments, and workflow concepts.
            Some work is private or internal.
          </div>
        </div>
      </section>

      <section className="section section-experience" id="experience">
        <div className="container section-grid">
          <div className="section-heading sticky-heading">
            <p className="eyebrow">04 / EXPERIENCE</p>
            <h2>
              Learning through <em>real work.</em>
            </h2>
            <p className="section-aside">
              A practical foundation in computer manufacturing and technical
              operations.
            </p>
            <div className="education-block">
              <p className="eyebrow">EDUCATION</p>
              {education.map((item) => (
                <div className="education-item" key={item.program}>
                  <span>{item.period}</span>
                  <strong>{item.program}</strong>
                  <small>{item.institution}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.role}>
                <span className="timeline-index">0{index + 1}</span>
                <div>
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.role}</h3>
                  <p className="timeline-org">{item.organization}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-writing" id="articles">
        <div className="container">
          <div className="section-topline">
            <div>
              <p className="eyebrow">05 / NOTES & LEARNING</p>
              <h2>
                Writing along the way<span className="blue-period">.</span>
              </h2>
            </div>
            <Link className="text-link" href="/articles">
              All writing <ArrowUpRight size={16} />
            </Link>
          </div>
          {articles.map((article) => (
            <Link
              className="article-row article-row-link"
              href={`/articles/${article.slug}`}
              key={article.slug}
            >
              <span className="article-date">{article.date}</span>
              <div>
                <span className="article-category">{article.category}</span>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
              </div>
              <span className="article-arrow">
                <ArrowRight size={20} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-inner">
          <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
          <h2>
            Let’s build something
            <br />
            <em>that matters.</em>
          </h2>
          <a className="button button-white" href={`mailto:${profile.email}`}>
            Say hello <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}
