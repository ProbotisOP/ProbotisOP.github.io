import React, { useEffect, useRef, useState } from 'react';
import { sfx } from '../engine/sfx';

const BASE = import.meta.env.BASE_URL;
const VIDEO_SRC = `${BASE}video/satnam-manga-reel.mp4`;
const POSTER_SRC = `${BASE}video/poster.jpg`;

interface ReelChapter {
  id: string;
  num: string;
  label: string;
  start: number;
  end: number;
  target: string;
  blurb: string;
}

const REEL_CHAPTERS: ReelChapter[] = [
  { id: 'ch0', num: '00', label: 'Cover Spread', start: 0.0, end: 3.25, target: 'cover', blurb: 'Data Analyst · Engineering & ML' },
  { id: 'ch1', num: '01', label: 'Tangerine Datathon', start: 3.25, end: 6.05, target: 'file-01', blurb: '4,500-account stress simulator' },
  { id: 'ch2', num: '02', label: 'AI Security Triage', start: 6.05, end: 8.65, target: 'file-02', blurb: '2–3 days cut to <10 min via MCP' },
  { id: 'ch3', num: '03', label: '1,000+ Device Fleet', start: 8.65, end: 13.45, target: 'file-03', blurb: '-40% incidents · $3M+ contracts' },
  { id: 'ch4', num: '04', label: 'Open-Source Builds', start: 13.45, end: 18.5, target: 'file-04', blurb: 'EDAForge · skill-nudge · agy-hud' },
];

export const MangaVideoReel: React.FC<{
  calmMotion: boolean;
  onJump: (targetId: string) => void;
}> = ({ calmMotion, onJump }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState<boolean>(!calmMotion);
  const [muted, setMuted] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(18);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (calmMotion) {
      v.pause();
      setPlaying(false);
    } else {
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [calmMotion]);

  const activeChapter =
    REEL_CHAPTERS.find((c) => currentTime >= c.start && currentTime < c.end) || REEL_CHAPTERS[0];

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    sfx.inkStroke();
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next && v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const replay = () => {
    const v = videoRef.current;
    if (!v) return;
    sfx.stampSlam();
    v.currentTime = 0;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };

  const seekChapter = (ch: ReelChapter) => {
    const v = videoRef.current;
    sfx.dataTick(1.05);
    if (!v) return;
    v.currentTime = ch.start + 0.15;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };

  const fmt = (sec: number) => `00:${String(Math.floor(sec)).padStart(2, '0')}`;
  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section className="mp-reel-wrap" aria-label="18-second animated manga portfolio showreel">
      <div className="mp-reel-head">
        <div className="mp-burst-title">
          <span className="mp-ch-num">MOTION REEL</span>
          <span className="mp-mono-label">18-SEC ANIMATED PORTFOLIO TRAILER · 1080P 24FPS · WITH SOUND DESIGN</span>
        </div>
        <div className="mp-reel-head-actions">
          <button
            type="button"
            className={muted ? 'mp-btn-spot mp-btn-sm' : 'mp-btn-ink mp-btn-sm'}
            onClick={toggleMute}
            aria-pressed={!muted}
          >
            {muted ? 'UNMUTE SOUND 🔊' : 'SOUND ON · MUTE'}
          </button>
          <button type="button" className="mp-btn-paper mp-btn-sm" onClick={togglePlay}>
            {playing ? 'PAUSE ❚❚' : 'PLAY ▸'}
          </button>
          <button type="button" className="mp-btn-paper mp-btn-sm" onClick={replay}>
            REPLAY ↺
          </button>
        </div>
      </div>

      <div className="mp-reel-frame">
        <span className="mp-panel-tag">SHOWREEL // 漫画映像</span>
        <div className="mp-reel-stage" onClick={togglePlay} role="button" tabIndex={0} aria-label="Play or pause portfolio showreel" onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); togglePlay(); } }}>
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            autoPlay={!calmMotion}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            className="mp-reel-video"
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 18)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          {!playing && (
            <div className="mp-reel-play-badge" aria-hidden="true">
              <span>▸ PLAY SHOWREEL</span>
            </div>
          )}
          <div className="mp-reel-hud" aria-hidden="true">
            <span>{activeChapter.num} // {activeChapter.label.toUpperCase()}</span>
            <span>{fmt(currentTime)} / {fmt(duration)}</span>
          </div>
        </div>

        <div className="mp-reel-scrubber" aria-hidden="true">
          <div className="mp-reel-scrubber-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="mp-reel-chapters" role="tablist" aria-label="Showreel chapters">
          {REEL_CHAPTERS.map((ch) => {
            const isActive = activeChapter.id === ch.id;
            return (
              <div key={ch.id} className={`mp-reel-ch-card ${isActive ? 'is-active' : ''}`}>
                <button type="button" className="mp-reel-ch-seek" onClick={() => seekChapter(ch)}>
                  <span className="mp-reel-ch-num">{ch.num}</span>
                  <strong>{ch.label}</strong>
                  <small>{ch.blurb}</small>
                </button>
                <button
                  type="button"
                  className="mp-reel-ch-jump"
                  onClick={() => onJump(ch.target)}
                  title={`Jump to ${ch.label} section`}
                >
                  INSPECT ↓
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
