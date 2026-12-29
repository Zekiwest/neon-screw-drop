function makePool(createAudio, count, volume) {
  const items = [];
  for (let i = 0; i < count; i++) {
    try {
      const el = createAudio();
      el.preload = 'auto';
      el.volume = volume;
      const entry = { el, ready: false };
      el.addEventListener('canplay', function () {
        entry.ready = true;
      });
      items.push(entry);
    } catch (e) {}
  }
  let cursor = 0;
  return function play() {
    if (!items.length) return;
    const item = items[cursor % items.length];
    cursor = (cursor + 1) % items.length;
    try {
      if (item.ready && item.el.paused === false) {
        item.el.currentTime = 0;
      } else if (item.ready && item.el.currentTime > 0) {
        item.el.currentTime = 0;
      }
      const p = item.el.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  };
}

export function createAudioEngine() {
  const drills = [
    makePool(function () { return new Audio('assets/audio/drill_01.mp3'); }, 3, 0.78),
    makePool(function () { return new Audio('assets/audio/drill_02.mp3'); }, 3, 0.78),
    makePool(function () { return new Audio('assets/audio/drill_03.mp3'); }, 3, 0.78)
  ];
  const drops = [
    makePool(function () { return new Audio('assets/audio/plate_drop_01.mp3'); }, 2, 0.80),
    makePool(function () { return new Audio('assets/audio/plate_drop_02.mp3'); }, 2, 0.80)
  ];
  const slotPlay = makePool(function () { return new Audio('assets/audio/box_slot.mp3'); }, 3, 0.68);
  const latchPlay = makePool(function () { return new Audio('assets/audio/box_latch.mp3'); }, 2, 0.82);
  const swingPlay = makePool(function () { return new Audio('assets/audio/plate_swing.mp3'); }, 2, 0.66);
  const blockedPlay = makePool(function () { return new Audio('assets/audio/blocked_tick.mp3'); }, 2, 0.64);
  const smashPlay = makePool(function () { return new Audio('assets/audio/glass_smash.mp3'); }, 2, 0.82);
  const magnetPlay = makePool(function () { return new Audio('assets/audio/magnet_zap.mp3'); }, 2, 0.78);
  const winPlay = makePool(function () { return new Audio('assets/audio/win_fanfare.mp3'); }, 1, 0.84);

  let bgm = null;
  let active = true;
  let dropCursor = 0;

  try {
    bgm = new Audio('assets/audio/bgm.mp3');
    bgm.preload = 'auto';
    bgm.loop = true;
    bgm.volume = 0.24;
  } catch (e) {}

  function ensureBgm() {
    if (!active || !bgm || !bgm.paused) return;
    try {
      const p = bgm.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  }

  function setForeground(visible) {
    active = Boolean(visible);
    if (!bgm) return;
    if (!active) {
      try { bgm.pause(); } catch (e) {}
    } else {
      ensureBgm();
    }
  }

  function playDrill(step = 0) {
    if (!active) return;
    ensureBgm();
    drills[Math.abs(step) % drills.length]();
  }

  function playSlot() {
    if (!active) return;
    slotPlay();
  }

  function playLatch() {
    if (!active) return;
    ensureBgm();
    latchPlay();
  }

  function playSwing() {
    if (!active) return;
    swingPlay();
  }

  function playDrop() {
    if (!active) return;
    dropCursor = (dropCursor + 1) % drops.length;
    drops[dropCursor]();
  }

  function playBlocked() {
    if (!active) return;
    ensureBgm();
    blockedPlay();
  }

  function playSmash() {
    if (!active) return;
    ensureBgm();
    smashPlay();
  }

  function playMagnet() {
    if (!active) return;
    ensureBgm();
    magnetPlay();
  }

  function playWin() {
    if (!active) return;
    ensureBgm();
    winPlay();
  }

  return {
    ensureBgm,
    setForeground,
    playDrill,
    playSlot,
    playLatch,
    playSwing,
    playDrop,
    playBlocked,
    playSmash,
    playMagnet,
    playWin
  };
}
