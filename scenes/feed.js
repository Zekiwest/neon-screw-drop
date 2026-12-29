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

    ctaBtn = regions.placeCenteredHitbox({
      width: 432,
      height: 92,
      hardMinWidth: 230,
      bottomGap: 24,
      avoidGap: 14
    });

    const headerY = box.top + 4;
    const headerH = 56;
    const headerBand = regions.centeredBand(headerY, headerY + headerH + 152, 12);

    const boxY = headerY + headerH + 10;
    const boxH = 84;
    const nextW = 56;
    const gap = 12;
    const totalW = Math.min(headerBand.width - 6, 456);
    const singleBoxW = Math.max(132, Math.floor((totalW - nextW - gap * 2) * 0.5));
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

    const game = getGameState();
    const spareCount = game.maxSpare || 5;
    const spareY = boxY + boxH + 30;
    const spareGap = Math.min(48, Math.floor((totalW - 48) / Math.max(1, spareCount - 1)));
    const spareStartX = cx - ((spareCount - 1) * spareGap) * 0.5;
    const spareCenters = [];
    for (let i = 0; i < spareCount; i++) {
      spareCenters.push({ x: spareStartX + i * spareGap, y: spareY });
    }

    const topBound = spareY + 30;
    const botBound = ctaBtn.y - 12;
    const stageBand = regions.centeredBand(topBound, botBound, 10);
    const availW = stageBand.width - 6;
    const availH = Math.max(240, botBound - topBound);
    const size = Math.max(250, Math.min(440, availW, availH));
    const stageCy = (topBound + botBound) * 0.5;

    metrics = {
      header: { x: cx - Math.min(totalW, 444) * 0.5, y: headerY, w: Math.min(totalW, 444), h: headerH },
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

      if (type === 'pointerdown') {
        if (hitRect(pt, ctaBtn)) {
          ctaDown = true;
          app.invalidate();
          return;
        }
        ctaDown = false;
        if (!app.regions.isPointInteractive(pt, 0)) return;
        const game = getGameState();
        if (game.won && game.winAnimT > 0.75) {
          autoNextTimer = 0;
          loadLevel((game.levelId + 1) % 4);
          computeLayout();
          app.invalidate();
          return;
        }
        tryTapBoardAt(pt, app, true);
        return;
      }

      if (type === 'pointerup') {
        const wasCta = ctaDown;
        ctaDown = false;
        if (wasCta && hitRect(pt, ctaBtn)) {
          app.vibrate();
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

      const hd = metrics.header;
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = '#0f172a';
      roundRectPath(ctx, hd.x, hd.y, hd.w, hd.h, 28);
      ctx.fill();
      ctx.lineWidth = 2.0;
      ctx.strokeStyle = '#38bdf8';
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 21px ' + font;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('霓虹拧螺丝 · ' + game.toy.name, hd.x + 20, hd.y + hd.h * 0.5);

      ctx.fillStyle = '#00f5d4';
      ctx.font = 'bold 18px ' + font;
      ctx.textAlign = 'right';
      ctx.fillText(game.clearedScrews + '/' + game.totalScrews, hd.x + hd.w - 20, hd.y + hd.h * 0.5);
      ctx.restore();

      drawToolboxesAndBuffer(ctx, font, metrics);
      drawStageBoard(ctx, font, metrics.stage);

      if (game.clearedScrews === 0 && !game.won) {
        const st = metrics.stage;
        ctx.save();
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = '#090d16';
        roundRectPath(ctx, st.cx - 156, st.y + st.size - 42, 312, 38, 19);
        ctx.fill();
        ctx.strokeStyle = '#00f5d4';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 17px ' + font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('点击发光亮色螺丝 · 破封解救仙灵', st.cx, st.y + st.size - 23);
        ctx.restore();
      }

      if (ctaBtn) {
        ctx.save();
        const pressY = ctaDown ? 3 : 0;
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = '#020617';
        roundRectPath(ctx, ctaBtn.x, ctaBtn.y + 6, ctaBtn.w, ctaBtn.h, 46);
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
        roundRectPath(ctx, ctaBtn.x, ctaBtn.y + pressY, ctaBtn.w, ctaBtn.h, 46);
        ctx.fill();

        ctx.lineWidth = 2.8;
        ctx.strokeStyle = '#fef9c3';
        ctx.stroke();

        ctx.fillStyle = '#08101d';
        ctx.font = 'bold 24px ' + font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const label = game.won
          ? '破封成功！进幻境救全部8位仙灵 ▶'
          : '进入幻境 · 用重锤磁吸解救16关 ▶';
        ctx.fillText(label, ctaBtn.x + ctaBtn.w * 0.5, ctaBtn.y + ctaBtn.h * 0.5 + pressY);
        ctx.restore();
      }

      ctx.restore();
    }
  };
}
