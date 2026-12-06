import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { RESUME_DATA } from './constants';
import { Project } from './types';
import { AccessibilitySuite } from './src/components/AccessibilitySuite';
import {
  BoilingFocusCanvas,
  DossierStamp,
  DotWipeDrawer,
  HalftoneDefs,
  ImpactFrameOverlay,
  MangaPanel,
  MangaSfx,
  SparkleCanvas,
} from './src/components/MangaPrimitives';
import { MangaVideoReel } from './src/components/MangaVideoReel';
import { SimplePortfolio } from './src/components/SimplePortfolio';
import { PortfolioView, ViewChooser } from './src/components/ViewChooser';
import {
  AemFleetWidget,
  DatathonWidget,
  SkillNudgeWidget,
  TriageWidget,
} from './src/components/DataWidgets';
import { sfx } from './src/engine/sfx';

const { personal, heroKpis, education, experience, projects, skills, certifications, security } = RESUME_DATA;
const BASE = import.meta.env.BASE_URL;
const RESUME_URL = `${BASE}${personal.resume}`;
const HEADTILT_ART = `${BASE}art/satnam-headtilt-manga.png`;
const FULLBODY_ART = `${BASE}art/satnam-fullbody-manga.png`;

const CHAPTERS = [
  { id: 'cover', num: '00', label: 'Cover' },
  { id: 'builds', num: '01', label: 'Builds' },
  { id: 'experience', num: '02', label: 'Experience' },
  { id: 'skills', num: '03', label: 'Skills' },
  { id: 'dossier', num: '04', label: 'Dossier' },
  { id: 'colophon', num: '05', label: 'Contact' },
] as const;

const renderWidget = (kind: Project['widget']) => {
  switch (kind) {
    case 'datathon':
      return <DatathonWidget />;
    case 'triage':
      return <TriageWidget />;
    case 'aem':
      return <AemFleetWidget />;
    case 'nudge':
      return <SkillNudgeWidget />;
  }
};

function getInitialView(): PortfolioView | null {
  if (typeof window === 'undefined') return null;
  const q = new URLSearchParams(window.location.search).get('view');
  if (q === 'simple' || q === 'manga') return q;
  try {
    const saved = window.localStorage.getItem('satnam_portfolio_view');
    if (saved === 'simple' || saved === 'manga') return saved;
  } catch {
    // storage unavailable
  }
  return null;
}

