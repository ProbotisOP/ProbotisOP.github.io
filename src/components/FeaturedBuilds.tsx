import React, { useEffect, useState } from 'react';
import { Project } from '../../types';
import { DossierStamp, MangaPanel } from './MangaPrimitives';
import { AemFleetWidget, DatathonWidget, SkillNudgeWidget, TriageWidget } from './DataWidgets';
import { sfx } from '../engine/sfx';

const FILE_META: Record<string, { short: string; kind: string; demoTag: string }> = {
  'file-01': { short: 'Tangerine Datathon', kind: 'DATA & ML', demoTag: 'TRY IT: STRESS SIMULATOR' },
  'file-02': { short: 'AI Security Triage', kind: 'AI AGENTS', demoTag: 'TRY IT: LIVE TRIAGE RUN' },
  'file-03': { short: 'Adobe AEM Fleet', kind: 'TELEMETRY', demoTag: 'TRY IT: OS FLEET BREAKDOWN' },
  'file-04': { short: 'skill-nudge CLI', kind: 'OPEN SOURCE', demoTag: 'TRY IT: PROMPT MATCHER' },
};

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

export const FeaturedBuilds: React.FC<{
  projects: Project[];
  calmMotion: boolean;
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onOpenDossier: (proj: Project) => void;
  externalFocus?: { id: string; nonce: number } | null;
}> = ({ projects, calmMotion, selectedSkill, onSelectSkill, onOpenDossier, externalFocus }) => {
  const [activeId, setActiveId] = useState<string>(projects[0]?.id || 'file-01');
  const [viewAll, setViewAll] = useState<boolean>(false);

  useEffect(() => {
    if (!externalFocus) return;
    if (projects.some((p) => p.id === externalFocus.id)) {
      setViewAll(false);
      setActiveId(externalFocus.id);
    }
  }, [externalFocus, projects]);

  const activeIdx = Math.max(
    0,
    projects.findIndex((p) => p.id === activeId)
  );
  const activeProj = projects[activeIdx] || projects[0];
  const prevProj = activeIdx > 0 ? projects[activeIdx - 1] : null;
  const nextProj = activeIdx < projects.length - 1 ? projects[activeIdx + 1] : null;

  const matchesSkill = (p: Project) =>
    !!selectedSkill && p.tech.some((t) => t.toLowerCase() === selectedSkill.toLowerCase());

  const selectProject = (id: string) => {
    setActiveId(id);
    sfx.dataTick(1.08);
  };

  const renderSpread = (proj: Project, showSteppers: boolean) => {
    const meta = FILE_META[proj.id] || { short: proj.name, kind: 'PROJECT', demoTag: 'INTERACTIVE DEMO' };
    const isHl = matchesSkill(proj);

    return (
      <article key={proj.id} id={proj.id} className="fb-stage" style={{ scrollMarginTop: 92 }}>
        {/* Left: Structured Case Brief (Problem -> Built -> Result) */}
        <MangaPanel
          tag={`${proj.fileNo} // ${meta.kind}`}
          calmMotion={calmMotion}
          className={`fb-brief ${isHl ? 'is-highlighted' : ''}`}
        >
          <div className="fb-brief-top">
            <div>
              <h3 className="fb-title">{proj.name}</h3>
              <p className="fb-sub">{proj.subtitle}</p>
            </div>
            <DossierStamp text={proj.stamp} />
          </div>

          <div className="fb-story-steps">
            <div className="fb-step-row">
              <span className="fb-step-lbl">PROBLEM</span>
              <p>{proj.dossier.challenge}</p>
            </div>
            <div className="fb-step-row">
              <span className="fb-step-lbl">BUILT</span>
              <p>{proj.dossier.approach[0]}</p>
            </div>
            <div className="fb-step-row is-result">
              <span className="fb-step-lbl">IMPACT</span>
              <p>{proj.dossier.impact[0]}</p>
            </div>
          </div>

          <div className="fb-tech-row">
            <span className="mp-mono-label">STACK (CLICK TO TRACE ACROSS PORTFOLIO):</span>
            <div className="mp-chip-row">
              {proj.tech.map((t) => {
                const isSel = selectedSkill?.toLowerCase() === t.toLowerCase();
                return (
                  <button
                    key={t}
                    type="button"
                    className={`mp-chip ${isSel ? 'is-match' : ''}`}
                    onClick={() => {
                      onSelectSkill(isSel ? null : t);
                      sfx.dataTick(isSel ? 0.9 : 1.15);
                    }}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="fb-foot">
            <div className="fb-foot-actions">
              <button type="button" className="mp-btn-ink mp-btn-sm" onClick={() => onOpenDossier(proj)}>
                FULL DOSSIER ▸
              </button>
              {proj.link && (
                <a href={proj.link} target="_blank" rel="noopener noreferrer" className="mp-btn-paper mp-btn-sm">
                  GITHUB ↗
                </a>
              )}
            </div>

            {showSteppers && (
              <div className="fb-steppers">
                <button
                  type="button"
                  className="mp-btn-paper mp-btn-sm"
                  disabled={!prevProj}
                  onClick={() => prevProj && selectProject(prevProj.id)}
                >
                  ← PREV
                </button>
                <button
                  type="button"
                  className="mp-btn-spot mp-btn-sm"
                  disabled={!nextProj}
                  onClick={() => nextProj && selectProject(nextProj.id)}
                >
                  NEXT →
                </button>
              </div>
            )}
          </div>
        </MangaPanel>

        {/* Right: Self-Explanatory Live Demo */}
        <MangaPanel tag={meta.demoTag} tone="light" calmMotion={calmMotion} className="fb-demo">
          {renderWidget(proj.widget)}
        </MangaPanel>
      </article>
    );
  };

  return (
    <div className="fb-wrap">
      {/* Top 4-Card Project Selector Strip + View All Toggle */}
      <div className="fb-bar">
        <div className="fb-tabs" role="tablist" aria-label="Select featured build">
          {projects.map((p) => {
            const meta = FILE_META[p.id] || { short: p.name, kind: 'BUILD' };
            const isActive = !viewAll && p.id === activeProj.id;
            const isMatch = matchesSkill(p);
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`fb-tab ${isActive ? 'is-active' : ''} ${isMatch ? 'is-skill-match' : ''}`}
                onClick={() => {
                  setViewAll(false);
                  selectProject(p.id);
                }}
              >
                <div className="fb-tab-top">
                  <span className="fb-tab-num">{p.fileNo}</span>
                  <span className="fb-tab-stat">{p.headlineStat.value}</span>
                </div>
                <strong className="fb-tab-name">{meta.short}</strong>
                <small className="fb-tab-kind">{meta.kind}</small>
              </button>
            );
          })}
        </div>

        <div className="fb-bar-tools">
          <button
            type="button"
            className={viewAll ? 'mp-btn-ink mp-btn-sm' : 'mp-btn-paper mp-btn-sm'}
            onClick={() => {
              setViewAll((v) => !v);
              sfx.paperFlip();
            }}
          >
            {viewAll ? 'SINGLE FOCUS VIEW' : 'VIEW ALL 4 AT ONCE'}
          </button>
        </div>
      </div>

      {!viewAll ? (
        renderSpread(activeProj, true)
      ) : (
        <div className="fb-all-list">{projects.map((p) => renderSpread(p, false))}</div>
      )}
    </div>
  );
};
