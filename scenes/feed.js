import { DESIGN_W } from '../safe-layout.js';
import {
  getGameState,
  loadLevel,
  updateStageMetrics,
  tryTapBoardAt,
  stepEngine,
  roundRectPath,
  drawFullBackground,
  drawToolboxesAndBuffer,
  drawStageBoard
} from '../screw-engine.js';

export function createScene() {
  let app = null;
  let metrics = null;
  let ctaBtn = null;
  let ctaDown = false;
  let autoNextTimer = 0;

  function computeLayout() {
    if (!app || !app.regions) return;
    const regions = app.regions;
    const box = regions.box;
    const cx = DESIGN_W * 0.5;

    // Sole main CTA button (>=88px height, customDetailEntryButton: true)
    ctaBtn = regions.placeCenteredHitbox({
      width: 388,
      height: 90,
      hardMinWidth: 210,
      bottomGap: 16
    });

    const headerY = box.top + 4;
    const headerH = 52;
    const headerBand = regions.centeredBand(headerY, headerY + headerH + 140, 12);

    // 2 Active Color Toolboxes + Next-Box Badge centered symmetrically
    const boxY = headerY + headerH + 10;
    const boxH = 74;
    const nextW = 50;
    const gap = 12;
    const totalW = Math.min(headerBand.width - 8, 434);
    const singleBoxW = Math.max(126, Math.floor((totalW - nextW - gap * 2) * 0.5));
    const groupW = singleBoxW * 2 + nextW + gap * 2;
    const groupLeft = cx - groupW * 0.5;

    const boxes = [
      { x: groupLeft, y: boxY, w: singleBoxW, h: boxH },
      { x: groupLeft + singleBoxW + gap, y: boxY, w: singleBoxW, h: boxH }
    ];
    const nextPreview = {
      x: groupLeft + (singleBoxW + gap) * 2,
      y: boxY + 9,
      w: nextW,
      h: boxH - 18
    };

    // 5 Spare Buffer Holes centered symmetrically
    const game = getGameState();
    const spareCount = game.maxSpare || 5;
    const spareY = boxY + boxH + 28;
    const spareGap = Math.min(46, Math.floor((totalW - 44) / Math.max(1, spareCount - 1)));
    const spareStartX = cx - ((spareCount - 1) * spareGap) * 0.5;
    const spareCenters = [];
    for (let i = 0; i < spareCount; i++) {
      spareCenters.push({ x: spareStartX + i * spareGap, y: spareY });
    }

    // Concentric central gameplay stage vertically centered between spare bar and bottom CTA!
    const topBound = spareY + 28;
    const botBound = ctaBtn.y - 12;
    const stageBand = regions.centeredBand(topBound, botBound, 10);
    const availW = stageBand.width - 6;
    const availH = Math.max(240, botBound - topBound);
    const size = Math.max(250, Math.min(436, availW, availH));
    const stageCy = (topBound + botBound) * 0.5;

    metrics = {
      header: { x: cx - Math.min(totalW, 420) * 0.5, y: headerY, w: Math.min(totalW, 420), h: headerH },
      boxes,
      nextPreview,
      spareCenters,
      stage: {
        x: cx - size * 0.5,
        y: stageCy - size * 0.5,
        size,
        cx,
        cy: stageCy,
        scale: size / 440
      }
    };
    updateStageMetrics(metrics);
  }

  function hitRect(pt, r) {
    return Boolean(pt && r && pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h);
  }

  return {
    mount(nextApp) {
      app = nextApp;
      ctaDown = false;
      autoNextTimer = 0;
      computeLayout();
    },

    unmount() {
      ctaDown = false;
    },

    onLayout() {
      computeLayout();
    },

    update(dt) {
      const keep = stepEngine(dt, app);
      const game = getGameState();
      if (game.won) {
        autoNextTimer += dt;
        if (autoNextTimer >= 2.8) {
          autoNextTimer = 0;
          loadLevel((game.levelId + 1) % 4);
          computeLayout();
          return true;
        }
        return true;
      }
      autoNextTimer = 0;
      return keep;
    },

    onPointer(type, pt) {
      if (!app || !metrics || !pt) return;
      if (!app.regions.isPointInteractive(pt, 0)) {
        if (type === 'pointerup' || type === 'pointercancel') ctaDown = false;
        return;
      }

      if (type === 'pointerdown') {
        if (hitRect(pt, ctaBtn)) {
          ctaDown = true;
          app.invalidate();
          return;
        }
        ctaDown = false;
        const game = getGameState();
        if (game.won && game.winAnimT > 0.75) {
          autoNextTimer = 0;
          loadLevel((game.levelId + 1) % 4);
          computeLayout();
          app.invalidate();
          return;
        }
        // Pure independent single-tap unbolting!
        tryTapBoardAt(pt, app, true);
        return;
      }

      if (type === 'pointerup') {
        const wasCta = ctaDown;
        ctaDown = false;
        if (wasCta && hitRect(pt, ctaBtn)) {
          if (typeof dy !== 'undefined' && typeof dy.enterDetail === 'function') {
            dy.enterDetail();
          }
        }
        app.invalidate();
        return;
      }

      if (type === 'pointercancel') {
        ctaDown = false;
        app.invalidate();
      }
    },

    render(ctx) {
      if (!app || !metrics) return;
      const game = getGameState();
      const font = app.font;

      drawFullBackground(ctx, app.canvas);

      ctx.save();
      app.applyDesignTransform(ctx);

      // 1. Top Header Pill
      const hd = metrics.header;
      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = '#0f172a';
      roundRectPath(ctx, hd.x, hd.y, hd.w, hd.h, 26);
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#38bdf8';
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 18px ' + font;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('霓虹拧螺丝 · ' + game.toy.name, hd.x + 18, hd.y + hd.h * 0.5);

      ctx.fillStyle = '#00f5d4';
      ctx.font = 'bold 15px ' + font;
      ctx.textAlign = 'right';
      ctx.fillText('已拆 ' + game.clearedScrews + '/' + game.totalScrews, hd.x + hd.w - 18, hd.y + hd.h * 0.5);
      ctx.restore();

      // 2. Active Color Toolboxes + 5 Spare Buffer Holes
      drawToolboxesAndBuffer(ctx, font, metrics);

      // 3. Concentric Holographic Toy Capsule & Swinging Neon Acrylic Plates
      drawStageBoard(ctx, font, metrics.stage);

      // Subtle single-tap guidance pill before first tap
      if (game.clearedScrews === 0 && !game.won) {
        const st = metrics.stage;
        ctx.save();
        ctx.globalAlpha = 0.88;
        ctx.fillStyle = '#090d16';
        roundRectPath(ctx, st.cx - 134, st.y + st.size - 38, 268, 34, 17);
        ctx.fill();
        ctx.strokeStyle = '#00f5d4';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 14px ' + font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('点击外层亮色螺丝 · 拆板救手办', st.cx, st.y + st.size - 21);
        ctx.restore();
      }

      // 4. Sole Main CTA Button (dy.enterDetail)
      if (ctaBtn) {
        ctx.save();
        const pressY = ctaDown ? 3 : 0;
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = '#020617';
        roundRectPath(ctx, ctaBtn.x, ctaBtn.y + 6, ctaBtn.w, ctaBtn.h, 45);
        ctx.fill();

        ctx.globalAlpha = 1.0;
        const btnGrad = ctx.createLinearGradient(ctaBtn.x, ctaBtn.y, ctaBtn.x + ctaBtn.w, ctaBtn.y + ctaBtn.h);
        if (game.won) {
          btnGrad.addColorStop(0, '#00f5d4');
          btnGrad.addColorStop(1, '#38bdf8');
        } else {
          btnGrad.addColorStop(0, '#fbbf24');
          btnGrad.addColorStop(1, '#f59e0b');
        }
        ctx.fillStyle = btnGrad;
        roundRectPath(ctx, ctaBtn.x, ctaBtn.y + pressY, ctaBtn.w, ctaBtn.h, 45);
        ctx.fill();

        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#fef9c3';
        ctx.stroke();

        ctx.fillStyle = '#08101d';
        ctx.font = 'bold 20px ' + font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const label = game.won
          ? '手办已解救！进工坊挑战16关 ▶'
          : '进入工坊 · 解锁重锤磁吸与16关 ▶';
        ctx.fillText(label, ctaBtn.x + ctaBtn.w * 0.5, ctaBtn.y + ctaBtn.h * 0.5 + pressY);
        ctx.restore();
      }

      ctx.restore();
    }
  };
}
