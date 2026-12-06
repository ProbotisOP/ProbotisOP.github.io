import React, { useMemo, useState } from 'react';
import { RESUME_DATA } from '../../constants';
import { DossierStamp, MangaPanel } from './MangaPrimitives';
import { sfx } from '../engine/sfx';

type TrackKind = 'all' | 'work' | 'education' | 'security';

interface ArcNode {
  id: string;
  step: string;
  yearShort: string;
  period: string;
  track: Exclude<TrackKind, 'all'>;
  trackLabel: string;
  org: string;
  shortLabel: string;
  title: string;
  location: string;
  badge: string;
  summary: string;
  kpis: { value: string; label: string }[];
  highlights: { lead: string; detail: string }[];
  skills: string[];
  bridgeToNext?: string;
  evidenceTarget?: { id: string; label: string };
}

const ARC_NODES: ArcNode[] = [
  {
    id: 'arc-security',
    step: '01',
    yearShort: '2020',
    period: '2020 · FOUNDATION',
    track: 'security',
    trackLabel: 'SECURITY & BOOK',
    org: 'Independent Security Research',
    shortLabel: 'SECURITY & BOOK',
    title: 'Published Author & Responsible Disclosure Researcher',
    location: 'India · Bug Bounty & VDP',
    badge: 'CISCO & LACEWORK HOF',
    summary:
      'Turned early curiosity about how systems break into published research and responsible vulnerability disclosures across enterprise platforms.',
    kpis: [
      { value: '2020', label: 'Book Published' },
      { value: '2 HOF', label: 'Cisco · Lacework' },
      { value: '5+', label: 'Platforms Secured' },
    ],
    highlights: [
      {
        lead: 'Published "Approach to Real World Hacking"',
        detail: 'Authored a practical offensive-security handbook covering recon, web exploitation, and responsible disclosure.',
      },
      {
        lead: 'Hall of Fame Recognition',
        detail: 'Acknowledged by Cisco PSIRT & Lacework VDP, plus a formal Letter of Appreciation from CaratLane for a critical payment-bypass fix.',
      },
    ],
    skills: ['Security', 'OWASP Top 10', 'Vulnerability Triage', 'Burp Suite', 'VDP Disclosure'],
    bridgeToNext: 'Built strong systems intuition — next, formalized software engineering fundamentals in university.',
    evidenceTarget: { id: 'dossier', label: 'Inspect Security Dossier' },
  },
  {
    id: 'arc-bca',
    step: '02',
    yearShort: '2021',
    period: 'GRADUATED SEP 2021',
    track: 'education',
    trackLabel: 'EDUCATION',
    org: 'Sant Baba Bhag Singh University',
    shortLabel: 'BCA · PUNJAB',
    title: 'Bachelor of Computer Applications (BCA)',
    location: 'Jalandhar, Punjab, India',
    badge: 'GPA 8.7 / 10',
    summary:
      'Built core foundations in software engineering, relational databases, and computer systems while graduating near the top of the cohort.',
    kpis: [
      { value: '8.7/10', label: 'Final GPA' },
      { value: 'CS Core', label: 'DBs · Systems · OOP' },
    ],
    highlights: [
      {
        lead: 'Software & Database Foundations',
        detail: 'Focused on Java, SQL, data structures, networking, and systems programming.',
      },
      {
        lead: 'Ready for Production Engineering',
        detail: 'Transitioned directly from campus into enterprise backend services.',
      },
    ],
    skills: ['Java', 'SQL', 'Linux', 'Git'],
    bridgeToNext: 'Stepped straight into production backend engineering at Genpact.',
  },
  {
    id: 'arc-genpact',
    step: '03',
    yearShort: '2021–22',
    period: 'NOV 2021 – JUN 2022',
    track: 'work',
    trackLabel: 'WORK · BACKEND',
    org: 'Genpact',
    shortLabel: 'GENPACT',
    title: 'Software Engineer — Microservices & APIs',
    location: 'Enterprise API Engineering',
    badge: '10K+ MONTHLY API REQS',
    summary:
      'Shipped production Spring Boot microservices and normalized SQL data pipelines within the first 90 days.',
    kpis: [
      { value: '3+', label: 'Services in 90d' },
      { value: '10K+', label: 'Monthly API Reqs' },
    ],
    highlights: [
      {
        lead: 'Rapid Production Delivery',
        detail: 'Engineered and deployed 3+ Spring Boot microservices in the first 3 months with structured telemetry logging.',
      },
      {
        lead: 'Data & Query Optimization',
        detail: 'Designed normalized database schemas and transformation layers to lower API latency and improve downstream reporting.',
      },
    ],
    skills: ['Java', 'SQL', 'REST APIs', 'Git', 'CI/CD'],
    bridgeToNext: 'Working with structured API logs sparked a move into large-scale enterprise fleet engineering & telemetry.',
  },
  {
    id: 'arc-hsc',
    step: '04',
    yearShort: '2022–26',
    period: 'JUN 2022 – APR 2026',
    track: 'work',
    trackLabel: 'WORK · SENIOR SWE',
    org: 'Hughes Systique Corporation',
    shortLabel: 'HUGHES',
    title: 'Senior Software Engineer · Adobe AEM Screens',
    location: 'Enterprise Fleet & Telemetry (4 OS Platforms)',
    badge: '$3M+ CONTRACTS · 1,000+ DEVICES',
    summary:
      'Owned cross-OS reliability, production log analytics, and leadership KPI dashboards powering $3M+ signage fleets — where data proved to be the real lever.',
    kpis: [
      { value: '-40%', label: 'Recurring Incidents' },
      { value: '1,000+', label: 'Live Devices (2×)' },
      { value: '-30%', label: 'Platform Defects' },
      { value: '100%', label: 'Milestones Hit' },
    ],
    highlights: [
      {
        lead: 'Root-Cause Telemetry Analytics (-40% Incidents)',
        detail: 'Analyzed crash traces, logs, and device metrics across 1,000+ active endpoints to eliminate recurring production failures.',
      },
      {
        lead: '$3M+ Global Enterprise Rollouts',
        detail: 'Delivered mission-critical signage software for Singapore Pools and WMATA across Tizen, Windows, ChromeOS, and Android.',
      },
      {
        lead: 'Automated QA & Executive KPI Dashboards',
        detail: 'Scaled fleet coverage 2×, cut platform defects 30% via Docker/Jenkins QA suites, and built live KPI scorecards for leadership.',
      },
    ],
    skills: ['JavaScript', 'Java', 'Node.js', 'SQL', 'Docker', 'Jenkins', 'CI/CD', 'Git', 'REST APIs', 'AWS'],
    bridgeToNext: 'Seeing telemetry & KPI dashboards drive multi-million-dollar decisions led directly to specializing in Data Analytics in Canada.',
    evidenceTarget: { id: 'file-03', label: 'Inspect Case File #03' },
  },
  {
    id: 'arc-sheridan',
    step: '05',
    yearShort: '2026–NOW',
    period: '2026 – PRESENT · CURRENT',
    track: 'education',
    trackLabel: 'CANADA · ANALYTICS',
    org: 'Sheridan College',
    shortLabel: 'SHERIDAN',
    title: 'Applied Data Analytics & Visualization (Grad Cert)',
    location: 'Mississauga / Toronto, ON, Canada',
    badge: 'CO-OP / FT READY',
    summary:
      'Combining 3+ years of enterprise software engineering with Snowflake SQL, statistical modeling, XGBoost, and AI-agent analytics workflows.',
    kpis: [
      { value: '4,500', label: 'Datathon Accounts' },
      { value: '95%+', label: 'AI Triage Cut' },
      { value: 'Snowflake', label: 'Python · ML · BI' },
    ],
    highlights: [
      {
        lead: 'Sheridan Datathon 2026 (Tangerine Track)',
        detail: 'Built a Snowflake + Python + Streamlit household financial stress-test simulator scoring 4,500 customer accounts.',
      },
      {
        lead: 'AI-Powered Analytics & Security Tooling',
        detail: 'Shipped MCP-driven security triage agents (2–3 days → <10 min) and open-source developer/EDA tools (EDAForge, skill-nudge).',
      },
    ],
    skills: ['Python', 'SQL', 'Snowflake', 'XGBoost', 'Scikit-learn', 'Pandas', 'Streamlit', 'Power BI', 'Tableau', 'AI Agents', 'MCP'],
    evidenceTarget: { id: 'file-01', label: 'Inspect Datathon Case File' },
  },
];

