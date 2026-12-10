import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BoilingFocusCanvas, DossierStamp, MangaSfx } from './MangaPrimitives';
import { sfx } from '../engine/sfx';

const BASE = import.meta.env.BASE_URL;
const HEADTILT_ART = `${BASE}art/satnam-headtilt-manga.png`;

const SCRAMBLE_WORDS = ['PURPOSE', 'IMPACT', 'PRECISION'];
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#✦';

const ScrambleWord: React.FC<{ calmMotion: boolean }> = ({ calmMotion }) => {
  const [wordIdx, setWordIdx] = useState(0);
  const [display, setDisplay] = useState(SCRAMBLE_WORDS[0]);

  useEffect(() => {
    if (calmMotion) {
      setDisplay(SCRAMBLE_WORDS[0]);
      return;
    }
    const rotate = window.setInterval(() => {
      setWordIdx((i) => (i + 1) % SCRAMBLE_WORDS.length);
    }, 4000);
    return () => window.clearInterval(rotate);
  }, [calmMotion]);

  useEffect(() => {
    const target = SCRAMBLE_WORDS[wordIdx];
    if (calmMotion) {
      setDisplay(target);
      return;
    }
    let step = 0;
    const total = target.length * 3;
    const timer = window.setInterval(() => {
      const settled = Math.floor(step / 3);
      const out = target
        .split('')
        .map((ch, idx) => (idx < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join('');
      setDisplay(out);
      step += 1;
      if (step > total) {
        setDisplay(target);
        window.clearInterval(timer);
      }
    }, 34);
    return () => window.clearInterval(timer);
  }, [wordIdx, calmMotion]);

  return <span className="cd-hero-accent">{display}</span>;
};

const BIO_TEXT =
  "I'm Satnam — a Data Analyst who builds like an Engineer, turning raw telemetry, Snowflake pipelines, and ML models into clear, shipped systems.";

const TypewriterBio: React.FC<{ calmMotion: boolean }> = ({ calmMotion }) => {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (calmMotion) return;
    const id = window.setInterval(() => setCycle((c) => c + 1), 8500);
    return () => window.clearInterval(id);
  }, [calmMotion]);

  if (calmMotion) {
    return <p className="cd-bio-text">{BIO_TEXT}</p>;
  }

  return (
    <p key={cycle} className="cd-bio-text" aria-label={BIO_TEXT}>
      {Array.from(BIO_TEXT).map((ch, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: idx * 0.018, duration: 0.045 }}
        >
          {ch}
        </motion.span>
      ))}
    </p>
  );
};

export const FooterMarquee: React.FC<{ text?: string; className?: string }> = ({
  text = 'SATNAM SINGH // DATA ANALYST & ENGINEER // 4,500 ACCOUNTS // 1,000+ DEVICES // ',
  className = '',
}) => (
  <div className={`cd-marquee ${className}`} aria-hidden="true">
    <div className="cd-marquee-track">
      <span>{text}</span>
      <span>{text}</span>
    </div>
  </div>
);

interface ScrambleHeroProps {
  calmMotion: boolean;
  location: string;
  resumeUrl: string;
  onInspectBuilds: () => void;
  onOpenContact: () => void;
  onCopyEmail: () => void;
  copiedEmail: boolean;
}

export const ScrambleHero: React.FC<ScrambleHeroProps> = ({
  calmMotion,
  location,
  resumeUrl,
  onInspectBuilds,
  onOpenContact,
  onCopyEmail,
  copiedEmail,
}) => {
  const [timeStop, setTimeStop] = useState(false);

  return (
    <div
      className={`cd-hero-stage ${timeStop ? 'is-timestop' : ''}`}
      onMouseEnter={() => setTimeStop(false)}
    >
      {/* Subtle Boiling Focus Lines inside stage */}
      <BoilingFocusCanvas calmMotion={calmMotion} frozen={timeStop} focalX={0.5} focalY={0.44} density={56} />

      {/* Top Meta Bar */}
      <div className="cd-hero-meta">
        <div className="cd-meta-left">
          <span className="cd-stage-tag">VOL. 2026 // COVER STAGE · 出格</span>
          <span className="mp-issue-pill">
            <span className="mp-dot-live" />
            {location}
          </span>
        </div>
        <DossierStamp text="AVAILABLE · CO-OP / FT" />
      </div>

      {/* Z-10 Centered Full-Height Cut-out Subject */}
      <div
        className="cd-hero-subject-wrap"
        onMouseEnter={() => {
          setTimeStop(true);
          sfx.kiinGlint();
        }}
        onMouseLeave={() => setTimeStop(false)}
      >
        <img
          src={HEADTILT_ART}
          alt="Satnam Singh"
          className="cd-hero-subject"
        />
        <MangaSfx text="ドンッ" calmMotion={calmMotion || timeStop} accent className="cd-hero-sfx" />
      </div>

      {/* Z-20 Centered Mammoth Creative Director Typography + Looping Typewriter Bio */}
      <div className="cd-hero-content">
        <h1 className="cd-mammoth-h1">
          <span className="cd-hero-stroke">DATA WITH</span>
          <ScrambleWord calmMotion={calmMotion} />
        </h1>

        <div className="cd-bio-plate">
          <span className="mp-mono-label">SATNAM SINGH // DATA ANALYST · ENGINEERING &amp; ML</span>
          <TypewriterBio calmMotion={calmMotion} />
        </div>

        <div className="cd-hero-actions">
          <button type="button" className="mp-btn-spot" onClick={onOpenContact}>
            LET’S WORK ✦
          </button>
          <button type="button" className="mp-btn-ink" onClick={onInspectBuilds}>
            INSPECT CASE FILES ↓
          </button>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="mp-btn-paper">
            RESUME PDF ↗
          </a>
          <button type="button" className="mp-btn-paper" onClick={onCopyEmail}>
            {copiedEmail ? 'EMAIL COPIED ✓' : 'COPY EMAIL'}
          </button>
        </div>
      </div>

      {/* Z-30 Bottom-Edge Infinite Stroked Marquee */}
      <FooterMarquee />
    </div>
  );
};
