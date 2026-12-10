import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileDown, Send, X } from 'lucide-react';
import { RESUME_DATA } from '../../constants';
import { Project } from '../../types';
import { sfx } from '../engine/sfx';

export type DrawerSection = 'menu' | 'projects' | 'oss' | 'about' | 'resume' | 'contact';

const OSS_LIST = [
  {
    name: 'EDAForge',
    role: 'CREATOR · PYTHON',
    desc: 'Local-first automated exploratory data analysis & anomaly profiling.',
    url: 'https://github.com/ProbotisOP/EDAForge',
  },
  {
    name: 'skill-nudge',
    role: 'CREATOR · TYPESCRIPT',
    desc: 'Prompt-time skill & MCP matcher CLI for Claude Code & Antigravity.',
    url: 'https://github.com/ProbotisOP/skill-nudge',
  },
  {
    name: 'agy-hud',
    role: 'CONTRIBUTOR · 8★ JS',
    desc: 'Configurable terminal status line HUD for Google Antigravity CLI.',
    url: 'https://github.com/JS-banana/agy-hud',
  },
  {
    name: 'resilience-rewired-tangerine',
    role: 'SHERIDAN DATATHON 2026',
    desc: '4,500-household Tangerine Bank financial stress-test platform.',
    url: 'https://github.com/ProbotisOP/resilience-rewired-tangerine',
  },
];

interface InfoDrawerProps {
  open: boolean;
  initialSection: DrawerSection;
  resumeUrl: string;
  onClose: () => void;
  onJumpToSection: (id: string) => void;
  onOpenProject: (proj: Project) => void;
}

