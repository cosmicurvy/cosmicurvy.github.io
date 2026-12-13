/**
 * Hero Interactive Data Visualization
 * Mode 1: "regression" — Observations, nonlinear fitted curve, and hover residual inspection
 * Mode 2: "anomaly"    — Risk scoring zones (ALLOW / REVIEW / BLOCK) with hover transaction inspector
 */
(() => {
  'use strict';

  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const captionEl = document.getElementById('viz-caption');
  const legendEl = document.getElementById('viz-legend');
  const readoutEl = document.getElementById('viz-readout');
  const modeButtons = Array.from(document.querySelectorAll('[data-viz-mode]'));

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mode = 'regression';
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let startTime = performance.now();
  const pointer = { x: -9999, y: -9999, active: false };

  // Deterministic PRNG for consistent visual layout
  function createRng(seedInit) {
    let s = seedInit;
    return () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const randA = createRng(42);
  const gaussA = () =>
    Math.sqrt(-2 * Math.log(Math.max(1e-6, 1 - randA()))) * Math.cos(2 * Math.PI * randA());

  const regPoints = Array.from({ length: 84 }, (_, i) => ({
    u: 0.04 + (0.92 * (i + randA() * 0.7)) / 84,
    noise: Math.max(-0.19, Math.min(0.19, gaussA() * 0.072)),
    phase: randA() * Math.PI * 2,
    r: 2.3 + randA() * 1.4
  }));

  const randB = createRng(108);
  const anomalyPoints = Array.from({ length: 78 }, (_, idx) => {
    // Score distribution: mostly ALLOW, some REVIEW, few BLOCK anomalies
    let score;
    if (idx < 52) {
      score = 0.05 + randB() * 0.30;
    } else if (idx < 68) {
      score = 0.36 + randB() * 0.36;
    } else {
      score = 0.76 + randB() * 0.21;
    }
    const velocity = 0.08 + randB() * 0.84;
    const zone = score >= 0.75 ? 'BLOCK' : score >= 0.35 ? 'REVIEW' : 'ALLOW';
    return {
      u: velocity,
      v: score,
      zone,
      phase: randB() * Math.PI * 2,
      r: zone === 'BLOCK' ? 4.2 : zone === 'REVIEW' ? 3.5 : 2.7
    };
  });

  function getPalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return isLight
      ? {
          grid: 'rgba(15, 23, 42, 0.08)',
          axis: 'rgba(15, 23, 42, 0.24)',
          label: '#64748b',
          accent: '#0f766e',
          accentSoft: 'rgba(15, 118, 110, 0.14)',
          signal: '#b45309',
          signalSoft: 'rgba(180, 83, 9, 0.12)',
          danger: '#dc2626',
          dangerSoft: 'rgba(220, 38, 38, 0.12)',
          pointFill: 'rgba(15, 118, 110, 0.78)'
        }
      : {
          grid: 'rgba(148, 163, 184, 0.09)',
          axis: 'rgba(148, 163, 184, 0.25)',
          label: '#8ba0b8',
          accent: '#2dd4bf',
          accentSoft: 'rgba(45, 212, 191, 0.14)',
          signal: '#f59e0b',
          signalSoft: 'rgba(245, 158, 11, 0.13)',
          danger: '#f87171',
          dangerSoft: 'rgba(248, 113, 113, 0.14)',
          pointFill: 'rgba(45, 212, 191, 0.82)'
        };
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(260, rect.width);
    height = Math.max(220, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduceMotion) draw(performance.now());
  }

  function curveAt(u) {
    return 0.54 - 0.19 * Math.sin(u * Math.PI * 2.0 + 0.4) - 0.14 * (u - 0.5);
  }

  function drawAxes(pad, palette) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = palette.grid;
    for (let i = 1; i <= 4; i++) {
      const y = pad.top + ((height - pad.top - pad.bottom) * i) / 5;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
    }

    ctx.strokeStyle = palette.axis;
    ctx.beginPath();
    ctx.moveTo(pad.left, pad.top);
    ctx.lineTo(pad.left, height - pad.bottom);
    ctx.lineTo(width - pad.right, height - pad.bottom);
    ctx.stroke();
  }

  function drawRegression(now, palette) {
    const pad = { top: 24, right: 20, bottom: 28, left: 30 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    drawAxes(pad, palette);

    const elapsed = reduceMotion ? 5000 : now - startTime;
    const curveProgress = Math.min(1, Math.max(0, (elapsed - 200) / 1100));
    const easedCurve = 1 - Math.pow(1 - curveProgress, 3);

    // Confidence band
    ctx.beginPath();
    const steps = 60;
    const maxStep = Math.max(2, Math.floor(steps * easedCurve));
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const x = pad.left + u * plotW;
      const y = pad.top + (curveAt(u) - 0.085) * plotH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = maxStep; i >= 0; i--) {
      const u = i / steps;
      const x = pad.left + u * plotW;
      const y = pad.top + (curveAt(u) + 0.085) * plotH;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = palette.signalSoft;
    ctx.fill();

    // Fitted curve
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const x = pad.left + u * plotW;
      const y = pad.top + curveAt(u) * plotH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = palette.signal;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Points & interactive residual inspection
    let closest = null;
    let minDist = 85;

    for (const p of regPoints) {
      const drift = reduceMotion ? 0 : Math.sin(now * 0.001 + p.phase) * 2.2;
      const x = pad.left + p.u * plotW;
      const fitY = pad.top + curveAt(p.u) * plotH;
      const y = fitY + p.noise * plotH + drift;

      const dist = pointer.active ? Math.hypot(x - pointer.x, y - pointer.y) : 999;
      if (dist < minDist) {
        minDist = dist;
        closest = { x, y, fitY, residual: (fitY - y) / plotH };
      }

      if (pointer.active && dist < 95) {
        const alpha = (1 - dist / 95) * 0.85;
        ctx.strokeStyle = palette.danger;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, fitY);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = palette.pointFill;
      ctx.fill();
    }

    if (closest) {
      ctx.beginPath();
      ctx.arc(closest.x, closest.y, 5.5, 0, Math.PI * 2);
      ctx.strokeStyle = palette.danger;
      ctx.lineWidth = 2;
      ctx.stroke();
      if (readoutEl) {
        const sign = closest.residual >= 0 ? '+' : '';
        readoutEl.textContent = `Residual: ${sign}${closest.residual.toFixed(3)}`;
      }
    } else if (readoutEl) {
      readoutEl.textContent = 'Interactive · Move cursor';
    }
  }

  function drawAnomaly(now, palette) {
    const pad = { top: 24, right: 20, bottom: 28, left: 36 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    // Risk bands: BLOCK (>=0.75), REVIEW (0.35..0.75), ALLOW (<0.35)
    const yBlock = pad.top + (1 - 0.75) * plotH;
    const yReview = pad.top + (1 - 0.35) * plotH;

    ctx.fillStyle = palette.dangerSoft;
    ctx.fillRect(pad.left, pad.top, plotW, yBlock - pad.top);

    ctx.fillStyle = palette.signalSoft;
    ctx.fillRect(pad.left, yBlock, plotW, yReview - yBlock);

    ctx.fillStyle = palette.accentSoft;
    ctx.fillRect(pad.left, yReview, plotW, height - pad.bottom - yReview);

    drawAxes(pad, palette);

    // Threshold lines
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.2;

    ctx.strokeStyle = palette.danger;
    ctx.beginPath();
    ctx.moveTo(pad.left, yBlock);
    ctx.lineTo(width - pad.right, yBlock);
    ctx.stroke();

    ctx.strokeStyle = palette.signal;
    ctx.beginPath();
    ctx.moveTo(pad.left, yReview);
    ctx.lineTo(width - pad.right, yReview);
    ctx.stroke();
    ctx.restore();

    // Zone labels
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillStyle = palette.danger;
    ctx.fillText('BLOCK  >= 0.75', pad.left + 8, pad.top + 14);
    ctx.fillStyle = palette.signal;
    ctx.fillText('REVIEW >= 0.35', pad.left + 8, yBlock + 14);
    ctx.fillStyle = palette.accent;
    ctx.fillText('ALLOW  < 0.35', pad.left + 8, yReview + 15);

    let closest = null;
    let minDist = 60;

    for (const p of anomalyPoints) {
      const jitter = reduceMotion ? 0 : Math.sin(now * 0.0014 + p.phase) * 1.8;
      const x = pad.left + p.u * plotW;
      const y = pad.top + (1 - p.v) * plotH + jitter;

      const color =
        p.zone === 'BLOCK' ? palette.danger : p.zone === 'REVIEW' ? palette.signal : palette.accent;

      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      const dist = pointer.active ? Math.hypot(x - pointer.x, y - pointer.y) : 999;
      if (dist < minDist) {
        minDist = dist;
        closest = { x, y, score: p.v, zone: p.zone, color };
      }
    }

    if (closest) {
      ctx.beginPath();
      ctx.arc(closest.x, closest.y, 7.5, 0, Math.PI * 2);
      ctx.strokeStyle = closest.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      if (readoutEl) {
        readoutEl.textContent = `Risk Score: ${closest.score.toFixed(2)} -> ${closest.zone}`;
      }
    } else if (readoutEl) {
      readoutEl.textContent = 'Simulated Risk Engine · Hover points';
    }
  }

  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    const palette = getPalette();
    if (mode === 'anomaly') {
      drawAnomaly(now, palette);
    } else {
      drawRegression(now, palette);
    }

    if (!reduceMotion) {
      rafId = requestAnimationFrame(draw);
    }
  }

  function setMode(nextMode) {
    mode = nextMode;
    startTime = performance.now();

    modeButtons.forEach((btn) => {
      const active = btn.dataset.vizMode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (mode === 'anomaly') {
      if (captionEl) captionEl.textContent = 'Hover points to inspect ALLOW, REVIEW, and BLOCK thresholds';
      if (legendEl) {
        legendEl.innerHTML =
          '<span class="legend-item"><i class="dot dot-data"></i>Allow</span>' +
          '<span class="legend-item"><i class="dot dot-model"></i>Review</span>' +
          '<span class="legend-item"><i class="dot dot-residual"></i>Block</span>';
      }
    } else {
      if (captionEl) captionEl.textContent = 'Hover to inspect residual errors from the fitted curve';
      if (legendEl) {
        legendEl.innerHTML =
          '<span class="legend-item"><i class="dot dot-data"></i>Observations</span>' +
          '<span class="legend-item"><i class="dot dot-model"></i>Fitted Curve</span>' +
          '<span class="legend-item"><i class="dot dot-residual"></i>Residual</span>';
      }
    }

    if (reduceMotion) draw(performance.now());
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.vizMode));
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
    if (reduceMotion) draw(performance.now());
  });

  canvas.addEventListener('pointerleave', () => {
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
    if (reduceMotion) draw(performance.now());
  });

  window.addEventListener('resize', resize);
  window.addEventListener('portfolio:themechange', () => {
    if (reduceMotion) draw(performance.now());
  });

  resize();
  if (reduceMotion) {
    draw(performance.now());
  } else {
    rafId = requestAnimationFrame(draw);
  }

  document.addEventListener('visibilitychange', () => {
    if (reduceMotion) return;
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(draw);
    }
  });
})();
