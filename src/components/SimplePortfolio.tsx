import React from 'react';
import { RESUME_DATA } from '../../constants';

const { personal, education, projects, experience, certifications, skills, security } = RESUME_DATA;
const RESUME_URL = `${import.meta.env.BASE_URL}${personal.resume}`;

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects & Datathon' },
  { id: 'oss', label: 'Curiosity Builds' },
  { id: 'experience', label: 'Experience' },
  { id: 'certs', label: 'Certifications' },
  { id: 'skills', label: 'Skills' },
  { id: 'security', label: 'Security' },
  { id: 'contact', label: 'Contact' },
];

const OSS_REPOS = [
  {
    name: 'EDAForge',
    role: 'Creator · Python',
    desc: 'Local-first automated exploratory data analysis and anomaly profiling.',
    url: 'https://github.com/ProbotisOP/EDAForge',
  },
  {
    name: 'skill-nudge',
    role: 'Creator · TypeScript',
    desc: 'Prompt-time skill & MCP matcher CLI for Claude Code and Google Antigravity.',
    url: 'https://github.com/ProbotisOP/skill-nudge',
  },
  {
    name: 'agy-hud',
    role: 'Contributor · JavaScript (8★)',
    desc: 'Configurable terminal status line HUD for Google Antigravity CLI.',
    url: 'https://github.com/JS-banana/agy-hud',
  },
  {
    name: 'resilience-rewired-tangerine',
    role: 'Sheridan Datathon 2026 · Tangerine Track',
    desc: '4,500-household financial stress-testing platform built in Python, SQL, Snowflake & Streamlit.',
    url: 'https://github.com/ProbotisOP/resilience-rewired-tangerine',
  },
];

const Ext: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({
  id,
  title,
  children,
}) => (
  <section id={id}>
    <h2>{title}</h2>
    {children}
    <p className="top">
      <a href="#top">↑ back to top</a>
    </p>
  </section>
);

export const SimplePortfolio: React.FC<{ onSwitchToManga: () => void }> = ({ onSwitchToManga }) => {
  return (
    <div className="simple-root" id="top">
      <div className="simple-mode-bar">
        <span>Viewing: <b>Simple (Original)</b></span>
        <button type="button" className="simple-switch-btn" onClick={onSwitchToManga}>
          Switch to Manga Edition ↗
        </button>
      </div>

      <div className="page">
        <header>
          <h1>{personal.name}</h1>
          <p className="tagline">{personal.role}</p>
          <p className="small">
            {personal.location} · <span>{personal.phone}</span> ·{' '}
            <a href={`mailto:${personal.email}`}>{personal.email}</a> ·{' '}
            <Ext href={personal.linkedin}>LinkedIn</Ext> ·{' '}
            <Ext href={personal.github}>GitHub</Ext>
          </p>
          <p>
            <a className="btn" href={RESUME_URL} download="Satnam_Singh_Resume.pdf">
              Download Resume (PDF)
            </a>{' '}
            <span className="small">
              or <Ext href={RESUME_URL}>view it in your browser</Ext>
            </span>
          </p>
        </header>

        <nav aria-label="Sections">
          [{' '}
          {SECTIONS.map((s, i) => (
            <React.Fragment key={s.id}>
              <a href={`#${s.id}`}>{s.label}</a>
              {i < SECTIONS.length - 1 && ' | '}
            </React.Fragment>
          ))}{' '}
          ]
        </nav>

        <hr />

        <main>
          <Section id="about" title="About Me">
            <p>{personal.summary}</p>
          </Section>

          <Section id="education" title="Education">
            <ul>
              {education.map((e) => (
                <li key={e.degree}>
                  <b>{e.degree}</b>, {e.school}
                  <br />
                  <span className="muted">
                    {e.year}
                    {e.note && ` · ${e.note}`}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="projects" title="Featured Projects & Datathon">
            {projects.map((proj) => (
              <div key={proj.id} className="job">
                <h3>
                  {proj.link ? <Ext href={proj.link}>{proj.name}</Ext> : proj.name}{' '}
                  <span className="muted">({proj.metrics})</span>
                </h3>
                <p>{proj.description}</p>
                <p className="small muted">
                  <b>Tech:</b> {proj.tech.join(', ')}
                </p>
              </div>
            ))}
          </Section>

          <Section id="oss" title="Open-Source & Curiosity Builds">
            <ul>
              {OSS_REPOS.map((repo) => (
                <li key={repo.name}>
                  <Ext href={repo.url}>
                    <b>{repo.name}</b>
                  </Ext>{' '}
                  <span className="muted">({repo.role})</span> — {repo.desc}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="experience" title="Experience">
            {experience.map((job) => (
              <div key={job.id} className="job">
                <h3>
                  {job.company} <span className="muted">({job.period})</span>
                </h3>
                <p className="role">{job.role}</p>
                <ul>
                  {job.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>

          <Section id="certs" title="Certifications">
            <ul>
              {certifications.map((c) => (
                <li key={c.name}>
                  {c.url ? <Ext href={c.url}>{c.name}</Ext> : c.name}{' '}
                  <span className="muted">by {c.issuer}</span>
                  {c.url && <span className="muted"> (verified on Credly)</span>}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="skills" title="Skills">
            <dl>
              {skills.map((s) => (
                <React.Fragment key={s.id}>
                  <dt>{s.category}</dt>
                  <dd>{s.items.join(', ')}</dd>
                </React.Fragment>
              ))}
            </dl>
          </Section>

          <Section id="security" title="Security Research & Publication">
            <h3>Hall of Fame &amp; Disclosures</h3>
            <ul>
              {security.hallOfFame.map((h) => (
                <li key={h.org}>
                  <b>{h.org}:</b> {h.note}
                </li>
              ))}
            </ul>
            <h3>Published Book</h3>
            <p>
              <b>“{security.book.title}”</b> ({security.book.year}) — {security.book.description}
            </p>
          </Section>

          <Section id="contact" title="Contact">
            <p>The best way to reach me is by email. I usually reply promptly.</p>
            <ul>
              <li>
                Email: <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </li>
              <li>Phone: {personal.phone}</li>
              <li>
                LinkedIn: <Ext href={personal.linkedin}>linkedin.com/in/satnams</Ext>
              </li>
              <li>
                GitHub: <Ext href={personal.github}>github.com/ProbotisOP</Ext>
              </li>
            </ul>
          </Section>
        </main>

        <hr />

        <footer>
          <p>
            © {new Date().getFullYear()} {personal.name}. Hand-made in plain HTML style. No trackers, no cookies.
          </p>
        </footer>
      </div>
    </div>
  );
};
