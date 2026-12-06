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

  const activePreset = STRESS_PRESETS.find((p) => Math.abs(p.shock - shock) <= 6) || null;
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
        <span className="mp-mono-label">PICK A SCENARIO TO STRESS-TEST 4,500 HOUSEHOLDS</span>
        <span className="dw-badge-spot">{highRiskPct}% AT RISK</span>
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
        <strong className="is-spot-txt">{highRisk.toLocaleString()} households</strong> need early bank support.
      </div>

      <div className="dw-roc-box">
        <div className="dw-legend" aria-label="Chart legend">
          <span>
            <i className="dw-dot is-safe" /> Safe
          </span>
          <span>
            <i className="dw-dot is-watch" /> Watchlist
          </span>
          <span>
            <i className="dw-dot is-risk" /> High Distress
          </span>
        </div>
        <svg viewBox="0 0 280 132" className="dw-svg" role="img" aria-label="Scatter plot of debt load versus savings cushion">
          <rect x="28" y="18" width="232" height="98" fill="url(#tone-light)" opacity="0.45" />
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
          <line x1="28" y1="18" x2="28" y2="116" stroke="currentColor" strokeWidth="2" />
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
                r={isHigh ? 4 : 3}
                fill={isHigh ? 'var(--spot)' : isWatch ? 'var(--paper)' : 'var(--ink)'}
                stroke="var(--ink)"
                strokeWidth="1.4"
              />
            );
          })}

          <text x="144" y="129" textAnchor="middle" className="dw-axis-txt">
            HIGHER DEBT LOAD →
          </text>
          <text x="12" y="68" textAnchor="middle" transform="rotate(-90 12 68)" className="dw-axis-txt">
            SAVINGS ↑
          </text>
          <rect x="144" y="22" width="112" height="16" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.2" />
          <text x="200" y="33" textAnchor="middle" className="dw-callout-txt">
            SHOCK: {shock}%
          </text>
        </svg>
      </div>

      <div className="dw-control">
        <div className="dw-control-row">
          <label htmlFor="shock-slider" className="mp-mono-label">
            CUSTOM SHOCK SEVERITY: <strong>{shock}%</strong>
          </label>
          <span className="mp-mono-label">SAFE {resilient.toLocaleString()} · WATCH {watchList.toLocaleString()}</span>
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
    </div>
  );
};

const TRIAGE_STAGES = [
  { code: '01', name: 'INGEST ALERT', detail: 'CVE + payload parsed', ms: '0.4s' },
  { code: '02', name: 'MCP ENRICH', detail: 'Owner + asset logs fetched', ms: '2.1s' },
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
        <span className="mp-mono-label">BEFORE VS. AFTER TRIAGE SPEED</span>
        <span className="dw-badge-spot">-95%+ FASTER</span>
      </div>

      <div className="dw-compare">
        <div className="dw-bar-row">
          <div className="dw-bar-meta">
            <span>Manual Security Investigation</span>
            <span className="dw-num">2–3 DAYS</span>
          </div>
          <div className="dw-bar-track">
            <div className="dw-bar-fill is-hatch" style={{ width: '100%' }} />
          </div>
        </div>
        <div className="dw-bar-row">
          <div className="dw-bar-meta">
            <span>Autonomous MCP Agent Pipeline</span>
            <span className="dw-num is-spot-txt">&lt;10 MIN</span>
          </div>
          <div className="dw-bar-track">
            <div className="dw-bar-fill is-spot" style={{ width: '6%' }} />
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
                <span>STEP {st.code}</span>
                <span>{done ? st.ms : '—'}</span>
              </div>
              <strong>{st.name}</strong>
              <small>{st.detail}</small>
            </div>
          );
        })}
      </div>

      <div className="dw-sim-foot">
        <button type="button" className="mp-btn-spot mp-btn-sm" onClick={runSim} disabled={running}>
          {running ? 'RUNNING AGENT...' : 'SIMULATE LIVE ALERT ▸'}
        </button>
        {step >= TRIAGE_STAGES.length && <span className="mp-stamp mp-stamp-spot mp-stamp-sm">JIRA FILED ✓</span>}
      </div>
    </div>
  );
};

type OsKey = 'ALL' | 'Tizen' | 'Windows' | 'ChromeOS' | 'Android';

const OS_DATA: Record<
  OsKey,
  { devices: string; sharePct: number; incidentDrop: string; focus: string; clients: string }
> = {
  ALL: {
    devices: '1,000+ Live Devices',
    sharePct: 100,
    incidentDrop: '-40% Incidents',
    focus: 'Unified log clustering + Jenkins/Docker cross-OS QA across all 4 production platforms.',
    clients: '$3M+ contracts · Singapore Pools & WMATA',
  },
  Tizen: {
    devices: '320+ Displays (32%)',
    sharePct: 32,
    incidentDrop: '-44% Crashes',
    focus: 'Samsung Smart Signage SSP playback watchdog & firmware-regression telemetry.',
    clients: 'Transit & high-traffic retail walls (WMATA)',
  },
  Windows: {
    devices: '280+ Players (28%)',
    sharePct: 28,
    incidentDrop: '-38% Outages',
    focus: 'Automated health-check agents catching memory leaks before field downtime.',
    clients: 'Enterprise kiosk & branch deployments',
  },
  ChromeOS: {
    devices: '200+ Kiosks (20%)',
    sharePct: 20,
    incidentDrop: '-35% Regressions',
    focus: 'Zero-touch managed OS update verification inside CI/CD release gates.',
    clients: 'Singapore Pools retail signage fleet',
  },
  Android: {
    devices: '200+ Endpoints (20%)',
    sharePct: 20,
    incidentDrop: '-42% Field Bugs',
    focus: 'Commercial SoC crash-trace aggregation & automated nightly soak testing.',
    clients: 'Distributed commercial signage endpoints',
  },
};

