(() => {
  'use strict';

  const MASCOTS = [
    { slug: 'bau', vi: 'Bầu',  en: 'Gourd',   img: './assets/mascots/bau.png', rot: [0, 0] },
    { slug: 'cua', vi: 'Cua',  en: 'Crab',    img: './assets/mascots/cua.png', rot: [0, -90] },
    { slug: 'ca',  vi: 'Cá',   en: 'Fish',    img: './assets/mascots/ca.png',  rot: [0, 180] },
    { slug: 'cop', vi: 'Cọp',  en: 'Tiger',   img: './assets/mascots/cop.png', rot: [0, 90] },
    { slug: 'tom', vi: 'Tôm',  en: 'Shrimp',  img: './assets/mascots/tom.png', rot: [-90, 0] },
    { slug: 'ga',  vi: 'Gà',   en: 'Rooster', img: './assets/mascots/ga.png',  rot: [90, 0] }
  ];

  const I18N = {
    vi: {
      title: 'BẦU CUA CÁ CỌP',
      subtitle: 'Duy Print3D · Xí Ngầu 3D',
      statusReady: 'Chạm nút bên dưới để úp bát và xóc',
      statusShaking: 'Đang xóc đĩa...',
      statusClosed: 'Bát đang úp — bấm Mở Bát hoặc kéo bát để nặn!',
      statusRevealed: 'Kết quả ván này',
      bowlCenter: 'TẾT',
      bowlDragHint: 'KÉO ĐỂ NẶN',
      btnCloseShake: 'ÚP BÁT & XÓC',
      btnOpenBowl: 'MỞ BÁT',
      btnQuickRoll: 'LẮC XÍ NGẦU',
      modeBowl: 'Bát úp',
      modeQuick: 'Lắc nhanh',
      historyLabel: 'Ván gần đây',
      historyEmpty: 'Chưa có lượt xóc',
      footerCredit: 'Bàn in 3D:',
      btnHelp: 'Hướng dẫn',
      modalTitle: 'Mẹo chơi & Cài lên điện thoại',
      modalHtml: `
        <p>Bộ 3 viên xí ngầu 3D đồng bộ 100% với 6 linh vật trên bàn in 3D <strong>Bầu Cua Cá Cọp</strong> của Duy Print3D.</p>
        <ul>
          <li><strong>Nặn bát hồi hộp:</strong> Khi bát đang úp, đặt ngón tay (hoặc chuột) kéo nhẹ bát sang một bên để hé từng viên xí ngầu, kéo quá nửa bát sẽ tự mở.</li>
          <li><strong>Lắc điện thoại:</strong> Bấm biểu tượng điện thoại ở góc trên để bật cảm biến lắc tay.</li>
          <li><strong>Giữ sáng màn hình:</strong> Bấm biểu tượng mặt trời để điện thoại không tự tắt khi đặt giữa bàn chơi.</li>
          <li><strong>Dùng như App offline:</strong> Trên Chrome (Android) chọn <em>Thêm vào màn hình chính</em>; trên Safari (iPhone) chọn nút <em>Chia sẻ → Thêm vào MH chính</em>.</li>
        </ul>
      `,
      wakeOn: 'Đã bật giữ sáng màn hình',
      wakeOff: 'Đã tắt giữ sáng màn hình',
      wakeUnsupported: 'Trình duyệt không hỗ trợ giữ sáng tự động',
      shakeOn: 'Đã bật lắc điện thoại để xóc',
      shakeOff: 'Đã tắt cảm biến lắc điện thoại',
      shakeDenied: 'Chưa được cấp quyền cảm biến chuyển động'
    },
    en: {
      title: 'BAU CUA CA COP',
      subtitle: 'Duy Print3D · 3D Dice Companion',
      statusReady: 'Tap below to cover & shake the dice',
      statusShaking: 'Shaking the bowl...',
      statusClosed: 'Bowl closed — tap Reveal or drag bowl to peek!',
      statusRevealed: 'This round’s roll',
      bowlCenter: 'TẾT',
      bowlDragHint: 'DRAG TO PEEK',
      btnCloseShake: 'COVER & SHAKE',
      btnOpenBowl: 'REVEAL BOWL',
      btnQuickRoll: 'ROLL DICE',
      modeBowl: 'Bowl',
      modeQuick: 'Instant',
      historyLabel: 'Recent',
      historyEmpty: 'No rolls yet',
      footerCredit: '3D-printed board:',
      btnHelp: 'Guide',
      modalTitle: 'Tips & Install as App',
      modalHtml: `
        <p>3D dice roller matched 1:1 with the 6 mascots on Duy Print3D’s 3D-printed <strong>Bầu Cua Cá Cọp</strong> board.</p>
        <ul>
          <li><strong>Slow Peek:</strong> When the bowl is closed, drag it aside slowly with your finger or mouse to peek at each die!</li>
          <li><strong>Shake Phone:</strong> Tap the phone icon at the top to roll by physically shaking your phone.</li>
          <li><strong>Keep Screen On:</strong> Tap the sun icon so your phone/tablet stays awake on the table.</li>
          <li><strong>Offline App (PWA):</strong> Tap <em>Add to Home Screen</em> in Chrome or Safari to play offline with zero ads.</li>
        </ul>
      `,
      wakeOn: 'Keep-screen-on enabled',
      wakeOff: 'Keep-screen-on disabled',
      wakeUnsupported: 'Wake Lock not supported on this browser',
      shakeOn: 'Shake-to-roll enabled',
      shakeOff: 'Shake-to-roll disabled',
      shakeDenied: 'Motion sensor permission denied'
    }
  };

  /* -------------------- Web Audio Procedural Sound Engine -------------------- */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playThud(pitch = 120, gainVal = 0.24) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    playDiceClick(delay = 0, intensity = 1) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime + delay;

      // Short wooden/acrylic clack using filtered noise burst + woody resonance
      const bufSize = Math.floor(ctx.sampleRate * 0.032);
      const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.22));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1100 + Math.random() * 1400, t);
      filter.Q.setValueAtTime(2.6, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.24 * intensity, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.032);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(t);

      // Subtle ceramic ring overtone
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1950 + Math.random() * 650, t);
      og.gain.setValueAtTime(0.035 * intensity, t);
      og.gain.exponentialRampToValueAtTime(0.0005, t + 0.045);
      osc.connect(og);
      og.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.05);
    }

    playShakeSequence(durationMs = 820) {
      if (!this.ensure()) return;
      const hits = 14;
      for (let i = 0; i < hits; i++) {
        const progress = i / hits;
        const delay = (progress * durationMs) / 1000 + Math.random() * 0.025;
        const intensity = 0.55 + Math.sin(progress * Math.PI) * 0.65;
        this.playDiceClick(delay, intensity);
      }
    }

    playReveal() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
        gain.gain.linearRampToValueAtTime(0.11, now + idx * 0.045 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.045 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.3);
      });
    }
  }

  /* -------------------- DOM Refs -------------------- */
  const el = {
    appTitle: document.getElementById('appTitle'),
    appSubtitle: document.getElementById('appSubtitle'),
    statusPill: document.getElementById('statusPill'),
    statusText: document.getElementById('statusText'),
    arena: document.getElementById('arena'),
    bowl: document.getElementById('bowl'),
    bowlCenterText: document.getElementById('bowlCenterText'),
    bowlDragHint: document.getElementById('bowlDragHint'),
    resultBar: document.getElementById('resultBar'),
    resChips: [
      document.getElementById('resChip0'),
      document.getElementById('resChip1'),
      document.getElementById('resChip2')
    ],
    diceCubes: [
      document.getElementById('die0'),
      document.getElementById('die1'),
      document.getElementById('die2')
    ],
    dieSlots: Array.from(document.querySelectorAll('.die-slot')),
    btnPrimary: document.getElementById('btnPrimary'),
    btnPrimaryLabel: document.getElementById('btnPrimaryLabel'),
    btnModeToggle: document.getElementById('btnModeToggle'),
    modeBadge: document.getElementById('modeBadge'),
    btnReshake: document.getElementById('btnReshake'),
    btnSound: document.getElementById('btnSound'),
    btnWakeLock: document.getElementById('btnWakeLock'),
    btnShakeSensor: document.getElementById('btnShakeSensor'),
    btnLang: document.getElementById('btnLang'),
    historyLabel: document.getElementById('historyLabel'),
    historyList: document.getElementById('historyList'),
    footerCredit: document.getElementById('footerCredit'),
    btnHelp: document.getElementById('btnHelp'),
    helpModal: document.getElementById('helpModal'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    btnCloseModal: document.getElementById('btnCloseModal')
  };

  /* -------------------- State -------------------- */
  const sound = new SoundEngine();
  const state = {
    lang: localStorage.getItem('baucua_lang') === 'en' ? 'en' : 'vi',
    bowlMode: true,          // true = Classic Bowl (Cover -> Shake -> Reveal/Peek), false = Instant Roll
    phase: 'open',           // 'open' | 'shaking' | 'closed'
    currentRoll: [0, 1, 2],  // mascot indices 0..5
    spinCounts: [0, 0, 0],   // cumulative 360 rotations for smooth 3D tumbling
    history: [],
    wakeLock: null,
    wakeWanted: false,
    shakeEnabled: false,
    lastShakeAt: 0
  };

  /* -------------------- Helpers -------------------- */
  function cryptoRandomInt(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      const limit = Math.floor(0xffffffff / max) * max;
      let val = 0;
      do {
        window.crypto.getRandomValues(arr);
        val = arr[0];
      } while (val >= limit);
      return val % max;
    }
    return Math.floor(Math.random() * max);
  }

  function vibrate(pattern) {
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  function t(key) {
    return I18N[state.lang][key];
  }

  function buildDiceDOM() {
    el.diceCubes.forEach((cube) => {
      cube.innerHTML = '';
      MASCOTS.forEach((m) => {
        const face = document.createElement('div');
        face.className = `die-face f-${m.slug}`;
        const img = document.createElement('img');
        img.src = m.img;
        img.alt = m.vi;
        img.decoding = 'async';
        face.appendChild(img);
        cube.appendChild(face);
      });
    });
  }

  function applyDiePose(index, mascotIdx, instant = false) {
    const cube = el.diceCubes[index];
    const slot = el.dieSlots[index];
    const m = MASCOTS[mascotIdx];

    if (instant) {
      cube.classList.add('instant');
    } else {
      cube.classList.remove('instant');
      state.spinCounts[index] += 2 + cryptoRandomInt(2);
    }

    const spins = state.spinCounts[index];
    const rx = m.rot[0] + spins * 360;
    const ry = m.rot[1] + spins * 360;
    const rz = instant ? 0 : (Math.random() * 18 - 9);

    cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz.toFixed(1)}deg)`;

    // Subtle organic jitter in plate positions so dice never look robotic
    const jitterX = instant ? 0 : (Math.random() * 10 - 5);
    const jitterY = instant ? 0 : (Math.random() * 8 - 4);
    const baseOffsets = [
      [0, -0.175],
      [-0.185, 0.145],
      [0.185, 0.145]
    ];
    const [bx, by] = baseOffsets[index];
    slot.style.transform = `translate(calc(var(--plate-size) * ${bx} + ${jitterX.toFixed(1)}px), calc(var(--plate-size) * ${by} + ${jitterY.toFixed(1)}px))`;
  }

  function renderResultChips() {
    state.currentRoll.forEach((mIdx, i) => {
      const m = MASCOTS[mIdx];
      const chip = el.resChips[i];
      chip.querySelector('img').src = m.img;
      chip.querySelector('img').alt = m[state.lang];
      chip.querySelector('span').textContent = m[state.lang];
    });
  }

  function renderHistory() {
    el.historyList.innerHTML = '';
    if (state.history.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'history-empty';
      empty.textContent = t('historyEmpty');
      el.historyList.appendChild(empty);
      return;
    }
    state.history.forEach((round) => {
      const pill = document.createElement('div');
      pill.className = 'history-round';
      round.forEach((mIdx) => {
        const img = document.createElement('img');
        img.src = MASCOTS[mIdx].img;
        img.alt = MASCOTS[mIdx][state.lang];
        pill.appendChild(img);
      });
      el.historyList.appendChild(pill);
    });
  }

  function setStatus(text, isShaking = false) {
    el.statusText.textContent = text;
    el.statusPill.classList.toggle('shaking', isShaking);
  }

  function syncUI() {
    el.appTitle.textContent = t('title');
    el.appSubtitle.textContent = t('subtitle');
    el.bowlCenterText.textContent = t('bowlCenter');
    el.bowlDragHint.textContent = t('bowlDragHint');
    el.modeBadge.textContent = state.bowlMode ? t('modeBowl') : t('modeQuick');
    el.historyLabel.textContent = t('historyLabel');
    el.footerCredit.textContent = t('footerCredit');
    el.btnHelp.textContent = t('btnHelp');
    el.btnLang.textContent = state.lang === 'vi' ? 'EN' : 'VI';
    el.modalTitle.textContent = t('modalTitle');
    el.modalBody.innerHTML = t('modalHtml');

    if (state.phase === 'shaking') {
      el.btnPrimary.disabled = true;
      el.btnPrimary.classList.remove('state-open-bowl');
      el.btnPrimaryLabel.textContent = t('statusShaking').toUpperCase();
      setStatus(t('statusShaking'), true);
    } else if (state.phase === 'closed') {
      el.btnPrimary.disabled = false;
      el.btnPrimary.classList.add('state-open-bowl');
      el.btnPrimaryLabel.textContent = t('btnOpenBowl');
      el.resultBar.classList.add('hidden-result');
      setStatus(t('statusClosed'), false);
    } else {
      el.btnPrimary.disabled = false;
      el.btnPrimary.classList.remove('state-open-bowl');
      el.btnPrimaryLabel.textContent = state.bowlMode ? t('btnCloseShake') : t('btnQuickRoll');
      el.resultBar.classList.remove('hidden-result');
      setStatus(state.history.length > 0 ? t('statusRevealed') : t('statusReady'), false);
    }

    renderResultChips();
    renderHistory();
  }

  /* -------------------- Core Gameplay Actions -------------------- */
  function generateNewRoll() {
    state.currentRoll = [
      cryptoRandomInt(6),
      cryptoRandomInt(6),
      cryptoRandomInt(6)
    ];
  }

  function shakeWithBowl() {
    if (state.phase === 'shaking') return;

    state.phase = 'shaking';
    el.dieSlots.forEach((s) => s.classList.remove('revealed'));
    el.resultBar.classList.add('hidden-result');

    // Close bowl smoothly first
    el.bowl.classList.remove('dragging', 'is-open');
    el.bowl.style.transform = '';
    el.bowl.style.opacity = '';
    sound.playThud(110, 0.25);

    syncUI();

    setTimeout(() => {
      generateNewRoll();
      el.arena.classList.add('is-shaking');
      sound.playShakeSequence(820);
      vibrate([40, 35, 55, 35, 65, 35, 55, 35, 45]);

      // Set dice pose beneath the closed bowl
      state.currentRoll.forEach((mIdx, i) => applyDiePose(i, mIdx, true));
      renderResultChips();

      setTimeout(() => {
        el.arena.classList.remove('is-shaking');
        state.phase = 'closed';
        sound.playThud(95, 0.16);
        syncUI();
      }, 860);
    }, 240);
  }

  function revealBowl() {
    if (state.phase !== 'closed') return;
    state.phase = 'open';

    el.bowl.classList.remove('dragging');
    el.bowl.style.transform = '';
    el.bowl.style.opacity = '';
    el.bowl.classList.add('is-open');

    sound.playReveal();
    vibrate(25);
    el.dieSlots.forEach((s) => s.classList.add('revealed'));

    state.history.unshift([...state.currentRoll]);
    if (state.history.length > 10) state.history.pop();

    syncUI();
  }

  function instantRoll() {
    if (state.phase === 'shaking') return;
    state.phase = 'shaking';
    el.bowl.classList.add('is-open');
    el.dieSlots.forEach((s) => s.classList.remove('revealed'));
    el.resultBar.classList.add('hidden-result');
    syncUI();

    generateNewRoll();
    sound.playShakeSequence(640);
    vibrate([30, 40, 45, 40, 30]);
    state.currentRoll.forEach((mIdx, i) => applyDiePose(i, mIdx, false));

    setTimeout(() => {
      state.phase = 'open';
      sound.playReveal();
      el.dieSlots.forEach((s) => s.classList.add('revealed'));
      state.history.unshift([...state.currentRoll]);
      if (state.history.length > 10) state.history.pop();
      syncUI();
    }, 760);
  }

  function handlePrimaryAction() {
    if (state.phase === 'shaking') return;
    if (!state.bowlMode) {
      instantRoll();
      return;
    }
    if (state.phase === 'closed') {
      revealBowl();
    } else {
      shakeWithBowl();
    }
  }

  /* -------------------- Drag-to-Peek Bowl Interaction ("Nặn bát") -------------------- */
  function setupBowlDrag() {
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dy = 0;
    let moved = false;

    el.bowl.addEventListener('pointerdown', (e) => {
      if (state.phase !== 'closed') return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      dy = 0;
      moved = false;
      el.bowl.classList.add('dragging');
      el.bowl.setPointerCapture(pointerId);
    });

    el.bowl.addEventListener('pointermove', (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      dx = e.clientX - startX;
      dy = e.clientY - startY;
      const dist = Math.hypot(dx, dy);
      if (dist > 8) moved = true;
      const plateSize = el.arena.clientWidth || 320;
      const fade = Math.max(0.28, 1 - dist / (plateSize * 1.15));
      el.bowl.style.transform = `translate(${dx}px, ${dy}px) rotate(${(dx * 0.04).toFixed(1)}deg)`;
      el.bowl.style.opacity = fade.toFixed(2);
    });

    const endDrag = (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      el.bowl.releasePointerCapture(pointerId);
      pointerId = null;
      el.bowl.classList.remove('dragging');

      const dist = Math.hypot(dx, dy);
      const threshold = (el.arena.clientWidth || 320) * 0.36;

      if (!moved || dist >= threshold) {
        // Simple tap or dragged far enough -> reveal!
        revealBowl();
      } else {
        // Snap bowl back softly (peeked and closed back!)
        el.bowl.style.transform = '';
        el.bowl.style.opacity = '';
        sound.playThud(140, 0.1);
      }
    };

    el.bowl.addEventListener('pointerup', endDrag);
    el.bowl.addEventListener('pointercancel', endDrag);
    el.bowl.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && state.phase === 'closed') {
        e.preventDefault();
        revealBowl();
      }
    });
  }

  /* -------------------- Wake Lock API (Keep Screen On) -------------------- */
  async function requestWakeLock(showMsg = true) {
    if (!('wakeLock' in navigator)) {
      if (showMsg) setStatus(t('wakeUnsupported'));
      return;
    }
    try {
      state.wakeLock = await navigator.wakeLock.request('screen');
      state.wakeWanted = true;
      el.btnWakeLock.classList.add('active');
      if (showMsg) setStatus(t('wakeOn'));
      state.wakeLock.addEventListener('release', () => {
        if (!state.wakeWanted) el.btnWakeLock.classList.remove('active');
      });
    } catch (_) {
      state.wakeWanted = false;
      el.btnWakeLock.classList.remove('active');
    }
  }

  async function toggleWakeLock() {
    if (state.wakeWanted && state.wakeLock) {
      state.wakeWanted = false;
      try { await state.wakeLock.release(); } catch (_) {}
      state.wakeLock = null;
      el.btnWakeLock.classList.remove('active');
      setStatus(t('wakeOff'));
    } else {
      await requestWakeLock(true);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.wakeWanted) {
      requestWakeLock(false);
    }
  });

  /* -------------------- Shake Sensor (DeviceMotionEvent) -------------------- */
  function onDeviceMotion(e) {
    if (!state.shakeEnabled || state.phase === 'shaking') return;
    const acc = e.accelerationIncludingGravity || e.acceleration;
    if (!acc) return;
    const mag = Math.hypot(acc.x || 0, acc.y || 0, acc.z || 0);
    const now = Date.now();
    if (mag > 22 && now - state.lastShakeAt > 1400) {
      state.lastShakeAt = now;
      if (state.bowlMode) {
        shakeWithBowl();
      } else {
        instantRoll();
      }
    }
  }

  async function toggleShakeSensor() {
    if (state.shakeEnabled) {
      state.shakeEnabled = false;
      window.removeEventListener('devicemotion', onDeviceMotion);
      el.btnShakeSensor.classList.remove('active');
      setStatus(t('shakeOff'));
      return;
    }

    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        const res = await DeviceMotionEvent.requestPermission();
        if (res !== 'granted') {
          setStatus(t('shakeDenied'));
          return;
        }
      } catch (_) {
        setStatus(t('shakeDenied'));
        return;
      }
    }

    state.shakeEnabled = true;
    window.addEventListener('devicemotion', onDeviceMotion);
    el.btnShakeSensor.classList.add('active');
    setStatus(t('shakeOn'));
  }

  /* -------------------- Event Listeners -------------------- */
  el.btnPrimary.addEventListener('click', handlePrimaryAction);

  el.btnReshake.addEventListener('click', () => {
    if (state.phase === 'shaking') return;
    if (state.bowlMode) {
      shakeWithBowl();
    } else {
      instantRoll();
    }
  });

  el.btnModeToggle.addEventListener('click', () => {
    if (state.phase === 'shaking') return;
    state.bowlMode = !state.bowlMode;
    if (!state.bowlMode && state.phase === 'closed') {
      revealBowl();
    }
    syncUI();
  });

  el.btnSound.addEventListener('click', () => {
    sound.enabled = !sound.enabled;
    el.btnSound.classList.toggle('active', sound.enabled);
    el.btnSound.classList.toggle('muted', !sound.enabled);
    if (sound.enabled) sound.playDiceClick(0, 0.7);
  });

  el.btnWakeLock.addEventListener('click', toggleWakeLock);
  el.btnShakeSensor.addEventListener('click', toggleShakeSensor);

  el.btnLang.addEventListener('click', () => {
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    localStorage.setItem('baucua_lang', state.lang);
    syncUI();
  });

  el.btnHelp.addEventListener('click', () => {
    el.helpModal.hidden = false;
  });
  el.btnCloseModal.addEventListener('click', () => {
    el.helpModal.hidden = true;
  });
  el.helpModal.addEventListener('click', (e) => {
    if (e.target === el.helpModal) el.helpModal.hidden = true;
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !el.helpModal.hidden) {
      el.helpModal.hidden = true;
      return;
    }
    if (e.code === 'Space' && el.helpModal.hidden && document.activeElement.tagName !== 'BUTTON') {
      e.preventDefault();
      handlePrimaryAction();
    }
  });

  /* -------------------- Boot -------------------- */
  buildDiceDOM();
  state.currentRoll.forEach((mIdx, i) => applyDiePose(i, mIdx, true));
  setupBowlDrag();
  syncUI();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
