/* Plyavi v3 · quantized city
   Photos are read as grids of square tiles. Nothing here is decorative data:
   tile colour comes from the photo, globe tiles from a land map. */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const DPR = () => Math.min(window.devicePixelRatio || 1, 2);
  const LAND_B64 = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//8AFb///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///+x/////76fAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gD/p////////AAAAAAAAAACxBwAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAA///uAf//////+AAAABrvwAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAeHznn/h////////4AAAABXsAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAEcIA5MfAI///////8AAAAAPFAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAABoCGc8X/AH///////4AAAAAAAAAAAAAB4AAAAB9+AAAAAAAAAAAAAAAAAAAAAD/wMzz8AAAP/////2AAAAAAAAAAAAD4AAAA////AAAB/oAAAAAAAAAAAAAACAwACAcAAAAP/////+AAAAAAAAAAAAMAAAAX///6AAAAAAAAAAAAAAAAAAAAP+Ac8+M/gAAD////+8AAAAAAAAAAAA4AAAH///+O+HAAHAAAAAAAAAAAAAAAf/+4/Y/94AAD////+wAAAAAAAAAAABwAHhH///////8AHwAAAAAwAAAAAAAAON/8E4//9AADf////gAAAAAAAAAAABwAPZ+///////4nv/gAAAAAAAH8gAAAAAP+A8f//8AA3///ogAAAAAABtgAAAAAfv/////////////8AAAAAB///+B/2H/+DnDxf8AAz////AAAAAAA//wAAAA8Pv//////////////9H8wAP////////QsDPzwD8AAf///wAAAAAAG///wIBe/3+/////////////////+AD////////+//fz4Y/wA7//4AAAAAAAD///+I////v//////////////////4EP///////////5gD/8A///gAAAAAAAf//5+P///8//////////////////7w/////////////qAD+QAP/wABr8AAAAf8f+D///////////////////////AwAf///////////zwx/AAP/wAAP8AAAB/4/+f//////////////////////4AMAf//////////+DBAbwAH/AAADAAAAN/j/////////////////////////+AAH///////////4AwgHQAD/AAAAAAAAf/H///////////////////////n/6AAP///////////wAA/AAAB+AAAAAAAB/+H//////////////////////jP+AAAH/9z////////gAA/wAAAMAAAAAACB//D7////////////////////+A/YAAAA/xAD///////gAA/wQAAAAAAAAAAB9/Ab///////////////////+ODgAAAAAB0AAX//////4AA/94AAAAAAAAAYA5+C///////////////////4AAHQAAAAABcAAP//////8AAf/+AAAAAAAAB8AA+i///////////////////wAAfgAAAAAMAAAC///////wAf/+AAAAAAAAAYAOeH///////////////////AAA/gAAAABQAAADf//////8Af//AAAAAAAAAcAPQH//////////////////8AAA/AAAAAEAAAAAP///////z///4AAAAAAADuAEDv//////////////////+AAA+AAAAAAAAAABP///////x///8AAAAAAAPHAf/////////////////////4AA8AAAAAAAAAAAn///////x///8AAAAAAAPPx//////////////////////6AA4AAAAAAAAAAAD///////////6AAAAAAAAPH//////////////////////6AAwAAAAAAAAAAAC///////////kAAAAAAAAQP//////////////////////zAAAAAAAAAAAAAABv////////+MMAAAAAAAAC///////////////////////7AAAAAAAAAAAAAAAL////////7wPgAAAAAAAf///////////////////////yAAAAAAAAAAAAAAAP/////////gCgAAAAAAAD///////////////////////iAAAAAAAAAAAAAAAP/////////pAAAAAAAAAD/////vP////////////////BAAAAAAAAAAAAAAAP/////////+AAAAAAAAAB//v//GP///////////////+AAAAAAAAAAAAAAAAP////////8wAAAAAAAAAB//P/+EP///////////////8CAAAAAAAAAAAAAAAP////////wgAAAAAAAADj/jz/+AD///////////////4HgAAAAAAAAAAAAAAP////////gAAAAAAAAAH/4Fw/4AA//////////////+ACAAAAAAAAAAAAAAAP////////gAAAAAAAAAH/wAcP8PA//////////////8AAAAAAAAAAAAAAAAAP///////8AAAAAAAAAAH/gMHfV///////////////v4AMAAAAAAAAAAAAAAAP///////8AAAAAAAAAAH/IMCOH//////////////+ZwAMAAAAAAAAAAAAAAAH///////oAAAAAAAQAAH/AACGP//////////////8BwAMAAAAAAAAAAAAAAAH///////wAAAAAAAAAAH+AAYDH//////////////+g4AYAAAAAAAAAAAAAAAD///////wAAAAAAAAAAAgf+AABs//////////////g4D4AAAAAAAAAAAAAAAB///////wAAAAAAAAAAAh/+AAAA//////////////A4fwAAAAAAAAAAAAAAAB///////gAAAAAAAAAAB//8AAAA//////////////Ah2AAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAD//+AAAB//////////////gjwAAAAAAAAAAAAAAAAAH/////4AAAAAAAAAAQH///4GAB//////////////gBAAAAAAAAAAAAAAAAAAG/////4AAAAAAAAAAAP///8PwD//////////////gCAAAAAAAAAAAAAAAAAACf////4AAAAAAAAAAAP////v////////////////gAAAAAAAAAAAAAAAAAAABv//xAYAAAAAAAAAAAP//////3//H///////////gAAAAAAAAAAAAAAAAAAAAv//AAYAAAAAAAAAAAf/////////H///////////wAAAAAAAAAAAAAAAAAAAB3/+AAcAAAAAAAAAAB///////8//h///////////gAAAAAAAAAAAAAAAAAAAAZ/+AAMAAAAAAAAAAD///////8//wH//////////AAAAAAAAAAAAAAAAAAAAAJ/+AAEAAAAAAAAAAH///////+f/wB/f////////AAAAAAAAAAAAAAAAAAAAAI/8AAAAAAAAAAAAAH///////+f/44Af///////8QAAAAAAAAAAAAAAAAAAAACf8AAAAAAAAAAAAAP///////+H//+AP///////4gAAAAAAAAAAAAAAAAAAAAAP8AAvAAAAAAAAAAP////////H///AD///////ggAAAAAAAAAAAAAAAAAAAAAH8AQBggAAAAAAAAf////////n//+ADf/4P//YAAAAAAAAAAAAAAAAAAAAAAAH+A4AYAAAAAAAAAP////////j//+AAf/4H/+IAAAAAAAAAAAAAAAgAAAAAAAH/B4ABwAAAAAAAAP////////h//8AAf/gD/8YAAAAAAAAAAAAAAAAAAAAAAAD/lwAD8AAAAAAAAP////////x//4AAf/AD/8QAAAAAAAAAAAAAAAAAAAAAAAAf/wAAAAAAAAAAAP////////4//gAAf+AB/+AAwAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAP////////4f+AAAf8AD//AAwAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAf////////8/8AAAPwAAP/gAgAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAf////////+fgAAAPwAAP/gAwAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAf/////////eAAAAHwAAP/gAsAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAf/////////gBAAAHwAAM/gAKAAAAAAAAAAAAAAAAAAAAAAAADABIAAAAAAAAH/////////gIAAADwAAEfgALAAAAAAAAAAAAAAAAAAAAAAAADgPfIAAAAAAAH/////////34AAADwAAIPABIAAAAAAAAAAAAAAAAAAAAAAAAAyPf+AAAAAAAD//////////4AAADoAAIEACBAAAAAAAAAAAAAAAAAAAAAAAAA8///AAAAAAAB//////////wAAABIAAMAAEHAAAAAAAAAAAAAAAAAAAAAAAAAE///gAAAAAAB//////////wAAAAMAAEAAADgIAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAf/////////gAAAAMAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAP/B///////gAAAAAABDgAeAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAACAA3//////AAAAAAAAxgA+AAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAAAD/////+AAAAAAAAZgB8BAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAAAAAAAAD/////8AAAAAAAAMwH8AIAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAD/////wAAAAAAAAHQf8AIAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAH/////gAAAAAAAAHgf8cIAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAH/////AAAAAAAAAD4f8ASgAAAAAAAAAAAAAAAAAAAAAAAH////+4AAAAAAAAH/////AAAAAAAAABwP50QwAAAAAAAAAAAAAAAAAAAAAAAH/////+AAAAAAAAD////+AAAAAAAAAB8P5wAL4AgAAAAAAAAAAAAAAAAAAAAD//////4AAAAAAAB////8AAAAAAAAAA8AxQif/AAAAAAAAAAAAAAAAAAAAAAH//////8AAAAAAAA////4AAAAAAAAAAcAAQAD/gAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////4AAAAAAAAAAMABAAI/ywAAAAAAAAAAAAAAAAAAAAD///////gAAAAAAA////4AAAAAAAAAADgAAAIf8BAAAAAAAAAAAAAAAAAAAAD///////gAAAAAAAf///4AAAAAAAAAAB+AABA/4AAAAAAAAAAAAAAAAAAAAAB///////gAAAAAAAf///4AAAAAAAAAAAAfsgAOMAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAf///8AAAAAAAAAAAABCAAAGgAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAP///+AAAAAAAAAAAAAAAAAAgBAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAP///8AAAAAAAAAAAAAACgCAEAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAf///8AQAAAAAAAAAAAAB+CAAAAAAAQAAAAAAAAAAAAAAAP/////4AAAAAAAAf///+AQAAAAAAAAAAAAD8DAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAA////+AwAAAAAAAAAAAA38DgAAAAAAAAAAAAAAAAAAAAAAH/////4AAAAAAAA////+BwAAAAAAAAAAAD/8HgAAAAAAAAAAAAAAAAAAAAAAB/////4AAAAAAAA////8PwAAAAAAAAAAAH//XgAABABAAAAAgAAAAAAAAAAAAf////4AAAAAAAA////wPgAAAAAAAAAAAP//3wAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAA////gPgAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgAAAAAAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgEAAAAAAAAAD////+AAIAAAAAAAAAIAAAAAAAAAAP////gAAAAAAAAP//+AfAAAAAAAAAAAf////+AAEAAAAAAAAAAAAAAAAAAAAP////AAAAAAAAAP///AfAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAP//+APAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAf///gAAAAAAAAAH//+AOAAAAAAAAAAB//////wAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAH//4AEAAAAAAAAAAA//////4AAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAH//4AAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAD//wAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAA//AAAAAAAAAAAAAAP/////4AAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAA/+AAAAAAAAAAAAAAP/AP//wAAAAAAAAAAAAAAAAAAAAAA//vgAAAAAAAAAAA/4AAAAAAAAAAAAAAP8AG//gAAAAAAAAAAAAAAAAAAAAAA//3AAAAAAAAAAAAQAAAAAAAAAAAAAAAOAAF//gAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAABAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAgAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAQAAAAAAAAAAAAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABYAAAAcAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAADQAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAHAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAOAAAAAAAAAAAAAAAAAAF/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAP4AAAAAAL+HgBj/AAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAADf/gAAB//////////AAAAAAAAAAAAAAAAAAAAAAAABoAAAAAAAAAAAAAAAAB////8A////////////mAAAAAAAAAAAAAAAAAAAAAB38AAAAAAAAAAAAAAAGD////4D/////////////4AAAAAAAAAAAAAAAAAAAAAb+AAAAAAAAAAAM/gB//////4//////////////+gAAAAAAAAAAAAAAAAAAAD/8AAAAAAAA7+///////////5////////////////4AAAAAAAAAAAAAAHQABh5+AAAAAAAA//////////////////////////////gAAAAAAAAABgAAAP/+Gl/8AAAAAAAf/////////////////////////////+AAAAAAAAAAiARsAv/////+AAAAAAA//////////////////////////////sAAAAAAAAX////////////wAAAAAAF//////////////////////////////gAAAAAAAX///////////PwAAAAAAf///////////////////////////////gAAAAAD+P///////////8AAAAAAP////////////////////////////////zgAAAAAP///////////fgCAAD8A/////////////////////////////////+AAAAD4B///////////7wwAAD+AB///////////////////////////////+AAAAAAAA////////////wAAA/wAH///////////////////////////////+AAAAAAAP//////////////AAAA/////////////////////////////////+AAAAAAAH//////////////4D/n//////////////////////////////////8AAAAAH//////////////////////////////////////////////////////8A/wAP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////';

  /* ---------- helpers ---------- */
  const cache = new Map();
  function loadImg(src) {
    if (!cache.has(src)) {
      cache.set(src, new Promise((res, rej) => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => res(im);
        im.onerror = rej;
        im.src = src;
      }));
    }
    return cache.get(src);
  }
  function sample(img, cols, rows, fx, fy) {
    const c = document.createElement('canvas');
    c.width = cols; c.height = rows;
    const x = c.getContext('2d', { willReadFrequently: true });
    const ir = img.naturalWidth / img.naturalHeight, tr = cols / rows;
    let sw, sh;
    if (ir > tr) { sh = img.naturalHeight; sw = sh * tr; } else { sw = img.naturalWidth; sh = sw / tr; }
    const sx = (img.naturalWidth - sw) * (fx == null ? 0.5 : fx);
    const sy = (img.naturalHeight - sh) * (fy == null ? 0.5 : fy);
    x.imageSmoothingQuality = 'high';
    x.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    const d = x.getImageData(0, 0, cols, rows).data;
    const lum = new Float32Array(cols * rows);
    for (let i = 0; i < lum.length; i++) lum[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
    const sorted = Array.from(lum).sort((a, b) => a - b);
    const lo = sorted[Math.floor(sorted.length * 0.02)], hi = sorted[Math.floor(sorted.length * 0.98)];
    for (let i = 0; i < lum.length; i++) lum[i] = Math.min(1, Math.max(0, (lum[i] - lo) / ((hi - lo) || 1)));
    return { cols, rows, lum, rgb: d };
  }
  const THERMAL = [[0, [22, 10, 60]], [0.22, [52, 40, 190]], [0.42, [120, 70, 240]], [0.58, [205, 60, 220]], [0.72, [250, 90, 170]], [0.86, [255, 160, 150]], [1, [255, 232, 214]]];
  function ramp(stops, t) {
    t = Math.min(1, Math.max(0, t));
    for (let i = 1; i < stops.length; i++) {
      if (t <= stops[i][0]) {
        const [a, ca] = stops[i - 1], [b, cb] = stops[i], u = (t - a) / (b - a);
        return 'rgb(' + Math.round(ca[0] + (cb[0] - ca[0]) * u) + ',' + Math.round(ca[1] + (cb[1] - ca[1]) * u) + ',' + Math.round(ca[2] + (cb[2] - ca[2]) * u) + ')';
      }
    }
    return 'rgb(255,232,214)';
  }
  function fitCanvas(cv) {
    const r = cv.getBoundingClientRect();
    const d = DPR();
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (cv.width !== w * d || cv.height !== h * d) { cv.width = w * d; cv.height = h * d; }
    const ctx = cv.getContext('2d');
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return { ctx, w, h };
  }
  function whenVisible(el, on, off) {
    if (!('IntersectionObserver' in window)) { on(); return; }
    new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? on() : off && off())), { rootMargin: '120px' }).observe(el);
  }
  function loop(step) {
    let raf = 0, running = false;
    const tick = (t) => { if (!running) return; step(t); raf = requestAnimationFrame(tick); };
    return {
      start() { if (!running) { running = true; raf = requestAnimationFrame(tick); } },
      stop() { running = false; cancelAnimationFrame(raf); }
    };
  }
  const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  function onResize(fn) {
    let t = 0;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fn, 120); });
  }

  /* ---------- 1. Thermal mosaic (hero + Day 0) ---------- */
  function thermal(cv, opt) {
    let grid = null, size = 0, born = 0, delays = null, ptr = null, w = 0, h = 0, ctx = null;
    const build = async () => {
      const img = await loadImg(cv.dataset.src);
      ({ ctx, w, h } = fitCanvas(cv));
      size = w < 640 ? 15 : w < 1100 ? 20 : 24;
      const cols = Math.ceil(w / size), rows = Math.ceil(h / size);
      grid = sample(img, cols, rows, opt.fx, opt.fy);
      delays = new Float32Array(cols * rows).map(() => Math.random());
      born = performance.now();
      draw(born);
    };
    const draw = (t) => {
      if (!grid) return;
      ctx.clearRect(0, 0, w, h);
      const { cols, rows, lum, rgb } = grid;
      const age = reduce ? 1e9 : (t - born) / 1000;
      const gap = size > 18 ? 2 : 1.5;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          let s = opt.mask(i + 0.5, j + 0.5, cols, rows);
          if (s <= 0.04) continue;
          const appear = ease((age - delays[k] * 0.9) / 0.5);
          if (appear <= 0) continue;
          let v = lum[k];
          if (!reduce) v += Math.sin(t / 1400 + i * 0.35 + j * 0.22) * 0.035;
          let lens = 0;
          if (ptr) {
            const dx = (i + 0.5) * size - ptr.x, dy = (j + 0.5) * size - ptr.y;
            lens = Math.max(0, 1 - Math.hypot(dx, dy) / (size * 4.5));
          }
          const tile = (size - gap) * s * appear * (1 + lens * 0.12);
          const x = i * size + (size - tile) / 2, y = j * size + (size - tile) / 2;
          ctx.fillStyle = lens > 0.15 ? 'rgb(' + rgb[k * 4] + ',' + rgb[k * 4 + 1] + ',' + rgb[k * 4 + 2] + ')' : ramp(THERMAL, v);
          ctx.globalAlpha = opt.alpha || 1;
          ctx.fillRect(x, y, tile, tile);
        }
      }
      ctx.globalAlpha = 1;
    };
    const lp = loop(draw);
    const host = opt.pointerHost || cv;
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      host.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); ptr = { x: e.clientX - r.left, y: e.clientY - r.top }; });
      host.addEventListener('pointerleave', () => { ptr = null; });
    }
    build().then(() => whenVisible(cv, () => (reduce ? draw(performance.now()) : lp.start()), () => lp.stop())).catch(() => {});
    onResize(build);
  }

  const heroCv = $('#heroMosaic');
  if (heroCv) {
    thermal(heroCv, {
      fx: 0.42, fy: 0.3,
      pointerHost: $('.hero'),
      mask(i, j, cols, rows) {
        const narrow = cols < 40;
        const cx = cols * (narrow ? 0.5 : 0.66), cy = rows * (narrow ? 0.3 : 0.47);
        const R = narrow ? Math.min(cols * 0.7, rows * 0.27) : rows * 0.4;
        const d = Math.hypot(i - cx, j - cy) / R;
        const top = Math.min(1, Math.max(0, (j - 3.2) / 2));
        const bottom = narrow ? Math.min(1, Math.max(0, (rows * 0.5 - j) / (rows * 0.07))) : 1;
        return (d < 0.8 ? 1 : Math.max(0, 1 - (d - 0.8) * 2.4)) * top * bottom;
      }
    });
  }
  const finCv = $('#finaleMosaic');
  if (finCv) {
    thermal(finCv, {
      fx: 0.5, fy: 0.45, alpha: 0.9,
      mask(i, j, cols, rows) {
        const x = i / cols, y = j / rows;
        if (cols < 40) return Math.max(0, Math.min(1, (y - 0.66) * 6));
        const edge = Math.min(1, (x - 0.42) * 3.4);
        return Math.max(0, Math.min(1, edge)) * Math.min(1, (1 - Math.abs(y - 0.5) * 1.3) * 2);
      }
    });
  }

  /* ---------- 2. Cobalt skyline (the week) ---------- */
  const sky = $('#skyline');
  if (sky) {
    let grid = null, size = 0, born = 0, w = 0, h = 0, ctx = null;
    const build = async () => {
      const img = await loadImg(sky.dataset.src);
      ({ ctx, w, h } = fitCanvas(sky));
      size = w < 640 ? 14 : 22;
      grid = sample(img, Math.ceil(w / size), Math.ceil(h / size), 0.5, 0.55);
      draw(performance.now());
    };
    const draw = (t) => {
      if (!grid) return;
      ctx.clearRect(0, 0, w, h);
      const { cols, rows, lum } = grid;
      const age = reduce || !born ? (born ? 1e9 : 0) : (t - born) / 1000;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const dark = 1 - lum[j * cols + i];
          if (dark < 0.38) continue;
          const rise = born ? ease((age - (rows - j) * 0.035 - (i % 7) * 0.01) / 0.45) : 0;
          if (rise <= 0) continue;
          const tt = Math.pow(Math.min(1, (dark - 0.38) / 0.5), 0.85);
          const s = (tt > 0.18 ? size - 2 : (size - 2) * 0.5) * rise;
          ctx.fillStyle = 'rgb(' + Math.round(255 - 204 * (0.14 + 0.86 * tt)) + ',' + Math.round(255 - 184 * (0.14 + 0.86 * tt)) + ',' + Math.round(255 - 38 * (0.14 + 0.86 * tt)) + ')';
          ctx.fillRect(i * size + (size - s) / 2, j * size + (size - s) / 2, s, s);
        }
      }
    };
    const lp = loop((t) => { draw(t); if ((t - born) / 1000 > 2.2) lp.stop(); });
    build().then(() => whenVisible(sky, () => { if (!born) { born = performance.now(); reduce ? draw(born) : lp.start(); } })).catch(() => {});
    onResize(build);
  }

  /* ---------- 3. Day photo resolves from cobalt tiles ---------- */
  const dayPanel = $('#dayPanel');
  if (dayPanel) {
    const resolve = async () => {
      const fig = $('.dayview__img', dayPanel);
      if (!fig || fig.querySelector('canvas')) return;
      const media = fig.querySelector('img, video');
      const src = media.tagName === 'VIDEO' ? media.getAttribute('poster') : (media.currentSrc || media.src);
      const cv = document.createElement('canvas');
      cv.className = 'dayview__tiles';
      cv.setAttribute('aria-hidden', 'true');
      fig.appendChild(cv);
      if (reduce) { cv.remove(); return; }
      let img;
      try { img = await loadImg(src); } catch (e) { cv.remove(); return; }
      const { ctx, w, h } = fitCanvas(cv);
      const size = w < 500 ? 16 : 22;
      const g = sample(img, Math.ceil(w / size), Math.ceil(h / size));
      const t0 = performance.now();
      const lp = loop((t) => {
        const p = (t - t0) / 1000;
        ctx.clearRect(0, 0, w, h);
        let alive = false;
        for (let j = 0; j < g.rows; j++) {
          for (let i = 0; i < g.cols; i++) {
            const k = ease((p - 0.15 - (i / g.cols) * 0.55 - ((i * 7 + j * 13) % 5) * 0.03) / 0.35);
            if (k >= 1) continue;
            alive = true;
            const v = g.lum[j * g.cols + i];
            const s = (size - 1.5) * (1 - k);
            ctx.fillStyle = 'rgb(' + Math.round(51 + 180 * v) + ',' + Math.round(71 + 160 * v) + ',' + Math.round(217 + 30 * v) + ')';
            ctx.fillRect(i * size + (size - s) / 2, j * size + (size - s) / 2, s, s);
          }
        }
        if (!alive) { lp.stop(); cv.remove(); }
      });
      lp.start();
    };
    new MutationObserver(resolve).observe(dayPanel, { childList: true });
  }

  /* ---------- 4. Scan line (problems) ---------- */
  const scan = $('#scan');
  if (scan) {
    const cv = $('#scanCanvas'), line = $('#scanLine'), range = $('#scanRange');
    let img = null, grid = null, pos = 0.5, auto = !reduce, w = 0, h = 0, ctx = null, size = 20, t0 = performance.now();
    const draw = () => {
      if (!img) return;
      ctx.clearRect(0, 0, w, h);
      const ir = img.naturalWidth / img.naturalHeight, tr = w / h;
      let sw, sh;
      if (ir > tr) { sh = img.naturalHeight; sw = sh * tr; } else { sw = img.naturalWidth; sh = sw / tr; }
      const sx = (img.naturalWidth - sw) / 2, sy = (img.naturalHeight - sh) / 2;
      const cut = Math.round(pos * w);
      ctx.drawImage(img, sx, sy, sw * (cut / w), sh, 0, 0, cut, h);
      const { cols, rows, rgb } = grid;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * size;
          if (x + size <= cut) continue;
          const k = (j * cols + i) * 4;
          const near = Math.max(0, 1 - (x - cut) / (size * 3));
          const s = (size - 2) * (1 - near * 0.45);
          ctx.fillStyle = 'rgb(' + rgb[k] + ',' + rgb[k + 1] + ',' + rgb[k + 2] + ')';
          ctx.fillRect(Math.max(cut, x + (size - s) / 2), j * size + (size - s) / 2, s - Math.max(0, cut - (x + (size - s) / 2)), s);
        }
      }
      line.style.left = (pos * 100) + '%';
      range.value = String(Math.round(pos * 100));
    };
    const layout = () => {
      if (!img) return;
      ({ ctx, w, h } = fitCanvas(cv));
      size = w < 500 ? 14 : 20;
      grid = sample(img, Math.ceil(w / size), Math.ceil(h / size));
      draw();
    };
    const setPhoto = async (name) => {
      try { img = await loadImg('assets/photos/' + name + '-1200.jpg'); } catch (e) { return; }
      layout();
    };
    const lp = loop((t) => { if (!auto) return lp.stop(); pos = 0.5 + Math.sin((t - t0) / 2600) * 0.24; draw(); });
    const stopAuto = () => { auto = false; lp.stop(); };
    let drag = false;
    const fromEvent = (e) => { const r = cv.getBoundingClientRect(); pos = Math.min(0.98, Math.max(0.02, (e.clientX - r.left) / r.width)); draw(); };
    scan.addEventListener('pointerdown', (e) => { drag = true; stopAuto(); scan.setPointerCapture(e.pointerId); fromEvent(e); });
    scan.addEventListener('pointermove', (e) => { if (drag) fromEvent(e); });
    scan.addEventListener('pointerup', () => { drag = false; });
    range.addEventListener('input', () => { stopAuto(); pos = Number(range.value) / 100; draw(); });
    whenVisible(scan, () => { if (auto) lp.start(); }, () => lp.stop());
    onResize(layout);

    const grid2 = $('#tracksGrid');
    const activate = (card) => {
      if (!card || card.classList.contains('is-active')) return;
      $$('.track', grid2).forEach((c) => c.classList.toggle('is-active', c === card));
      setPhoto(card.dataset.photo);
    };
    const first = () => activate($$('.track', grid2).find((c) => !c.hidden));
    grid2.addEventListener('mouseover', (e) => activate(e.target.closest('.track')));
    grid2.addEventListener('focusin', (e) => activate(e.target.closest('.track')));
    grid2.addEventListener('click', (e) => { if (!e.target.closest('button')) activate(e.target.closest('.track')); });
    $('#trackFilter').addEventListener('click', () => setTimeout(() => {
      const cur = $('.track.is-active', grid2);
      if (!cur || cur.hidden) { if (cur) cur.classList.remove('is-active'); first(); }
    }));
    first();
  }

  /* ---------- 5. Role thumbnails ---------- */
  $$('.q-thumb').forEach((cv) => {
    whenVisible(cv, async () => {
      if (cv.dataset.done) return;
      cv.dataset.done = '1';
      let img;
      try { img = await loadImg(cv.dataset.src); } catch (e) { return; }
      const { ctx, w, h } = fitCanvas(cv);
      const size = 16;
      const g = sample(img, Math.ceil(w / size), Math.ceil(h / size));
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
      for (let j = 0; j < g.rows; j++) for (let i = 0; i < g.cols; i++) {
        const k = (j * g.cols + i) * 4;
        ctx.fillStyle = 'rgb(' + g.rgb[k] + ',' + g.rgb[k + 1] + ',' + g.rgb[k + 2] + ')';
        ctx.fillRect(i * size + 1, j * size + 1, size - 2, size - 2);
      }
    });
  });

  /* ---------- 6. Tile globe (cities) ---------- */
  const globeCv = $('#globe');
  if (globeCv) {
    const bin = atob(LAND_B64);
    const land = new Uint8Array(360 * 180);
    for (let i = 0; i < land.length; i++) land[i] = (bin.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1;
    const isLand = (lat, lon) => {
      const r = Math.min(179, Math.max(0, Math.floor(90 - lat)));
      const c = ((Math.floor(lon + 180) % 360) + 360) % 360;
      return land[r * 360 + c];
    };
    const CITIES = [
      ['San Francisco', 37.77, -122.42, 'ethglobal'], ['Bogotá', 4.71, -74.07, 'regional'], ['Buenos Aires', -34.6, -58.38, 'ethglobal regional'],
      ['Cannes', 43.55, 7.02, 'ethcc'], ['Brussels', 50.85, 4.35, 'ethglobal ethcc'], ['Berlin', 52.52, 13.4, 'ethcc'],
      ['Nairobi', -1.29, 36.82, 'regional'], ['Bengaluru', 12.97, 77.59, 'regional'], ['Bangkok', 13.75, 100.5, 'ethglobal'], ['Taipei', 25.03, 121.56, 'ethglobal']
    ];
    let filter = 'all', lon0 = 40, lat0 = 14, w = 0, h = 0, ctx = null, N = 40, dragging = null, last = performance.now();
    const R2D = 180 / Math.PI, D2R = Math.PI / 180;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const size = w / N, R = N / 2 - 1.3, p0 = lat0 * D2R, sp0 = Math.sin(p0), cp0 = Math.cos(p0);
      const cityTiles = new Map();
      CITIES.forEach((c) => {
        const p = c[1] * D2R, l = (c[2] - lon0) * D2R;
        const cosc = sp0 * Math.sin(p) + cp0 * Math.cos(p) * Math.cos(l);
        if (cosc < 0.05) return;
        const x = Math.cos(p) * Math.sin(l), y = cp0 * Math.sin(p) - sp0 * Math.cos(p) * Math.cos(l);
        const on = filter === 'all' || filter === 'devcon' || c[3].split(' ').includes(filter);
        cityTiles.set(Math.floor(-y * R + N / 2) * N + Math.floor(x * R + N / 2), { name: c[0], on, x, y });
      });
      for (let j = 0; j < N; j++) {
        for (let i = 0; i < N; i++) {
          const cx = (i + 0.5 - N / 2) / R, cy = -(j + 0.5 - N / 2) / R;
          const d = Math.hypot(cx, cy);
          const px = i * size + 1, py = j * size + 1, s = size - 2;
          if (d >= 1 && d < 1 + 1.25 / R) { ctx.fillStyle = '#8a72f4'; ctx.fillRect(px, py, s, s); continue; }
          if (d >= 1) continue;
          const city = cityTiles.get(j * N + i);
          if (city) { ctx.fillStyle = city.on ? '#ff6b2c' : '#ffc8ae'; ctx.fillRect(px, py, s, s); continue; }
          let hit = 0;
          for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
            const qx = cx + (a - 0.5) / (2 * R), qy = cy + (b - 0.5) / (2 * R), rho = Math.hypot(qx, qy);
            if (rho >= 1) continue;
            const c = Math.asin(rho), sc = Math.sin(c), cc = Math.cos(c);
            const lat = Math.asin(cc * sp0 + (rho ? qy * sc * cp0 / rho : 0)) * R2D;
            const lon = lon0 + Math.atan2(qx * sc, rho * cc * cp0 - qy * sc * sp0) * R2D;
            hit += isLand(lat, lon);
          }
          if (!hit) continue;
          const shade = 0.55 + 0.45 * Math.sqrt(Math.max(0, 1 - d * d));
          ctx.fillStyle = hit >= 3 ? 'rgba(107,78,240,' + shade.toFixed(2) + ')' : 'rgba(107,78,240,' + (0.32 * shade).toFixed(2) + ')';
          ctx.fillRect(px, py, s, s);
        }
      }
      ctx.font = '500 ' + (w < 420 ? 10 : 11) + 'px "Geist Mono", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      cityTiles.forEach((c, key) => {
        if (!c.on) return;
        const i = key % N, j = Math.floor(key / N);
        const tx = i * size + size + 6, ty = j * size + size / 2;
        const label = c.name.toUpperCase();
        const tw = ctx.measureText(label).width;
        const left = tx + tw > w - 4;
        ctx.fillStyle = 'rgba(255,255,255,0.86)';
        ctx.fillRect(left ? i * size - tw - 10 : tx - 3, ty - 8, tw + 6, 16);
        ctx.fillStyle = '#0b0b0c';
        ctx.fillText(label, left ? i * size - tw - 7 : tx, ty + 0.5);
      });
    };
    const layout = () => { ({ ctx, w, h } = fitCanvas(globeCv)); N = w < 420 ? 30 : 40; draw(); };
    const lp = loop((t) => { const dt = Math.min(64, t - last); last = t; if (!dragging) { lon0 += dt * 0.004; draw(); } });
    globeCv.addEventListener('pointerdown', (e) => { dragging = { x: e.clientX, lon: lon0 }; globeCv.setPointerCapture(e.pointerId); });
    globeCv.addEventListener('pointermove', (e) => { if (!dragging) return; lon0 = dragging.lon - (e.clientX - dragging.x) * 0.35; draw(); });
    const end = () => { dragging = null; last = performance.now(); };
    globeCv.addEventListener('pointerup', end);
    globeCv.addEventListener('pointercancel', end);
    $('#circuitFilter').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      filter = chip.dataset.filter;
      draw();
    });
    layout();
    if (document.fonts) document.fonts.ready.then(draw);
    if (!reduce) whenVisible(globeCv, () => { last = performance.now(); lp.start(); }, () => lp.stop());
    onResize(layout);
  }

  /* ---------- 7. Footer wordmark in tiles ---------- */
  const word = $('#footerWord');
  if (word) {
    const render = () => {
      const { ctx, w, h } = fitCanvas(word);
      const size = w < 640 ? 7 : 10;
      const cols = Math.floor(w / size), rows = Math.floor(h / size);
      const off = document.createElement('canvas');
      off.width = cols; off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true });
      o.fillStyle = '#fff';
      o.textBaseline = 'alphabetic';
      o.font = '700 100px Geist, sans-serif';
      const fs = Math.min(rows * 0.92, 100 * (cols * 0.99) / o.measureText('Plyavi').width);
      o.font = '700 ' + fs + 'px Geist, sans-serif';
      o.fillText('Plyavi', 0, fs * 0.8);
      const d = o.getImageData(0, 0, cols, rows).data;
      ctx.clearRect(0, 0, w, h);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const a = d[(j * cols + i) * 4 + 3] / 255;
        if (a < 0.25) continue;
        ctx.fillStyle = a > 0.75 ? '#ff6b2c' : 'rgba(255,107,44,0.45)';
        ctx.fillRect(i * size + 1, j * size + 1, size - 2, size - 2);
      }
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(render);
    onResize(render);
  }
})();