function App() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [viewMode, setViewMode] = useState<PortfolioView | null>(getInitialView);
  const [calmMotion, setCalmMotion] = useState<boolean>(prefersReduced);
  const [sfxOn, setSfxOn] = useState<boolean>(false);
  const [inkNight, setInkNight] = useState<boolean>(false);
  const [activeChapter, setActiveChapter] = useState<string>('cover');
  const [scrollPct, setScrollPct] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [skillFilter, setSkillFilter] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [timeStop, setTimeStop] = useState<boolean>(false);
  const [impactKey, setImpactKey] = useState<number>(0);
  const [pageShake, setPageShake] = useState<boolean>(false);
  const heroRef = useRef<HTMLElement>(null);

  const fireImpact = () => {
    if (calmMotion) return;
    setImpactKey((k) => k + 1);
    setPageShake(true);
    window.setTimeout(() => setPageShake(false), 210);
  };

  const selectView = (next: PortfolioView) => {
    setViewMode(next);
    try {
      window.localStorage.setItem('satnam_portfolio_view', next);
    } catch {
      // ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    document.body.classList.toggle('view-simple', viewMode === 'simple');
    return () => document.body.classList.remove('view-simple');
  }, [viewMode]);

  // GSAP Shonen Cover Entrance Choreography (on mount, instant in Calm Motion)
  useEffect(() => {
    if (viewMode !== 'manga' || calmMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.mp-hero-h1', { x: -46, opacity: 0, duration: 0.38 })
        .from('.mp-hero-role', { x: -24, opacity: 0, duration: 0.28 }, '<0.08')
        .from('.mp-narration-box', { clipPath: 'inset(0 100% 0 0)', duration: 0.34 }, '<0.1')
        .from('.mp-portrait-break', { y: 42, scale: 1.06, opacity: 0, duration: 0.42, ease: 'back.out(1.25)' }, 0.08)
        .from('.mp-kpi-cell', { y: 20, opacity: 0, duration: 0.28, stagger: 0.06 }, 0.24);
    }, heroRef);
    return () => ctx.revert();
  }, [calmMotion]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (viewMode !== 'manga' || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveChapter(e.target.id);
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0.01 }
    );
    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [viewMode]);

  useEffect(() => {
    const sync = () => setInkNight(document.body.classList.contains('theme-dark'));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  const toggleInkNight = () => {
    const next = !document.body.classList.contains('theme-dark');
    document.body.classList.remove('theme-ereader', 'theme-contrast');
    document.body.classList.toggle('theme-dark', next);
    setInkNight(next);
    sfx.paperFlip();
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    sfx.setEnabled(next);
  };

  const jumpTo = (id: string, withImpact = false) => {
    sfx.inkStroke();
    if (withImpact) fireImpact();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: calmMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
    } catch {
      // Clipboard fallback ignored silently
    }
    sfx.stampSlam();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2600);
  };

  const handleHeroMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (calmMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 10, y: ny * 7 });
  };

  const matchedEvidence = useMemo(() => {
    if (!selectedSkill) return { projects: [] as Project[], roles: [] as typeof experience };
    const needle = selectedSkill.toLowerCase();
    return {
      projects: projects.filter((p) => p.tech.some((t) => t.toLowerCase() === needle)),
      roles: experience.filter((r) => r.skills.some((s) => s.toLowerCase() === needle)),
    };
  }, [selectedSkill]);

  const visibleSkillCats =
    skillFilter === 'all' ? skills : skills.filter((c) => c.id === skillFilter);

  if (viewMode === null) {
    return (
      <>
        <ViewChooser onSelect={selectView} />
        <AccessibilitySuite calmMotion={calmMotion} onCalmMotionChange={setCalmMotion} />
      </>
    );
  }

  if (viewMode === 'simple') {
    return (
      <>
        <SimplePortfolio onSwitchToManga={() => selectView('manga')} />
        <AccessibilitySuite calmMotion={calmMotion} onCalmMotionChange={setCalmMotion} />
      </>
    );
  }

  return (
    <div className={`mp-root ${pageShake ? 'is-shaking' : ''}`}>
      <HalftoneDefs />
      <ImpactFrameOverlay triggerKey={impactKey} calmMotion={calmMotion} />

      {/* Sticky Manga Chapter Rail */}
      <header className="mp-rail">
        <div className="mp-rail-inner">
          <a
            href="#cover"
            className="mp-brand"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('cover');
            }}
          >
            <span className="mp-brand-mark is-spot">SS</span>
            <span>SATNAM SINGH</span>
          </a>

          <nav className="mp-nav" aria-label="Portfolio chapters">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className={`mp-nav-btn ${activeChapter === ch.id ? 'is-active' : ''}`}
                onClick={() => jumpTo(ch.id, ch.id !== activeChapter)}
              >
                <span className="mp-nav-num">{ch.num}</span>
                <span>{ch.label}</span>
              </button>
            ))}
          </nav>

          <div className="mp-rail-tools">
            <button
              type="button"
              className="mp-btn-paper mp-btn-sm"
              onClick={() => selectView('simple')}
              title="Switch to Simple (Original) plain-HTML resume"
            >
              SIMPLE VIEW
            </button>
            <button
              type="button"
              className="mp-btn-paper mp-btn-sm"
              onClick={toggleSfx}
              aria-pressed={sfxOn}
              title="Toggle subtle manga ink & stamp sound effects"
            >
              SFX: {sfxOn ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              className="mp-btn-paper mp-btn-sm"
              onClick={toggleInkNight}
              aria-pressed={inkNight}
              title="Toggle Warm Paper / Ink Night mode"
            >
              {inkNight ? 'PAPER' : 'INK NIGHT'}
            </button>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="mp-btn-spot mp-btn-sm">
              RESUME PDF ↗
            </a>
          </div>
        </div>
        <div className="mp-progress-bar" aria-hidden="true">
          <div className="mp-progress-fill" style={{ width: `${scrollPct}%` }} />
        </div>
      </header>

      <main className="mp-page">
        {/* ================= CH. 00 — CHAPTER TITLE SPREAD (HERO) ================= */}
        <section id="cover" ref={heroRef} className="mp-chapter" aria-label="Introduction">
          <div className="mp-hero-grid">
            <MangaPanel tag="VOL. 2026 // COVER SPREAD" tone="light" calmMotion={calmMotion} className="mp-hero-copy">
              <div>
                <div className="mp-hero-eyebrow">
                  <span className="mp-issue-pill">
                    <span className="mp-dot-live" />
                    {personal.location}
                  </span>
                  <DossierStamp text="AVAILABLE · CO-OP / FT" />
                </div>

                <h1 className="mp-hero-h1" style={{ marginTop: 14 }}>
                  SATNAM
                  <span className="mp-accent-line">SINGH</span>
                </h1>
                <p className="mp-hero-role">{personal.role}</p>
              </div>

              <div className="mp-narration-box">
                <span className="mp-mono-label">ISSUE BRIEF</span>
                <p>{personal.summary}</p>
              </div>

              <div className="mp-hero-ctas">
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="mp-btn-spot">
                  DOWNLOAD RESUME PDF ↗
                </a>
                <button type="button" className="mp-btn-ink" onClick={() => jumpTo('builds')}>
                  INSPECT CASE FILES ↓
                </button>
                <button type="button" className="mp-btn-paper" onClick={handleCopyEmail}>
                  {copiedEmail ? 'EMAIL COPIED ✓' : 'COPY EMAIL'}
                </button>
                {copiedEmail && <DossierStamp text="STAMPED ✓" className="mp-stamp-sm" />}
              </div>
            </MangaPanel>

            <MangaPanel tag="KEY ART // 出格" wipeDir="right" calmMotion={calmMotion} className="mp-hero-art-panel">
              <div
                className={`mp-art-stage ${timeStop ? 'is-timestop' : ''}`}
                onMouseEnter={() => {
                  setTimeStop(true);
                  sfx.kiinGlint();
                }}
                onMouseMove={handleHeroMove}
                onMouseLeave={() => {
                  setTimeStop(false);
                  setParallax({ x: 0, y: 0 });
                }}
              >
                <BoilingFocusCanvas calmMotion={calmMotion} frozen={timeStop} focalX={0.5} focalY={0.38} density={68} />
                <span className="mp-art-jp-sfx" aria-hidden="true">
                  分析・設計
                </span>
                <MangaSfx text="ドンッ" calmMotion={calmMotion || timeStop} accent className="mp-hero-sfx-slam" />
                {timeStop && (
                  <svg viewBox="0 0 40 40" className="mp-glint-star" aria-hidden="true">
                    <path d="M20 0 Q23 17 40 20 Q23 23 20 40 Q17 23 0 20 Q17 17 20 0 Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.2" />
                  </svg>
                )}
                <span className="mp-af-corner mp-af-tl" aria-hidden="true" />
                <span className="mp-af-corner mp-af-tr" aria-hidden="true" />
                <span className="mp-af-corner mp-af-bl" aria-hidden="true" />
                <span className="mp-af-corner mp-af-br" aria-hidden="true" />

                <img
                  src={HEADTILT_ART}
                  alt="Halftone manga portrait of Satnam Singh"
                  className="mp-portrait-break"
                  style={
                    calmMotion
                      ? undefined
                      : { transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0)` }
                  }
                />

                <div className="mp-hero-caption">
                  {timeStop ? 'TIME-STOP // AF-LOCKED' : 'AF-LOCK // 4,500 ACCOUNTS · 1,000+ DEVICES'}
                </div>
              </div>
            </MangaPanel>
          </div>

          <div className="mp-kpi-strip" aria-label="Key measurable outcomes">
            {heroKpis.map((kpi) => (
              <button key={kpi.label} type="button" className="mp-kpi-cell" onClick={() => jumpTo(kpi.target, true)}>
                <span className="mp-kpi-val">{kpi.value}</span>
                <span className="mp-kpi-label">{kpi.label}</span>
                <span className="mp-kpi-sub">{kpi.sub}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ================= LEMO-OPUSCAR ANIMATED MANGA SHOWREEL (1080P · 24FPS) ================= */}
        <MangaVideoReel calmMotion={calmMotion} onJump={(id) => jumpTo(id, true)} />

        {/* ================= CH. 01 — FEATURED BUILDS (INTERACTIVE DATA SPREADS) ================= */}
        <section id="builds" className="mp-chapter" aria-label="Featured projects">
          <div className="mp-ch-head">
            <div className="mp-ch-title-wrap">
              <span className="mp-ch-num">CH. 01</span>
              <h2 className="mp-ch-title">Featured Builds &amp; Live Data</h2>
              <span className="mp-ch-jp" aria-hidden="true">
                実証データ
              </span>
            </div>
            <span className="mp-mono-label">INTERACT WITH CHARTS OR OPEN ANY CASE DOSSIER</span>
          </div>

          <div className="mp-spread-list">
            {projects.map((proj, idx) => {
              const isHighlighted =
                !!selectedSkill && proj.tech.some((t) => t.toLowerCase() === selectedSkill.toLowerCase());
              return (
                <article
                  key={proj.id}
                  id={proj.id}
                  className={`mp-spread ${idx % 2 === 1 ? 'is-flipped' : ''}`}
                  style={{ scrollMarginTop: 84 }}
                >
                  <MangaPanel
                    tag={`${proj.fileNo} // CASE BRIEF`}
                    slant={idx % 2 === 0 ? 'left' : 'right'}
                    wipeDir={idx % 2 === 0 ? 'left' : 'right'}
                    calmMotion={calmMotion}
                    className={`mp-spread-story ${isHighlighted ? 'is-highlighted' : ''}`}
                  >
                    <div>
                      <div className="mp-spread-top">
                        <div>
                          <span className="mp-mono-label">{proj.metrics}</span>
                          <h3 className="mp-project-title">{proj.name}</h3>
                          <p className="mp-project-sub">{proj.subtitle}</p>
                        </div>
                        <DossierStamp text={proj.stamp} />
                      </div>
                      <p className="mp-project-desc" style={{ marginTop: 14 }}>
                        {proj.description}
                      </p>
                    </div>

                    <div>
                      <div className="mp-chip-row" style={{ marginBottom: 14 }}>
                        {proj.tech.map((t) => (
                          <span
                            key={t}
                            className={`mp-chip ${
                              selectedSkill && t.toLowerCase() === selectedSkill.toLowerCase() ? 'is-match' : ''
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mp-project-foot">
                        <button type="button" className="mp-btn-ink mp-btn-sm" onClick={() => setOpenProject(proj)}>
                          OPEN CASE DOSSIER ▸
                        </button>
                        {proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mp-btn-paper mp-btn-sm"
                          >
                            {proj.linkLabel || 'Source'} ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </MangaPanel>

                  <MangaPanel
                    tag={`${proj.fileNo} // INTERACTIVE EXHIBIT`}
                    tone={idx % 2 === 0 ? 'line' : 'light'}
                    wipeDir={idx % 2 === 0 ? 'right' : 'left'}
                    calmMotion={calmMotion}
                    className="mp-spread-widget"
                  >
                    {renderWidget(proj.widget)}
                  </MangaPanel>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================= CH. 02 — EXPERIENCE ARC & EDUCATION ================= */}
        <section id="experience" className="mp-chapter" aria-label="Experience and education">
          <div className="mp-ch-head">
            <div className="mp-ch-title-wrap">
              <span className="mp-ch-num">CH. 02</span>
              <h2 className="mp-ch-title">Experience Arc &amp; Education</h2>
              <span className="mp-ch-jp" aria-hidden="true">
                経歴記録
              </span>
            </div>
            <span className="mp-mono-label">3+ YEARS ENTERPRISE ENGINEERING · ANALYTICS SPECIALIZATION</span>
          </div>

          <div className="mp-exp-layout">
            <div className="mp-timeline">
              {experience.map((role) => {
                const isHighlighted =
                  !!selectedSkill && role.skills.some((s) => s.toLowerCase() === selectedSkill.toLowerCase());
                return (
                  <MangaPanel
                    key={role.id}
                    id={role.id}
                    tag={role.period}
                    calmMotion={calmMotion}
                    className={`mp-exp-card ${isHighlighted ? 'is-highlighted' : ''}`}
                  >
                    <div className="mp-exp-head">
                      <div>
                        <h3>{role.company}</h3>
                        <p className="mp-exp-role">{role.role}</p>
                      </div>
                      <DossierStamp text={role.impactBadge} variant="ink" />
                    </div>

                    <div className="mp-exp-metrics">
                      {role.metrics.map((m) => (
                        <div key={m.label} className="dw-bar-row">
                          <div className="dw-bar-meta">
                            <span>{m.label}</span>
                            <span className="dw-num is-spot-txt">{m.value}</span>
                          </div>
                          <div className="dw-bar-track">
                            <div className="dw-bar-fill is-spot" style={{ width: `${m.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <ul className="mp-exp-bullets">
                      {role.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </MangaPanel>
                );
              })}
            </div>

            <aside className="mp-edu-stack">
              <MangaPanel tag="EDUCATION" tone="light" calmMotion={calmMotion}>
                {education.map((edu) => (
                  <div key={edu.degree} className="mp-edu-item">
                    <span className="mp-mono-label">
                      {edu.school} · {edu.year}
                    </span>
                    <h4>{edu.degree}</h4>
                    {edu.note && <p>{edu.note}</p>}
                  </div>
                ))}
              </MangaPanel>

              <MangaPanel tag="PROFILE PLATE" tone="line" calmMotion={calmMotion} className="mp-fullbody-panel">
                <span className="mp-mono-label">DATA × ENGINEERING × SECURITY</span>
                <img
                  src={FULLBODY_ART}
                  alt="Full-body halftone manga illustration of Satnam Singh"
                  className="mp-fullbody-img"
                />
              </MangaPanel>
            </aside>
          </div>
        </section>

        {/* ================= CH. 03 — SKILLS CROSS-LINK MATRIX ================= */}
        <section id="skills" className="mp-chapter" aria-label="Technical skills matrix">
          <div className="mp-ch-head">
            <div className="mp-ch-title-wrap">
              <span className="mp-ch-num">CH. 03</span>
              <h2 className="mp-ch-title">Skills &amp; Evidence Matrix</h2>
              <span className="mp-ch-jp" aria-hidden="true">
                技術一覧
              </span>
            </div>
            <span className="mp-mono-label">CLICK ANY SKILL TO TRACE MATCHING CASE FILES</span>
          </div>

          <div className="mp-skills-bar">
            <div className="dw-os-tabs" role="tablist" aria-label="Filter skill categories">
              <button
                type="button"
                role="tab"
                aria-selected={skillFilter === 'all'}
                className={`dw-tab ${skillFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => {
                  setSkillFilter('all');
                  sfx.dataTick(1.0);
                }}
              >
                ALL
              </button>
              {skills.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === cat.id}
                  className={`dw-tab ${skillFilter === cat.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setSkillFilter(cat.id);
                    sfx.dataTick(1.1);
                  }}
                >
                  {cat.category.toUpperCase()}
                </button>
              ))}
            </div>

            {selectedSkill && (
              <button type="button" className="mp-btn-paper mp-btn-sm" onClick={() => setSelectedSkill(null)}>
                CLEAR TRACE: {selectedSkill} ✕
              </button>
            )}
          </div>

          {selectedSkill && (
            <div className="mp-evidence-banner" role="status">
              <div>
                <strong>EVIDENCE TRACE // {selectedSkill.toUpperCase()}:</strong>{' '}
                {matchedEvidence.projects.length} project file(s) &amp; {matchedEvidence.roles.length} work role(s)
                highlighted.
              </div>
              <div className="mp-chip-row">
                {matchedEvidence.projects.map((p) => (
                  <button key={p.id} type="button" className="mp-btn-spot mp-btn-sm" onClick={() => jumpTo(p.id)}>
                    JUMP {p.fileNo} ↗
                  </button>
                ))}
                {matchedEvidence.roles.map((r) => (
                  <button key={r.id} type="button" className="mp-btn-ink mp-btn-sm" onClick={() => jumpTo(r.id)}>
                    {r.company.split(' ')[0]} ↗
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mp-skill-grid">
            {visibleSkillCats.map((cat, idx) => (
              <MangaPanel
                key={cat.id}
                tag={`0${idx + 1} // ${cat.category}`}
                tone={idx % 2 === 0 ? 'none' : 'light'}
                calmMotion={calmMotion}
                className="mp-skill-cat"
              >
                <h3>{cat.category}</h3>
                <div className="mp-chip-row">
                  {cat.items.map((item) => {
                    const isSel = selectedSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        className={`mp-skill-btn ${isSel ? 'is-selected' : ''}`}
                        onClick={() => {
                          setSelectedSkill(isSel ? null : item);
                          sfx.dataTick(isSel ? 0.9 : 1.18);
                        }}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </MangaPanel>
            ))}
          </div>
        </section>

        {/* ================= CH. 04 — SECURITY DOSSIER, CERTS & QUIET PANEL ================= */}
        <section id="dossier" className="mp-chapter" aria-label="Security hall of fame and certifications">
          <div className="mp-ch-head">
            <div className="mp-ch-title-wrap">
              <span className="mp-ch-num">CH. 04</span>
              <h2 className="mp-ch-title">Security Dossier &amp; Credentials</h2>
              <span className="mp-ch-jp" aria-hidden="true">
                機密記録
              </span>
            </div>
            <span className="mp-mono-label">RESPONSIBLE DISCLOSURE · VERIFIED CERTS · PUBLISHED AUTHOR</span>
          </div>

          <div className="mp-dossier-grid">
            <MangaPanel tag="EXHIBIT A // HALL OF FAME" tone="light" calmMotion={calmMotion}>
              <div className="mp-hof-grid">
                {security.hallOfFame.map((entry) => (
                  <div key={entry.org} className="mp-hof-card">
                    <div>
                      <DossierStamp text={entry.badge} className="mp-stamp-sm" />
                    </div>
                    <h4>{entry.org}</h4>
                    <p>{entry.note}</p>
                  </div>
                ))}
              </div>
            </MangaPanel>

            <MangaPanel tag="EXHIBIT B // CERTS & PUBLICATION" calmMotion={calmMotion}>
              <div className="mp-cert-list">
                {certifications.map((cert) =>
                  cert.url ? (
                    <a
                      key={cert.name}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mp-cert-item"
                    >
                      <div>
                        <span className="mp-mono-label">
                          {cert.code} · {cert.issuer}
                        </span>
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{cert.name}</div>
                      </div>
                      <span className="mp-mono-label" style={{ color: 'var(--spot)' }}>
                        VERIFY ↗
                      </span>
                    </a>
                  ) : (
                    <div key={cert.name} className="mp-cert-item">
                      <div>
                        <span className="mp-mono-label">
                          {cert.code} · {cert.issuer}
                        </span>
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{cert.name}</div>
                      </div>
                      <span className="mp-mono-label">COMPLETED</span>
                    </div>
                  )
                )}
              </div>

              <div className="mp-book-box">
                <span className="mp-mono-label" style={{ color: 'var(--spot)' }}>
                  {security.book.role} · {security.book.year}
                </span>
                <h4>“{security.book.title}”</h4>
                <p>{security.book.description}</p>
              </div>
            </MangaPanel>
          </div>

          <div className="mp-quiet-panel" aria-label="Engineering principle">
            <SparkleCanvas calmMotion={calmMotion} />
            <blockquote>
              “Clean pipelines make models honest; honest metrics make engineering decisions obvious.”
            </blockquote>
            <cite>間 // QUIET PANEL — SATNAM SINGH</cite>
          </div>
        </section>

        {/* ================= CH. 05 — COLOPHON (奥付 FOOTER & CONTACT) ================= */}
        <footer id="colophon" className="mp-chapter" aria-label="Contact and colophon">
          <div className="mp-colophon">
            <div>
              <span className="mp-mono-label">CH. 05 // 奥付 COLOPHON &amp; DIRECT CONTACT</span>
              <h2>LET’S BUILD SOMETHING MEASURABLE.</h2>
              <p style={{ margin: '0 0 18px', color: 'var(--ink-soft)', maxWidth: 520 }}>
                Open to Data Analyst, Analytics Engineer, and Applied ML roles in Canada (Mississauga / GTA &amp;
                Remote). Fast replies by email or LinkedIn.
              </p>
              <div className="mp-hero-ctas">
                <button type="button" className="mp-btn-spot" onClick={handleCopyEmail}>
                  {copiedEmail ? 'COPIED TO CLIPBOARD ✓' : `COPY ${personal.email}`}
                </button>
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="mp-btn-ink">
                  LINKEDIN ↗
                </a>
                <a href={personal.github} target="_blank" rel="noopener noreferrer" className="mp-btn-paper">
                  GITHUB ↗
                </a>
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="mp-btn-paper">
                  RESUME PDF ↗
                </a>
              </div>
            </div>

            <div className="mp-colophon-meta">
              <div className="mp-colophon-row">
                <span>EDITION</span>
                <strong>VOL. 2026 // MANGA DATA DOSSIER</strong>
              </div>
              <div className="mp-colophon-row">
                <span>BASE</span>
                <strong>{personal.location}</strong>
              </div>
              <div className="mp-colophon-row">
                <span>PHONE</span>
                <strong>{personal.phone}</strong>
              </div>
              <div className="mp-colophon-row">
                <span>PALETTE</span>
                <strong>#F3F0E8 · #121212 · #F03C1E</strong>
              </div>
              <div style={{ marginTop: 6 }}>
                <button type="button" className="mp-btn-paper mp-btn-sm" onClick={() => jumpTo('cover')}>
                  ↑ BACK TO COVER (CH. 00)
                </button>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <DotWipeDrawer project={openProject} calmMotion={calmMotion} onClose={() => setOpenProject(null)} />

      <AccessibilitySuite calmMotion={calmMotion} onCalmMotionChange={setCalmMotion} />
    </div>
  );
}

export default App;
