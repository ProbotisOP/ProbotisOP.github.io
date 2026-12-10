import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ParticleBackgroundProps {
  calmMotion: boolean;
  inkNight: boolean;
}

const PARTICLE_COUNT = 15000;
const LINE_COUNT = 530;
const REPULSE_DIST = 20;
const REPULSE_FORCE = 0.04;

export const ParticleBackground: React.FC<ParticleBackgroundProps> = ({ calmMotion, inkNight }) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, width / Math.max(1, height), 0.1, 400);
    camera.position.z = 72;

    const baseColor = new THREE.Color(inkNight ? 0x6a645a : 0x262420);
    const accentColor = new THREE.Color(0xf03c1e);

    // 15,000 interactive particles with home positions & velocity springs
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const homes = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 165;
      const y = (Math.random() - 0.5) * 105;
      const z = (Math.random() - 0.5) * 90;
      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;
      homes[i3] = x;
      homes[i3 + 1] = y;
      homes[i3 + 2] = z;
      colors[i3] = baseColor.r;
      colors[i3 + 1] = baseColor.g;
      colors[i3 + 2] = baseColor.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Crisp circular sprite texture so particles render as clean dots (not chunky squares)
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 32;
    dotCanvas.height = 32;
    const dctx = dotCanvas.getContext('2d');
    if (dctx) {
      const grad = dctx.createRadialGradient(16, 16, 2, 16, 16, 15);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.65, 'rgba(255,255,255,0.85)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      dctx.fillStyle = grad;
      dctx.fillRect(0, 0, 32, 32);
    }
    const dotTex = new THREE.CanvasTexture(dotCanvas);

    const particleMat = new THREE.PointsMaterial({
      size: 0.56,
      map: dotTex,
      alphaTest: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: inkNight ? 0.36 : 0.17,
      depthWrite: false,
    });

    const points = new THREE.Points(particleGeo, particleMat);
    scene.add(points);

    // 530 forward-flowing energy lines in Z-space
    const linePositions = new Float32Array(LINE_COUNT * 6);
    const lineSpeeds = new Float32Array(LINE_COUNT);
    const lineLengths = new Float32Array(LINE_COUNT);

    for (let i = 0; i < LINE_COUNT; i++) {
      const idx = i * 6;
      const lx = (Math.random() - 0.5) * 160;
      const ly = (Math.random() - 0.5) * 100;
      const lz = Math.random() * 180 - 110;
      const len = 4 + Math.random() * 10;
      linePositions[idx] = lx;
      linePositions[idx + 1] = ly;
      linePositions[idx + 2] = lz;
      linePositions[idx + 3] = lx;
      linePositions[idx + 4] = ly;
      linePositions[idx + 5] = lz - len;
      lineSpeeds[i] = 0.22 + Math.random() * 0.48;
      lineLengths[i] = len;
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    const lineMat = new THREE.LineDashedMaterial({
      color: inkNight ? 0xf03c1e : 0x7c7569,
      dashSize: 2.2,
      gapSize: 1.4,
      transparent: true,
      opacity: inkNight ? 0.22 : 0.16,
      depthWrite: false,
    });

    const lines = new THREE.LineSegments(lineGeo, lineMat);
    lines.computeLineDistances();
    scene.add(lines);

    // 3D pointer projection on z=0 plane
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(999, 999);
    const pointer3d = new THREE.Vector3(9999, 9999, 0);
    const zPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    let hasPointer = false;

    const onPointerMove = (e: PointerEvent) => {
      pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      raycaster.ray.intersectPlane(zPlane, pointer3d);
      hasPointer = true;
    };

    const onPointerLeave = () => {
      hasPointer = false;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
    const colAttr = particleGeo.getAttribute('color') as THREE.BufferAttribute;
    const linePosAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;

    const tick = () => {
      const posArr = posAttr.array as Float32Array;
      const colArr = colAttr.array as Float32Array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        let px = posArr[i3];
        let py = posArr[i3 + 1];
        let pz = posArr[i3 + 2];

        let mix = 0;
        if (hasPointer) {
          const dx = px - pointer3d.x;
          const dy = py - pointer3d.y;
          const dz = pz * 0.25;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < REPULSE_DIST * REPULSE_DIST && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const strength = (1 - dist / REPULSE_DIST) * REPULSE_FORCE;
            velocities[i3] += (dx / dist) * strength * 4.5;
            velocities[i3 + 1] += (dy / dist) * strength * 4.5;
            mix = Math.min(0.88, (1 - dist / REPULSE_DIST) * 0.95);
          }
        }

        // Spring return to home + damping
        velocities[i3] = (velocities[i3] + (homes[i3] - px) * 0.045) * 0.84;
        velocities[i3 + 1] = (velocities[i3 + 1] + (homes[i3 + 1] - py) * 0.045) * 0.84;
        velocities[i3 + 2] = (velocities[i3 + 2] + (homes[i3 + 2] - pz) * 0.045) * 0.84;

        px += velocities[i3];
        py += velocities[i3 + 1];
        pz += velocities[i3 + 2];

        posArr[i3] = px;
        posArr[i3 + 1] = py;
        posArr[i3 + 2] = pz;

        const targetR = baseColor.r + (accentColor.r - baseColor.r) * mix;
        const targetG = baseColor.g + (accentColor.g - baseColor.g) * mix;
        const targetB = baseColor.b + (accentColor.b - baseColor.b) * mix;
        colArr[i3] += (targetR - colArr[i3]) * 0.14;
        colArr[i3 + 1] += (targetG - colArr[i3 + 1]) * 0.14;
        colArr[i3 + 2] += (targetB - colArr[i3 + 2]) * 0.14;
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      // Advance 530 energy lines forward along +Z
      const lArr = linePosAttr.array as Float32Array;
      for (let i = 0; i < LINE_COUNT; i++) {
        const idx = i * 6;
        let zHead = lArr[idx + 2] + lineSpeeds[i];
        if (zHead > 80) {
          zHead = -115;
          const nx = (Math.random() - 0.5) * 160;
          const ny = (Math.random() - 0.5) * 100;
          lArr[idx] = nx;
          lArr[idx + 1] = ny;
          lArr[idx + 3] = nx;
          lArr[idx + 4] = ny;
        }
        lArr[idx + 2] = zHead;
        lArr[idx + 5] = zHead - lineLengths[i];
      }
      linePosAttr.needsUpdate = true;

      points.rotation.y += 0.00035;
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    if (calmMotion) {
      renderer.render(scene, camera);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      particleGeo.dispose();
      particleMat.dispose();
      dotTex.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [calmMotion, inkNight]);

  return <div ref={hostRef} className="mp-webgl-bg" aria-hidden="true" />;
};
