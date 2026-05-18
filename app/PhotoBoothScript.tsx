"use client";

import { useEffect } from "react";

const script = String.raw`
(() => {
  window.__pb_loaded = true;
  const state = {
    step: 'welcome',
    stream: null,
    shots: [],
    frame: 'sunset',
    filter: 'normal',
    finalImage: null,
    countdownTimer: null,
  };

  const FRAMES = {
    sunset: { name: 'Sunset Pop', colors: ['#1f1147', '#ff7a59', '#ffd166'], label: 'MAKE IT FUN' },
    mint: { name: 'Mint Party', colors: ['#052e2b', '#34d399', '#d1fae5'], label: 'GOOD VIBES ONLY' },
    midnight: { name: 'Midnight Glow', colors: ['#09090b', '#312e81', '#a855f7'], label: 'OWN THE MOMENT' },
  };

  const $ = (id) => document.getElementById(id);
  const sections = ['welcome', 'camera', 'preview', 'frame', 'filter', 'finish'];

  function setStep(step) {
    state.step = step;
    sections.forEach((name) => {
      const el = $('section-' + name);
      if (el) el.style.display = name === step ? 'grid' : 'none';
    });
    const progress = $('progress-label');
    if (progress) progress.textContent = step.toUpperCase();
  }

  function setStatus(text) {
    const el = $('status');
    if (el) el.textContent = text;
  }

  async function startCamera() {
    try {
      setStatus('Requesting camera permission...');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      state.stream = stream;
      const video = $('camera-video');
      video.srcObject = stream;
      await video.play();
      setStatus('Camera ready.');
      setStep('camera');
    } catch (err) {
      console.error(err);
      setStatus('Camera blocked. Allow permission and refresh.');
      alert('Camera access failed. Allow webcam permission first.');
    }
  }

  function stopCamera() {
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
    }
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function drawStrip(frameKey = state.frame, filter = state.filter) {
    if (!state.shots.length) return null;
    const canvas = $('render-canvas');
    const ctx = canvas.getContext('2d');
    const frame = FRAMES[frameKey];
    const width = 900;
    const height = 1400;
    canvas.width = width;
    canvas.height = height;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, frame.colors[0]);
    grad.addColorStop(0.5, frame.colors[1]);
    grad.addColorStop(1, frame.colors[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(36, 36, width - 72, height - 72);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 58px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('PHOTO BOOTH', width / 2, 88);

    const slotW = 680;
    const slotH = 310;
    const slotX = 110;
    const slotY = 150;
    const slotGap = 36;

    state.shots.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        const y = slotY + index * (slotH + slotGap);
        ctx.save();
        if (filter === 'bw') ctx.filter = 'grayscale(1)';
        if (filter === 'warm') ctx.filter = 'sepia(0.45) saturate(1.1)';
        if (filter === 'cool') ctx.filter = 'saturate(0.9) hue-rotate(180deg)';
        ctx.fillStyle = '#fff';
        ctx.fillRect(slotX - 14, y - 14, slotW + 28, slotH + 28);
        ctx.drawImage(img, slotX, y, slotW, slotH);
        ctx.restore();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 10;
        ctx.strokeRect(slotX - 18, y - 18, slotW + 36, slotH + 36);

        if (index === state.shots.length - 1) {
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 34px Arial';
          ctx.fillText(frame.label, width / 2, 1280);
          ctx.font = '500 24px Arial';
          ctx.fillText(new Date().toLocaleString('en-US'), width / 2, 1322);
          state.finalImage = canvas.toDataURL('image/png', 1);
          updateFinishPreview();
          updateFramePreview();
        }
      };
    });
  }

  function updatePreviewGrid() {
    const grid = $('preview-grid');
    grid.innerHTML = '';
    state.shots.forEach((src, index) => {
      const item = document.createElement('div');
      item.className = 'shot-card';
      item.innerHTML = '<img src="' + src + '" alt="Shot ' + (index + 1) + '" />';
      grid.appendChild(item);
    });
  }

  function updateFramePreview() {
    const ids = ['frame-preview', 'filter-preview'];
    ids.forEach((id) => {
      const img = $(id);
      if (img && state.finalImage) img.src = state.finalImage;
    });
  }

  function updateFinishPreview() {
    const img = $('finish-preview');
    if (img && state.finalImage) img.src = state.finalImage;
  }

  async function runCaptureSequence() {
    const video = $('camera-video');
    const snap = document.createElement('canvas');
    const countdown = $('countdown');
    const shotCount = 3;
    state.shots = [];
    $('shot-progress').textContent = '0/' + shotCount;

    for (let i = 0; i < shotCount; i += 1) {
      for (let count = 3; count >= 1; count -= 1) {
        countdown.textContent = String(count);
        countdown.style.display = 'grid';
        await wait(800);
      }
      countdown.style.display = 'none';
      snap.width = video.videoWidth || 1280;
      snap.height = video.videoHeight || 720;
      const sctx = snap.getContext('2d');
      sctx.drawImage(video, 0, 0, snap.width, snap.height);
      state.shots.push(snap.toDataURL('image/jpeg', 0.95));
      $('shot-progress').textContent = (i + 1) + '/' + shotCount;
      await wait(450);
    }

    updatePreviewGrid();
    setStep('preview');
    setStatus('3 shots captured.');
  }

  function applyFrame(frameKey) {
    state.frame = frameKey;
    document.querySelectorAll('[data-frame]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-frame') === frameKey);
    });
    drawStrip();
  }

  function applyFilter(filter) {
    state.filter = filter;
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-filter') === filter);
    });
    drawStrip();
  }

  function downloadFinal() {
    if (!state.finalImage) return;
    const a = document.createElement('a');
    a.href = state.finalImage;
    a.download = 'photo-booth-strip-' + Date.now() + '.png';
    a.click();
  }

  async function shareFinal() {
    if (!state.finalImage) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Photo Booth', text: 'My photo booth strip', url: state.finalImage });
        return;
      } catch (err) {}
    }
    await navigator.clipboard.writeText(state.finalImage);
    alert('Image data copied.');
  }

  function printFinal() {
    if (!state.finalImage) return;
    const win = window.open('', '_blank', 'width=1000,height=1400');
    win.document.write('<html><head><title>Print</title><style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#111}img{max-width:100%;max-height:100vh}</style></head><body><img src="' + state.finalImage + '" /><script>window.onload=()=>window.print()<\\/script></body></html>');
    win.document.close();
  }

  function resetAll() {
    state.shots = [];
    state.finalImage = null;
    state.frame = 'sunset';
    state.filter = 'normal';
    $('preview-grid').innerHTML = '';
    $('frame-preview').removeAttribute('src');
    $('finish-preview').removeAttribute('src');
    setStep('welcome');
    setStatus('Ready.');
  }

  document.addEventListener('click', async (e) => {
    const target = e.target.closest('[data-action], [data-frame], [data-filter]');
    if (!target) return;

    const action = target.getAttribute('data-action');
    if (action === 'start-session') return startCamera();
    if (action === 'start-capture') return runCaptureSequence();
    if (action === 'retake') return setStep('camera');
    if (action === 'to-frame') { drawStrip(); return setStep('frame'); }
    if (action === 'to-filter') return setStep('filter');
    if (action === 'to-finish') { drawStrip(); return setStep('finish'); }
    if (action === 'download') return downloadFinal();
    if (action === 'share') return shareFinal();
    if (action === 'print') return printFinal();
    if (action === 'reset') return resetAll();

    const frameKey = target.getAttribute('data-frame');
    if (frameKey) return applyFrame(frameKey);
    const filter = target.getAttribute('data-filter');
    if (filter) return applyFilter(filter);
  });

  window.addEventListener('beforeunload', stopCamera);
  applyFrame('sunset');
  applyFilter('normal');
  setStep('welcome');
  setStatus('Ready. JS loaded.');
})();
`;

export default function PhotoBoothScript() {
  useEffect(() => {
    // Avoid double-injection in dev strict mode
    if (document.getElementById("photo-booth-inline")) return;

    const el = document.createElement("script");
    el.id = "photo-booth-inline";
    el.textContent = script;
    document.body.appendChild(el);
  }, []);

  return null;
}
