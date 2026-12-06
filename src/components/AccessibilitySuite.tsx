import React, { useEffect, useState, useRef } from 'react';

export interface A11yPrefs {
  theme: 'default' | 'dark' | 'ereader' | 'contrast';
  font: 'default' | 'lexend' | 'sans';
  size: 'sm' | 'md' | 'lg' | 'xl';
  spacing: 'normal' | 'relaxed' | 'loose';
  ruler: boolean;
  spotlight: boolean;
  magnifier: boolean;
  calmMotion: boolean;
}

const STORAGE_KEY = 'satnam_a11y_prefs_tfc_v1';

const getInitialPrefs = (): A11yPrefs => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const defaults: A11yPrefs = {
    theme: 'default',
    font: 'default',
    size: 'md',
    spacing: 'normal',
    ruler: false,
    spotlight: false,
    magnifier: false,
    calmMotion: prefersReduced,
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {
    // ignore storage errors
  }
  return defaults;
};

interface Props {
  calmMotion: boolean;
  onCalmMotionChange: (v: boolean) => void;
}

export const AccessibilitySuite: React.FC<Props> = ({ calmMotion, onCalmMotionChange }) => {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(getInitialPrefs);
  const [reading, setReading] = useState(false);
  const [magText, setMagText] = useState('Hover over any text line to magnify');
  const [magPos, setMagPos] = useState({ x: 24, y: 80, visible: false });
  const [rulerY, setRulerY] = useState(260);
  const magRef = useRef<HTMLDivElement>(null);

  // Sync external calmMotion prop into prefs
  useEffect(() => {
    setPrefs((p) => (p.calmMotion === calmMotion ? p : { ...p, calmMotion }));
  }, [calmMotion]);

  // Apply body classes & save prefs
  useEffect(() => {
    const b = document.body;
    b.classList.remove(
      'theme-dark',
      'theme-ereader',
      'theme-contrast',
      'font-lexend',
      'font-sans',
      'size-sm',
      'size-md',
      'size-lg',
      'size-xl',
      'spacing-normal',
      'spacing-relaxed',
      'spacing-loose',
      'ruler-active',
      'focus-spotlight',
      'magnifier-active',
      'calm-motion'
    );
    if (prefs.theme !== 'default') b.classList.add(`theme-${prefs.theme}`);
    if (prefs.font !== 'default') b.classList.add(`font-${prefs.font}`);
    b.classList.add(`size-${prefs.size}`);
    b.classList.add(`spacing-${prefs.spacing}`);
    if (prefs.ruler) b.classList.add('ruler-active');
    if (prefs.spotlight) b.classList.add('focus-spotlight');
    if (prefs.magnifier) b.classList.add('magnifier-active');
    if (prefs.calmMotion) b.classList.add('calm-motion');
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs]);

  // Keyboard shortcuts (Alt+A / Esc)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) setOpen(false);
      if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Pointer listeners for Reading Ruler & Magnifier
  useEffect(() => {
    if (!prefs.ruler && !prefs.magnifier) return;
    const onMove = (e: MouseEvent) => {
      if (prefs.ruler) setRulerY(e.clientY);
      if (prefs.magnifier) {
        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
        if (!el || el.closest('#a11y-modal, #a11y-trigger, #a11y-modal-backdrop')) {
          setMagPos((p) => ({ ...p, visible: false }));
          return;
        }
        const block = el.closest('p, li, h1, h2, h3, dd, dt, blockquote, a, span') as HTMLElement | null;
        const txt = block?.innerText?.trim();
        if (txt && txt.length > 1) {
          setMagText(txt.slice(0, 260));
          const mw = magRef.current?.offsetWidth || 440;
          const mh = magRef.current?.offsetHeight || 80;
          let y = e.clientY - mh - 18;
          if (y < 14) y = e.clientY + 26;
          let x = e.clientX - 40;
          if (x + mw > window.innerWidth - 16) x = window.innerWidth - mw - 16;
          if (x < 16) x = 16;
          setMagPos({ x, y, visible: true });
        } else {
          setMagPos((p) => ({ ...p, visible: false }));
        }
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefs.ruler, prefs.magnifier]);

  const update = <K extends keyof A11yPrefs>(k: K, v: A11yPrefs[K]) => {
    setPrefs((p) => ({ ...p, [k]: v }));
    if (k === 'calmMotion') onCalmMotionChange(v as boolean);
  };

  const resetAll = () => {
    const clean: A11yPrefs = {
      theme: 'default',
      font: 'default',
      size: 'md',
      spacing: 'normal',
      ruler: false,
      spotlight: false,
      magnifier: false,
      calmMotion: false,
    };
    setPrefs(clean);
    onCalmMotionChange(false);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setReading(false);
  };

  const playTTS = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const main = document.querySelector('main');
    const utter = new SpeechSynthesisUtterance(main ? main.innerText : document.body.innerText);
    utter.onstart = () => setReading(true);
    utter.onend = () => setReading(false);
    utter.onerror = () => setReading(false);
    window.speechSynthesis.speak(utter);
  };

  const stopTTS = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setReading(false);
  };

  return (
    <>
      <button
        id="a11y-trigger"
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open Reading and Accessibility Controls"
        title="Accessibility & Reading Tools (Alt + A)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="4" r="2.2" />
          <path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.49-.24-1.07-.28-1.59-.09l-4.5 1.63c-.57.21-.94.75-.94 1.36V18c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.65l1.6-.58.9 4.95c.13.72.76 1.28 1.5 1.28h.08c.92-.04 1.62-.82 1.58-1.74l-.45-4.95c.78.69 1.78 1.13 2.88 1.19h.4c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z" />
        </svg>
        <span className="a11y-btn-text">A11Y</span>
      </button>

      {open && (
        <div id="a11y-modal-backdrop" className="open" onClick={() => setOpen(false)} />
      )}

      <div
        id="a11y-modal"
        className={open ? 'open' : ''}
        role="dialog"
        aria-label="Accessibility and Reading Settings"
      >
        <div className="a11y-header">
          <h3>Reading & Accessibility</h3>
          <button
            type="button"
            className="a11y-close"
            onClick={() => setOpen(false)}
            aria-label="Close accessibility menu"
          >
            &times;
          </button>
        </div>

        <div className="a11y-group">
          <span className="a11y-label">Motion & Flash Control</span>
          <label className="a11y-toggle">
            <span>Calm Reader (Reduce Flash Cuts)</span>
            <input
              type="checkbox"
              checked={prefs.calmMotion}
              onChange={(e) => update('calmMotion', e.target.checked)}
            />
          </label>
        </div>

        <div className="a11y-group">
          <span className="a11y-label">Color & Reading Mode</span>
          <div className="a11y-options four-col">
            {([
              ['default', 'TFC'],
              ['dark', 'Dark'],
              ['ereader', 'Sepia'],
              ['contrast', 'High'],
            ] as const).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className={`a11y-btn ${prefs.theme === val ? 'active' : ''}`}
                onClick={() => update('theme', val)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="a11y-group">
          <span className="a11y-label">Focus Helpers</span>
          <label className="a11y-toggle">
            <span>Reading Ruler (Line Guide)</span>
            <input
              type="checkbox"
              checked={prefs.ruler}
              onChange={(e) => update('ruler', e.target.checked)}
            />
          </label>
          <label className="a11y-toggle">
            <span>Paragraph Spotlight</span>
            <input
              type="checkbox"
              checked={prefs.spotlight}
              onChange={(e) => update('spotlight', e.target.checked)}
            />
          </label>
          <label className="a11y-toggle">
            <span>Screen Magnifier Loupe</span>
            <input
              type="checkbox"
              checked={prefs.magnifier}
              onChange={(e) => update('magnifier', e.target.checked)}
            />
          </label>
        </div>

        <div className="a11y-group">
          <span className="a11y-label">Font Family</span>
          <div className="a11y-options three-col">
            {([
              ['default', 'Editorial'],
              ['lexend', 'Dyslexia'],
              ['sans', 'Clean Sans'],
            ] as const).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className={`a11y-btn ${prefs.font === val ? 'active' : ''}`}
                onClick={() => update('font', val)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="a11y-group">
          <span className="a11y-label">Text Size</span>
          <div className="a11y-options four-col">
            {([
              ['sm', 'A-'],
              ['md', 'Normal'],
              ['lg', 'A+'],
              ['xl', 'A++'],
            ] as const).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className={`a11y-btn ${prefs.size === val ? 'active' : ''}`}
                onClick={() => update('size', val)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="a11y-group">
          <span className="a11y-label">Line Spacing</span>
          <div className="a11y-options three-col">
            {([
              ['normal', 'Normal'],
              ['relaxed', 'Relaxed'],
              ['loose', 'Loose'],
            ] as const).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className={`a11y-btn ${prefs.spacing === val ? 'active' : ''}`}
                onClick={() => update('spacing', val)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="a11y-group">
          <span className="a11y-label">Read Aloud</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`a11y-btn ${reading ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={playTTS}
            >
              {reading ? 'Reading...' : 'Read Aloud'}
            </button>
            <button type="button" className="a11y-btn" style={{ flex: 1 }} onClick={stopTTS}>
              Stop
            </button>
          </div>
        </div>

        <button type="button" className="a11y-reset" onClick={resetAll}>
          Reset All to Defaults
        </button>
      </div>

      {prefs.ruler && (
        <div id="a11y-ruler">
          <div id="a11y-ruler-top" style={{ height: Math.max(0, rulerY - 26) }} />
          <div id="a11y-ruler-bar" style={{ top: Math.max(0, rulerY - 26) }} />
          <div id="a11y-ruler-bottom" style={{ top: rulerY + 26 }} />
        </div>
      )}

      {prefs.magnifier && magPos.visible && (
        <div
          id="a11y-magnifier"
          ref={magRef}
          style={{ left: magPos.x, top: magPos.y }}
          aria-hidden="true"
        >
          <div className="a11y-mag-badge">Magnifier · Line Guide</div>
          <div className="a11y-mag-content">{magText}</div>
        </div>
      )}
    </>
  );
};
