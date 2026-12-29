import { pointerToCanvasUV } from './pointer-coordinates.js';
import { DESIGN_W, DESIGN_H, resolveSafeRegions } from './safe-layout.js';
import { createCloudStore } from './cloud-progress.js';
import { createAudioEngine } from './audio-pool.js';
import { initAssetLoader, preloadRemainingToys } from './screw-engine.js';
import { createScene as createFeedScene } from './scenes/feed.js';

const ready = dy.deferFeedReady();
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let dpr = 1;
let scale = 1;
let ox = 0;
let oy = 0;

let visible = true;
let wantedScene = 'feed';
let activeScene = null;
const feedScene = createFeedScene();
let detailScene = null;
let detailLoading = null;

let safeSnapshot = null;
let safeSub = null;
let frameId = null;
let lastFrameMs = performance.now();
let readyReported = false;
let initialArtReady = false;
let fontStack = 'sans-serif';

const audio = createAudioEngine();
const store = createCloudStore(function () {
  invalidate();
});

function applyCanvasSize() {
  dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
  const vw = Math.max(1, window.innerWidth || 360);
  const vh = Math.max(1, window.innerHeight || 780);
  const nextW = Math.max(1, Math.round(vw * dpr));
  const nextH = Math.max(1, Math.round(vh * dpr));
  if (canvas.width !== nextW) canvas.width = nextW;
  if (canvas.height !== nextH) canvas.height = nextH;
  scale = Math.min(canvas.width / DESIGN_W, canvas.height / DESIGN_H);
  ox = (canvas.width - DESIGN_W * scale) * 0.5;
  oy = (canvas.height - DESIGN_H * scale) * 0.5;
}

function toDesign(logicalX, logicalY) {
  return {
    x: (logicalX * dpr - ox) / scale,
    y: (logicalY * dpr - oy) / scale
  };
}

function pointerToDesign(event) {
  const uv = pointerToCanvasUV(event, canvas);
  if (!uv) return null;
  return {
    x: (uv.x * canvas.width - ox) / scale,
    y: (uv.y * canvas.height - oy) / scale
  };
}

const app = {
  canvas,
  store,
  audio,
  regions: null,
  get box() {
    return this.regions ? this.regions.box : null;
  },
  get font() {
    return fontStack;
  },
  applyDesignTransform(targetCtx) {
    targetCtx.setTransform(scale, 0, 0, scale, ox, oy);
  },
  vibrate() {
    if (typeof dy !== 'undefined' && typeof dy.vibrateShort === 'function') {
      try {
        dy.vibrateShort({});
      } catch (e) {}
    }
  },
  invalidate
};

function rebuildLayout() {
  applyCanvasSize();
  app.regions = resolveSafeRegions(safeSnapshot, wantedScene, toDesign);
  if (activeScene && typeof activeScene.onLayout === 'function') {
    activeScene.onLayout();
  }
}

function loadEmbeddedFont() {
  try {
    const loadedName = dy && typeof dy.loadFont === 'function'
      ? dy.loadFont('fonts/GameFont-Subset.ttf')
      : '';
    if (loadedName) {
      fontStack = loadedName + ', sans-serif';
      invalidate();
      return;
    }
  } catch (e) {}

  if (typeof FontFace === 'function' && typeof document !== 'undefined' && document.fonts) {
    try {
      const face = new FontFace('NeonScrewFont', 'url(fonts/GameFont-Subset.ttf)');
      face.load().then(
        function (loaded) {
          document.fonts.add(loaded);
          fontStack = 'NeonScrewFont, sans-serif';
          invalidate();
        },
        function () {}
      );
    } catch (e) {}
  }
}

function preloadDetailModule() {
  if (detailScene || detailLoading) return detailLoading;
  detailLoading = import('./scenes/detail.js')
    .then(function (mod) {
      detailScene = mod.createScene();
      if (visible && wantedScene === 'detail') {
        mountScene(detailScene);
      }
      return detailScene;
    })
    .catch(function (err) {
      console.error('Failed to load detail scene:', err);
    })
    .finally(function () {
      detailLoading = null;
    });
  return detailLoading;
}

