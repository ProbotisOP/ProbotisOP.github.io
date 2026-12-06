import React from 'react';
import { RESUME_DATA } from '../../constants';

export type PortfolioView = 'simple' | 'manga';

const BASE = import.meta.env.BASE_URL;
const HEADTILT_ART = `${BASE}art/satnam-headtilt-manga.png`;

export const ViewChooser: React.FC<{
  onSelect: (view: PortfolioView) => void;
}> = ({ onSelect }) => {
  return (
    <div className="vc-overlay" role="dialog" aria-modal="true" aria-labelledby="vc-title">
      <div className="vc-shell">
        <div className="vc-header">
          <span className="mp-mono-label">SATNAM SINGH · {RESUME_DATA.personal.role}</span>
          <h1 id="vc-title">Choose How You’d Like to Explore</h1>
          <p>Same resume, projects, and contact info — pick the viewing style you prefer. You can switch anytime.</p>
        </div>

        <div className="vc-grid">
          <button type="button" className="vc-card vc-card-simple" onClick={() => onSelect('simple')}>
            <div className="vc-card-tag">ORIGINAL EDITION</div>
            <div className="vc-preview-simple" aria-hidden="true">
              <div className="vc-sp-h1">Satnam Singh</div>
              <div className="vc-sp-sub">Data Analyst · Engineering &amp; ML</div>
              <div className="vc-sp-rule" />
              <div className="vc-sp-line" />
              <div className="vc-sp-line is-short" />
              <div className="vc-sp-link">[ About | Projects | Experience | Skills ]</div>
            </div>
            <h2>Simple / Original</h2>
            <p>Clean plain-HTML serif resume. Zero animations, instant reading for recruiters and hiring managers.</p>
            <span className="vc-cta">Open Simple Version →</span>
          </button>

          <button type="button" className="vc-card vc-card-manga" onClick={() => onSelect('manga')}>
            <div className="vc-card-tag is-spot">INTERACTIVE EDITION</div>
            <div className="vc-preview-manga" aria-hidden="true">
              <div className="vc-mg-copy">
                <span>VOL. 2026</span>
                <strong>MANGA DATA DOSSIER</strong>
                <small>18s Motion Reel · Live Stress Sim</small>
              </div>
              <img src={HEADTILT_ART} alt="" className="vc-mg-img" />
            </div>
            <h2>Manga Edition</h2>
            <p>Animated manga showreel, interactive Tangerine Datathon stress simulator, case dossiers &amp; sound design.</p>
            <span className="vc-cta is-spot">Open Manga Edition →</span>
          </button>
        </div>
      </div>
    </div>
  );
};
