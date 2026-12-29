import { PORTRAIT_EXCITE } from './events';

type Options = {
  wrap: HTMLElement;
  canvas: HTMLCanvasElement;
  image: HTMLImageElement;
  reduced: boolean;
};

// Source image is sampled on this grid. Bright and edgy pixels get more dots.
const SW = 360;
const SH = 480;
const LEVELS = 7;
const HUES = 2; // 0 = warm white, 1 = terminal green
const BUCKETS = LEVELS * HUES;

// The CRT screen, as a fraction of the image. Dots are thinned here so the typed text stays readable.
const SCREEN = { u0: 0.2, u1: 0.8, v0: 0.26, v1: 0.62 };

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smooth = (x: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function createParticleEngine({ wrap, canvas, image, reduced }: Options) {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2d canvas unavailable');

  const coarse = matchMedia('(pointer: coarse)').matches;
  const small = innerWidth < 760;
  const cores = navigator.hardwareConcurrency || 4;
  const COUNT = small || coarse ? 11000 : cores <= 4 ? 20000 : 34000;
  const rand = rng(7);

  // ── 1. sample the picture ────────────────────────────────────────────
  const off = document.createElement('canvas');
  off.width = SW;
  off.height = SH;
  const octx = off.getContext('2d', { willReadFrequently: true });
  if (!octx) throw new Error('offscreen canvas unavailable');
  octx.drawImage(image, 0, 0, SW, SH);
  const px8 = octx.getImageData(0, 0, SW, SH).data;

  const lum = new Float32Array(SW * SH);
  for (let i = 0; i < SW * SH; i++) {
    lum[i] = (0.2126 * px8[i * 4] + 0.7152 * px8[i * 4 + 1] + 0.0722 * px8[i * 4 + 2]) / 255;
  }
  const weight = new Float32Array(SW * SH);
  let sumW = 0;
  for (let y = 0; y < SH - 1; y++) {
    for (let x = 0; x < SW - 1; x++) {
      const i = y * SW + x;
      const l = lum[i];
      const edge = Math.min(1, (Math.abs(l - lum[i + 1]) + Math.abs(l - lum[i + SW])) * 5);
      let w = Math.pow(smooth(l, 0.1, 0.9), 2.1) * 1.1 + edge * 0.8 * smooth(l, 0.03, 0.2);
      const u = x / SW;
      const v = y / SH;
      if (u > SCREEN.u0 && u < SCREEN.u1 && v > SCREEN.v0 && v < SCREEN.v1 && l < 0.45) w *= 0.3;
      weight[i] = w;
      sumW += w;
    }
  }
  let density = COUNT / sumW;
  for (let it = 0; it < 4; it++) {
    let expected = 0;
    for (let i = 0; i < weight.length; i++) expected += Math.min(1, weight[i] * density);
    density *= COUNT / expected;
  }

  type Seed = { x: number; y: number; b: number; stray: boolean };
  const seeds: Seed[] = [];
  for (let y = 0; y < SH - 1; y++) {
    for (let x = 0; x < SW - 1; x++) {
      const i = y * SW + x;
      if (rand() >= weight[i] * density) continue;
      const r = px8[i * 4];
      const g = px8[i * 4 + 1];
      const bl = px8[i * 4 + 2];
      const lvl = Math.min(LEVELS - 1, Math.floor(Math.pow(lum[i], 0.8) * LEVELS));
      const green = g > r * 1.18 && g > bl * 1.08 ? 1 : 0;
      seeds.push({ x: (x + rand()) / SW, y: (y + rand()) / SH, b: lvl + green * LEVELS, stray: false });
    }
  }
  // loose dust that hangs around the edges
  const strayCount = Math.round(seeds.length * 0.07);
  for (let s = 0; s < strayCount; s++) {
    const base = seeds[(rand() * seeds.length) | 0];
    const a = rand() * Math.PI * 2;
    const rr = (0.01 + rand() * rand() * 0.06);
    seeds.push({
      x: base.x + Math.cos(a) * rr * 0.75,
      y: base.y + Math.sin(a) * rr,
      b: 2 + ((rand() * 2) | 0),
      stray: true,
    });
  }

  // sort by bucket so each colour is one tight draw loop
  seeds.sort((a, b) => a.b - b.b);
  const n = seeds.length;
  const bucketStart = new Int32Array(BUCKETS + 1);
  for (const s of seeds) bucketStart[s.b + 1]++;
  for (let b = 0; b < BUCKETS; b++) bucketStart[b + 1] += bucketStart[b];

  const hx = new Float32Array(n);
  const hy = new Float32Array(n);
  const x = new Float32Array(n);
  const y = new Float32Array(n);
  const vx = new Float32Array(n);
  const vy = new Float32Array(n);
  const spring = new Float32Array(n);
  const damp = new Float32Array(n);
  const delay = new Float32Array(n);
  const phase = new Float32Array(n);
  const freq = new Float32Array(n);
  const amp = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const s = seeds[i];
    hx[i] = s.x;
    hy[i] = s.y;
    const k = s.stray ? 2.5 + rand() * 2.5 : 13 + rand() * 11;
    spring[i] = k;
    damp[i] = 1.25 * Math.sqrt(k);
    delay[i] = 0.1 + s.y * 1.25 + rand() * 0.5;
    phase[i] = rand() * Math.PI * 2;
    freq[i] = 0.35 + rand() * 0.9;
    amp[i] = s.stray ? 5 + rand() * 7 : 0.45 + rand() * 0.55;
  }

  // ── 2. palettes ──────────────────────────────────────────────────────
  const level = (l: number) => 62 + l * 32;
  const warm = Array.from({ length: LEVELS }, (_, l) => {
    const c = level(l);
    return `rgb(${c},${Math.round(c * 0.985)},${Math.round(c * 0.94)})`;
  });
  const green = Array.from({ length: LEVELS }, (_, l) => {
    const c = level(l);
    return `rgb(${Math.round(c * 0.3)},${c},${Math.round(c * 0.5)})`;
  });
  const palNormal = [...warm, ...green];
  const palExcited = [...green.map((_, l) => {
    const c = level(l);
    return `rgb(${Math.round(c * 0.22)},${c},${Math.round(c * 0.45)})`;
  }), ...green];

  // ── 3. state ─────────────────────────────────────────────────────────
  let W = 1;
  let H = 1;
  let dpr = 1;
  let scale = 1;
  let excited = false;
  let visible = true;
  let started = false;
  let t0 = 0;
  let last = performance.now();
  let raf = 0;
  let scrollV = 0;
  let lastScrollY = scrollY;

  const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, lx: -9999, ly: -9999, lt: 0 };

  const resize = () => {
    const nw = wrap.clientWidth || 1;
    const nh = wrap.clientHeight || 1;
    const first = !started && x[0] === 0 && y[0] === 0;
    const k = nw / W;
    if (!first && W > 1) {
      for (let i = 0; i < n; i++) {
        x[i] *= k;
        y[i] *= k;
        vx[i] *= k;
        vy[i] *= k;
      }
    }
    W = nw;
    H = nh;
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    scale = Math.min(1.25, Math.max(0.8, W / 640));
    canvas.width = Math.round(W * 1.6 * dpr);
    canvas.height = Math.round(H * 1.6 * dpr);
    if (first) scatter();
    if (reduced) {
      settle();
      draw();
    }
  };

  function scatter() {
    for (let i = 0; i < n; i++) {
      const a = rand() * Math.PI * 2;
      const r = W * (0.35 + rand() * 0.55);
      x[i] = W * 0.5 + Math.cos(a) * r;
      y[i] = H * 0.5 + Math.sin(a) * r * 1.1;
      vx[i] = (rand() - 0.5) * 30;
      vy[i] = (rand() - 0.5) * 30;
    }
  }
  function settle() {
    for (let i = 0; i < n; i++) {
      x[i] = hx[i] * W;
      y[i] = hy[i] * H;
    }
  }

  // ── 4. draw ──────────────────────────────────────────────────────────
  function draw() {
    ctx!.setTransform(1, 0, 0, 1, 0, 0);
    ctx!.clearRect(0, 0, canvas.width, canvas.height);
    ctx!.setTransform(dpr, 0, 0, dpr, 0.3 * W * dpr, 0.3 * H * dpr);
    const pal = excited ? palExcited : palNormal;
    for (let b = 0; b < BUCKETS; b++) {
      const from = bucketStart[b];
      const to = bucketStart[b + 1];
      if (from === to) continue;
      const lvl = b % LEVELS;
      const sz = (0.95 + lvl * 0.15) * scale;
      ctx!.fillStyle = pal[b];
      for (let i = from; i < to; i++) ctx!.fillRect(x[i], y[i], sz, sz);
    }
  }

  // ── 5. physics + frame ───────────────────────────────────────────────
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    if (!visible) return;
    if (!started) {
      started = true;
      t0 = now + 350;
    }
    const t = (now - t0) / 1000;

    const rect = wrap.getBoundingClientRect();
    const mx = pointer.x - rect.left;
    const my = pointer.y - rect.top;
    pointer.vx *= Math.exp(-dt * 8);
    pointer.vy *= Math.exp(-dt * 8);

    const R = 0.13 * W;
    const R2 = R * R;
    const REP = 2600 * scale;
    const drag = 0.55;
    const sj = Math.min(360, scrollV * 6);
    scrollV *= Math.exp(-dt * 5);
    const near = mx > -R && mx < W + R && my > -R && my < H + R;

    for (let i = 0; i < n; i++) {
      let ax = 0;
      let ay = 0;
      if (near) {
        const dx = x[i] - mx;
        const dy = y[i] - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) + 0.001;
          const f = 1 - d / R;
          const f2 = f * f;
          const push = f2 * REP;
          ax += (dx / d) * push - (dy / d) * push * 0.25 + pointer.vx * f * drag;
          ay += (dy / d) * push + (dx / d) * push * 0.25 + pointer.vy * f * drag;
        }
      }
      if (sj > 4) {
        ax += (Math.random() - 0.5) * sj;
        ay += (Math.random() - 0.5) * sj;
      }
      const wake = t - delay[i];
      const k = wake <= 0 ? 0 : spring[i] * Math.min(1, wake / 0.5);
      const a = amp[i] * scale;
      const tx = hx[i] * W + Math.sin(t * freq[i] + phase[i]) * a;
      const ty = hy[i] * H + Math.cos(t * freq[i] * 1.13 + phase[i]) * a;
      ax += (tx - x[i]) * k - vx[i] * damp[i];
      ay += (ty - y[i]) * k - vy[i] * damp[i];
      vx[i] += ax * dt;
      vy[i] += ay * dt;
      x[i] += vx[i] * dt;
      y[i] += vy[i] * dt;
    }
    draw();
  }

  // ── 6. input ─────────────────────────────────────────────────────────
  const onMove = (e: PointerEvent) => {
    const now = performance.now();
    const dtm = Math.max(8, now - pointer.lt) / 1000;
    if (pointer.lx > -9000) {
      const ivx = Math.max(-3000, Math.min(3000, (e.clientX - pointer.lx) / dtm));
      const ivy = Math.max(-3000, Math.min(3000, (e.clientY - pointer.ly) / dtm));
      pointer.vx = pointer.vx * 0.6 + ivx * 0.4;
      pointer.vy = pointer.vy * 0.6 + ivy * 0.4;
    }
    pointer.x = pointer.lx = e.clientX;
    pointer.y = pointer.ly = e.clientY;
    pointer.lt = now;
  };
  const away = () => {
    pointer.x = pointer.y = pointer.lx = pointer.ly = -9999;
    pointer.vx = pointer.vy = 0;
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') away();
  };
  const onDown = (e: PointerEvent) => {
    if (reduced) return;
    const rect = wrap.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const R = 0.3 * W;
    for (let i = 0; i < n; i++) {
      const dx = x[i] - mx;
      const dy = y[i] - my;
      const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
      if (d < R) {
        const f = 1 - d / R;
        const p = f * f * 900 * scale + 60;
        vx[i] += (dx / d) * p + (Math.random() - 0.5) * 120;
        vy[i] += (dy / d) * p + (Math.random() - 0.5) * 120;
      }
    }
  };
  const onScroll = () => {
    scrollV = Math.min(200, scrollV + Math.abs(scrollY - lastScrollY) * 0.6);
    lastScrollY = scrollY;
  };
  const onExcite = (e: Event) => {
    excited = Boolean((e as CustomEvent<boolean>).detail);
    if (reduced) draw();
  };

  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  const io = new IntersectionObserver((es) => {
    visible = es[0].isIntersecting;
  });
  io.observe(wrap);

  resize();
  if (!reduced) {
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onDown, { passive: true });
    addEventListener('pointerup', onUp);
    addEventListener('pointercancel', onUp);
    document.documentElement.addEventListener('pointerleave', away);
    addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(frame);
  }
  addEventListener(PORTRAIT_EXCITE, onExcite);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    removeEventListener('pointermove', onMove);
    removeEventListener('pointerdown', onDown);
    removeEventListener('pointerup', onUp);
    removeEventListener('pointercancel', onUp);
    document.documentElement.removeEventListener('pointerleave', away);
    removeEventListener('scroll', onScroll);
    removeEventListener(PORTRAIT_EXCITE, onExcite);
  };
}