const FILTERS: { id: TrackKind; label: string }[] = [
  { id: 'all', label: 'Full Story (5)' },
  { id: 'work', label: 'Work (2)' },
  { id: 'education', label: 'Education (2)' },
  { id: 'security', label: 'Security (1)' },
];

export const ExperienceArc: React.FC<{
  calmMotion: boolean;
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onJump: (targetId: string) => void;
  fullbodyArt: string;
  externalFocus?: { id: string; nonce: number } | null;
}> = ({ calmMotion, selectedSkill, onSelectSkill, onJump, fullbodyArt, externalFocus }) => {
  const [filter, setFilter] = useState<TrackKind>('all');
  const [activeId, setActiveId] = useState<string>('arc-hsc');
  const [viewAll, setViewAll] = useState<boolean>(false);

  React.useEffect(() => {
    if (!externalFocus) return;
    const map: Record<string, string> = { 'exp-hsc': 'arc-hsc', 'exp-genpact': 'arc-genpact' };
    const next = map[externalFocus.id] || externalFocus.id;
    if (ARC_NODES.some((n) => n.id === next)) {
      setFilter('all');
      setViewAll(false);
      setActiveId(next);
    }
  }, [externalFocus]);

  const visibleNodes = useMemo(
    () => (filter === 'all' ? ARC_NODES : ARC_NODES.filter((n) => n.track === filter)),
    [filter]
  );

  const activeIndex = Math.max(
    0,
    visibleNodes.findIndex((n) => n.id === activeId)
  );
  const activeNode = visibleNodes[activeIndex] || visibleNodes[0];
  const prevNode = activeIndex > 0 ? visibleNodes[activeIndex - 1] : null;
  const nextNode = activeIndex < visibleNodes.length - 1 ? visibleNodes[activeIndex + 1] : null;

  const selectNode = (id: string) => {
    setActiveId(id);
    sfx.dataTick(1.08);
  };

  const handleFilter = (next: TrackKind) => {
    setFilter(next);
    const list = next === 'all' ? ARC_NODES : ARC_NODES.filter((n) => n.track === next);
    if (!list.some((n) => n.id === activeId) && list[0]) {
      setActiveId(list[list.length - 1].id);
    }
    sfx.dataTick(1.0);
  };

  const progressPct =
    visibleNodes.length > 1 ? (activeIndex / (visibleNodes.length - 1)) * 100 : 100;

  const nodeMatchesSkill = (node: ArcNode) =>
    !!selectedSkill &&
    node.skills.some((s) => s.toLowerCase() === selectedSkill.toLowerCase());

  return (
    <div className="ea-wrap">
      {/* Top Controls: Track Filter + View Mode */}
      <div className="ea-toolbar">
        <div className="dw-os-tabs" role="tablist" aria-label="Filter career timeline">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`dw-tab ${filter === f.id ? 'is-active' : ''}`}
              onClick={() => handleFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="ea-toolbar-right">
          {selectedSkill && (
            <button
              type="button"
              className="ea-skill-pill"
              onClick={() => onSelectSkill(null)}
              title="Clear skill filter"
            >
              Tracing: <strong>{selectedSkill}</strong> ×
            </button>
          )}
          <button
            type="button"
            className={viewAll ? 'mp-btn-ink mp-btn-sm' : 'mp-btn-paper mp-btn-sm'}
            onClick={() => {
              setViewAll((v) => !v);
              sfx.paperFlip();
            }}
          >
            {viewAll ? 'INTERACTIVE ARC' : 'VIEW ALL AT ONCE'}
          </button>
        </div>
      </div>

      {!viewAll ? (
        <>
          {/* Interactive Connected-Dots Chronological Rail */}
          <div className="ea-rail-panel">
            <div className="ea-rail-track" aria-hidden="true">
              <div className="ea-rail-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <div className="ea-nodes" role="tablist" aria-label="Career milestones from 2020 to present">
              {visibleNodes.map((node, idx) => {
                const isActive = node.id === activeNode.id;
                const isPast = idx < activeIndex;
                const hasSkill = nodeMatchesSkill(node);
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ea-node ${isActive ? 'is-active' : ''} ${isPast ? 'is-past' : ''} ${hasSkill ? 'is-skill-match' : ''}`}
                    onClick={() => selectNode(node.id)}
                  >
                    <span className="ea-node-dot">
                      <span>{node.step}</span>
                    </span>
                    <span className="ea-node-year">{node.yearShort}</span>
                    <strong className="ea-node-org">{node.shortLabel}</strong>
                    <small className="ea-node-kind">{node.trackLabel}</small>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Interactive Detail Stage */}
          <div className="ea-stage">
            <MangaPanel
              tag={`STAGE ${activeNode.step} // ${activeNode.period}`}
              calmMotion={calmMotion}
              className={`ea-detail-panel ${nodeMatchesSkill(activeNode) ? 'is-highlighted' : ''}`}
            >
              <div className="ea-detail-head">
                <div>
                  <span className="ea-track-tag">{activeNode.trackLabel}</span>
                  <h3 className="ea-detail-org">{activeNode.org}</h3>
                  <p className="ea-detail-title">{activeNode.title}</p>
                  <span className="mp-mono-label">{activeNode.location}</span>
                </div>
                <DossierStamp text={activeNode.badge} variant="ink" />
              </div>

              <p className="ea-summary">{activeNode.summary}</p>

              {/* Crisp KPI Cards (replaces noisy progress bars) */}
              <div className="ea-kpi-strip">
                {activeNode.kpis.map((k) => (
                  <div key={k.label} className="ea-kpi-box">
                    <span className="ea-kpi-val">{k.value}</span>
                    <span className="ea-kpi-lbl">{k.label}</span>
                  </div>
                ))}
              </div>

              {/* Scannable Outcome Highlights */}
              <ul className="ea-highlights">
                {activeNode.highlights.map((h) => (
                  <li key={h.lead}>
                    <strong>{h.lead}:</strong> {h.detail}
                  </li>
                ))}
              </ul>

              {/* Clickable Skills (cross-links with timeline + CH. 03) */}
              <div className="ea-skills-row">
                <span className="mp-mono-label">CLICK A SKILL TO TRACE IT ACROSS THE ARC:</span>
                <div className="mp-chip-row">
                  {activeNode.skills.map((sk) => {
                    const isSel = selectedSkill?.toLowerCase() === sk.toLowerCase();
                    return (
                      <button
                        key={sk}
                        type="button"
                        className={`mp-chip ${isSel ? 'is-active' : ''}`}
                        onClick={() => {
                          onSelectSkill(isSel ? null : sk);
                          sfx.dataTick(isSel ? 0.9 : 1.15);
                        }}
                      >
                        {sk}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stepper + Evidence Jump Footer */}
              <div className="ea-detail-foot">
                <div className="ea-steppers">
                  <button
                    type="button"
                    className="mp-btn-paper mp-btn-sm"
                    disabled={!prevNode}
                    onClick={() => prevNode && selectNode(prevNode.id)}
                  >
                    ← {prevNode ? prevNode.yearShort : 'START'}
                  </button>
                  <button
                    type="button"
                    className="mp-btn-spot mp-btn-sm"
                    disabled={!nextNode}
                    onClick={() => nextNode && selectNode(nextNode.id)}
                  >
                    {nextNode ? `NEXT: ${nextNode.yearShort} →` : 'PRESENT DAY ✓'}
                  </button>
                </div>

                {activeNode.evidenceTarget && (
                  <button
                    type="button"
                    className="mp-btn-ink mp-btn-sm"
                    onClick={() => onJump(activeNode.evidenceTarget!.id)}
                  >
                    {activeNode.evidenceTarget.label} ↗
                  </button>
                )}
              </div>
            </MangaPanel>

            {/* Right Sidebar: How the Dots Connect + Compact Portrait */}
            <aside className="ea-side">
              <MangaPanel tag="HOW THE DOTS CONNECT" tone="light" calmMotion={calmMotion} className="ea-connect-card">
                {prevNode ? (
                  <button
                    type="button"
                    className="ea-link-step"
                    onClick={() => selectNode(prevNode.id)}
                  >
                    <span className="mp-mono-label">← CAME FROM ({prevNode.yearShort})</span>
                    <strong>{prevNode.org}</strong>
                    <small>{prevNode.bridgeToNext}</small>
                  </button>
                ) : (
                  <div className="ea-link-step is-origin">
                    <span className="mp-mono-label">ORIGIN NODE</span>
                    <strong>Curiosity First</strong>
                    <small>Started with CMD lines &amp; breaking/securing real systems.</small>
                  </div>
                )}

                <div className="ea-connector-arrow" aria-hidden="true">↓</div>

                <div className="ea-link-step is-current">
                  <span className="mp-mono-label">NOW VIEWING · STAGE {activeNode.step}</span>
                  <strong>{activeNode.org}</strong>
                  <small>{activeNode.title}</small>
                </div>

                {nextNode && activeNode.bridgeToNext && (
                  <>
                    <div className="ea-connector-arrow" aria-hidden="true">↓</div>
                    <button
                      type="button"
                      className="ea-link-step is-next"
                      onClick={() => selectNode(nextNode.id)}
                    >
                      <span className="mp-mono-label">LED TO → ({nextNode.yearShort})</span>
                      <strong>{nextNode.org}</strong>
                      <small>{activeNode.bridgeToNext}</small>
                    </button>
                  </>
                )}
              </MangaPanel>

              <MangaPanel tag="ARC SNAPSHOT" tone="line" calmMotion={calmMotion} className="ea-portrait-card">
                <div className="ea-portrait-meta">
                  <span className="mp-mono-label">3+ YRS ENGINEERING</span>
                  <span className="mp-mono-label">→ DATA ANALYTICS</span>
                  <small>{RESUME_DATA.personal.location}</small>
                </div>
                <img
                  src={fullbodyArt}
                  alt="Full-body halftone manga illustration of Satnam Singh"
                  className="ea-portrait-img"
                />
              </MangaPanel>
            </aside>
          </div>
        </>
      ) : (
        /* Compact Scannable All-at-Once Mode */
        <div className="ea-all-grid">
          {visibleNodes.map((node) => (
            <MangaPanel
              key={node.id}
              tag={`STAGE ${node.step} · ${node.period}`}
              calmMotion={calmMotion}
              className={`ea-all-card ${nodeMatchesSkill(node) ? 'is-highlighted' : ''}`}
            >
              <div className="ea-all-head">
                <div>
                  <span className="ea-track-tag">{node.trackLabel}</span>
                  <h3>{node.org}</h3>
                  <p className="ea-detail-title">{node.title}</p>
                </div>
                <DossierStamp text={node.badge} variant="ink" />
              </div>
              <div className="ea-kpi-strip is-compact">
                {node.kpis.map((k) => (
                  <div key={k.label} className="ea-kpi-box">
                    <span className="ea-kpi-val">{k.value}</span>
                    <span className="ea-kpi-lbl">{k.label}</span>
                  </div>
                ))}
              </div>
              <ul className="ea-highlights">
                {node.highlights.map((h) => (
                  <li key={h.lead}>
                    <strong>{h.lead}:</strong> {h.detail}
                  </li>
                ))}
              </ul>
              {node.bridgeToNext && (
                <p className="ea-bridge-note">
                  <strong>Next →</strong> {node.bridgeToNext}
                </p>
              )}
            </MangaPanel>
          ))}
        </div>
      )}
    </div>
  );
};
