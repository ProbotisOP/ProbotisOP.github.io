import React, { useEffect, useRef, useState } from 'react';
import { Project } from '../../types';
import { sfx } from '../engine/sfx';

export const HalftoneDefs: React.FC = () => (
  <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute', pointerEvents: 'none' }}>
    <defs>
      <pattern id="tone-light" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <circle cx="4" cy="4" r="1.15" fill="currentColor" opacity="0.14" />
      </pattern>
      <pattern id="tone-mid" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <circle cx="3.5" cy="3.5" r="1.55" fill="currentColor" opacity="0.22" />
      </pattern>
      <pattern id="tone-spot" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <circle cx="4" cy="4" r="1.45" fill="var(--spot)" opacity="0.26" />
      </pattern>
      <pattern id="line-tone" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="1.1" opacity="0.13" />
      </pattern>
    </defs>
  </svg>
);

// Authentic 3-layer boiling katakana sound effect (Dela Gothic One: ink stroke + paper rim + ink fill)
export const MangaSfx: React.FC<{
  text: string;
  calmMotion?: boolean;
  accent?: boolean;
  className?: string;
}> = ({ text, calmMotion = false, accent = false, className = '' }) => {
  const chars = Array.from(text);
  const [boilFrame, setBoilFrame] = useState(0);

  useEffect(() => {
    if (calmMotion) return;
    const id = window.setInterval(() => setBoilFrame((f) => (f + 1) % 6), 110);
    return () => window.clearInterval(id);
  }, [calmMotion]);

  return (
    <span className={`mp-sfx-word ${accent ? 'is-spot' : ''} ${className}`} aria-hidden="true">
      {chars.map((ch, idx) => {
        const isSmall = ch === 'ッ' || ch === 'ャ' || ch === 'ュ' || ch === 'ョ';
        const rot = ((idx * 17 + 7) % 15) - 7;
        const jx = calmMotion ? 0 : (((boilFrame * 7 + idx * 13) % 5) - 2) * 0.65;
        const jy = calmMotion ? 0 : (((boilFrame * 11 + idx * 5) % 5) - 2) * 0.65;
        return (
          <span
            key={idx}
            className={`mp-sfx-char ${isSmall ? 'is-small' : ''}`}
            data-char={ch}
            style={{
              transform: `translate(${jx.toFixed(1)}px, ${jy.toFixed(1)}px) rotate(${rot}deg)`,
              animationDelay: `${idx * 55}ms`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

// 2-Frame True Paper/Ink Inverted Impact Frame (Lemo-Opuscar manga-panels §3 & §8)
export const ImpactFrameOverlay: React.FC<{ triggerKey: number; calmMotion: boolean }> = ({
  triggerKey,
  calmMotion,
}) => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (triggerKey <= 0 || calmMotion) return;
    setActive(true);
    const t = window.setTimeout(() => setActive(false), 95);
    return () => window.clearTimeout(t);
  }, [triggerKey, calmMotion]);

  if (!active) return null;
  return (
    <div className="mp-impact-cut" aria-hidden="true">
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="mp-impact-svg">
        {Array.from({ length: 36 }, (_, i) => {
          const ang = (i / 36) * Math.PI * 2;
          const x1 = 500 + Math.cos(ang) * 140;
          const y1 = 300 + Math.sin(ang) * 100;
          const x2 = 500 + Math.cos(ang - 0.025) * 900;
          const y2 = 300 + Math.sin(ang - 0.025) * 900;
          const x3 = 500 + Math.cos(ang + 0.025) * 900;
          const y3 = 300 + Math.sin(ang + 0.025) * 900;
          return <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} fill="currentColor" />;
        })}
      </svg>
    </div>
  );
};

interface PanelProps {
  id?: string;
  tag?: string;
  tone?: 'none' | 'light' | 'mid' | 'line' | 'spot';
  slant?: 'none' | 'left' | 'right';
  wipeDir?: 'right' | 'left' | 'up';
  className?: string;
  calmMotion?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

export const MangaPanel: React.FC<PanelProps> = ({
  id,
  tag,
  tone = 'none',
  slant = 'none',
  wipeDir = 'left',
  className = '',
  calmMotion = false,
  onClick,
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(calmMotion);

  useEffect(() => {
    if (calmMotion) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [calmMotion]);

  const slantClass = calmMotion || slant === 'none' ? '' : `mp-slant-${slant}`;
  return (
    <div
      id={id}
      ref={ref}
      onClick={onClick}
      className={`mp-panel mp-wipe-${wipeDir} ${visible ? 'is-in' : ''} ${slantClass} ${
        tone !== 'none' ? `mp-tone-${tone}` : ''
      } ${onClick ? 'is-clickable' : ''} ${className}`}
    >
      {tag && <span className="mp-panel-tag">{tag}</span>}
      {children}
    </div>
  );
};

interface FocusCanvasProps {
  calmMotion: boolean;
  frozen?: boolean;
  focalX?: number;
  focalY?: number;
  density?: number;
}

// 10fps Boiling Shonen Focus Lines + Time-Stop Freeze support
export const BoilingFocusCanvas: React.FC<FocusCanvasProps> = ({
  calmMotion,
  frozen = false,
  focalX = 0.52,
  focalY = 0.42,
  density = 64,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frozenRef = useRef(frozen);
  frozenRef.current = frozen;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let inView = true;
    let frame = 0;
    let lastDraw = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (seed: number, isFrozen: boolean) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w < 10 || h < 10) return;
      ctx.clearRect(0, 0, w, h);

      const cs = getComputedStyle(document.documentElement);
      const inkColor = cs.getPropertyValue('--ink').trim() || '#121212';
      const spotColor = cs.getPropertyValue('--spot').trim() || '#F03C1E';

      const cx = w * focalX;
      const cy = h * focalY;
      const maxR = Math.hypot(w, h) * 0.92;
      // Time-Stop retracts lines slightly outward for crisp focus!
      const minR = Math.min(w, h) * (isFrozen ? 0.38 : 0.28);

      for (let i = 0; i < density; i++) {
        const h1 = Math.sin((i + 1) * 127.1 + seed * 311.7) * 43758.5453;
        const r1 = h1 - Math.floor(h1);
        const h2 = Math.sin((i + 1) * 269.5 + seed * 183.3) * 43758.5453;
        const r2 = h2 - Math.floor(h2);

        const angle = (i / density) * Math.PI * 2 + (r1 - 0.5) * 0.045;
        const inner = minR + r2 * minR * 0.58;
        const outer = maxR;
        const isSpot = i % 11 === 0;
        const spread = isSpot ? 0.0046 : 0.003 + r1 * 0.0055;

        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
        ctx.lineTo(cx + Math.cos(angle - spread) * outer, cy + Math.sin(angle - spread) * outer);
        ctx.lineTo(cx + Math.cos(angle + spread) * outer, cy + Math.sin(angle + spread) * outer);
        ctx.closePath();
        ctx.fillStyle = isSpot ? spotColor : inkColor;
        ctx.globalAlpha = isFrozen ? (isSpot ? 0.34 : 0.07) : isSpot ? 0.24 : 0.12 + r2 * 0.09;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    resize();
    draw(0, frozenRef.current);

    const ro = new ResizeObserver(() => {
      resize();
      draw(frame, frozenRef.current);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        inView = !!entries[0]?.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    if (!calmMotion) {
      const tick = (now: number) => {
        if (inView && now - lastDraw >= 95) {
          lastDraw = now;
          if (!frozenRef.current) frame = (frame + 1) % 6;
          draw(frame, frozenRef.current);
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [calmMotion, focalX, focalY, density]);

  return <canvas ref={canvasRef} className="mp-focus-canvas" aria-hidden="true" />;
};

// Emotion Tone 4-Point Manga Sparkles (Quiet Panel 間 — STYLE.md §8)
export const SparkleCanvas: React.FC<{ calmMotion: boolean }> = ({ calmMotion }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const stars = Array.from({ length: 12 }, (_, i) => {
      const leftSide = i % 2 === 0;
      const band = ((i * 37 + 13) % 16) / 100;
      return {
        x: leftSide ? 0.04 + band : 0.8 + band,
        y: ((i * 41 + 21) % 76 + 12) / 100,
        size: 6 + (i % 4) * 3.2,
        phase: i * 0.85,
        spot: i % 4 === 0,
      };
    });

    const drawStar = (cx: number, cy: number, s: number, fill: string, stroke: string) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy - s);
      ctx.quadraticCurveTo(cx + s * 0.16, cy - s * 0.16, cx + s, cy);
      ctx.quadraticCurveTo(cx + s * 0.16, cy + s * 0.16, cx, cy + s);
      ctx.quadraticCurveTo(cx - s * 0.16, cy + s * 0.16, cx - s, cy);
      ctx.quadraticCurveTo(cx - s * 0.16, cy - s * 0.16, cx, cy - s);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const render = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);
      const cs = getComputedStyle(document.documentElement);
      const paper = cs.getPropertyValue('--paper').trim() || '#F3F0E8';
      const ink = cs.getPropertyValue('--ink').trim() || '#121212';
      const spot = cs.getPropertyValue('--spot').trim() || '#F03C1E';
      const t = now * 0.0022;

      stars.forEach((st) => {
        const pulse = calmMotion ? 0.85 : 0.55 + 0.45 * Math.sin(t + st.phase);
        const driftY = calmMotion ? 0 : Math.sin(t * 0.7 + st.phase) * 4;
        drawStar(st.x * w, st.y * h + driftY, st.size * pulse, st.spot ? spot : paper, ink);
      });
      if (!calmMotion) raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [calmMotion]);

  return <canvas ref={ref} className="mp-sparkle-canvas" aria-hidden="true" />;
};

export const DossierStamp: React.FC<{
  text: string;
  variant?: 'spot' | 'ink';
  className?: string;
}> = ({ text, variant = 'spot', className = '' }) => (
  <span className={`mp-stamp mp-stamp-${variant} ${className}`}>{text}</span>
);

interface DrawerProps {
  project: Project | null;
  calmMotion: boolean;
  onClose: () => void;
}

export const DotWipeDrawer: React.FC<DrawerProps> = ({ project, calmMotion, onClose }) => {
  const [impactFlash, setImpactFlash] = useState(false);

  useEffect(() => {
    if (!project) return;
    sfx.paperFlip();
    if (!calmMotion) {
      setImpactFlash(true);
      const t = window.setTimeout(() => setImpactFlash(false), 110);
      return () => window.clearTimeout(t);
    }
  }, [project, calmMotion]);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="mp-drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      {impactFlash && <div className="mp-impact-flash" aria-hidden="true" />}
      <div className="mp-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="mp-drawer-head">
          <div>
            <span className="mp-mono-label">{project.fileNo} // CASE DOSSIER</span>
            <h3 className="mp-drawer-title">{project.name}</h3>
            <p className="mp-drawer-sub">{project.subtitle}</p>
          </div>
          <div className="mp-drawer-actions">
            <DossierStamp text={project.stamp} />
            <button type="button" className="mp-btn-ink mp-btn-sm" onClick={onClose} aria-label="Close case file">
              CLOSE [ESC]
            </button>
          </div>
        </div>

        <div className="mp-drawer-body">
          <div className="mp-narration-box">
            <span className="mp-mono-label">PROBLEM BRIEF</span>
            <p>{project.dossier.challenge}</p>
          </div>

          <div className="mp-drawer-grid">
            <div className="mp-drawer-col">
              <h4>EXECUTION &amp; ARCHITECTURE</h4>
              <ul>
                {project.dossier.approach.map((item, i) => (
                  <li key={i}>
                    <span className="mp-li-idx">0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mp-drawer-col">
              <h4>MEASURED IMPACT</h4>
              <ul className="mp-impact-list">
                {project.dossier.impact.map((item, i) => (
                  <li key={i}>
                    <span className="mp-li-mark">■</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mp-drawer-footer">
            <div className="mp-chip-row">
              {project.dossier.stack.map((t) => (
                <span key={t} className="mp-chip">
                  {t}
                </span>
              ))}
            </div>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="mp-btn-spot">
                {project.linkLabel || 'Open Repository'} ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