function mountScene(nextScene) {
  if (activeScene === nextScene) {
    rebuildLayout();
    invalidate();
    return;
  }
  if (activeScene && typeof activeScene.unmount === 'function') {
    activeScene.unmount();
  }
  activeScene = nextScene;
  rebuildLayout();
  if (activeScene && typeof activeScene.mount === 'function') {
    activeScene.mount(app);
  }
  invalidate();
}

function syncActiveScene() {
  if (!visible) return;
  if (wantedScene === 'feed') {
    mountScene(feedScene);
    return;
  }
  if (detailScene) {
    mountScene(detailScene);
    return;
  }
  void preloadDetailModule();
}

function reportReadyIfPainted() {
  if (readyReported || !initialArtReady || !activeScene) return;
  activeScene.render(ctx);
  readyReported = true;
  ready();
  void store.start();
  preloadRemainingToys();
  void preloadDetailModule();
}

function frame(now) {
  frameId = null;
  if (!visible || !activeScene) return;
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameMs) / 1000));
  lastFrameMs = now;
  const keepGoing = activeScene.update(dt) !== false;
  activeScene.render(ctx);

  if (!readyReported && initialArtReady) {
    readyReported = true;
    ready();
    void store.start();
    preloadRemainingToys();
    void preloadDetailModule();
  }

  if (keepGoing && frameId === null) {
    frameId = requestAnimationFrame(frame);
  }
}

function invalidate() {
  if (!visible || frameId !== null) return;
  lastFrameMs = performance.now();
  frameId = requestAnimationFrame(frame);
}

canvas.addEventListener('pointerdown', function (e) {
  if (!visible || !activeScene) return;
  activeScene.onPointer('pointerdown', pointerToDesign(e), e);
});
canvas.addEventListener('pointermove', function (e) {
  if (!visible || !activeScene || wantedScene !== 'detail') return;
  activeScene.onPointer('pointermove', pointerToDesign(e), e);
});
canvas.addEventListener('pointerup', function (e) {
  if (!visible || !activeScene) return;
  activeScene.onPointer('pointerup', pointerToDesign(e), e);
});
canvas.addEventListener('pointercancel', function (e) {
  if (!visible || !activeScene) return;
  activeScene.onPointer('pointercancel', pointerToDesign(e), e);
});

window.addEventListener('resize', function () {
  if (!safeSub || !safeSub.supportsChanges) {
    if (typeof dy !== 'undefined' && typeof dy.refreshSafeArea === 'function') {
      safeSnapshot = dy.refreshSafeArea();
    }
  }
  rebuildLayout();
  invalidate();
});

safeSub = dy.watchSafeArea(function (nextSnap) {
  safeSnapshot = nextSnap;
  rebuildLayout();
  invalidate();
});

window.addEventListener('pagehide', function (event) {
  if (event && event.persisted) return;
  if (safeSub && typeof safeSub.unsubscribe === 'function') {
    safeSub.unsubscribe();
  }
});

function onLifecycle(state) {
  if (state.type === 'hide' || state.visible === false) {
    visible = false;
    audio.setForeground(false);
    if (frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }
    return;
  }
  visible = true;
  audio.setForeground(true);
  if (state.type === 'show') {
    lastFrameMs = performance.now();
    void store.start();
  }
  wantedScene = state.scene || 'feed';
  syncActiveScene();
  invalidate();
}

loadEmbeddedFont();
rebuildLayout();
dy.onLifecycleChange(onLifecycle);

initAssetLoader(
  function onFirstArtDecoded() {
    initialArtReady = true;
    reportReadyIfPainted();
    invalidate();
  },
  function onAssetRepaint() {
    invalidate();
  }
);

invalidate();
