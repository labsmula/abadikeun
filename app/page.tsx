"use client";

import { useEffect } from "react";
import { Sun, SunMoon, FlipHorizontal2 } from "lucide-react";

const scriptContent = String.raw`
(() => {
  window.__pb_loaded = true;

  const SESSION_TIMEOUT = Infinity;
  const BETWEEN_SHOTS_DELAY = 5;
  const FILTERS = {
    normal: { name: 'Normal', css: 'none' },
    bw: { name: 'B&W', css: 'grayscale(1) contrast(1.1)' },
    warm: { name: 'Warm', css: 'sepia(0.35) saturate(1.4) brightness(1.05)' },
    cool: { name: 'Cool', css: 'saturate(0.85) hue-rotate(18deg)' },
    fade: { name: 'Fade', css: 'brightness(1.08) saturate(0.7) contrast(0.92)' },
    pop: { name: 'Pop', css: 'contrast(1.2) saturate(1.7) brightness(1.03)' }
  };
  const STICKERS = ['⭐','🔥','❤️','😎','🎉','✨','💥','💫','🌈','🦋','👑','🎯'];
  let DYNAMIC_STICKERS = [];
  const FONTS = [
    { id: 'sans', label: 'Soft Sans', value: '"Nunito", "Avenir Next", "Trebuchet MS", sans-serif' },
    { id: 'serif', label: 'Sweet Serif', value: '"DM Serif Display", Georgia, serif' },
    { id: 'mono', label: 'Mono', value: '"Courier New", monospace' },
    { id: 'script', label: 'Cute Script', value: '"Pacifico", "Caveat", cursive' }
  ];
  const FOOTER_QUOTES = [
    'from AI to Dayah — you are my favorite daylight ✷',
    'from AI to Dayah — every little sky feels softer with you',
    'from AI to Dayah — love looks gentle on us',
    'from AI to Dayah — you make ordinary moments glow',
    'from AI to Dayah — kept in light, held in love'
  ];
  const TEMPLATE_PRESETS = [
    {
      id: 'goodnight-blue',
      name: 'Goodnight Blue',
      source: 'built-in',
      layout: 'single',
      bg: '#8d78ff',
      accent: '#5fe4d8',
      text: '#fff7ff',
      stripBg: '#ffd9ef',
      border: '#fff7ff',
      slotStyle: 'bevel',
      slots: [
        { x: 0.14, y: 0.22, w: 0.72, h: 0.14 },
        { x: 0.14, y: 0.41, w: 0.72, h: 0.14 },
        { x: 0.14, y: 0.60, w: 0.72, h: 0.14 }
      ],
      textBlocks: [
        { id: 'headline-top', kind: 'template', text: 'Selamat', x: 0.5, y: 0.095, size: 0.038, color: '#ffffff', font: 'sans', align: 'center', weight: '900' },
        { id: 'headline-main', kind: 'template', text: 'Goodnight', x: 0.5, y: 0.155, size: 0.074, color: '#ffffff', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-name', kind: 'template', text: 'Senin', x: 0.5, y: 0.84, size: 0.04, color: '#ffffff', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-date', kind: 'template', text: '17 Mei 2026', x: 0.5, y: 0.89, size: 0.027, color: '#ffffff', font: 'sans', align: 'center', weight: '700' }
      ],
      decor: 'sparkle'
    },
    {
      id: 'minimal-white',
      name: 'Minimal White',
      source: 'built-in',
      layout: 'single',
      bg: '#fff3fb',
      accent: '#5fe4d8',
      text: '#3b295a',
      stripBg: '#ffffff',
      border: '#ff88c2',
      slotStyle: 'clean',
      slots: [
        { x: 0.12, y: 0.19, w: 0.76, h: 0.17 },
        { x: 0.12, y: 0.40, w: 0.76, h: 0.17 },
        { x: 0.12, y: 0.61, w: 0.76, h: 0.17 }
      ],
      textBlocks: [
        { id: 'headline-top', kind: 'template', text: 'PHOTO', x: 0.5, y: 0.08, size: 0.042, color: '#111111', font: 'sans', align: 'center', weight: '900' },
        { id: 'headline-main', kind: 'template', text: 'Booth', x: 0.5, y: 0.13, size: 0.07, color: '#111111', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-name', kind: 'template', text: 'Mula Labs', x: 0.5, y: 0.85, size: 0.035, color: '#111111', font: 'serif', align: 'center', weight: '700' },
        { id: 'footer-date', kind: 'template', text: 'Today', x: 0.5, y: 0.89, size: 0.026, color: '#111111', font: 'sans', align: 'center', weight: '700' }
      ],
      decor: 'none'
    },
    {
      id: 'cute-pop',
      name: 'Cute Pop',
      source: 'built-in',
      layout: 'single',
      bg: '#ffd8ec',
      accent: '#8a7dff',
      text: '#211425',
      stripBg: '#ffe8f5',
      border: '#211425',
      slotStyle: 'bubble',
      slots: [
        { x: 0.13, y: 0.22, w: 0.74, h: 0.14 },
        { x: 0.13, y: 0.41, w: 0.74, h: 0.14 },
        { x: 0.13, y: 0.60, w: 0.74, h: 0.14 }
      ],
      textBlocks: [
        { id: 'headline-top', kind: 'template', text: 'CUTIE', x: 0.5, y: 0.09, size: 0.04, color: '#211425', font: 'sans', align: 'center', weight: '900' },
        { id: 'headline-main', kind: 'template', text: 'Moments', x: 0.5, y: 0.145, size: 0.07, color: '#ff5c8a', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-name', kind: 'template', text: 'Best Friends', x: 0.5, y: 0.84, size: 0.038, color: '#211425', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-date', kind: 'template', text: 'Have Fun', x: 0.5, y: 0.89, size: 0.027, color: '#211425', font: 'sans', align: 'center', weight: '700' }
      ],
      decor: 'hearts'
    },
    {
      id: 'adventure-safari',
      name: 'Adventure Safari',
      source: 'built-in',
      layout: 'single',
      bg: '#f9e7b6',
      accent: '#f08b2f',
      text: '#2e2012',
      stripBg: '#f7d671',
      border: '#2e2012',
      slotStyle: 'clean',
      slots: [
        { x: 0.13, y: 0.20, w: 0.74, h: 0.145 },
        { x: 0.13, y: 0.40, w: 0.74, h: 0.145 },
        { x: 0.13, y: 0.60, w: 0.74, h: 0.145 }
      ],
      textBlocks: [
        { id: 'headline-top', kind: 'template', text: 'ADVENTURE', x: 0.5, y: 0.08, size: 0.038, color: '#2e2012', font: 'sans', align: 'center', weight: '900' },
        { id: 'headline-main', kind: 'template', text: 'Safari', x: 0.5, y: 0.14, size: 0.072, color: '#f08b2f', font: 'script', align: 'center', weight: '700' },
        { id: 'safari-lion', kind: 'template', text: '🦁', x: 0.14, y: 0.19, size: 0.07, color: '#2e2012', font: 'sans', align: 'center', weight: '700' },
        { id: 'safari-giraffe', kind: 'template', text: '🦒', x: 0.86, y: 0.39, size: 0.07, color: '#2e2012', font: 'sans', align: 'center', weight: '700' },
        { id: 'footer-name', kind: 'template', text: 'Wild Friends', x: 0.5, y: 0.84, size: 0.038, color: '#2e2012', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-date', kind: 'template', text: 'Roar & Smile', x: 0.5, y: 0.89, size: 0.027, color: '#2e2012', font: 'sans', align: 'center', weight: '700' }
      ],
      decor: 'safari'
    },
    {
      id: 'space-cosmos',
      name: 'Space Cosmos',
      source: 'built-in',
      layout: 'single',
      bg: '#101836',
      accent: '#5ce1ff',
      text: '#ffffff',
      stripBg: '#142045',
      border: '#93d8ff',
      slotStyle: 'bevel',
      slots: [
        { x: 0.13, y: 0.20, w: 0.74, h: 0.145 },
        { x: 0.13, y: 0.40, w: 0.74, h: 0.145 },
        { x: 0.13, y: 0.60, w: 0.74, h: 0.145 }
      ],
      textBlocks: [
        { id: 'headline-top', kind: 'template', text: 'BLAST OFF', x: 0.5, y: 0.08, size: 0.038, color: '#ffffff', font: 'sans', align: 'center', weight: '900' },
        { id: 'headline-main', kind: 'template', text: 'Cosmos', x: 0.5, y: 0.14, size: 0.072, color: '#5ce1ff', font: 'script', align: 'center', weight: '700' },
        { id: 'space-rocket', kind: 'template', text: '🚀', x: 0.84, y: 0.18, size: 0.07, color: '#ffffff', font: 'sans', align: 'center', weight: '700' },
        { id: 'space-alien', kind: 'template', text: '👽', x: 0.16, y: 0.59, size: 0.07, color: '#ffffff', font: 'sans', align: 'center', weight: '700' },
        { id: 'footer-name', kind: 'template', text: 'Star Squad', x: 0.5, y: 0.84, size: 0.038, color: '#ffffff', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-date', kind: 'template', text: 'Orbit Party', x: 0.5, y: 0.89, size: 0.027, color: '#ffffff', font: 'sans', align: 'center', weight: '700' }
      ],
      decor: 'space'
    },
    {
      id: 'ocean-party',
      name: 'Ocean Party',
      source: 'built-in',
      layout: 'single',
      bg: '#bdefff',
      accent: '#0f9ed6',
      text: '#08304a',
      stripBg: '#d8f7ff',
      border: '#08304a',
      slotStyle: 'bubble',
      slots: [
        { x: 0.13, y: 0.20, w: 0.74, h: 0.145 },
        { x: 0.13, y: 0.40, w: 0.74, h: 0.145 },
        { x: 0.13, y: 0.60, w: 0.74, h: 0.145 }
      ],
      textBlocks: [
        { id: 'headline-top', kind: 'template', text: 'SPLASH', x: 0.5, y: 0.08, size: 0.038, color: '#08304a', font: 'sans', align: 'center', weight: '900' },
        { id: 'headline-main', kind: 'template', text: 'Ocean', x: 0.5, y: 0.14, size: 0.072, color: '#0f9ed6', font: 'script', align: 'center', weight: '700' },
        { id: 'ocean-fish', kind: 'template', text: '🐠', x: 0.16, y: 0.21, size: 0.068, color: '#08304a', font: 'sans', align: 'center', weight: '700' },
        { id: 'ocean-octopus', kind: 'template', text: '🐙', x: 0.84, y: 0.59, size: 0.068, color: '#08304a', font: 'sans', align: 'center', weight: '700' },
        { id: 'footer-name', kind: 'template', text: 'Sea Besties', x: 0.5, y: 0.84, size: 0.038, color: '#08304a', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-date', kind: 'template', text: 'Bubble Time', x: 0.5, y: 0.89, size: 0.027, color: '#08304a', font: 'sans', align: 'center', weight: '700' }
      ],
      decor: 'ocean'
    },
    {
      id: 'scrapbook-love',
      name: 'Scrapbook Love',
      source: 'image-map',
      layout: 'single',
      bg: '#f5dbe6',
      accent: '#8a8fa6',
      text: '#2f3446',
      stripBg: '#f9eaf1',
      border: '#8a8fa6',
      slotStyle: 'clean',
      slots: [
        { x: 0.14, y: 0.17, w: 0.72, h: 0.18 },
        { x: 0.14, y: 0.39, w: 0.72, h: 0.18 },
        { x: 0.14, y: 0.61, w: 0.72, h: 0.18 }
      ],
      textBlocks: [
        { id: 'scrapbook-love-main', kind: 'template', text: 'with love..', x: 0.34, y: 0.865, size: 0.036, color: '#2f3446', font: 'serif', align: 'center', weight: '700' },
        { id: 'scrapbook-love-sub', kind: 'template', text: 'mula labs', x: 0.62, y: 0.905, size: 0.032, color: '#2f3446', font: 'script', align: 'center', weight: '700' }
      ],
      decor: 'scrapbook'
    },
    {
      id: 'virtual-pastel',
      name: 'Virtual Pastel',
      source: 'built-in',
      layout: 'single',
      bg: '#9ea6ff',
      accent: '#ffe682',
      text: '#fffdf7',
      stripBg: '#c9fff0',
      border: '#6f6ccf',
      slotStyle: 'bubble',
      slots: [
        { x: 0.12, y: 0.19, w: 0.76, h: 0.16 },
        { x: 0.12, y: 0.40, w: 0.76, h: 0.16 },
        { x: 0.12, y: 0.61, w: 0.76, h: 0.16 }
      ],
      textBlocks: [
        { id: 'headline-top', kind: 'template', text: 'VIRTUAL', x: 0.28, y: 0.08, size: 0.05, color: '#fffdf7', font: 'sans', align: 'center', weight: '900' },
        { id: 'headline-main', kind: 'template', text: 'Photo Booth', x: 0.5, y: 0.14, size: 0.066, color: '#fffdf7', font: 'script', align: 'center', weight: '700' },
        { id: 'pastel-bunny-left', kind: 'template', text: '🐰', x: 0.12, y: 0.14, size: 0.06, color: '#ffd7ef', font: 'sans', align: 'center', weight: '700' },
        { id: 'pastel-bunny-right', kind: 'template', text: '🐰', x: 0.88, y: 0.55, size: 0.06, color: '#ffd7ef', font: 'sans', align: 'center', weight: '700' },
        { id: 'footer-name', kind: 'template', text: 'Virtual Photo Booth', x: 0.5, y: 0.84, size: 0.036, color: '#6f6ccf', font: 'script', align: 'center', weight: '700' },
        { id: 'footer-date', kind: 'template', text: 'More photo please!', x: 0.5, y: 0.89, size: 0.026, color: '#fffdf7', font: 'sans', align: 'center', weight: '700' }
      ],
      decor: 'pastel'
    }
  ];

  const state = {
    step: 'welcome',
    stream: null,
    photoCount: 3,
    shots: [],
    slotOrder: [],
    templateId: 'goodnight-blue',
    templates: TEMPLATE_PRESETS.map((tpl) => JSON.parse(JSON.stringify(tpl))),
    filter: 'normal',
    stickers: [],
    customTexts: [],
    finalImage: null,
    isCapturing: false,
    sessionTimer: null,
    sessionStart: null,
    sessionId: null,
    templateImageCache: {},
    editorTab: 'template',
    selectedLayerId: null,
    shareUrl: null,
    shareId: null,
    lightOn: false,
    mirrorOn: true,
    dragging: null,
    resizing: null,
    rotating: null,
    dragPointerId: null,
    dragOrigin: { x: 0, y: 0 },
    dragPreviewRect: null,
    audioCtx: null,
    audioMaster: null,
    drawQueued: false,
    templateImageCache: {},
    photoImageCache: {},
  };

  const sections = ['welcome','camera','preview','editor','finish'];
  const $ = (id) => document.getElementById(id);

  function currentTemplate() {
    return state.templates.find((tpl) => tpl.id === state.templateId) || state.templates[0];
  }

  function deepCopy(v) { return JSON.parse(JSON.stringify(v)); }

  function fontValue(id) {
    return (FONTS.find((f) => f.id === id) || FONTS[0]).value;
  }

  async function loadDynamicTemplates() {
    try {
      const res = await fetch('/api/templates', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const incoming = Array.isArray(data?.templates) ? data.templates : [];
      incoming.forEach((tpl) => {
        if (!tpl?.id || !Array.isArray(tpl?.slots)) return;
        const idx = state.templates.findIndex((t) => t.id === tpl.id);
        if (idx >= 0) state.templates[idx] = tpl;
        else state.templates.push(tpl);
      });
    } catch {}
  }

  async function loadDynamicStickers() {
    try {
      const res = await fetch('/api/stickers?limit=20', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      DYNAMIC_STICKERS = Array.isArray(data?.stickers) ? data.stickers : [];
    } catch {}
  }

  function syncDynamicTemplateText() {
    const now = new Date();
    const hari = new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(now);
    const tanggal = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
    const tpl = state.templates.find((item) => item.id === 'goodnight-blue');
    if (!tpl) return;
    const dayBlock = tpl.textBlocks.find((b) => b.id === 'footer-name');
    const dateBlock = tpl.textBlocks.find((b) => b.id === 'footer-date');
    if (dayBlock) dayBlock.text = hari.charAt(0).toUpperCase() + hari.slice(1);
    if (dateBlock) dateBlock.text = tanggal.charAt(0).toUpperCase() + tanggal.slice(1);
  }

  function setStep(step, reason = 'system') {
    if (state.step === 'finish' && step !== 'finish' && !['reset', 'init'].includes(reason)) {
      return;
    }
    if (step === 'welcome' && ['preview', 'editor', 'finish'].includes(state.step) && !['camera-back', 'reset', 'init'].includes(reason)) {
      return;
    }
    state.step = step;
    sections.forEach((name) => {
      const el = $('section-' + name);
      if (el) el.style.display = name === step ? 'grid' : 'none';
    });
    $('progress-label').textContent = step.toUpperCase();
    if (step === 'editor') {
      state.shareUrl = null;
      state.shareId = null;
      queueDrawStrip();
      renderEditor();
    }
    if (step === 'finish') {
      queueDrawStrip();
    }
    closeShareModal();
  }

  function setStatus(text) {
    const el = $('status');
    if (el) el.textContent = text;
  }

  let _footerTimer = null;
  let _footerIdx = -1;

  function setFooterQuote() {
    const el = $('app-footer-text');
    if (!el) return;
    if (_footerTimer) { clearInterval(_footerTimer); clearTimeout(_footerTimer); }
    _footerIdx = (_footerIdx + 1) % FOOTER_QUOTES.length;
    const quote = FOOTER_QUOTES[_footerIdx];

    // erase old text character by character
    const current = el.textContent || '';
    let eraseIdx = current.length;
    el.classList.remove('typing');
    if (eraseIdx > 0) {
      _footerTimer = setInterval(() => {
        eraseIdx--;
        el.textContent = current.slice(0, eraseIdx);
        if (eraseIdx <= 0) {
          clearInterval(_footerTimer);
          startTyping(quote);
        }
      }, 22);
    } else {
      startTyping(quote);
    }
  }

  function startTyping(quote) {
    const el = $('app-footer-text');
    el.classList.add('typing');
    let i = 0;
    _footerTimer = setInterval(() => {
      if (i < quote.length) {
        el.textContent = quote.slice(0, i + 1);
        i++;
      } else {
        clearInterval(_footerTimer);
        el.classList.remove('typing');
        _footerTimer = setTimeout(() => setFooterQuote(), 3500);
      }
    }, 48);
  }

  function setLight(on) {
    state.lightOn = !!on;
    const shell = $('camera-shell');
    const btn = $('light-toggle');
    if (shell) shell.classList.toggle('light-on', state.lightOn);
    if (btn) {
      btn.classList.toggle('is-on', state.lightOn);
      btn.setAttribute('aria-pressed', state.lightOn ? 'true' : 'false');
    }
  }

  function toggleLight() { setLight(!state.lightOn); }

  function setMirror(on) {
    state.mirrorOn = !!on;
    const video = $('camera-video');
    const btn = $('mirror-toggle');
    if (video) video.style.transform = state.mirrorOn ? 'scaleX(-1)' : 'scaleX(1)';
    if (btn) {
      btn.classList.toggle('is-on', state.mirrorOn);
      btn.setAttribute('aria-pressed', state.mirrorOn ? 'true' : 'false');
    }
  }

  function toggleMirror() { setMirror(!state.mirrorOn); }

  function setPhotoCount(count) {
    state.photoCount = count;
    state.shots = new Array(count).fill(null);
    state.slotOrder = Array.from({ length: count }, (_, i) => i);
    document.querySelectorAll('[data-count]').forEach((btn) => btn.classList.toggle('is-active', Number(btn.getAttribute('data-count')) === count));
    updateProgress();
  }

  function ensureTemplateSlots() {
    const tpl = currentTemplate();
    if (tpl.slots.length > state.photoCount) tpl.slots = tpl.slots.slice(0, state.photoCount);
  }

  async function startCamera() {
    try {
      const ua = navigator.userAgent || '';
      const isTelegramInApp = /Telegram/i.test(ua) && !/Chrome|CriOS|Safari/i.test(ua);
      if (isTelegramInApp) {
        setStatus('Telegram in-app browser blocks camera. Open in Chrome/Safari.');
        alert('Buka link di browser luar (Chrome/Safari). Browser Telegram sering blok kamera.');
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setStatus('Camera not supported. Open in Chrome/Safari.');
        alert('Camera tidak tersedia. Buka di Chrome atau Safari.');
        return;
      }

      if (state.stream) {
        state.stream.getTracks().forEach((t) => t.stop());
        state.stream = null;
      }

      let stream = null;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }

      state.stream = stream;
      const video = $('camera-video');
      video.srcObject = stream;
      await video.play();
      state.sessionId = 'session-' + Date.now();
      setStatus('Camera ready. Tap start capture.');
      setStep('camera');
      setLight(false);
      setMirror(true);
    } catch (err) {
      console.error(err);
      const name = err?.name || '';
      const msg = err?.message || 'unknown';
      if (name === 'NotAllowedError') {
        setStatus('Camera permission denied. Tap 🔒 → Allow Camera, then Reload.');
        alert('Izin kamera ditolak. Tap ikon 🔒 di address bar → Camera: Allow → Reload.');
      } else if (name === 'NotFoundError') {
        setStatus('No camera found.');
        alert('Kamera tidak ditemukan di device ini.');
      } else if (name === 'NotReadableError') {
        setStatus('Camera busy by another app.');
        alert('Kamera sedang dipakai app lain. Tutup app lain lalu coba lagi.');
      } else if (name === 'OverconstrainedError') {
        setStatus('Camera constraint unsupported. Switched fallback failed.');
        alert('Resolusi/facingMode tidak didukung device ini.');
      } else {
        setStatus('Camera error: ' + name + ' ' + msg);
        alert('Camera error: ' + name + ' ' + msg);
      }
    }
  }

  function stopCamera() {
    setLight(false);
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
    }
  }

  function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

  function ensureAudio() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!state.audioCtx) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.8;
        master.connect(ctx.destination);
        state.audioCtx = ctx;
        state.audioMaster = master;
      }
      if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
      return state.audioCtx;
    } catch (err) {
      return null;
    }
  }

  function tone(freq = 880, duration = 110, type = 'sine', volume = 0.05, attack = 0.01, release = 0.08, when = 0) {
    const ctx = ensureAudio();
    if (!ctx || !state.audioMaster) return;
    const now = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(volume, 0.0002), now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration / 1000 + release);
    osc.connect(gain);
    gain.connect(state.audioMaster);
    osc.start(now);
    osc.stop(now + duration / 1000 + release + 0.02);
  }

  function playReadyTone() { tone(420, 120, 'triangle', 0.03, 0.01, 0.09); tone(520, 140, 'triangle', 0.025, 0.01, 0.12, 0.08); }
  function playCountdownTone(n) { if (n === 3) tone(560, 120, 'sine', 0.04); if (n === 2) tone(700, 120, 'sine', 0.045); if (n === 1) { tone(880, 110, 'sine', 0.05); tone(1320, 70, 'triangle', 0.02, 0.01, 0.08, 0.03); } }
  function playNextPhotoTone() { tone(420, 100, 'triangle', 0.025); tone(530, 100, 'triangle', 0.022, 0.01, 0.08, 0.11); tone(640, 120, 'sine', 0.018, 0.01, 0.1, 0.22); }
  function playGapTick(sec) { tone(sec <= 2 ? 760 : 460, 70, 'sine', sec <= 2 ? 0.022 : 0.012, 0.005, 0.05); }
  function playCaptureFx() {
    // Camera-like click-clack: sharp attack + short mechanical tail
    tone(2200, 18, 'square', 0.05, 0.001, 0.016);
    tone(900, 26, 'triangle', 0.055, 0.001, 0.02, 0.01);
    tone(260, 90, 'square', 0.042, 0.001, 0.055, 0.03);
    tone(180, 120, 'triangle', 0.03, 0.001, 0.08, 0.06);
  }
  function startSessionTimer() {
    if (state.sessionTimer || SESSION_TIMEOUT === Infinity) {
      $('session-timer').textContent = '∞';
      $('session-timer').style.color = '#111111';
      return;
    }
    state.sessionStart = Date.now();
    $('session-timer').textContent = '8:00';
    state.sessionTimer = setInterval(() => {
      const safe = Math.max(0, SESSION_TIMEOUT - Math.floor((Date.now() - state.sessionStart) / 1000));
      $('session-timer').textContent = Math.floor(safe / 60) + ':' + String(safe % 60).padStart(2, '0');
      $('session-timer').style.color = safe <= 60 ? '#ff3b5c' : '#111111';
      if (safe <= 0) {
        stopSessionTimer();
        stopCamera();
        setStatus('Session ended. Final result locked.');
        setStep('finish');
      }
    }, 1000);
  }

  function stopSessionTimer() {
    if (state.sessionTimer) clearInterval(state.sessionTimer);
    state.sessionTimer = null;
    state.sessionStart = null;
    $('session-timer').textContent = SESSION_TIMEOUT === Infinity ? '∞' : '8:00';
    $('session-timer').style.color = '#111111';
  }

  function updateProgress() {
    $('shot-progress').textContent = state.shots.filter(Boolean).length + '/' + state.photoCount;
  }

  function triggerCameraFlash() {
    const flash = $('camera-flash');
    if (!flash) return;
    flash.style.display = 'block';
    flash.style.opacity = '0.96';
    requestAnimationFrame(() => {
      flash.style.transition = 'opacity 220ms ease-out';
      flash.style.opacity = '0';
    });
    setTimeout(() => {
      flash.style.display = 'none';
      flash.style.transition = 'none';
    }, 240);
  }

  async function captureOne(index) {
    const video = $('camera-video');
    const overlay = $('countdown');
    overlay.style.display = 'grid';
    overlay.textContent = 'READY';
    playReadyTone();
    await wait(1200);
    overlay.textContent = 'SET';
    tone(640, 90, 'triangle', 0.028);
    await wait(550);
    for (let n = 3; n >= 1; n--) {
      overlay.textContent = String(n);
      playCountdownTone(n);
      await wait(1000);
    }
    overlay.textContent = 'SMILE';
    playCaptureFx();
    triggerCameraFlash();
    await wait(120);
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const shotDataUrl = canvas.toDataURL('image/jpeg', 0.95);
    state.shots[index] = shotDataUrl;
    try {
      const sessionId = state.sessionId || ('session-' + Date.now());
      state.sessionId = sessionId;
      await fetch('/api/shot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, index, imageDataUrl: shotDataUrl })
      });
    } catch {}
    updateProgress();
    renderPreviewGrid();
    overlay.style.display = 'none';
  }

  async function captureSeries() {
    if (state.isCapturing) return;
    state.isCapturing = true;
    startSessionTimer();
    state.shots = new Array(state.photoCount).fill(null);
    state.slotOrder = Array.from({ length: state.photoCount }, (_, i) => i);
    state.stickers = [];
    state.customTexts = [];
    state.selectedLayerId = null;
    updateProgress();
    setStatus('Capture running.');
    for (let i = 0; i < state.photoCount; i++) {
      await captureOne(i);
      if (i < state.photoCount - 1) {
        const prep = $('prep-countdown');
        prep.style.display = 'grid';
        playNextPhotoTone();
        for (let sec = BETWEEN_SHOTS_DELAY; sec >= 1; sec--) {
          prep.textContent = 'NEXT IN ' + sec;
          playGapTick(sec);
          await wait(1000);
        }
        prep.style.display = 'none';
      }
    }
    state.isCapturing = false;
    setStatus('Capture done. Retake if needed.');
    setStep('preview');
  }

  async function retakeOne(index) {
    if (state.isCapturing) return;
    state.isCapturing = true;
    if (!state.stream) {
      await startCamera();
      await wait(200);
    }
    setStep('camera');
    setStatus('Retaking photo ' + (index + 1));
    await wait(300);
    await captureOne(index);
    state.isCapturing = false;
    setStatus('Retake done.');
    setStep('preview');
  }

  async function persistShotsToTmp() {
    const shots = state.shots.filter(Boolean);
    if (!shots.length) return [];
    const sessionId = state.sessionId || ('session-' + Date.now());
    state.sessionId = sessionId;
    const saved = [];
    for (let index = 0; index < shots.length; index++) {
      const src = shots[index];
      if (!src) continue;
      try {
        const res = await fetch('/api/shot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId, index, imageDataUrl: src })
        });
        if (!res.ok) continue;
        const data = await res.json();
        if (data?.path) saved.push(data.path);
      } catch {}
    }
    return saved;
  }

  function renderPreviewGrid() {
    const grid = $('preview-grid');
    grid.innerHTML = '';
    state.shots.forEach((src, index) => {
      const card = document.createElement('div');
      card.className = 'shot-card';
      card.innerHTML = '<div class="shot-card__top">PHOTO ' + (index + 1) + '</div>'
        + (src ? '<img src="' + src + '" alt="Shot ' + (index + 1) + '" />' : '<div class="shot-empty">EMPTY</div>')
        + '<button class="mini-btn" data-retake-index="' + index + '">Retake</button>';
      grid.appendChild(card);
    });
  }

  function orderedShots() { return state.slotOrder.map((idx) => state.shots[idx]); }

  function loadImage(src, cache) {
    if (!src) return Promise.resolve(null);
    if (cache[src] && cache[src].complete) return Promise.resolve(cache[src]);
    return new Promise((resolve, reject) => {
      const img = cache[src] || new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
      cache[src] = img;
    });
  }

  function drawImageCover(ctx, img, dx, dy, dw, dh) {
    const scale = Math.max(dw / img.width, dh / img.height);
    const sw = dw / scale;
    const sh = dh / scale;
    const sx = Math.max(0, (img.width - sw) / 2);
    const sy = Math.max(0, (img.height - sh) / 2);
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function drawImageContain(ctx, img, dx, dy, dw, dh) {
    const scale = Math.min(dw / img.width, dh / img.height);
    const sw = img.width * scale;
    const sh = img.height * scale;
    const offsetX = (dw - sw) / 2;
    const offsetY = (dh - sh) / 2;
    ctx.drawImage(img, 0, 0, img.width, img.height, dx + offsetX, dy + offsetY, sw, sh);
  }

  function queueDrawStrip() {
    if (state.drawQueued) return;
    state.drawQueued = true;
    requestAnimationFrame(async () => {
      state.drawQueued = false;
      await drawStrip();
    });
  }

  async function drawStrip() {
    const shots = orderedShots();
    if (!shots.some(Boolean)) return;
    ensureTemplateSlots();
    const canvas = $('render-canvas');
    const ctx = canvas.getContext('2d');
    const W = 1200;
    const H = 1400;
    canvas.width = W;
    canvas.height = H;
    const tpl = currentTemplate();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = tpl.bg;
    ctx.fillRect(0, 0, W, H);

    const stripGap = tpl.layout === 'double' ? 40 : 0;
    const stripCount = tpl.layout === 'double' ? 2 : 1;
    const stripWidth = tpl.layout === 'double' ? (W - 120 - stripGap) / 2 : 420;
    const stripHeight = 1240;
    const stripY = 100;
    const stripStartX = tpl.layout === 'double' ? 60 : (W - stripWidth) / 2;

    const inEditor = state.step === 'editor';
    const textBlocksToRender = inEditor ? [...tpl.textBlocks] : [...tpl.textBlocks, ...state.customTexts];

    for (let s = 0; s < stripCount; s++) {
      const stripX = stripStartX + s * (stripWidth + stripGap);
      ctx.fillStyle = tpl.stripBg;
      ctx.fillRect(stripX, stripY, stripWidth, stripHeight);
      ctx.save();
      ctx.beginPath();
      ctx.rect(stripX, stripY, stripWidth, stripHeight);
      ctx.clip();

      // Render custom template image if available
      if (tpl.templateImageUrl) {
        try {
          const bgImg = await loadImage(tpl.templateImageUrl, state.templateImageCache);
          if (bgImg) {
            // Use crop settings if available from canvasMeta
            const crop = tpl.canvasMeta?.bg?.crop;
            if (crop) {
              // Apply crop: draw only the cropped portion
              const srcX = crop.x * bgImg.width;
              const srcY = crop.y * bgImg.height;
              const srcW = crop.w * bgImg.width;
              const srcH = crop.h * bgImg.height;
              ctx.drawImage(bgImg, srcX, srcY, srcW, srcH, stripX, stripY, stripWidth, stripHeight);
            } else {
              // No crop: cover the entire strip area
              drawImageCover(ctx, bgImg, stripX, stripY, stripWidth, stripHeight);
            }
          }
        } catch (err) {
          console.warn('Failed to load template image:', err);
        }
      } else {
        // Render built-in decorations
        if (tpl.decor === 'sparkle') {
          for (let i = 0; i < 60; i++) {
            ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.15)' : 'rgba(110,210,255,.22)';
            ctx.beginPath();
            ctx.arc(stripX + 20 + (i * 37) % (stripWidth - 40), stripY + 20 + (i * 53) % (stripHeight - 40), 2 + (i % 3), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (tpl.decor === 'hearts') {
          for (let i = 0; i < 28; i++) {
            ctx.fillStyle = i % 2 ? 'rgba(255,92,138,.16)' : 'rgba(138,125,255,.16)';
            ctx.fillRect(stripX + 16 + (i * 41) % (stripWidth - 32), stripY + 16 + (i * 67) % (stripHeight - 32), 8, 8);
          }
        }
        if (tpl.decor === 'safari') {
          for (let i = 0; i < 18; i++) {
            ctx.fillStyle = i % 2 ? 'rgba(46,32,18,.08)' : 'rgba(240,139,47,.12)';
            ctx.beginPath();
            ctx.ellipse(stripX + 30 + (i * 29) % (stripWidth - 60), stripY + 30 + (i * 79) % (stripHeight - 60), 18, 8, (i % 5) * 0.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (tpl.decor === 'space') {
          for (let i = 0; i < 90; i++) {
            ctx.fillStyle = i % 5 === 0 ? 'rgba(92,225,255,.7)' : 'rgba(255,255,255,.55)';
            ctx.fillRect(stripX + 16 + (i * 23) % (stripWidth - 32), stripY + 16 + (i * 43) % (stripHeight - 32), 2 + (i % 3), 2 + (i % 3));
          }
        }
        if (tpl.decor === 'ocean') {
          for (let i = 0; i < 10; i++) {
            ctx.strokeStyle = i % 2 ? 'rgba(15,158,214,.18)' : 'rgba(8,48,74,.12)';
            ctx.lineWidth = 5;
            ctx.beginPath();
            const y = stripY + 40 + i * 100;
            ctx.moveTo(stripX + 20, y);
            for (let x = stripX + 20; x < stripX + stripWidth - 20; x += 34) {
              ctx.quadraticCurveTo(x + 17, y - 8, x + 34, y);
            }
            ctx.stroke();
          }
        }
        if (tpl.decor === 'pastel') {
          for (let i = 0; i < 20; i++) {
            ctx.fillStyle = i % 2 ? 'rgba(255,214,239,.28)' : 'rgba(255,230,130,.22)';
            ctx.beginPath();
            ctx.arc(stripX + 20 + (i * 31) % (stripWidth - 40), stripY + 20 + (i * 61) % (stripHeight - 40), 5 + (i % 4), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.strokeStyle = 'rgba(255,255,255,.6)';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(stripX + 30, stripY + stripHeight - 110);
          ctx.bezierCurveTo(stripX + 80, stripY + stripHeight - 150, stripX + 120, stripY + stripHeight - 70, stripX + 180, stripY + stripHeight - 95);
          ctx.stroke();
        }
        if (tpl.decor === 'scrapbook') {
          const stripeW = 28;
          for (let x = 0; x < stripWidth; x += stripeW) {
            ctx.fillStyle = (Math.floor(x / stripeW) % 2 === 0) ? '#f4dde8' : '#fff3f8';
            ctx.fillRect(stripX + x, stripY, stripeW, stripHeight);
          }
          const drawBow = (x, y, s = 1) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(s, s);
            ctx.fillStyle = '#8a8fa6';
            ctx.beginPath();
            ctx.ellipse(-16, 0, 16, 10, -0.25, 0, Math.PI * 2);
            ctx.ellipse(16, 0, 16, 10, 0.25, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillRect(-4, -8, 8, 16);
            ctx.restore();
          };
          drawBow(stripX + 42, stripY + 46, 1.1);
          drawBow(stripX + 58, stripY + stripHeight - 56, 1.35);
          ctx.fillStyle = '#8a8fa6';
          ctx.font = '700 28px Arial';
          ctx.fillText('★', stripX + stripWidth - 46, stripY + 120);
          ctx.fillText('✿', stripX + 42, stripY + stripHeight * 0.47);
          ctx.fillText('♡', stripX + stripWidth - 54, stripY + stripHeight * 0.57);
          ctx.fillText('🦋', stripX + 38, stripY + stripHeight * 0.74);
          ctx.strokeStyle = '#8a8fa6';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(stripX + stripWidth - 42, stripY + stripHeight * 0.75, 9, 0, Math.PI * 2);
          ctx.moveTo(stripX + stripWidth - 35, stripY + stripHeight * 0.78);
          ctx.arc(stripX + stripWidth - 34, stripY + stripHeight * 0.79, 7, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
      ctx.strokeStyle = tpl.border;
      ctx.lineWidth = 6;
      ctx.strokeRect(stripX, stripY, stripWidth, stripHeight);

      for (let i = 0; i < tpl.slots.length; i++) {
        const slot = tpl.slots[i];
        const x = stripX + slot.x * stripWidth;
        const y = stripY + slot.y * stripHeight;
        const w = slot.w * stripWidth;
        const h = slot.h * stripHeight;
        
        // Only draw white background and border for non-custom templates
        const isCustomTemplate = tpl.source === 'image-map';
        if (!isCustomTemplate) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
          ctx.strokeStyle = tpl.border;
          ctx.lineWidth = tpl.slotStyle === 'bevel' ? 5 : 4;
          ctx.strokeRect(x - 6, y - 6, w + 12, h + 12);
        }
        
        const src = shots[i];
        if (src) {
          try {
            const img = await loadImage(src, state.photoImageCache);
            ctx.save();
            
            // Create clipping region for the slot
            ctx.beginPath();
            ctx.rect(x, y, w, h);
            ctx.clip();
            
            const filter = FILTERS[state.filter].css;
            if (filter !== 'none') ctx.filter = filter;
            
            // For custom templates, use cover to fill the slot completely
            if (isCustomTemplate) {
              if (slot.rotation) {
                ctx.translate(x + w / 2, y + h / 2);
                ctx.rotate((slot.rotation * Math.PI) / 180);
                drawImageCover(ctx, img, -w / 2, -h / 2, w, h);
              } else {
                drawImageCover(ctx, img, x, y, w, h);
              }
            } else {
              // Built-in templates also use cover
              drawImageCover(ctx, img, x, y, w, h);
            }
            ctx.restore();
          } catch (err) {}
        } else {
          ctx.fillStyle = isCustomTemplate ? 'rgba(0,0,0,.1)' : 'rgba(255,255,255,.25)';
          ctx.fillRect(x, y, w, h);
        }
      }

      textBlocksToRender.forEach((block) => {
        const bx = stripX + block.x * stripWidth;
        const by = stripY + block.y * stripHeight;
        ctx.save();
        ctx.fillStyle = block.color || tpl.text;
        ctx.textAlign = block.align || 'center';
        ctx.textBaseline = 'middle';
        const px = Math.max(18, Math.floor(block.size * stripHeight));
        ctx.font = (block.weight || '700') + ' ' + px + 'px ' + fontValue(block.font || 'sans');
        if (tpl.id === 'goodnight-blue' && block.id === 'headline-main') {
          ctx.shadowColor = 'rgba(110,210,255,.3)';
          ctx.shadowBlur = 16;
        }
        ctx.fillText(block.text, bx, by);
        ctx.restore();
      });
      
      // Render template stickers (from template definition)
      if (tpl.stickers && Array.isArray(tpl.stickers)) {
        console.log('Rendering template stickers:', tpl.stickers.length);
        for (const sticker of tpl.stickers) {
          const sx = stripX + sticker.x * stripWidth;
          const sy = stripY + sticker.y * stripHeight;
          
          // Fix: Template builder uses percentage of container width
          // But the actual visual size is much smaller due to max-height constraint
          // Use calibrated multiplier to match template builder visual size
          const size = sticker.size * stripWidth * 0.5; // Calibrated multiplier for visual match
          
          console.log('Sticker:', { sx, sy, size, originalSize: sticker.size, emoji: sticker.emoji, url: sticker.url });
          
          ctx.save();
          ctx.translate(sx, sy);
          if (sticker.rotation) {
            ctx.rotate((sticker.rotation * Math.PI) / 180);
          }
          
          if (sticker.emoji) {
            // Render emoji sticker
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = Math.floor(size) + 'px Arial';
            ctx.fillText(sticker.emoji, 0, 0);
          } else if (sticker.url) {
            // Render GIF sticker
            try {
              const img = await loadImage(sticker.url, state.templateImageCache);
              if (img) {
                ctx.drawImage(img, -size/2, -size/2, size, size);
              }
            } catch (err) {
              console.warn('Failed to load template sticker:', err);
            }
          }
          
          ctx.restore();
        }
      } else {
        console.log('No template stickers found for template:', tpl.id);
      }
    }

    if (!inEditor) {
      for (const sticker of state.stickers) {
        const sx = sticker.x * W;
        const sy = sticker.y * H;
        ctx.save();
        
        if (sticker.gifUrl) {
          // Render GIF sticker as image
          try {
            const gifImg = await loadImage(sticker.gifUrl, state.templateImageCache);
            if (gifImg) {
              const size = sticker.size * H;
              ctx.drawImage(gifImg, sx - size / 2, sy - size / 2, size, size);
            }
          } catch (err) {
            console.warn('Failed to load GIF sticker:', err);
          }
        } else if (sticker.emoji) {
          // Render emoji sticker
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = Math.floor(sticker.size * H) + 'px Arial';
          ctx.fillText(sticker.emoji, sx, sy);
        }
        
        ctx.restore();
      }
    }

    state.finalImage = canvas.toDataURL('image/png', 1);
    updatePreviews();
    renderOverlay();
  }

  function updatePreviews() {
    ['editor-preview-img','finish-preview'].forEach((id) => {
      const img = $(id);
      if (img && state.finalImage) img.src = state.finalImage;
    });
  }

  function renderTemplateLibrary() {
    const wrap = $('template-library');
    if (!wrap) return;
    wrap.innerHTML = '';
    state.templates.forEach((tpl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'template-card';
      btn.setAttribute('data-template-id', tpl.id);
      if (tpl.id === state.templateId) btn.classList.add('is-active');
      
      const isCustom = tpl.source === 'image-map';
      const badge = isCustom ? '<div style="position:absolute;top:4px;right:4px;background:#6c63ff;color:#fff;padding:2px 6px;font-size:10px;font-weight:800;border-radius:4px;box-shadow:2px 2px 0 rgba(0,0,0,.2);">CUSTOM</div>' : '';
      
      // Show template image if available
      if (tpl.templateImageUrl) {
        btn.innerHTML = '<div style="width:100%;height:80px;overflow:hidden;border-radius:8px;margin-bottom:4px;border:2px solid #8f73c7;"><img src="' + tpl.templateImageUrl + '" alt="' + tpl.name + '" style="width:100%;height:100%;object-fit:cover;"></div>'
          + '<div class="template-card__meta"><strong>' + tpl.name + '</strong><span>' + (isCustom ? 'custom' : tpl.layout + ' strip') + '</span></div>'
          + badge;
      } else {
        // Fallback to initial
        btn.innerHTML = '<div class="template-card__swatch" style="background:' + tpl.bg + ';color:' + tpl.text + '"><span>' + tpl.name.slice(0, 2).toUpperCase() + '</span></div>'
          + '<div class="template-card__meta"><strong>' + tpl.name + '</strong><span>' + (isCustom ? 'custom' : tpl.layout + ' strip') + '</span></div>'
          + badge;
      }
      
      wrap.appendChild(btn);
    });
  }

  function setEditorTab(tab) {
    state.editorTab = tab;
    document.querySelectorAll('[data-editor-tab]').forEach((btn) => btn.classList.toggle('is-active', btn.getAttribute('data-editor-tab') === tab));
    document.querySelectorAll('[data-editor-panel]').forEach((panel) => panel.style.display = panel.getAttribute('data-editor-panel') === tab ? 'grid' : 'none');
  }

  function renderTextList() {
    const wrap = $('text-layer-list');
    if (!wrap) return;
    wrap.innerHTML = '';
    const tpl = currentTemplate();
    [...tpl.textBlocks, ...state.customTexts].forEach((block) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'layer-btn';
      btn.setAttribute('data-select-layer', block.id);
      if (state.selectedLayerId === block.id) btn.classList.add('is-active');
      btn.innerHTML = '<strong>' + block.text + '</strong><span>' + block.font + ' · ' + Math.floor(block.size * 1000) + '</span>';
      wrap.appendChild(btn);
    });
  }

  function selectedLayer() {
    const tpl = currentTemplate();
    return [...tpl.textBlocks, ...state.customTexts].find((t) => t.id === state.selectedLayerId) || null;
  }

  function renderTextControls() {
    const block = selectedLayer();
    $('text-value').value = block ? block.text : '';
    $('text-color').value = block ? block.color : '#ffffff';
    $('text-size').value = block ? String(Math.round(block.size * 1000)) : '42';
    $('text-font').value = block ? block.font : 'sans';
  }

  function renderOverlay() {
    const overlay = $('editor-overlay');
    if (!overlay) return;
    overlay.innerHTML = '';
    const rect = overlay.getBoundingClientRect();
    const W = rect.width || 320;
    const H = rect.height || 500;
    state.customTexts.forEach((block) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'overlay-layer overlay-layer--text';
      item.setAttribute('data-layer-type', 'text');
      item.setAttribute('data-layer-id', block.id);
      item.style.left = (block.x * W) + 'px';
      item.style.top = (block.y * H) + 'px';
      item.style.color = block.color;
      item.style.fontFamily = fontValue(block.font);
      item.style.fontSize = Math.max(14, block.size * H) + 'px';
      item.textContent = block.text;
      if (state.selectedLayerId === block.id) item.classList.add('is-active');
      overlay.appendChild(item);
    });
    state.stickers.forEach((sticker) => {
      const isSelected = state.selectedLayerId === sticker.id;
      const sizeInPx = Math.max(40, sticker.size * H);
      
      const item = document.createElement('div');
      item.className = 'overlay-layer overlay-layer--sticker';
      item.setAttribute('data-layer-type', 'sticker');
      item.setAttribute('data-layer-id', sticker.id);
      item.style.position = 'absolute';
      item.style.left = (sticker.x * W) + 'px';
      item.style.top = (sticker.y * H) + 'px';
      item.style.width = sizeInPx + 'px';
      item.style.height = sizeInPx + 'px';
      item.style.transform = 'translate(-50%, -50%) rotate(' + (sticker.rotation || 0) + 'deg)';
      item.style.transformOrigin = 'center';
      item.style.border = isSelected ? '3px solid #ffe44d' : '3px dashed transparent';
      item.style.cursor = 'move';
      item.style.display = 'flex';
      item.style.alignItems = 'center';
      item.style.justifyContent = 'center';
      
      // Sticker content
      const content = document.createElement('div');
      content.style.width = '100%';
      content.style.height = '100%';
      content.style.display = 'flex';
      content.style.alignItems = 'center';
      content.style.justifyContent = 'center';
      content.style.pointerEvents = 'none';
      
      if (sticker.gifUrl) {
        // GIF sticker
        const img = document.createElement('img');
        img.src = sticker.gifUrl;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'contain';
        content.appendChild(img);
      } else {
        // Emoji sticker
        content.style.fontSize = (sizeInPx * 0.8) + 'px';
        content.style.lineHeight = '1';
        content.textContent = sticker.emoji;
      }
      
      item.appendChild(content);
      
      // Control handles (only when selected)
      if (isSelected) {
        // Move handle (center, yellow)
        const moveHandle = document.createElement('div');
        moveHandle.className = 'sticker-handle sticker-handle-move';
        moveHandle.innerHTML = '✋';
        moveHandle.style.cssText = 'position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 32px; height: 32px; background: #ffe44d; border: 3px solid #111; border-radius: 50%; display: grid; place-items: center; cursor: move; box-shadow: 3px 3px 0 #111; z-index: 10; font-size: 16px;';
        moveHandle.setAttribute('data-handle-type', 'move');
        item.appendChild(moveHandle);
        
        // Resize handle (right, cyan)
        const resizeHandle = document.createElement('div');
        resizeHandle.className = 'sticker-handle sticker-handle-resize';
        resizeHandle.innerHTML = '⇔';
        resizeHandle.style.cssText = 'position: absolute; right: -10px; top: 50%; transform: translateY(-50%); width: 28px; height: 28px; background: #79efe3; border: 3px solid #111; border-radius: 50%; cursor: ew-resize; box-shadow: 3px 3px 0 #111; z-index: 10; display: grid; place-items: center; font-size: 16px;';
        resizeHandle.setAttribute('data-handle-type', 'resize');
        item.appendChild(resizeHandle);
        
        // Rotate handle (top-right, pink)
        const rotateHandle = document.createElement('div');
        rotateHandle.className = 'sticker-handle sticker-handle-rotate';
        rotateHandle.innerHTML = '🔄';
        rotateHandle.style.cssText = 'position: absolute; right: -10px; top: -10px; width: 28px; height: 28px; background: #ff78b8; border: 3px solid #111; border-radius: 50%; cursor: grab; box-shadow: 3px 3px 0 #111; z-index: 10; display: grid; place-items: center;';
        rotateHandle.setAttribute('data-handle-type', 'rotate');
        item.appendChild(rotateHandle);
      }
      
      overlay.appendChild(item);
    });
  }

  function renderStyleControls() {
    const tpl = currentTemplate();
    $('tpl-bg').value = tpl.bg;
    $('tpl-accent').value = tpl.accent;
    $('tpl-text').value = tpl.text;
  }

  function renderEditor() {
    renderTemplateLibrary();
    renderTextList();
    renderTextControls();
    renderStyleControls();
    renderOverlay();
    setEditorTab(state.editorTab);
  }

  function applyTemplate(id) {
    state.templateId = id;
    state.selectedLayerId = currentTemplate().textBlocks[0]?.id || null;
    renderEditor();
    drawStrip();
    setStatus('Template applied.');
  }

  function updateCurrentTemplate(mutator) {
    const idx = state.templates.findIndex((tpl) => tpl.id === state.templateId);
    if (idx < 0) return;
    mutator(state.templates[idx]);
    renderEditor();
    drawStrip();
  }

  function addSticker(emoji) {
    const id = 'sticker-' + Date.now();
    state.stickers.push({ id, emoji, x: 0.5, y: 0.5, size: 0.15, rotation: 0 });
    state.selectedLayerId = id;
    renderEditor();
    drawStrip();
  }

  function addStickerGif(url) {
    const id = 'sticker-' + Date.now();
    state.stickers.push({ id, gifUrl: url, x: 0.5, y: 0.5, size: 0.15, rotation: 0 });
    state.selectedLayerId = id;
    renderEditor();
    drawStrip();
  }

  function addCustomText() {
    const id = 'text-' + Date.now();
    state.customTexts.push({ id, kind: 'custom', text: 'New text', x: 0.5, y: 0.5, size: 0.04, color: '#ffffff', font: 'sans', align: 'center', weight: '700' });
    state.selectedLayerId = id;
    renderEditor();
    drawStrip();
    setEditorTab('text');
  }

  function updateSelectedTextControl() {
    const value = $('text-value').value;
    const color = $('text-color').value;
    const size = Number($('text-size').value) / 1000;
    const font = $('text-font').value;
    const mutate = (block) => {
      block.text = value;
      block.color = color;
      block.size = size;
      block.font = font;
    };
    const tpl = currentTemplate();
    const tplBlock = tpl.textBlocks.find((b) => b.id === state.selectedLayerId);
    if (tplBlock) mutate(tplBlock);
    const custom = state.customTexts.find((b) => b.id === state.selectedLayerId);
    if (custom) mutate(custom);
    renderTextList();
    renderOverlay();
    drawStrip();
  }

  function setLayerSelection(id) {
    state.selectedLayerId = id;
    renderEditor();
  }

  function removeSelectedLayer() {
    const idx = state.customTexts.findIndex((b) => b.id === state.selectedLayerId);
    if (idx >= 0) {
      state.customTexts.splice(idx, 1);
      state.selectedLayerId = null;
      renderEditor();
      drawStrip();
    }
  }

  function setFilter(key) {
    state.filter = key;
    document.querySelectorAll('[data-filter]').forEach((btn) => btn.classList.toggle('is-active', btn.getAttribute('data-filter') === key));
    drawStrip();
  }

  function startLayerDrag(item, pointerId, clientX, clientY) {
    const overlay = $('editor-overlay');
    if (!overlay) return;
    const rect = overlay.getBoundingClientRect();
    const type = item.getAttribute('data-layer-type');
    const id = item.getAttribute('data-layer-id');
    state.dragging = { type, id };
    state.dragPointerId = pointerId;
    state.dragPreviewRect = rect;
    state.selectedLayerId = id;
    if (item.setPointerCapture && pointerId !== undefined) {
      try { item.setPointerCapture(pointerId); } catch (err) {}
    }
    moveLayer(clientX, clientY);
    renderEditor();
  }

  function moveLayer(clientX, clientY) {
    if (!state.dragging || !state.dragPreviewRect) return;
    const rect = state.dragPreviewRect;
    const nx = Math.max(0.04, Math.min(0.96, (clientX - rect.left) / rect.width));
    const ny = Math.max(0.04, Math.min(0.96, (clientY - rect.top) / rect.height));
    if (state.dragging.type === 'sticker') {
      const item = state.stickers.find((s) => s.id === state.dragging.id);
      if (item) { item.x = nx; item.y = ny; }
    } else {
      const tpl = currentTemplate();
      const item = tpl.textBlocks.find((b) => b.id === state.dragging.id) || state.customTexts.find((b) => b.id === state.dragging.id);
      if (item) { item.x = nx; item.y = ny; }
    }
    renderOverlay();
  }

  function endLayerDrag() {
    state.dragging = null;
    state.resizing = null;
    state.rotating = null;
    state.dragPointerId = null;
    state.dragPreviewRect = null;
    drawStrip();
  }

  function resizeSticker(stickerId, deltaX) {
    const sticker = state.stickers.find(s => s.id === stickerId);
    if (!sticker) return;
    const newSize = Math.max(0.05, Math.min(0.3, sticker.size + deltaX * 0.0005));
    sticker.size = newSize;
    renderOverlay();
  }

  function rotateSticker(stickerId, deltaX) {
    const sticker = state.stickers.find(s => s.id === stickerId);
    if (!sticker) return;
    sticker.rotation = ((sticker.rotation || 0) + deltaX * 0.5) % 360;
    renderOverlay();
  }

  let stickerSearchQuery = '';
  let stickerSearchTimeout = null;

  async function searchStickers(query) {
    stickerSearchQuery = query;
    
    if (stickerSearchTimeout) {
      clearTimeout(stickerSearchTimeout);
    }
    
    if (!query.trim()) {
      await loadDynamicStickers();
      renderStickerPalette();
      return;
    }
    
    stickerSearchTimeout = setTimeout(async () => {
      try {
        const res = await fetch('/api/stickers?q=' + encodeURIComponent(query) + '&limit=30', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        DYNAMIC_STICKERS = Array.isArray(data?.stickers) ? data.stickers : [];
        renderStickerPalette();
      } catch (err) {
        console.error('Search stickers error:', err);
      }
    }, 500);
  }

  function renderStickerPalette() {
    const palette = $('sticker-palette');
    if (!palette) return;
    
    // Add search input
    palette.innerHTML = '<input type="text" id="sticker-search" placeholder="Search stickers..." style="width: 100%; padding: 12px; margin-bottom: 12px; border: 3px solid #8f73c7; border-radius: 12px; font-size: 14px; font-weight: 700; box-shadow: 3px 3px 0 #5d428f;" /><div id="sticker-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 8px;"></div>';
    
    const searchInput = $('sticker-search');
    if (searchInput) {
      searchInput.value = stickerSearchQuery;
      searchInput.addEventListener('input', (e) => searchStickers(e.target.value));
    }
    
    const grid = $('sticker-grid');
    if (!grid) return;
    
    // Show dynamic stickers (GIF) if available
    const stickersToShow = DYNAMIC_STICKERS.length > 0 ? DYNAMIC_STICKERS : STICKERS.map((emoji, i) => {
      return { id: 'emoji-' + i, emoji: emoji, type: 'emoji' };
    });
    
    // Empty state
    if (stickersToShow.length === 0) {
      grid.innerHTML = '<div style="grid-column: 1 / -1; padding: 32px; text-align: center;"><div style="font-size: 48px; margin-bottom: 8px;">🔍</div><p style="font-weight: bold; color: #6d55ad; margin-bottom: 4px;">' + (stickerSearchQuery ? 'No stickers found' : 'Loading stickers...') + '</p><p style="font-size: 12px; color: #8f73c7;">' + (stickerSearchQuery ? 'Try a different search term' : 'Please wait') + '</p></div>';
      return;
    }
    
    stickersToShow.forEach((sticker) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-btn';
      
      if (sticker.type === 'gif' && sticker.url) {
        btn.setAttribute('data-add-sticker-gif', sticker.url);
        const img = document.createElement('img');
        img.src = sticker.url;
        img.alt = 'sticker';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'contain';
        btn.appendChild(img);
      } else {
        btn.setAttribute('data-add-sticker', sticker.emoji || sticker.id);
        btn.textContent = sticker.emoji || sticker.id;
      }
      
      grid.appendChild(btn);
    });
  }

  function downloadFinal() {
    if (!state.finalImage) return;
    const a = document.createElement('a');
    a.href = state.finalImage;
    a.download = 'booth-' + Date.now() + '.png';
    a.click();
  }

  function closeShareModal() {
    const modal = $('share-modal');
    if (modal) modal.style.display = 'none';
  }

  async function openShareModal() {
    try {
      const shareUrl = await ensureShareLink(false);
      if (!shareUrl) throw new Error('no share link');
      const modal = $('share-modal');
      const shareLinkText = $('share-link-text');
      if (shareLinkText) {
        const compact = shareUrl.length > 42 ? shareUrl.slice(0, 39) + '...' : shareUrl;
        shareLinkText.textContent = compact;
        shareLinkText.setAttribute('title', shareUrl);
      }
      if (modal) modal.style.display = 'flex';
      setStatus('Share link ready. Scan QR or copy link.');
    } catch (err) {
      setStatus('Share failed. Try again.');
      alert('Gagal membuat share link. Coba lagi.');
    }
  }

  async function ensureShareLink(copyToClipboard = false) {
    if (!state.finalImage) return null;
    if (!state.shareUrl) {
      setStatus('Generating share link...');
      const res = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageDataUrl: state.finalImage })
      });
      if (!res.ok) throw new Error('share failed');
      const data = await res.json();
      const shareId = data?.id;
      if (!shareId) throw new Error('no share id');
      const shareUrl = window.location.origin + '/share/' + shareId;
      state.shareUrl = shareUrl;
      state.shareId = shareId;
    }

    const qrImg = $('share-qr-img');
    const shareLink = $('share-link');
    if (qrImg && state.shareId) qrImg.src = '/api/share/qr/' + state.shareId;
    if (shareLink) {
      shareLink.textContent = state.shareUrl;
      shareLink.href = state.shareUrl;
    }
    if (copyToClipboard) { try { await navigator.clipboard.writeText(state.shareUrl); } catch {} }
    return state.shareUrl;
  }

  async function shareFinal() {
    if (!state.finalImage) return;
    await openShareModal();
  }

  async function copyShareLink() {
    try {
      const link = await ensureShareLink(true);
      if (!link) throw new Error('missing link');
      setStatus('Link copied.');
    } catch {
      setStatus('Copy failed.');
    }
  }

  async function nativeShareLink() {
    try {
      const link = await ensureShareLink(false);
      if (!link) throw new Error('missing link');
      if (navigator.share) {
        await navigator.share({ title: 'Photo Booth', text: 'Hasil foto booth', url: link });
      } else {
        await navigator.clipboard.writeText(link);
      }
    } catch {
      setStatus('Share failed.');
    }
  }

  function printFinal() {
    if (!state.finalImage) return;
    const win = window.open('', '_blank', 'width=1200,height=1400');
    win.document.write('<html><head><title>Print</title><style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#111}img{max-width:100%;max-height:100vh}</style></head><body><img src="' + state.finalImage + '" /><script>window.onload=()=>window.print()<\\/script></body></html>');
    win.document.close();
  }

  function resetAll() {
    stopSessionTimer();
    state.shots = new Array(state.photoCount).fill(null);
    state.slotOrder = Array.from({ length: state.photoCount }, (_, i) => i);
    state.filter = 'normal';
    state.stickers = [];
    state.customTexts = [];
    state.finalImage = null;
    state.selectedLayerId = null;
    state.shareUrl = null;
    state.shareId = null;
    state.sessionId = null;
    state.editorTab = 'template';
    state.dragging = null;
    state.dragPointerId = null;
    state.templates = TEMPLATE_PRESETS.map((tpl) => deepCopy(tpl));
    syncDynamicTemplateText();
    state.templateId = 'goodnight-blue';
    closeShareModal();
    const qrImg = $('share-qr-img');
    const shareLink = $('share-link');
    const shareLinkText = $('share-link-text');
    if (qrImg) qrImg.src = '';
    if (shareLink) { shareLink.textContent = ''; shareLink.removeAttribute('href'); }
    if (shareLinkText) shareLinkText.textContent = '';
    renderPreviewGrid();
    renderStickerPalette();
    setFooterQuote();
    setStep('welcome', 'reset');
    setStatus('Ready.');
  }

  document.addEventListener('click', (e) => {
    const countBtn = e.target.closest('[data-count]');
    if (countBtn) return setPhotoCount(Number(countBtn.getAttribute('data-count')));
    const retakeBtn = e.target.closest('[data-retake-index]');
    if (retakeBtn) return retakeOne(Number(retakeBtn.getAttribute('data-retake-index')));
    const tplBtn = e.target.closest('[data-template-id]');
    if (tplBtn) return applyTemplate(tplBtn.getAttribute('data-template-id'));
    const addStickerBtn = e.target.closest('[data-add-sticker]');
    if (addStickerBtn) return addSticker(addStickerBtn.getAttribute('data-add-sticker'));
    const addStickerGifBtn = e.target.closest('[data-add-sticker-gif]');
    if (addStickerGifBtn) return addStickerGif(addStickerGifBtn.getAttribute('data-add-sticker-gif'));
    const selectLayerBtn = e.target.closest('[data-select-layer]');
    if (selectLayerBtn) return setLayerSelection(selectLayerBtn.getAttribute('data-select-layer'));
    const editorTabBtn = e.target.closest('[data-editor-tab]');
    if (editorTabBtn) return setEditorTab(editorTabBtn.getAttribute('data-editor-tab'));

    const action = e.target.closest('[data-action]')?.getAttribute('data-action');
    if (!action) return;
    if (action === 'start-session') return startCamera();
    if (action === 'start-capture') return captureSeries();
    if (action === 'toggle-light') return toggleLight();
    if (action === 'toggle-mirror') return toggleMirror();
    if (action === 'to-editor') {
      setStep('editor');
      return;
    }
    if (action === 'to-finish') return setStep('finish', 'finish-button');
    if (action === 'camera-back') return setStep('welcome', 'camera-back');
    if (action === 'back-home') return setStep('welcome', 'camera-back');
    if (action === 'add-custom-text') return addCustomText();
    if (action === 'remove-custom-text') return removeSelectedLayer();
    if (action === 'download') return downloadFinal();
    if (action === 'share') return shareFinal();
    if (action === 'share-copy') return copyShareLink();
    if (action === 'share-native') return nativeShareLink();
    if (action === 'share-close') return closeShareModal();
    if (action === 'print') { stopSessionTimer(); return printFinal(); }
    if (action === 'reset') return resetAll();
  });

  document.addEventListener('input', (e) => {
    if (e.target.matches('#text-value, #text-color, #text-size, #text-font')) return updateSelectedTextControl();
    if (e.target.matches('#tpl-bg, #tpl-accent, #tpl-text')) {
      updateCurrentTemplate((tpl) => {
        tpl.bg = $('tpl-bg').value;
        tpl.accent = $('tpl-accent').value;
        tpl.text = $('tpl-text').value;
        tpl.stripBg = $('tpl-bg').value;
        tpl.textBlocks.forEach((block) => {
          if (block.id.startsWith('headline') || block.id.startsWith('footer')) block.color = $('tpl-text').value;
        });
      });
    }
  });

  document.addEventListener('pointerdown', (e) => {
    // Check for sticker handle first
    const handle = e.target.closest('.sticker-handle');
    if (handle && state.step === 'editor') {
      e.preventDefault();
      const handleType = handle.getAttribute('data-handle-type');
      const layerItem = handle.closest('[data-layer-id]');
      const stickerId = layerItem.getAttribute('data-layer-id');
      
      if (handleType === 'resize') {
        // Start resize drag
        state.resizing = { stickerId, startX: e.clientX };
        state.dragPointerId = e.pointerId;
        return;
      } else if (handleType === 'rotate') {
        // Start rotate drag
        state.rotating = { stickerId, startX: e.clientX };
        state.dragPointerId = e.pointerId;
        return;
      }
    }
    
    // Regular layer drag
    const item = e.target.closest('[data-layer-id]');
    if (!item || state.step !== 'editor') return;
    e.preventDefault();
    startLayerDrag(item, e.pointerId, e.clientX, e.clientY);
  });
  
  document.addEventListener('pointermove', (e) => {
    if (state.dragPointerId !== null && e.pointerId !== state.dragPointerId) return;
    
    // Handle resize
    if (state.resizing) {
      const deltaX = e.clientX - state.resizing.startX;
      resizeSticker(state.resizing.stickerId, deltaX);
      state.resizing.startX = e.clientX;
      return;
    }
    
    // Handle rotate
    if (state.rotating) {
      const deltaX = e.clientX - state.rotating.startX;
      rotateSticker(state.rotating.stickerId, deltaX);
      state.rotating.startX = e.clientX;
      return;
    }
    
    // Regular move
    moveLayer(e.clientX, e.clientY);
  });
  
  document.addEventListener('pointerup', (e) => {
    if (state.dragPointerId !== null && e.pointerId !== state.dragPointerId) return;
    
    // Clear resize/rotate state
    if (state.resizing || state.rotating) {
      state.resizing = null;
      state.rotating = null;
      state.dragPointerId = null;
      drawStrip();
      return;
    }
    
    endLayerDrag();
  });
  document.addEventListener('pointercancel', endLayerDrag);

  window.addEventListener('beforeunload', stopCamera);
  setPhotoCount(3);
  syncDynamicTemplateText();
  renderStickerPalette();
  setFilter('normal');
  setFooterQuote();
  setStep('welcome', 'init');
  setStatus('Ready. Fullscreen booth loaded.');
  loadDynamicTemplates().then(() => { renderEditor(); queueDrawStrip(); });
  loadDynamicStickers().then(() => { renderStickerPalette(); });
  renderEditor();
})();
`;

