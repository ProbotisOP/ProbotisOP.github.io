import React, { useEffect, useState } from 'react';
import { sfx } from '../engine/sfx';

const SAMPLE_ACCOUNTS = Array.from({ length: 42 }, (_, i) => {
  const s1 = Math.sin((i + 1) * 127.1) * 43758.5453;
  const s2 = Math.sin((i + 1) * 269.5) * 43758.5453;
  const dti = 0.08 + (s1 - Math.floor(s1)) * 0.86;
  const liq = Math.min(0.94, Math.max(0.08, (1 - dti * 0.62) * 0.52 + (s2 - Math.floor(s2)) * 0.48));
  return { dti, liq };
});

interface StressPreset {
  id: string;
  label: string;
  sub: string;
  shock: number;
}

const STRESS_PRESETS: StressPreset[] = [
  { id: 'normal', label: 'Normal Economy', sub: '+0.5% rates', shock: 10 },
  { id: 'hike', label: 'Rate Hike', sub: '+2.5% rates', shock: 45 },
  { id: 'recession', label: 'Recession Shock', sub: '+5.0% / job dip', shock: 82 },
];

export const DatathonWidget: React.FC = () => {
  const [shock, setShock] = useState<number>(45);

  const highRisk = Math.round(310 + shock * 13.8);
  const watchList = Math.round(890 + shock * 7.2);
  const resilient = Math.max(0, 4500 - highRisk - watchList);
  const highRiskPct = ((highRisk / 4500) * 100).toFixed(1);

  const activePreset =
    STRESS_PRESETS.find((p) => Math.abs(p.shock - shock) <= 6) || null;
  const scenarioTitle =
    shock <= 22 ? 'Normal Economy' : shock <= 62 ? 'Rate Hike (+2.5%)' : 'Severe Recession Shock';

  const threshold = 0.72 - (shock / 100) * 0.44;
  const watchBand = threshold - 0.18;
  const toX = (dti: number) => 28 + dti * 232;
  const toY = (liq: number) => 116 - liq * 96;
  const boundaryY0 = Math.max(0, Math.min(1, 0 * 0.85 - threshold + 0.55));
  const boundaryY1 = Math.max(0, Math.min(1, 1 * 0.85 - threshold + 0.55));

  return (
    <div className="dw-wrap">
      <div className="dw-head">
        <span className="mp-mono-label">SHERIDAN DATATHON 2026 · TANGERINE BANK TRACK</span>
        <span className="dw-badge-spot">4,500 HOUSEHOLDS</span>
      </div>

      <div className="dw-brief-box">
        <p>
          <strong>What this tool does:</strong> Helps bank teams spot which customer households would struggle to pay
          bills <em>before</em> interest rates rise. Click an economic scenario to test the model live:
        </p>
      </div>

      <div className="dw-preset-row" role="group" aria-label="Economic stress test presets">
        {STRESS_PRESETS.map((preset) => {
          const isActive = activePreset?.id === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              className={`dw-preset-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => {
                setShock(preset.shock);
                sfx.dataTick(0.9 + preset.shock / 180);
              }}
            >
              <strong>{preset.label}</strong>
              <span>{preset.sub}</span>
            </button>
          );
        })}
      </div>

      <div className="dw-verdict" role="status">
        Under <strong>{scenarioTitle}</strong>,{' '}
        <strong className="is-spot-txt">
          {highRisk.toLocaleString()} of 4,500 households ({highRiskPct}%)
        </strong>{' '}
        enter high financial distress and need early bank outreach.
      </div>

      <div className="dw-roc-box">
        <div className="dw-legend" aria-label="Chart legend">
          <span>
            <i className="dw-dot is-safe" /> Safe (Healthy Savings)
          </span>
          <span>
            <i className="dw-dot is-watch" /> Tight Budget
          </span>
          <span>
            <i className="dw-dot is-risk" /> High Distress
          </span>
        </div>
        <svg viewBox="0 0 280 134" className="dw-svg" role="img" aria-label="Interactive scatter plot of customer debt load versus savings cushion across 4,500 bank households">
          <rect x="28" y="20" width="232" height="96" fill="url(#tone-light)" opacity="0.45" />
          <polygon
            points={`28,${toY(boundaryY0).toFixed(1)} 260,${toY(boundaryY1).toFixed(1)} 260,116 28,116`}
            fill="url(#tone-spot)"
          />
          <line
            x1="28"
            y1={toY(boundaryY0)}
            x2="260"
            y2={toY(boundaryY1)}
            stroke="var(--spot)"
            strokeWidth="2.2"
            strokeDasharray="5 4"
          />

          <line x1="28" y1="20" x2="28" y2="116" stroke="currentColor" strokeWidth="2" />
          <line x1="28" y1="116" x2="260" y2="116" stroke="currentColor" strokeWidth="2" />

          {SAMPLE_ACCOUNTS.map((pt, idx) => {
            const score = pt.dti * 0.85 - pt.liq + 0.55;
            const isHigh = score > threshold;
            const isWatch = !isHigh && score > watchBand;
            return (
              <circle
                key={idx}
                cx={toX(pt.dti)}
                cy={toY(pt.liq)}
                r={isHigh ? 4 : 3.1}
                fill={isHigh ? 'var(--spot)' : isWatch ? 'var(--paper)' : 'var(--ink)'}
                stroke="var(--ink)"
                strokeWidth="1.4"
              />
            );
          })}

          <text x="144" y="130" textAnchor="middle" className="dw-axis-txt">
            HIGHER MONTHLY DEBT LOAD →
          </text>
          <text x="12" y="68" textAnchor="middle" transform="rotate(-90 12 68)" className="dw-axis-txt">
            SAVINGS CUSHION ↑
          </text>
          <rect x="132" y="24" width="124" height="17" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.2" />
          <text x="194" y="35.5" textAnchor="middle" className="dw-callout-txt">
            STRESS LEVEL: {shock}%
          </text>
        </svg>
      </div>

      <div className="dw-control">
        <div className="dw-control-row">
          <label htmlFor="shock-slider" className="mp-mono-label">
            FINE-TUNE STRESS SEVERITY: <strong>{shock}%</strong>
          </label>
          <span className="mp-mono-label">DRAG OR CLICK PRESETS ABOVE</span>
        </div>
        <input
          id="shock-slider"
          type="range"
          min={0}
          max={100}
          value={shock}
          onChange={(e) => {
            setShock(Number(e.target.value));
            sfx.dataTick(0.85 + Number(e.target.value) / 220);
          }}
          className="dw-slider"
          aria-label="Economic stress severity slider"
        />
      </div>

      <div className="dw-bars">
        {[
          { name: 'Financially Safe', count: resilient, cls: 'is-ink-soft' },
          { name: 'Tight Budget (Watchlist)', count: watchList, cls: 'is-hatch' },
          { name: 'High Distress — Needs Support', count: highRisk, cls: 'is-spot' },
        ].map((row) => {
          const pct = ((row.count / 4500) * 100).toFixed(1);
          return (
            <div key={row.name} className="dw-bar-row">
              <div className="dw-bar-meta">
                <span>{row.name}</span>
                <span className="dw-num">
                  {row.count.toLocaleString()} ({pct}%)
                </span>
              </div>
              <div className="dw-bar-track">
                <div className={`dw-bar-fill ${row.cls}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TRIAGE_STAGES = [
  { code: '01', name: 'INGEST ALERT', detail: 'CVE + payload parsed', ms: '0.4s' },
  { code: '02', name: 'MCP ENRICH', detail: 'Asset owner + logs fetched', ms: '2.1s' },
  { code: '03', name: 'RISK SCORE', detail: 'Deduped · P1 Critical', ms: '3.6s' },
  { code: '04', name: 'JIRA ROUTE', detail: 'Ticket #SEC-419 filed', ms: '4.8s' },
];

export const TriageWidget: React.FC = () => {
  const [step, setStep] = useState<number>(4);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!running) return;
    if (step >= TRIAGE_STAGES.length) {
      setRunning(false);
      sfx.stampSlam();
      return;
    }
    const t = window.setTimeout(() => {
      setStep((s) => s + 1);
      sfx.dataTick(0.95 + step * 0.14);
    }, 340);
    return () => window.clearTimeout(t);
  }, [running, step]);

  const runSim = () => {
    sfx.inkStroke();
    setStep(0);
    setRunning(true);
  };

  return (
    <div className="dw-wrap">
      <div className="dw-head">
        <span className="mp-mono-label">LATENCY COMPRESSION</span>
        <span className="dw-badge-spot">-95%+ CUT</span>
      </div>

      <div className="dw-compare">
        <div className="dw-bar-row">
          <div className="dw-bar-meta">
            <span>Manual Security Triage</span>
            <span className="dw-num">2–3 DAYS</span>
          </div>
          <div className="dw-bar-track">
            <div className="dw-bar-fill is-hatch" style={{ width: '100%' }} />
          </div>
        </div>
        <div className="dw-bar-row">
          <div className="dw-bar-meta">
            <span>MCP Agent Pipeline</span>
            <span className="dw-num is-spot-txt">&lt;10 MIN</span>
          </div>
          <div className="dw-bar-track">
            <div className="dw-bar-fill is-spot" style={{ width: '5%' }} />
          </div>
        </div>
      </div>

      <div className="dw-stage-grid">
        {TRIAGE_STAGES.map((st, idx) => {
          const done = step > idx;
          const active = running && step === idx;
          return (
            <div key={st.code} className={`dw-stage ${done ? 'is-done' : ''} ${active ? 'is-active' : ''}`}>
              <div className="dw-stage-top">
                <span>{st.code}</span>
                <span>{done ? st.ms : '—'}</span>
              </div>
              <strong>{st.name}</strong>
              <small>{st.detail}</small>
            </div>
          );
        })}
      </div>

      <div className="dw-sim-foot">
        <button type="button" className="mp-btn-ink mp-btn-sm" onClick={runSim} disabled={running}>
          {running ? 'RUNNING AGENT...' : 'SIMULATE ALERT ▸'}
        </button>
        {step >= TRIAGE_STAGES.length && <span className="mp-stamp mp-stamp-spot mp-stamp-sm">TICKET FILED ✓</span>}
      </div>
    </div>
  );
};

type OsKey = 'ALL' | 'Tizen' | 'Windows' | 'ChromeOS' | 'Android';

const OS_MAP: Record<Exclude<OsKey, 'ALL'>, { cells: number; count: string; note: string }> = {
  Tizen: { cells: 16, count: '320+ displays', note: 'Smart Signage SSP · WMATA & retail walls' },
  Windows: { cells: 14, count: '280+ players', note: 'Enterprise kiosks · automated health agents' },
  ChromeOS: { cells: 10, count: '200+ kiosks', note: 'Managed Chrome fleet · zero-touch updates' },
  Android: { cells: 10, count: '200+ endpoints', note: 'Commercial SoC boards · crash-log triage' },
};

const FLEET_CELLS: Exclude<OsKey, 'ALL'>[] = [
  ...Array(16).fill('Tizen'),
  ...Array(14).fill('Windows'),
  ...Array(10).fill('ChromeOS'),
  ...Array(10).fill('Android'),
];

export const AemFleetWidget: React.FC = () => {
  const [selectedOs, setSelectedOs] = useState<OsKey>('ALL');

  const activeInfo =
    selectedOs === 'ALL'
      ? { count: '1,000+ live devices', note: '-40% recurring incidents · 2× fleet scale · $3M+ contracts' }
      : OS_MAP[selectedOs];

  return (
    <div className="dw-wrap">
      <div className="dw-head">
        <span className="mp-mono-label">FLEET TELEMETRY MATRIX (1 CELL = 20 DEVICES)</span>
        <span className="dw-badge-ink">4 OS PLATFORMS</span>
      </div>

      <div className="dw-os-tabs" role="tablist" aria-label="Filter device operating systems">
        {(['ALL', 'Tizen', 'Windows', 'ChromeOS', 'Android'] as OsKey[]).map((os) => (
          <button
            key={os}
            type="button"
            role="tab"
            aria-selected={selectedOs === os}
            className={`dw-tab ${selectedOs === os ? 'is-active' : ''}`}
            onClick={() => {
              setSelectedOs(os);
              sfx.dataTick(os === 'ALL' ? 1.0 : 1.15);
            }}
          >
            {os}
          </button>
        ))}
      </div>

      <div className="dw-fleet-grid" aria-hidden="true">
        {FLEET_CELLS.map((os, i) => {
          const lit = selectedOs === 'ALL' || selectedOs === os;
          const isHot = lit && (i === 4 || i === 19 || i === 33 || i === 44);
          return <span key={i} className={`dw-cell ${lit ? 'is-lit' : ''} ${isHot ? 'is-spot' : ''}`} title={os} />;
        })}
      </div>

      <div className="dw-fleet-readout">
        <strong>{activeInfo.count}</strong>
        <span>{activeInfo.note}</span>
      </div>
    </div>
  );
};

const CURIOSITY_BUILDS = [
  {
    name: 'EDAForge',
    role: 'CREATOR · PYTHON',
    cmd: 'edaforge profile dataset.csv --local',
    tags: ['Python', 'Local-First EDA', 'Anomaly Profiling'],
    url: 'https://github.com/ProbotisOP/EDAForge',
  },
  {
    name: 'skill-nudge',
    role: 'CREATOR · TYPESCRIPT',
    cmd: 'nudge match "audit auth flow & threat model"',
    tags: ['Claude Code', 'Antigravity', '13/13 Tests'],
    url: 'https://github.com/ProbotisOP/skill-nudge',
  },
  {
    name: 'agy-hud',
    role: 'CONTRIBUTOR · 8★ JS',
    cmd: 'agy-hud --status context quota git-branch',
    tags: ['Contributor', 'Terminal HUD', 'Antigravity CLI'],
    url: 'https://github.com/JS-banana/agy-hud',
  },
  {
    name: 'resilience-rewired',
    role: 'DATATHON · 4,500 ACCTS',
    cmd: 'streamlit run resilience_engine.py',
    tags: ['Snowflake', 'Python', '4,500 Accounts'],
    url: 'https://github.com/ProbotisOP/resilience-rewired-tangerine',
  },
];

export const SkillNudgeWidget: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const current = CURIOSITY_BUILDS[idx];

  return (
    <div className="dw-wrap">
      <div className="dw-head">
        <span className="mp-mono-label">CURIOSITY BUILDS &amp; OSS REPOS</span>
        <span className="dw-badge-spot">{current.role}</span>
      </div>

      <div className="dw-os-tabs">
        {CURIOSITY_BUILDS.map((b, i) => (
          <button
            key={b.name}
            type="button"
            className={`dw-tab ${idx === i ? 'is-active' : ''}`}
            onClick={() => {
              setIdx(i);
              sfx.dataTick(1 + i * 0.08);
            }}
          >
            {b.name}
          </button>
        ))}
      </div>

      <div className="dw-term">
        <div className="dw-term-line">
          <span className="dw-term-prompt">&gt;</span> {current.cmd}
        </div>
        <div className="dw-term-out">
          <span className="mp-mono-label">[{current.name}] SHIPPED CAPABILITIES:</span>
          <div className="mp-chip-row">
            {current.tags.map((s) => (
              <span key={s} className="mp-chip is-spot">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="dw-sim-foot">
        <a href={current.url} target="_blank" rel="noopener noreferrer" className="mp-btn-paper mp-btn-sm">
          OPEN {current.name.toUpperCase()} ON GITHUB ↗
        </a>
      </div>
    </div>
  );
};
