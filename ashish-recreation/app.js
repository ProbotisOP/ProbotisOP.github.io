// 4 Bonus Hand-Drawn Monochrome-Ink SVG Meme Stickers (matching the 12 PNGs -> 16 total meme reactions!)
const svgUri = (inner) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" fill="none">${inner}</svg>`
  )}`;

const BONUS_SVGS = {
  dizzy: svgUri(`
    <g stroke="#23273A" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M36 126 C26 112 24 62 38 44 C52 28 88 28 102 44 C116 62 114 112 104 126" fill="#FFFFFF"/>
      <path d="M52 72 c4-5 11-1 9 6 c-2 7-13 6-14-3 c-1-10 12-15 19-6" stroke-width="3"/>
      <path d="M88 72 c-4-5-11-1-9 6 c2 7 13 6 14-3 c1-10-12-15-19-6" stroke-width="3"/>
      <path d="M54 96 q8-8 16 0 t16 0" stroke-width="3.2"/>
      <path d="M22 30 l5 5 l7-3 l-3 7 l5 5 l-7-1 l-4 6 l-1-7 l-7-2 l6-4 z" fill="#FFD04D" stroke-width="2"/>
      <path d="M110 22 l4 4 l6-2 l-2 6 l4 4 l-6-1 l-3 5 l-1-6 l-6-1 l5-3 z" fill="#4FBF8F" stroke-width="2"/>
      <ellipse cx="70" cy="24" rx="34" ry="8" stroke-dasharray="6 5" stroke-width="2" opacity="0.45"/>
    </g>
  `),
  sideeye: svgUri(`
    <g stroke="#23273A" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M34 126 C26 106 24 54 42 36 C58 20 88 22 104 38 C118 54 116 108 106 126" fill="#FFFFFF"/>
      <ellipse cx="52" cy="68" rx="13" ry="11" fill="#FFFFFF"/>
      <ellipse cx="88" cy="68" rx="13" ry="11" fill="#FFFFFF"/>
      <circle cx="59" cy="69" r="5.5" fill="#23273A"/>
      <circle cx="95" cy="69" r="5.5" fill="#23273A"/>
      <line x1="38" y1="53" x2="64" y2="57" stroke-width="3.8"/>
      <line x1="76" y1="57" x2="102" y2="53" stroke-width="3.8"/>
      <path d="M58 94 q14 2 24-4" stroke-width="3.4"/>
    </g>
  `),
  chefskiss: svgUri(`
    <g stroke="#23273A" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M36 126 C28 108 26 56 44 38 C60 22 90 24 104 42 C116 58 114 108 104 126" fill="#FFFFFF"/>
      <path d="M46 66 q8-8 16 0" stroke-width="3.4"/>
      <path d="M78 66 q8-8 16 0" stroke-width="3.4"/>
      <path d="M62 84 q8 8 16 0" stroke-width="3.2"/>
      <ellipse cx="44" cy="78" rx="7" ry="4" fill="#FF9BB3" stroke="none"/>
      <ellipse cx="96" cy="78" rx="7" ry="4" fill="#FF9BB3" stroke="none"/>
      <path d="M96 98 c10-10 22-8 24 2 c2 9-8 18-20 14 c-6-2-8-10-4-16 z" fill="#FFFFFF"/>
      <path d="M116 56 l4-10 m6 14 l10-4 m-8 14 l9 4" stroke="#FFD04D" stroke-width="3"/>
    </g>
  `),
  thisisfine: svgUri(`
    <g stroke="#23273A" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 122 c-4-18 6-30 12-18 c4-14 14-12 12 4 c8-10 14 4 8 14 z" fill="#FF6B5B" stroke-width="2.4"/>
      <path d="M98 122 c-4-16 6-26 12-14 c4-14 16-10 12 6 c6-8 12 4 6 12 z" fill="#FFD04D" stroke-width="2.4"/>
      <path d="M40 126 C32 108 32 58 46 42 C58 28 84 28 96 42 C110 58 108 108 100 126" fill="#FFFFFF"/>
      <circle cx="57" cy="68" r="5" fill="#23273A"/>
      <circle cx="83" cy="68" r="5" fill="#23273A"/>
      <path d="M58 88 q12 9 24 0" stroke-width="3"/>
      <rect x="64" y="96" width="24" height="22" rx="4" fill="#FFFFFF"/>
      <path d="M88 102 c7 0 7 10 0 10" fill="none"/>
    </g>
  `),
};

const ASSET_BASE = window.location.pathname.includes('/ashish-recreation') ? '../assets/' : './assets/';

const REACTIONS = {
  cool: { src: `${ASSET_BASE}reactions/rx-cool.png`, anim: 'pop' },
  pleading: { src: `${ASSET_BASE}reactions/rx-pleading.png`, anim: 'pop' },
  simping: { src: `${ASSET_BASE}reactions/rx-simping.png`, anim: 'shake' },
  plotting: { src: `${ASSET_BASE}reactions/rx-plotting.png`, anim: 'pop' },
  skeptical: { src: `${ASSET_BASE}reactions/rx-skeptical.png`, anim: 'pop' },
  hearmeout: { src: `${ASSET_BASE}reactions/rx-hearmeout.png`, anim: 'shake' },
  panic: { src: `${ASSET_BASE}reactions/rx-panic.png`, anim: 'shake' },
  coffee: { src: `${ASSET_BASE}reactions/rx-coffee.png`, anim: 'pop' },
  lockedin: { src: `${ASSET_BASE}reactions/rx-lockedin.png`, anim: 'pop' },
  sobbing: { src: `${ASSET_BASE}reactions/rx-sobbing.png`, anim: 'shake' },
  despair: { src: `${ASSET_BASE}reactions/rx-despair.png`, anim: 'pop' },
  victory: { src: `${ASSET_BASE}reactions/rx-victory.png`, anim: 'pop' },
  rizz: { src: `${ASSET_BASE}reactions/rx-rizz.png`, anim: 'pop' },
  speed: { src: `${ASSET_BASE}reactions/rx-speed.png`, anim: 'pop' },
  yippee: { src: `${ASSET_BASE}reactions/rx-yippee.png`, anim: 'shake' },
  bawling: { src: `${ASSET_BASE}reactions/rx-bawling.png`, anim: 'shake' },
  hollow: { src: `${ASSET_BASE}reactions/rx-hollow.png`, anim: 'pop' },
  raid: { src: `${ASSET_BASE}reactions/rx-raid.png`, anim: 'shake' },
  scream: { src: `${ASSET_BASE}reactions/rx-scream.png`, anim: 'shake' },
  smug: { src: `${ASSET_BASE}reactions/rx-smug.png`, anim: 'pop' },
  yell: { src: `${ASSET_BASE}reactions/rx-yell.png`, anim: 'shake' },
  shocked: { src: `${ASSET_BASE}reactions/rx-shocked.png`, anim: 'pop' },
  stare: { src: `${ASSET_BASE}reactions/rx-stare.png`, anim: 'pop' },
  bliss: { src: `${ASSET_BASE}reactions/rx-bliss.png`, anim: 'pop' },
  dizzy: { src: BONUS_SVGS.dizzy, anim: 'shake' },
  sideeye: { src: BONUS_SVGS.sideeye, anim: 'pop' },
  chefskiss: { src: BONUS_SVGS.chefskiss, anim: 'pop' },
  thisisfine: { src: BONUS_SVGS.thisisfine, anim: 'shake' },
};

// Hilarious developer meme reactions for EVERY tech tag pill!
const TECH_MEMES = {
  Python: ['yippee', 'import antigravity. yes, I indent with 4 spaces like a civilized human.'],
  Snowflake: ['smug', 'zero idle warehouses left running overnight. finance literally loves me.'],
  SQL: ['bliss', 'SELECT * FROM hiring_teams WHERE ready_to_hire = TRUE;'],
  'Scikit-learn': ['smug', 'train_test_split before scaling so data leakage never ruins dinner.'],
  Streamlit: ['bliss', 'turned a scary 4,500-row risk model into a cockpit executives actually enjoy.'],
  MCP: ['raid', 'Model Context Protocol: giving AI agents real tools instead of pure hallucinations.'],
  'AI Agents': ['scream', 'containerized with guardrails so the agent never emails the CEO at 3 AM.'],
  Docker: ['yell', '"works on my machine" -> fine, we are shipping my machine!'],
  'Jira API': ['bliss', 'automated Jira so engineers never click 14 mandatory dropdowns again.'],
  JavaScript: ['bawling', '[] + {} is "[object Object]" and yet I still shipped $3M+ with it.'],
  Java: ['speed', 'AbstractSingletonProxyFactoryBean enters the chat at 9:01 AM.'],
  Jenkins: ['hollow', 'a red Jenkins build at 4:58 PM on Friday leaves a permanent mark on the soul.'],
  AWS: ['scream', 'one misconfigured NAT gateway away from a $40,000 invoice. I triple-check IAM.'],
  TypeScript: ['bliss', 'strict: true, zero "any", pure inner peace.'],
  'Node.js': ['yell', 'runs in 3.1 ms locally with zero external dependencies!!'],
  CLI: ['yell', 'why click 9 buttons when one terminal command does it in 3 milliseconds?!'],
  'Automated Tests': ['yippee', '13/13 green tests!! sleeping like a baby tonight!!'],
  Pandas: ['bawling', 'SettingWithCopyWarning still appears in my nightmares sometimes.'],
  'Data Auditing': ['stare', 'step 1 of every dataset: find the 14% nulls nobody mentioned in the meeting.'],
};

Object.values(REACTIONS).forEach(({ src }) => {
  if (!src.startsWith('data:')) {
    const img = new Image();
    img.src = src;
  }
});

// ==================== 1. BORDERLESS TOP-RIGHT COMIC POPUP ====================
const rxPopup = document.getElementById('rxPopup');
const rxImg = document.getElementById('rxImg');
const rxCaption = document.getElementById('rxCaption');
let lastRxKey = 'cool';
let hideTimer = null;

function showPopup(key, text, { durationMs = 4600 } = {}) {
  if (!rxPopup || !rxImg || !rxCaption) return;
  const spec = REACTIONS[key] || REACTIONS.cool;
  if (key !== lastRxKey) {
    rxImg.src = spec.src;
    lastRxKey = key;
  }
  rxCaption.textContent = text;
  rxPopup.classList.add('is-visible');
  rxPopup.classList.remove('anim-pop', 'anim-shake');
  void rxPopup.offsetWidth;
  rxPopup.classList.add(spec.anim === 'shake' ? 'anim-shake' : 'anim-pop');

  clearTimeout(hideTimer);
  if (durationMs > 0) {
    hideTimer = setTimeout(() => {
      rxPopup.classList.remove('is-visible');
    }, durationMs);
  }
  if (typeof reactEyes === 'function') reactEyes(key);
}

setTimeout(() => {
  showPopup('cool', 'oh look, a real human. nobody mention my 47 open Chrome tabs.', { durationMs: 5200 });
}, 750);

// ==================== 2. AUTHORED SPRING-PHYSICS PEEKING EYE RIG ====================
const peekFace = document.getElementById('peekFace');
const peekSvg = document.getElementById('peekEyesSvg');
const pupilL = document.getElementById('pupilL');
const pupilR = document.getElementById('pupilR');
const coreL = document.getElementById('coreL');
const coreR = document.getElementById('coreR');
const glintL = document.getElementById('glintL');
const glintR = document.getElementById('glintR');
const lidShadowL = document.getElementById('lidShadowL');
const lidShadowR = document.getElementById('lidShadowR');
const upperLidL = document.getElementById('upperLidL');
const upperLidR = document.getElementById('upperLidR');
const lowerLidL = document.getElementById('lowerLidL');
const lowerLidR = document.getElementById('lowerLidR');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const EXCITED_RX = new Set(['yippee', 'victory', 'panic', 'simping', 'pleading', 'cool']);
const SQUINT_RX = new Set(['sideeye', 'smug', 'skeptical', 'stare', 'rizz', 'speed', 'plotting']);
const SHOCK_RX = new Set(['shocked', 'scream', 'yell', 'bawling', 'sobbing', 'hollow', 'raid']);

const eyeState = {
  tx: window.innerWidth * 0.5,
  ty: window.innerHeight * 0.4,
  lastMoveT: performance.now(),
  hasPointer: false,
  lx: 0, ly: 0, lvx: 0, lvy: 0,
  rx: 0, ry: 0, rvx: 0, rvy: 0,
  dilation: 1, dilationTarget: 1,
  squint: 0, squintTarget: 0,
  widen: 0, widenTarget: 0,
  moodTimer: null,
  glanceUntil: 0,
  glanceX: 0,
  glanceY: 0,
  dizzyUntil: 0,
  spinAccum: 0,
  lastAngle: null,
  blinkStart: -1,
  blinkDouble: false,
  nextBlinkAt: performance.now() + 2600,
  nextIdleGlanceAt: performance.now() + 2200,
  idleOffsetX: 0,
  idleOffsetY: 0,
  saccadeBoostUntil: 0,
};

function triggerBlink(isDouble = false) {
  const now = performance.now();
  if (eyeState.blinkStart > 0 && now - eyeState.blinkStart < 210) return;
  eyeState.blinkStart = now;
  eyeState.blinkDouble = isDouble;
}

function reactEyes(rxKey) {
  if (!peekSvg || reducedMotion) return;
  clearTimeout(eyeState.moodTimer);
  const now = performance.now();
  if (EXCITED_RX.has(rxKey)) {
    eyeState.dilationTarget = 1.22;
    eyeState.squintTarget = 0.22;
    eyeState.widenTarget = 0.35;
  } else if (SQUINT_RX.has(rxKey)) {
    eyeState.dilationTarget = 0.88;
    eyeState.squintTarget = 0.52;
    eyeState.widenTarget = 0;
  } else if (SHOCK_RX.has(rxKey)) {
    eyeState.dilationTarget = 0.78;
    eyeState.squintTarget = 0;
    eyeState.widenTarget = 0.65;
    triggerBlink(true);
  } else {
    eyeState.dilationTarget = 1.04;
    eyeState.squintTarget = 0.12;
    eyeState.widenTarget = 0;
  }
  // Brief curious flick up-right toward the comic popup when pointer isn't right on his face
  if (now - eyeState.lastMoveT > 260) {
    eyeState.glanceX = window.innerWidth * 0.88;
    eyeState.glanceY = 72;
    eyeState.glanceUntil = now + 520;
    eyeState.saccadeBoostUntil = now + 260;
  }
  eyeState.moodTimer = setTimeout(() => {
    eyeState.dilationTarget = 1;
    eyeState.squintTarget = 0;
    eyeState.widenTarget = 0;
  }, 1450);
}

if (peekSvg && pupilL && pupilR && !reducedMotion) {
  window.addEventListener('pointermove', (e) => {
    const now = performance.now();
    const jump = Math.hypot(e.clientX - eyeState.tx, e.clientY - eyeState.ty);
    eyeState.tx = e.clientX;
    eyeState.ty = e.clientY;
    eyeState.lastMoveT = now;
    eyeState.hasPointer = true;
    eyeState.glanceUntil = 0;

    if (jump > 90) {
      eyeState.saccadeBoostUntil = now + 240;
      if (jump > 520 && Math.random() < 0.35) triggerBlink(false);
    }

    // Detect fast circular orbit around his face -> playful dizzy spin!
    const rect = peekSvg.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      const fcx = rect.left + rect.width * 0.5;
      const fcy = rect.top + rect.height * 0.72;
      const dist = Math.hypot(e.clientX - fcx, e.clientY - fcy);
      if (dist > 35 && dist < 240) {
        const ang = Math.atan2(e.clientY - fcy, e.clientX - fcx);
        if (eyeState.lastAngle !== null) {
          let dAng = ang - eyeState.lastAngle;
          if (dAng > Math.PI) dAng -= Math.PI * 2;
          if (dAng < -Math.PI) dAng += Math.PI * 2;
          eyeState.spinAccum += dAng;
          if (Math.abs(eyeState.spinAccum) > Math.PI * 3.1 && now > eyeState.dizzyUntil) {
            eyeState.spinAccum = 0;
            eyeState.dizzyUntil = now + 1350;
            showPopup('dizzy', "WHOA!! stop spinning around my face, I'm getting motion sickness!!", { durationMs: 4200 });
          }
        }
        eyeState.lastAngle = ang;
      } else {
        eyeState.lastAngle = null;
        eyeState.spinAccum *= 0.82;
      }
    }
  }, { passive: true });

  peekFace?.addEventListener('click', () => {
    triggerBlink(true);
    eyeState.widenTarget = 0.7;
    eyeState.dilationTarget = 1.24;
    showPopup('shocked', 'OW!! watch the forehead, I just did my hair!!', { durationMs: 3600 });
    clearTimeout(eyeState.moodTimer);
    eyeState.moodTimer = setTimeout(() => {
      eyeState.widenTarget = 0;
      eyeState.dilationTarget = 1;
    }, 900);
  });

  const clampEllipse = (gx, gy, maxX, maxYUp, maxYDown) => {
    const ry = gy < 0 ? maxYUp : maxYDown;
    const norm = Math.hypot(gx / maxX, gy / ry);
    if (norm <= 1) return [gx, gy];
    return [gx / norm, gy / norm];
  };

  const blinkCurve = (elapsed) => {
    // Fast cubic snap close (58ms), brief hold (26ms), smooth power3.out open (145ms)
    const closeMs = 58;
    const holdMs = 26;
    const openMs = 145;
    if (elapsed < 0) return 0;
    if (elapsed < closeMs) {
      const t = elapsed / closeMs;
      return t * t * t;
    }
    if (elapsed < closeMs + holdMs) return 1;
    if (elapsed < closeMs + holdMs + openMs) {
      const t = (elapsed - closeMs - holdMs) / openMs;
      return 1 - (1 - Math.pow(1 - t, 3));
    }
    return -1;
  };

  let lastT = performance.now();
  const animateEyes = (now) => {
    const dt = Math.min(0.045, Math.max(0.004, (now - lastT) / 1000));
    lastT = now;

    const rect = peekSvg.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0) {
      // 1. Determine gaze target (dizzy spin, popup glance, active pointer, or living idle micro-saccades)
      let gxL = 0, gyL = 0, gxR = 0, gyR = 0;
      const isDizzy = now < eyeState.dizzyUntil;

      if (isDizzy) {
        const phase = (now - (eyeState.dizzyUntil - 1350)) * 0.015;
        gxL = Math.cos(phase) * 13.5;
        gyL = Math.sin(phase) * 6.0;
        gxR = Math.cos(phase + Math.PI * 0.85) * 13.5;
        gyR = Math.sin(phase + Math.PI * 0.85) * 6.0;
      } else {
        const idleMs = now - eyeState.lastMoveT;
        let targetX = eyeState.tx;
        let targetY = eyeState.ty;

        if (now < eyeState.glanceUntil) {
          targetX = eyeState.glanceX;
          targetY = eyeState.glanceY;
        } else if (!eyeState.hasPointer || idleMs > 2200) {
          if (now >= eyeState.nextIdleGlanceAt) {
            const spots = [
              [-0.42, -0.55], [0.46, -0.52], [-0.55, 0.12],
              [0.32, 0.25], [0.0, -0.18], [0.58, -0.32],
            ];
            const pick = spots[Math.floor(Math.random() * spots.length)];
            eyeState.idleOffsetX = pick[0] * 14;
            eyeState.idleOffsetY = pick[1] * 6;
            eyeState.saccadeBoostUntil = now + 220;
            eyeState.nextIdleGlanceAt = now + 1500 + Math.random() * 2100;
          }
          gxL = gxR = eyeState.idleOffsetX;
          gyL = gyR = eyeState.idleOffsetY;
        }

        if (now < eyeState.glanceUntil || (eyeState.hasPointer && idleMs <= 2200)) {
          // Cyclopean conjugate gaze from nose bridge + subtle proximity convergence
          const bridgeX = rect.left + (441 / 882) * rect.width;
          const bridgeY = rect.top + (270 / 363) * rect.height;
          const bdx = targetX - bridgeX;
          const bdy = targetY - bridgeY;
          const bDist = Math.hypot(bdx, bdy) || 1;
          const mag = Math.min(1, Math.pow(bDist / 260, 0.78));
          const baseX = (bdx / bDist) * 15.2 * mag;
          const baseY = (bdy / bDist) * (bdy < 0 ? 5.6 : 7.8) * mag;

          // Subtle natural vergence when cursor approaches his nose
          const vergence = Math.max(0, 1 - bDist / 210) * 5.2;
          const [clx, cly] = clampEllipse(baseX + vergence, baseY, 15.5, 5.6, 7.8);
          const [crx, cry] = clampEllipse(baseX - vergence, baseY, 15.5, 5.6, 7.8);
          gxL = clx; gyL = cly;
          gxR = crx; gyR = cry;
        }
      }

      // 2. Second-order critically-damped spring (fast crisp saccade with micro-settle, silky pursuit)
      const isSaccade = now < eyeState.saccadeBoostUntil;
      const k = isDizzy ? 300 : (isSaccade ? 235 : 138);
      const c = isDizzy ? 22 : (isSaccade ? 24.5 : 22.5);

      eyeState.lvx += (k * (gxL - eyeState.lx) - c * eyeState.lvx) * dt;
      eyeState.lvy += (k * (gyL - eyeState.ly) - c * eyeState.lvy) * dt;
      eyeState.lx += eyeState.lvx * dt;
      eyeState.ly += eyeState.lvy * dt;

      eyeState.rvx += (k * (gxR - eyeState.rx) - c * eyeState.rvx) * dt;
      eyeState.rvy += (k * (gyR - eyeState.ry) - c * eyeState.rvy) * dt;
      eyeState.rx += eyeState.rvx * dt;
      eyeState.ry += eyeState.rvy * dt;

      // 3. Smooth expression & pupil dilation
      const exprEase = 1 - Math.exp(-10 * dt);
      eyeState.dilation += (eyeState.dilationTarget - eyeState.dilation) * exprEase;
      eyeState.squint += (eyeState.squintTarget - eyeState.squint) * exprEase;
      eyeState.widen += (eyeState.widenTarget - eyeState.widen) * exprEase;

      // 4. Organic textured blink scheduling
      if (now >= eyeState.nextBlinkAt && eyeState.blinkStart < 0) {
        triggerBlink(Math.random() < 0.18);
        eyeState.nextBlinkAt = now + 2600 + Math.random() * 3400;
      }

      let blinkT = 0;
      if (eyeState.blinkStart >= 0) {
        const elapsed = now - eyeState.blinkStart;
        const v = blinkCurve(elapsed);
        if (v >= 0) {
          blinkT = v;
        } else if (eyeState.blinkDouble) {
          const second = blinkCurve(elapsed - 285);
          if (second >= 0) {
            blinkT = second;
          } else {
            eyeState.blinkStart = -1;
            eyeState.blinkDouble = false;
          }
        } else {
          eyeState.blinkStart = -1;
        }
      }

      // 5. Commit transforms to SVG layers
      pupilL.setAttribute('transform', `translate(${eyeState.lx.toFixed(2)}, ${eyeState.ly.toFixed(2)})`);
      pupilR.setAttribute('transform', `translate(${eyeState.rx.toFixed(2)}, ${eyeState.ry.toFixed(2)})`);

      // Corneal catchlights shift at 0.78x parallax so light feels 3D-anchored yet stays inside the iris
      glintL?.setAttribute('transform', `translate(${(eyeState.lx * 0.78).toFixed(2)}, ${(eyeState.ly * 0.78).toFixed(2)})`);
      glintR?.setAttribute('transform', `translate(${(eyeState.rx * 0.78).toFixed(2)}, ${(eyeState.ry * 0.78).toFixed(2)})`);

      const coreRVal = (8.2 * eyeState.dilation).toFixed(2);
      coreL?.setAttribute('r', coreRVal);
      coreR?.setAttribute('r', coreRVal);

      // Upper lid naturally tracks vertical gaze + mischievous squint + fast organic blink
      const avgY = (eyeState.ly + eyeState.ry) * 0.5;
      const gazeLidDrop = Math.max(-2.0, Math.min(3.4, avgY * 0.42));
      const baseUpper = -32.5 + gazeLidDrop + eyeState.squint * 6.5 - eyeState.widen * 3.2;
      const upperY = baseUpper + (0 - baseUpper) * blinkT;
      const baseLower = 24.5 - eyeState.squint * 5.8 + eyeState.widen * 1.5;
      const lowerY = baseLower + (9.5 - baseLower) * blinkT;

      upperLidL?.setAttribute('transform', `translate(0, ${upperY.toFixed(2)})`);
      upperLidR?.setAttribute('transform', `translate(0, ${upperY.toFixed(2)})`);
      lowerLidL?.setAttribute('transform', `translate(0, ${lowerY.toFixed(2)})`);
      lowerLidR?.setAttribute('transform', `translate(0, ${lowerY.toFixed(2)})`);

      const shadowShift = Math.max(0, (upperY + 32.5) * 0.45);
      lidShadowL?.setAttribute('transform', `translate(0, ${shadowShift.toFixed(2)})`);
      lidShadowR?.setAttribute('transform', `translate(0, ${shadowShift.toFixed(2)})`);
    }

    requestAnimationFrame(animateEyes);
  };
  requestAnimationFrame(animateEyes);
}

// ==================== 3. WIRE ALL HOVER MEMES (ROWS, BUTTONS, TECH TAGS, TOOLKIT) ====================
document.querySelectorAll('[data-rx]').forEach((el) => {
  el.addEventListener('mouseenter', () => {
    const key = el.dataset.rx;
    const text = el.dataset.rxText || 'hmm...';
    showPopup(key, text, { durationMs: 4600 });
  });
});

// Wire EVERY tech pill tag automatically with its own witty developer meme!
document.querySelectorAll('.tag-list li').forEach((tagEl) => {
  const label = tagEl.textContent.trim();
  const meme = TECH_MEMES[label];
  if (!meme) return;
  tagEl.addEventListener('mouseenter', (e) => {
    e.stopPropagation();
    showPopup(meme[0], meme[1], { durationMs: 4200 });
  });
});

// Click the comic doodle popup itself for funny easter-egg banter
const POKE_LINES = [
  ['raid', 'HEY!! back off with the poking, I have bug spray!!'],
  ['stare', 'testing my click handler huh? respect. senior QA energy.'],
  ['smug', 'keep poking and I will auto-schedule a coffee chat.'],
  ['rizz', 'hover any tech pill down in Work for 28 hidden meme reactions.'],
];
let pokeIdx = 0;
document.getElementById('rxStageBtn')?.addEventListener('click', () => {
  const [k, msg] = POKE_LINES[pokeIdx % POKE_LINES.length];
  pokeIdx += 1;
  showPopup(k, msg, { durationMs: 4200 });
});

// ==================== 5. FAST SCROLL, IDLE & EXIT INTENT ====================
let lastScrollY = window.scrollY;
let idleTimer = null;
const resetIdle = () => {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    showPopup('coffee', "still reading? grab a coffee, I'm already on cup #4.", { durationMs: 4500 });
  }, 15000);
};
resetIdle();

window.addEventListener('scroll', () => {
  resetIdle();
  const dy = Math.abs(window.scrollY - lastScrollY);
  lastScrollY = window.scrollY;
  if (dy > 110) {
    showPopup('stare', 'speedrunning my life story huh... at least look at #02.', { durationMs: 3600 });
  }
}, { passive: true });

let wasExiting = false;
document.addEventListener('mouseleave', (e) => {
  if (e.clientY <= 12) {
    wasExiting = true;
    showPopup('sobbing', "wait... closing the tab without even saying hi?? cold.", { durationMs: 5000 });
  }
});
document.addEventListener('mouseenter', () => {
  if (wasExiting) {
    wasExiting = false;
    showPopup('pleading', 'YOU CAME BACK!! I never doubted you for a second!!', { durationMs: 4000 });
  }
});
document.addEventListener('pointermove', resetIdle, { passive: true });

// ==================== 6. HONESTY MODE TOGGLE ====================
let isHonest = true;
const honestBtn = document.getElementById('honestToggle');
const honestLabel = document.getElementById('honestLabel');
const honestNodes = document.querySelectorAll('[data-honest][data-safe]');

honestBtn?.addEventListener('click', () => {
  isHonest = !isHonest;
  honestBtn.setAttribute('aria-pressed', String(isHonest));
  if (honestLabel) honestLabel.textContent = isHonest ? 'Unfiltered' : 'Corporate';
  honestNodes.forEach((node) => {
    node.textContent = isHonest ? node.dataset.honest : node.dataset.safe;
  });
  showPopup(
    isHonest ? 'smug' : 'speed',
    isHonest ? 'unfiltered truth serum activated. buckle up.' : 'putting on my tiny corporate tie... trying not to laugh.',
    { durationMs: 4200 }
  );
});

// ==================== 7. CV, EMAIL & VERDICT PANEL ====================
['heroCvBtn', 'contactCvBtn'].forEach((id) => {
  document.getElementById(id)?.addEventListener('click', () => {
    showPopup('panic', 'THEY ACTUALLY DOWNLOADED THE CV?! *DROPS PHONE IN SLOW MOTION*', { durationMs: 5200 });
  });
});

['heroMailBtn', 'contactMailBtn'].forEach((id) => {
  document.getElementById(id)?.addEventListener('click', () => {
    showPopup('victory', 'EMAIL OPENED!! COFFEE IS ON ME!!', { durationMs: 5200 });
  });
});

const VERDICTS = {
  hire: {
    rx: 'victory',
    popRx: 'simping',
    popText: 'THEY CLICKED HIRE!! SOMEBODY CALL MY MOM!!',
    title: 'Excellent decision. Coffee is on me.',
    body: 'Hit the email button below or grab my PDF resume and let us ship something great together.',
  },
  skeptic: {
    rx: 'hearmeout',
    popRx: 'skeptical',
    popText: 'fair enough!! hear me out for 10 seconds...',
    title: 'HEAR ME OUT! Three fast receipts:',
    body: '1) Cisco PSIRT & Lacework VDP Security Hall of Fame.  2) $3M+ enterprise delivery cutting incidents 40% across 1,000+ devices.  3) 4,500 accounts stress-modelled in Snowflake + Python.',
  },
  pass: {
    rx: 'bawling',
    popRx: 'hollow',
    popText: 'totally fine... *stares quietly into the void*',
    title: 'It hurts... right here...',
    body: 'Totally fair! Feel free to connect on LinkedIn or bookmark this page for next quarter.',
  },
};

const verdictBtns = document.querySelectorAll('[data-verdict]');
const verdictImg = document.getElementById('verdictImg');
const verdictTitle = document.getElementById('verdictTitle');
const verdictBody = document.getElementById('verdictBody');

verdictBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const v = VERDICTS[btn.dataset.verdict];
    if (!v) return;
    verdictBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    if (verdictImg) {
      verdictImg.src = REACTIONS[v.rx].src;
      verdictImg.style.animation = 'none';
      void verdictImg.offsetWidth;
      verdictImg.style.animation = '';
    }
    if (verdictTitle) verdictTitle.textContent = v.title;
    if (verdictBody) verdictBody.textContent = v.body;
    showPopup(v.popRx, v.popText, { durationMs: 5200 });
  });
});

const copyBtn = document.getElementById('copyEmailBtn');
copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('sohalsatnam792@gmail.com');
    copyBtn.textContent = 'Copied! ✓';
    showPopup('panic', 'EMAIL COPIED!! MY HEART RATE JUST HIT 190 BPM!!', { durationMs: 4600 });
    setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2400);
  } catch {
    window.location.href = 'mailto:sohalsatnam792@gmail.com';
  }
});

document.getElementById('backTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});