export default function Page() {
  useEffect(() => {
    if ((window as any).__pb_loaded) return;
    const el = document.createElement("script");
    el.textContent = scriptContent;
    document.body.appendChild(el);
    return () => { if (el.parentNode) el.parentNode.removeChild(el); };
  }, []);

  return (
    <main id="app-shell" className="min-h-[100dvh] bg-[#ffdff1] text-[#2f1f46]">
      <canvas id="render-canvas" className="hidden" />
      <div className="mx-auto flex min-h-[100dvh] max-w-full flex-col px-2 py-2 sm:max-w-[520px] sm:px-3 sm:py-3">
        <header className="neo-panel mb-2 flex items-center justify-between gap-2 sm:mb-3 sm:gap-3">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.22em] sm:text-[10px]">Mula Labs</p>
            <h1 className="text-lg font-black uppercase leading-none sm:text-2xl">Photo Booth</h1>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:grid sm:gap-2">
            <div className="neo-chip" id="progress-label">WELCOME</div>
            <div className="neo-chip"><span id="session-timer">∞</span></div>
          </div>
        </header>

        <div className="neo-panel mb-2 text-xs font-black uppercase sm:mb-3 sm:text-sm" id="status">Ready.</div>

        <section id="section-welcome" className="grid flex-1 content-start gap-3">
          <div className="hero-panel">
            <div className="hero-sticker hero-sticker--main">WOW</div>
            <div className="hero-sticker hero-sticker--sub">CUTE</div>
            <div className="hero-sticker hero-sticker--sub2">SNAP</div>
            <div className="hero-float hero-float--heart">💖</div>
            <div className="hero-float hero-float--spark">✨</div>
            <div className="hero-float hero-float--star">🌟</div>
            <p className="hero-kicker">simple mobile booth</p>
            <h2 className="hero-title">Shoot. Edit. Share.</h2>
            <p className="hero-copy">Capture momen lucu, retake bebas, kasih sticker, terus share hasilnya sekali tap.</p>
          </div>
          <div className="grid gap-3">
            <button data-count="3" className="neo-btn neo-btn--pink is-active">3 Photos · Rp25k</button>
            <button data-count="6" className="neo-btn neo-btn--cyan">6 Photos · Rp40k</button>
            <button data-action="start-session" className="neo-btn neo-btn--black">Start Session</button>
            <a href="/templates" className="neo-btn neo-btn--white" style={{textAlign:'center',textDecoration:'none'}}>🎨 Manage Templates</a>
          </div>
        </section>

        <section id="section-camera" className="hidden flex-1 content-start gap-3">
          <div id="camera-shell" className="camera-shell">
            <video id="camera-video" playsInline muted className="camera-video" />
            <div className="camera-mask" />
            <div className="camera-light" />
            <div className="camera-toggles">
              <button id="light-toggle" data-action="toggle-light" className="light-toggle" type="button" aria-label="Toggle light">
                <Sun className="icon-on" size={20} strokeWidth={2.5} />
                <SunMoon className="icon-off" size={20} strokeWidth={2.5} />
              </button>
              <button id="mirror-toggle" data-action="toggle-mirror" className="light-toggle" type="button" aria-label="Toggle mirror">
                <FlipHorizontal2 size={20} strokeWidth={2.5} />
              </button>
            </div>
            <div id="camera-flash" className="camera-flash" />
            <div className="camera-outline" />
            <div id="countdown" className="countdown-overlay">3</div>
            <div id="prep-countdown" className="prep-overlay">NEXT IN 5</div>
          </div>
          <div className="neo-panel grid gap-3">
            <div className="text-xs font-black uppercase tracking-[0.24em]">Capture</div>
            <h2 className="text-2xl font-black uppercase leading-none">Pose hard.</h2>
            <div className="neo-chip w-fit">Progress <span id="shot-progress">0/3</span></div>
            <button data-action="start-capture" className="neo-btn neo-btn--pink">Start Capture</button>
            <button data-action="camera-back" className="neo-btn neo-btn--white">Back</button>
          </div>
        </section>

        <section id="section-preview" className="hidden flex-1 content-start gap-3">
          <div className="neo-panel">
            <div className="text-xs font-black uppercase tracking-[0.24em]">Preview</div>
            <h2 className="text-2xl font-black uppercase leading-none">Retake selected shot.</h2>
          </div>
          <div id="preview-grid" className="grid gap-3 grid-cols-2" />
          <button data-action="to-editor" className="neo-btn neo-btn--black">Open Editor</button>
        </section>

        <section id="section-editor" className="hidden flex-1 content-start gap-2 overflow-y-auto" style={{maxHeight:'calc(100dvh - 140px)'}}>
          <div className="preview-stage">
            <div className="preview-card bg-[#fff0f6]"><img id="editor-preview-img" alt="Editor preview" className="preview-image" /></div>
            <div id="editor-overlay" className="editor-overlay" />
          </div>
          <div className="neo-panel grid gap-2">
            <div className="tab-row">
              <button data-editor-tab="template" className="neo-tab is-active">Template</button>
              <button data-editor-tab="text" className="neo-tab">Text</button>
              <button data-editor-tab="sticker" className="neo-tab">Sticker</button>
              <button data-editor-tab="style" className="neo-tab">Style</button>
            </div>

            <div data-editor-panel="template" className="grid gap-2">
              <div id="template-library" className="grid grid-cols-2 gap-2" />
            </div>

            <div data-editor-panel="text" className="hidden gap-2">
              <div className="grid grid-cols-2 gap-2">
                <button data-action="add-custom-text" className="neo-btn neo-btn--white">Add Text</button>
                <button data-action="remove-custom-text" className="neo-btn neo-btn--white">Remove</button>
              </div>
              <div id="text-layer-list" className="grid gap-2" />
              <input id="text-value" className="neo-input" placeholder="Text content" />
              <div className="grid grid-cols-3 gap-2">
                <input id="text-color" type="color" className="neo-color" defaultValue="#ffffff" />
                <input id="text-size" type="range" min="20" max="100" defaultValue="42" />
                <select id="text-font" className="neo-select" defaultValue="sans">
                  <option value="sans">Sans</option>
                  <option value="serif">Serif</option>
                  <option value="mono">Mono</option>
                  <option value="script">Script</option>
                </select>
              </div>
            </div>

            <div data-editor-panel="sticker" className="hidden gap-2">
              <div id="sticker-palette" className="grid grid-cols-4 gap-2" />
            </div>

            <div data-editor-panel="style" className="hidden gap-2">
              <label className="style-row">BG <input id="tpl-bg" type="color" className="neo-color" defaultValue="#112857" /></label>
              <label className="style-row">Accent <input id="tpl-accent" type="color" className="neo-color" defaultValue="#6ed2ff" /></label>
              <label className="style-row">Text <input id="tpl-text" type="color" className="neo-color" defaultValue="#ffffff" /></label>
              <div className="grid grid-cols-3 gap-2">
                <button data-filter="normal" className="neo-btn neo-btn--white is-active">Normal</button>
                <button data-filter="bw" className="neo-btn neo-btn--white">B&W</button>
                <button data-filter="warm" className="neo-btn neo-btn--white">Warm</button>
                <button data-filter="cool" className="neo-btn neo-btn--white">Cool</button>
                <button data-filter="fade" className="neo-btn neo-btn--white">Fade</button>
                <button data-filter="pop" className="neo-btn neo-btn--white">Pop</button>
              </div>
            </div>

            <button data-action="to-finish" className="neo-btn neo-btn--black">Finish Booth</button>
          </div>
        </section>

        <section id="section-finish" className="hidden flex-1 content-start gap-3">
          <div className="preview-card bg-[#ddfbff]"><img id="finish-preview" alt="Final preview" className="preview-image" /></div>
          <div className="neo-panel grid gap-2">
            <div className="text-xs font-black uppercase tracking-[0.24em]">Finish</div>
            <button data-action="download" className="neo-btn neo-btn--black">Download</button>
            <button data-action="share" className="neo-btn neo-btn--pink">Share</button>
            <button data-action="print" className="neo-btn neo-btn--cyan">Print</button>
            <button data-action="reset" className="neo-btn neo-btn--white">New Session</button>
          </div>
        </section>

        <div id="share-modal" className="share-modal" style={{display:'none'}}>
          <div className="share-modal__backdrop" data-action="share-close" />
          <div className="share-modal__card neo-panel">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-black uppercase tracking-[0.24em]">Share Booth</div>
              <button data-action="share-close" className="neo-btn neo-btn--white">Close</button>
            </div>
            <img id="share-qr-img" alt="Share QR" className="mx-auto h-[220px] w-[220px] rounded-[20px] border-[2px] border-[#8f73c7] bg-white p-3" />
            <a id="share-link" target="_blank" rel="noreferrer" className="hidden" />
            <div className="share-link-pill">
              <span id="share-link-text">Preparing link...</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button data-action="share-copy" className="neo-btn neo-btn--black">Salin Link</button>
              <button data-action="share-native" className="neo-btn neo-btn--cyan">Bagikan</button>
            </div>
          </div>
        </div>

        <footer className="app-footer"><span id="app-footer-text">for day🌞</span></footer>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=DM+Serif+Display:ital@0;1&family=Caveat:wght@700&family=Pacifico&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        html { -webkit-text-size-adjust: 100%; }
        body { margin: 0; overscroll-behavior: none; }
        #app-shell { overflow-x: hidden; -webkit-overflow-scrolling: touch; font-family: 'Nunito', 'Avenir Next', 'Trebuchet MS', sans-serif; }
        .neo-panel { border: 3px solid #4f3b74; border-radius: 18px; background: #fff6fc; padding: 12px; box-shadow: 5px 5px 0 #8f73c7; }
        .neo-chip { border: 2px solid #8f73c7; border-radius: 999px; background: #ffffff; color: #4f3b74; padding: 6px 10px; font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: .06em; }
        .neo-btn, .neo-tab { border: 2px solid #5d428f; border-radius: 16px; min-height: 48px; padding: 10px 12px; font-size: 13px; line-height: 1.1; font-weight: 900; text-transform: uppercase; box-shadow: 4px 4px 0 #8f73c7; transition: transform .08s ease, box-shadow .08s ease; background: #fff; color: #3e2a64; }
        .neo-btn:active, .neo-tab:active { transform: translate(2px,2px); box-shadow: 2px 2px 0 #8f73c7; }
        .neo-btn--black { background: #6d55ad; color: #fff; }
        .neo-btn--pink { background: #ff78b8; color: #2f1f46; }
        .neo-btn--cyan { background: #79efe3; color: #2f1f46; }
        .neo-btn--white { background: #fff; color: #3e2a64; }
        .is-active { background: #7a62b8 !important; color: #fff !important; border-color: #5d428f !important; }
        .neo-input, .neo-select { width: 100%; border: 2px solid #8f73c7; border-radius: 14px; background: #fff; min-height: 44px; padding: 8px 10px; font-size: 14px; font-weight: 700; color: #3e2a64; }
        .neo-color { width: 100%; min-height: 44px; border: 2px solid #8f73c7; border-radius: 12px; background: #fff; padding: 3px; cursor: pointer; }
        .style-row { display: grid; grid-template-columns: 64px 1fr; gap: 8px; align-items: center; font-size: 11px; font-weight: 900; text-transform: uppercase; }
        .hero-panel { position: relative; border: 3px solid #7a62b8; border-radius: 22px; background: linear-gradient(155deg,#ffc5e8 0%,#d7f9ff 42%,#fff1b8 100%); min-height: 38dvh; padding: 18px; box-shadow: 8px 8px 0 #b89fe7; display: grid; align-content: end; overflow: hidden; }
        .hero-sticker { position: absolute; border: 2px solid #5d428f; border-radius: 999px; padding: 8px 10px; font-size: 12px; font-weight: 900; color: #3e2a64; box-shadow: 3px 3px 0 #8f73c7; }
        .hero-sticker--main { right: 12px; top: 12px; background: #79efe3; transform: rotate(10deg); animation: float-badge-a 3.2s ease-in-out infinite; }
        .hero-sticker--sub { left: 14px; top: 14px; background: #ffe8f5; transform: rotate(-9deg); animation: float-badge-b 3.8s ease-in-out infinite; }
        .hero-sticker--sub2 { right: 26px; top: 56px; background: #fff4be; transform: rotate(-6deg); animation: float-badge-c 3.4s ease-in-out infinite; }
        .hero-float { position: absolute; font-size: 24px; filter: drop-shadow(0 4px 0 rgba(79,59,116,.25)); }
        .hero-float--heart { right: 18px; bottom: 20px; }
        .hero-float--spark { left: 22px; bottom: 34px; }
        .hero-float--star { left: 46%; top: 30%; }
        .hero-kicker { font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: .2em; }
        .hero-title { margin-top: 8px; font-size: 34px; line-height: .9; font-weight: 900; text-transform: uppercase; max-width: 9ch; text-shadow: 2px 2px 0 #fff; }
        .hero-copy { margin-top: 10px; font-size: 13px; font-weight: 700; max-width: 30ch; line-height: 1.45; }
        .float-label { position: absolute; right: 46px; top: 50%; transform: translateY(-50%); border: 2px solid #5d428f; border-radius: 999px; background: #fff; color: #5d428f; font-size: 10px; font-weight: 900; letter-spacing: .04em; text-transform: uppercase; padding: 3px 8px; white-space: nowrap; opacity: .95; }
        .camera-shell { position: relative; min-height: 52dvh; border: 3px solid #7a62b8; border-radius: 20px; overflow: hidden; background: #3c2d63; box-shadow: 5px 5px 0 #b89fe7; }
        .camera-video { width: 100%; height: 100%; min-height: 52dvh; object-fit: cover; display: block; }
        .camera-mask { position: absolute; inset: 0; background: linear-gradient(180deg,rgba(0,0,0,.12),rgba(0,0,0,.02),rgba(0,0,0,.18)); }
        .camera-light { position: absolute; inset: 0; opacity: 0; pointer-events: none; transition: opacity 180ms ease; background: radial-gradient(ellipse at center, rgba(255,255,255,0) 0 30%, rgba(255,255,255,.12) 31%, rgba(255,255,255,.28) 40%, rgba(255,255,255,.42) 56%, rgba(255,255,255,.56) 74%, rgba(255,255,255,.72) 100%); }
        .camera-shell.light-on .camera-light { opacity: 1; }
        .camera-toggles { position: absolute; top: 12px; right: 12px; z-index: 3; display: flex; gap: 8px; }
        .light-toggle { border: 2px solid #5d428f; border-radius: 999px; width: 40px; height: 40px; display: grid; place-items: center; padding: 0; background: rgba(255,255,255,.95); color: #3e2a64; box-shadow: 3px 3px 0 #b89fe7; }
        .light-toggle .icon-on, .light-toggle .icon-off { position: absolute; transition: opacity .15s ease; }
        .light-toggle .icon-on { opacity: 0; }
        .light-toggle .icon-off { opacity: 1; }
        .light-toggle.is-on .icon-on { opacity: 1; }
        .light-toggle.is-on .icon-off { opacity: 0; }
        .light-toggle.is-on { background: #fff0a8; color: #5d428f; }
        .camera-flash { position: absolute; inset: 0; display: none; opacity: 0; background: radial-gradient(circle at center, rgba(255,255,255,.98) 0%, rgba(255,255,255,.72) 40%, rgba(255,255,255,.14) 78%, rgba(255,255,255,0) 100%); mix-blend-mode: screen; pointer-events: none; }
        .camera-outline { position: absolute; inset: 12% 18%; border: 4px dashed #fff; border-radius: 999px; }
        .countdown-overlay { position: absolute; inset: 0; display: none; place-items: center; background: rgba(0,0,0,.28); color: #fff; font-size: 80px; font-weight: 900; }
        .prep-overlay { position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); display: none; border: 3px solid #111; border-radius: 16px; background: #ffe44d; padding: 8px 12px; box-shadow: 4px 4px 0 #111; font-size: 20px; font-weight: 900; text-transform: uppercase; }
        .shot-card { border: 2px solid #8f73c7; border-radius: 14px; background: #fff; padding: 8px; box-shadow: 4px 4px 0 #b89fe7; display: grid; gap: 8px; }
        .shot-card__top { border: 2px solid #8f73c7; border-radius: 999px; background: #79efe3; padding: 4px 8px; text-align: center; font-size: 10px; font-weight: 900; text-transform: uppercase; color: #3e2a64; }
        .shot-card img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border: 2px solid #8f73c7; border-radius: 10px; display: block; }
        .shot-empty { min-height: 90px; border: 2px dashed #8f73c7; border-radius: 10px; display: grid; place-items: center; font-size: 11px; font-weight: 900; text-transform: uppercase; background: #fff6fc; color: #5d428f; }
        .mini-btn { border: 2px solid #8f73c7; border-radius: 12px; background: #ffb4da; color: #3e2a64; padding: 8px 10px; font-size: 11px; font-weight: 900; text-transform: uppercase; box-shadow: 3px 3px 0 #b89fe7; }
        .preview-card { border: 2px solid #8f73c7; border-radius: 18px; padding: 8px; box-shadow: 5px 5px 0 #b89fe7; }
        .preview-stage { position: relative; }
        .preview-image { width: 100%; display: block; border: 2px solid #8f73c7; border-radius: 14px; background: #fff; aspect-ratio: 6 / 7; object-fit: contain; }
        .editor-overlay { position: absolute; inset: 8px; pointer-events: none; overflow: hidden; }
        .overlay-layer { position: absolute; transform: translate(-50%, -50%); pointer-events: auto; border: 0; background: transparent; line-height: 1; white-space: nowrap; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; }
        .overlay-layer--text { text-shadow: 0 2px 8px rgba(79,59,116,.35), 0 0 12px rgba(79,59,116,.15); }
        .overlay-layer--sticker { text-shadow: none; filter: none; background: none; }
        .overlay-layer.is-active { outline: 2px dashed #5fe4d8; outline-offset: 4px; background: transparent !important; color: inherit !important; }
        .tab-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
        .template-card { border: 2px solid #8f73c7; border-radius: 14px; background: #fff; box-shadow: 3px 3px 0 #b89fe7; padding: 6px; display: grid; gap: 6px; text-align: left; }
        .template-card__swatch { width: 100%; aspect-ratio: 1 / 1; border: 2px solid #8f73c7; border-radius: 10px; object-fit: cover; display: grid; place-items: center; font-size: 18px; font-weight: 900; }
        .template-card__meta { display: grid; gap: 2px; }
        .template-card__meta strong { font-size: 11px; line-height: 1; text-transform: uppercase; }
        .template-card__meta span { font-size: 9px; font-weight: 700; text-transform: uppercase; opacity: .7; }
        .share-modal { position: fixed; inset: 0; z-index: 80; align-items: center; justify-content: center; padding: 16px; }
        .share-modal__backdrop { position: absolute; inset: 0; background: rgba(47,31,70,.42); backdrop-filter: blur(2px); }
        .share-modal__card { position: relative; z-index: 1; width: min(100%, 360px); display: grid; gap: 12px; }
        .share-link-pill { border: 2px solid #8f73c7; border-radius: 999px; background: #fff; padding: 10px 14px; color: #4f3b74; font-size: 11px; font-weight: 900; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .app-footer { padding: 10px 10px 2px; text-align: center; font-family: 'DM Serif Display', Georgia, serif; font-style: italic; font-size: 14px; line-height: 1.45; color: #6d55ad; letter-spacing: .03em; opacity: .96; }
        #app-footer-text.typing::after { content: '|'; display: inline-block; margin-left: 2px; animation: cursor-blink .8s infinite; }
        @keyframes cursor-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        @keyframes float-badge-a { 0%,100% { transform: translateY(0) rotate(10deg); } 50% { transform: translateY(-6px) rotate(8deg); } }
        @keyframes float-badge-b { 0%,100% { transform: translateY(0) rotate(-9deg); } 50% { transform: translateY(-8px) rotate(-6deg); } }
        @keyframes float-badge-c { 0%,100% { transform: translateY(0) rotate(-6deg); } 50% { transform: translateY(-5px) rotate(-4deg); } }
        .layer-btn { border: 2px solid #111; border-radius: 12px; background: #fff; padding: 8px 10px; text-align: left; display: grid; gap: 3px; box-shadow: 3px 3px 0 #111; }
        .layer-btn strong { font-size: 11px; text-transform: uppercase; }
        .layer-btn span { font-size: 9px; font-weight: 700; opacity: .7; text-transform: uppercase; }
        .sticker-btn { min-height: 48px; border: 3px solid #111; border-radius: 14px; background: #fff; box-shadow: 3px 3px 0 #111; font-size: 24px; }
        @media (max-width: 374px) {
          .hero-title { font-size: 26px; }
          .hero-panel { min-height: 30dvh; padding: 12px; }
          .neo-btn, .neo-tab { min-height: 42px; font-size: 12px; padding: 8px 10px; }
          .neo-panel { padding: 10px; }
        }
        @media (min-width: 768px) {
          .hero-title { font-size: 48px; }
          .hero-panel { min-height: 42dvh; }
          .camera-shell { min-height: 60dvh; }
          .camera-video { min-height: 60dvh; }
          .neo-btn, .neo-tab { min-height: 54px; font-size: 14px; }
          .neo-panel { border-width: 4px; padding: 14px; }
        }
      `}</style>
    </main>
  );
}