const OS_SHARE: { os: Exclude<OsKey, 'ALL'>; pct: number; devices: string }[] = [
  { os: 'Tizen', pct: 32, devices: '320+' },
  { os: 'Windows', pct: 28, devices: '280+' },
  { os: 'ChromeOS', pct: 20, devices: '200+' },
  { os: 'Android', pct: 20, devices: '200+' },
];

export const AemFleetWidget: React.FC = () => {
  const [selectedOs, setSelectedOs] = useState<OsKey>('ALL');
  const active = OS_DATA[selectedOs];

  return (
    <div className="dw-wrap">
      <div className="dw-head">
        <span className="mp-mono-label">SELECT AN OS TO INSPECT FLEET RELIABILITY</span>
        <span className="dw-badge-spot">{active.incidentDrop}</span>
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
            {os === 'ALL' ? 'ALL 4 OS' : os}
          </button>
        ))}
      </div>

      {/* Clear OS Distribution Bars (replaces confusing unlabeled black squares) */}
      <div className="dw-bars">
        {OS_SHARE.map((row) => {
          const isFocus = selectedOs === 'ALL' || selectedOs === row.os;
          return (
            <button
              key={row.os}
              type="button"
              className={`dw-os-row-btn ${selectedOs === row.os ? 'is-selected' : ''} ${!isFocus ? 'is-dim' : ''}`}
              onClick={() => {
                setSelectedOs(selectedOs === row.os ? 'ALL' : row.os);
                sfx.dataTick(1.1);
              }}
            >
              <div className="dw-bar-meta">
                <span>{row.os}</span>
                <span className="dw-num">
                  {row.devices} ({row.pct}%)
                </span>
              </div>
              <div className="dw-bar-track">
                <div
                  className={`dw-bar-fill ${selectedOs === row.os ? 'is-spot' : 'is-ink-soft'}`}
                  style={{ width: `${row.pct * 2.6}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="dw-verdict" role="status">
        <strong>{active.devices}</strong> — {active.focus}{' '}
        <span className="mp-mono-label" style={{ display: 'block', marginTop: 4 }}>
          {active.clients}
        </span>
      </div>
    </div>
  );
};

const NUDGE_DEMOS = [
  {
    id: 'sec',
    label: 'Security Audit Prompt',
    prompt: 'nudge match "audit auth flow & threat model"',
    matched: ['threat-modeling (94%)', 'owasp-top-10 (88%)', 'jwt-handling (81%)'],
    meta: '3.2ms local · 0 API calls · 13/13 tests pass',
  },
  {
    id: 'data',
    label: 'Data Profiling Prompt',
    prompt: 'nudge match "profile messy csv for anomalies"',
    matched: ['EDAForge (96%)', 'sql-analytics (84%)', 'data-viz (78%)'],
    meta: '2.8ms local · 0 API calls · Claude Code + Antigravity',
  },
  {
    id: 'deploy',
    label: 'CLI Workflow Prompt',
    prompt: 'nudge match "review PR diff before deploy"',
    matched: ['differential-review (93%)', 'security-hardening (85%)'],
    meta: '3.1ms local · 0 API calls · PreInvocation hook active',
  },
];

const OTHER_OSS = [
  { name: 'EDAForge', note: 'Python automated EDA', url: 'https://github.com/ProbotisOP/EDAForge' },
  { name: 'agy-hud', note: 'Terminal HUD (8★)', url: 'https://github.com/JS-banana/agy-hud' },
];

export const SkillNudgeWidget: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const current = NUDGE_DEMOS[idx];

  return (
    <div className="dw-wrap">
      <div className="dw-head">
        <span className="mp-mono-label">TEST A PROMPT AGAINST SKILL-NUDGE</span>
        <span className="dw-badge-spot">&lt;4ms LOCAL</span>
      </div>

      <div className="dw-os-tabs" role="tablist" aria-label="Sample prompts for skill-nudge">
        {NUDGE_DEMOS.map((d, i) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={idx === i}
            className={`dw-tab ${idx === i ? 'is-active' : ''}`}
            onClick={() => {
              setIdx(i);
              sfx.dataTick(1 + i * 0.08);
            }}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="dw-term">
        <div className="dw-term-line">
          <span className="dw-term-prompt">&gt;</span> {current.prompt}
        </div>
        <div className="dw-term-out">
          <span className="mp-mono-label">MATCHED SKILLS ({current.meta}):</span>
          <div className="mp-chip-row">
            {current.matched.map((m) => (
              <span key={m} className="mp-chip is-spot">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="dw-oss-also">
        <span className="mp-mono-label">ALSO BUILT / CONTRIBUTED:</span>
        <div className="dw-oss-links">
          {OTHER_OSS.map((repo) => (
            <a key={repo.name} href={repo.url} target="_blank" rel="noopener noreferrer" className="mp-btn-paper mp-btn-sm">
              {repo.name} · {repo.note} ↗
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