export const InfoDrawer: React.FC<InfoDrawerProps> = ({
  open,
  initialSection,
  resumeUrl,
  onClose,
  onJumpToSection,
  onOpenProject,
}) => {
  const [section, setSection] = useState<DrawerSection>(initialSection);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [engagement, setEngagement] = useState('Data Analytics Co-op / Full-Time');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSection(initialSection);
      setSubmitted(false);
    }
  }, [open, initialSection]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    sfx.stampSlam();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${engagement} — ${name || 'Hiring Team'}`);
    const body = encodeURIComponent(
      `Hi Satnam,\n\nName: ${name}\nEmail: ${email}\nTopic: ${engagement}\n\n${message}\n`
    );
    try {
      await navigator.clipboard.writeText(
        `To: ${RESUME_DATA.personal.email}\nTopic: ${engagement}\nFrom: ${name} (${email})\n${message}`
      );
    } catch {
      // clipboard optional
    }
    setSubmitted(true);
    window.location.href = `mailto:${RESUME_DATA.personal.email}?subject=${subject}&body=${body}`;
  };

  const menuItems: { key: DrawerSection; num: string; label: string; sub: string }[] = [
    { key: 'projects', num: '01', label: 'PROJECTS', sub: 'Datathon 4,500 · AI Triage · 1,000+ Fleet' },
    { key: 'oss', num: '02', label: 'CURIOSITY BUILDS', sub: 'EDAForge · skill-nudge · agy-hud' },
    { key: 'about', num: '03', label: 'ABOUT', sub: 'Sheridan Analytics · 3+ Yrs Enterprise Eng' },
    { key: 'resume', num: '04', label: 'RESUME', sub: 'Download PDF · Verified Credly Badges' },
    { key: 'contact', num: '05', label: "LET'S WORK", sub: 'Direct message & role inquiry form' },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cd-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio navigation and contact drawer"
        >
          <motion.aside
            className="cd-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cd-drawer-head">
              {section === 'menu' ? (
                <span className="cd-drawer-kicker">SATNAM SINGH // DIRECTORY</span>
              ) : (
                <button
                  type="button"
                  className="cd-drawer-back"
                  onClick={() => {
                    sfx.dataTick(0.95);
                    setSection('menu');
                  }}
                >
                  <ArrowLeft size={16} />
                  <span>BACK TO MENU</span>
                </button>
              )}
              <button type="button" className="cd-drawer-close" onClick={onClose} aria-label="Close menu drawer">
                <X size={20} />
              </button>
            </div>

            <div className="cd-drawer-body">
              {section === 'menu' && (
                <nav className="cd-drawer-menu" aria-label="Drawer sections">
                  {menuItems.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className="cd-menu-row"
                      onClick={() => {
                        sfx.inkStroke();
                        setSection(item.key);
                      }}
                    >
                      <span className="cd-menu-num">{item.num}</span>
                      <span className="cd-menu-text">
                        <strong>{item.label}</strong>
                        <small>{item.sub}</small>
                      </span>
                      <ArrowUpRight size={22} className="cd-menu-arrow" />
                    </button>
                  ))}
                </nav>
              )}

              {section === 'projects' && (
                <div className="cd-drawer-section">
                  <h2>CASE FILES &amp; LIVE EXHIBITS</h2>
                  <div className="cd-drawer-cards">
                    {RESUME_DATA.projects.map((p) => (
                      <div key={p.id} className="cd-drawer-card">
                        <span className="cd-drawer-kicker">{p.fileNo} · {p.stamp}</span>
                        <h3>{p.name}</h3>
                        <p>{p.description}</p>
                        <div className="cd-drawer-card-actions">
                          <button
                            type="button"
                            className="cd-btn-accent"
                            onClick={() => {
                              onClose();
                              onJumpToSection(p.id);
                            }}
                          >
                            JUMP TO EXHIBIT ↓
                          </button>
                          <button
                            type="button"
                            className="cd-btn-ghost"
                            onClick={() => {
                              onClose();
                              onOpenProject(p);
                            }}
                          >
                            OPEN DOSSIER ▸
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {section === 'oss' && (
                <div className="cd-drawer-section">
                  <h2>OPEN-SOURCE CURIOSITY BUILDS</h2>
                  <div className="cd-drawer-cards">
                    {OSS_LIST.map((r) => (
                      <a
                        key={r.name}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cd-drawer-card is-link"
                      >
                        <span className="cd-drawer-kicker">{r.role}</span>
                        <h3>
                          {r.name} <ArrowUpRight size={18} />
                        </h3>
                        <p>{r.desc}</p>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {section === 'about' && (
                <div className="cd-drawer-section">
                  <h2>DATA ANALYST × ENGINEER</h2>
                  <p className="cd-lead">{RESUME_DATA.personal.summary}</p>
                  <div className="cd-stat-grid">
                    {RESUME_DATA.heroKpis.map((k) => (
                      <div key={k.label} className="cd-stat-box">
                        <strong>{k.value}</strong>
                        <span>{k.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="cd-drawer-card">
                    <span className="cd-drawer-kicker">SECURITY HALL OF FAME &amp; AUTHOR</span>
                    <p>
                      Recognized by Cisco VDP, Lacework VDP, and CaratLane for responsible disclosure. Published author
                      of “{RESUME_DATA.security.book.title}” ({RESUME_DATA.security.book.year}).
                    </p>
                  </div>
                </div>
              )}

              {section === 'resume' && (
                <div className="cd-drawer-section">
                  <h2>RESUME &amp; CREDENTIALS</h2>
                  <p className="cd-lead">
                    Mississauga, ON · Open to Data Analyst, Analytics Engineer &amp; Applied ML Co-op / Full-Time roles.
                  </p>
                  <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="cd-btn-accent cd-btn-full">
                    <FileDown size={18} />
                    <span>DOWNLOAD RESUME PDF</span>
                  </a>
                  <div className="cd-drawer-cards" style={{ marginTop: 18 }}>
                    {RESUME_DATA.certifications.map((c) => (
                      <div key={c.name} className="cd-drawer-card">
                        <span className="cd-drawer-kicker">{c.code} · {c.issuer}</span>
                        <h3>{c.name}</h3>
                        {c.url && (
                          <a href={c.url} target="_blank" rel="noopener noreferrer" className="cd-inline-link">
                            Verify on Credly <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {section === 'contact' && (
                <div className="cd-drawer-section">
                  <h2>LET’S BUILD SOMETHING MEASURABLE</h2>
                  <p className="cd-lead">
                    Direct email: <a href={`mailto:${RESUME_DATA.personal.email}`} className="cd-inline-link">{RESUME_DATA.personal.email}</a> · {RESUME_DATA.personal.phone}
                  </p>

                  {submitted ? (
                    <div className="cd-form-success" role="status">
                      <CheckCircle2 size={24} />
                      <div>
                        <strong>Email draft opened &amp; details copied!</strong>
                        <p>If your mail client didn’t open automatically, email {RESUME_DATA.personal.email} directly.</p>
                      </div>
                    </div>
                  ) : (
                    <form className="cd-form" onSubmit={handleSubmit}>
                      <label className="cd-field">
                        <span>YOUR NAME</span>
                        <input
                          type="text"
                          required
                          placeholder="Jane Doe / Hiring Manager"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </label>

                      <label className="cd-field">
                        <span>WORK EMAIL</span>
                        <input
                          type="email"
                          required
                          placeholder="jane@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </label>

                      <label className="cd-field">
                        <span>ENGAGEMENT TYPE</span>
                        <select value={engagement} onChange={(e) => setEngagement(e.target.value)}>
                          <option value="Data Analytics Co-op / Full-Time">Data Analytics Co-op / Full-Time</option>
                          <option value="Analytics Engineering / Snowflake">Analytics Engineering / Snowflake</option>
                          <option value="Applied ML & AI Automation">Applied ML &amp; AI Automation</option>
                          <option value="Open-Source Collaboration">Open-Source Collaboration</option>
                        </select>
                      </label>

                      <label className="cd-field">
                        <span>PROJECT OR ROLE BRIEF</span>
                        <textarea
                          rows={4}
                          required
                          placeholder="Tell me about the team, timeline, or problem..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        />
                      </label>

                      <button type="submit" className="cd-btn-accent cd-btn-full">
                        <Send size={16} />
                        <span>SEND MESSAGE ✦</span>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
