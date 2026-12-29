import { DESIGN_W } from '../safe-layout.js';
import { TOTAL_LEVELS } from '../cloud-progress.js';
import {
  LEVEL_BLUEPRINTS,
  TOY_CATALOG,
  getGameState,
  getToyImage,
  loadLevel,
  updateStageMetrics,
  tryTapBoardAt,
  useMagnetTool,
  useExpandTool,
  useHammerTool,
  stepEngine,
  roundRectPath,
  drawFullBackground,
  drawToolboxesAndBuffer,
  drawStageBoard
} from '../screw-engine.js';

export function createScene() {
  let app = null;
  let metrics = null;
  let cabinetOpen = false;
  let pressedKey = '';

  function computeLayout() {
    if (!app || !app.regions) return;
    const regions = app.regions;
    const box = regions.box;
    const cx = DESIGN_W * 0.5;
    const band = regions.centeredBand(box.top, box.bottom, 10);
    const contentW = Math.min(540, band.width);
    const leftX = cx - contentW * 0.5;

    // Top Header Bar with >= 88x88 hitboxes on both action buttons
    const topY = box.top + 2;
    const topBtnH = 88;
    const resetBtn = { x: leftX, y: topY, w: 106, h: topBtnH };
    const cabinetBtn = { x: leftX + contentW - 118, y: topY, w: 118, h: topBtnH };
    const titleCard = {
      x: resetBtn.x + resetBtn.w + 10,
      y: topY + 8,
      w: Math.max(140, cabinetBtn.x - (resetBtn.x + resetBtn.w) - 20),
      h: 72
    };

    // Active 2 Toolboxes + Next-Box Preview
    const boxY = topY + topBtnH + 8;
    const boxH = 76;
    const nextW = 54;
    const gap = 14;
    const boxGroupW = Math.min(contentW, 468);
    const singleBoxW = Math.max(134, Math.floor((boxGroupW - nextW - gap * 2) * 0.5));
    const actualGroupW = singleBoxW * 2 + nextW + gap * 2;
    const groupLeft = cx - actualGroupW * 0.5;

    const boxes = [
      { x: groupLeft, y: boxY, w: singleBoxW, h: boxH },
      { x: groupLeft + singleBoxW + gap, y: boxY, w: singleBoxW, h: boxH }
    ];
    const nextPreview = {
      x: groupLeft + (singleBoxW + gap) * 2,
      y: boxY + 10,
      w: nextW,
      h: boxH - 20
    };

    // Spare Buffer Holes (5 or 7 holes dynamically centered!)
    const game = getGameState();
    const spareCount = game.maxSpare || 5;
    const spareY = boxY + boxH + 28;
    const spareGap = Math.min(46, Math.floor((contentW - 56) / Math.max(1, spareCount - 1)));
    const spareStartX = cx - ((spareCount - 1) * spareGap) * 0.5;
    const spareCenters = [];
    for (let i = 0; i < spareCount; i++) {
      spareCenters.push({ x: spareStartX + i * spareGap, y: spareY });
    }

    // Bottom Power-Up Bar (3 buttons, each >= 140x90) & Win Next-Level Buttons
    const botH = 90;
    const botY = box.bottom - botH - 6;
    const toolGap = 12;
    const toolW = Math.max(110, Math.floor((contentW - toolGap * 2) / 3));
    const toolGroupW = toolW * 3 + toolGap * 2;
    const toolLeft = cx - toolGroupW * 0.5;
    const toolBtns = [
      { key: 'magnet', x: toolLeft, y: botY, w: toolW, h: botH },
      { key: 'expand', x: toolLeft + toolW + toolGap, y: botY, w: toolW, h: botH },
      { key: 'hammer', x: toolLeft + (toolW + toolGap) * 2, y: botY, w: toolW, h: botH }
    ];

    const winCabW = Math.max(128, Math.floor(contentW * 0.34));
    const winNextW = Math.max(196, contentW - winCabW - 14);
    const winLeft = cx - (winCabW + winNextW + 14) * 0.5;
    const winCabBtn = { x: winLeft, y: botY, w: winCabW, h: botH };
    const winNextBtn = { x: winLeft + winCabW + 14, y: botY, w: winNextW, h: botH };

    // Concentric Central Stage vertically centered between spare holes and bottom tools!
    const topBound = spareY + 28;
    const botBound = botY - 12;
    const availH = Math.max(250, botBound - topBound);
    const size = Math.max(260, Math.min(468, contentW - 4, availH));
    const stageCy = (topBound + botBound) * 0.5;

    // 4x4 16-Level Toy Cabinet Grid (each cell >= 104x104)
    const cabTop = topY + topBtnH + 14;
    const cabCloseBtn = { x: cx - 148, y: botY, w: 296, h: botH };
    const gridTop = cabTop + 56;
    const gridBot = cabCloseBtn.y - 16;
    const gridGap = 10;
    const cellW = Math.max(92, Math.floor((contentW - gridGap * 3) / 4));
    const cellH = Math.max(88, Math.min(126, Math.floor((gridBot - gridTop - gridGap * 3) / 4)));
    const gridW = cellW * 4 + gridGap * 3;
    const gridLeft = cx - gridW * 0.5;
    const cabinetCells = [];
    for (let i = 0; i < TOTAL_LEVELS; i++) {
      const col = i % 4;
      const row = (i / 4) | 0;
      cabinetCells.push({
        levelId: i,
        x: gridLeft + col * (cellW + gridGap),
        y: gridTop + row * (cellH + gridGap),
        w: cellW,
        h: cellH
      });
    }

    metrics = {
      contentLeft: leftX,
      contentW,
      resetBtn,
      cabinetBtn,
      titleCard,
      boxes,
      nextPreview,
      spareCenters,
      toolBtns,
      winCabBtn,
      winNextBtn,
      cabTop,
      cabinetCells,
      cabCloseBtn,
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

  function renderTopBar(ctx, font, game) {
    const rb = metrics.resetBtn;
    const cb = metrics.cabinetBtn;
    const tc = metrics.titleCard;

    // Reset button (visual pill inside >=88x88 hitbox)
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = pressedKey === 'reset' ? '#1e293b' : '#0f172a';
    roundRectPath(ctx, rb.x, rb.y + 10, rb.w, rb.h - 20, 18);
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#475569';
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 16px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('重拆本关', rb.x + rb.w * 0.5, rb.y + rb.h * 0.5);
    ctx.restore();

    // Center level & rescued toy status card
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = '#0f172a';
    roundRectPath(ctx, tc.x, tc.y, tc.w, tc.h, 20);
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('第 ' + (game.levelId + 1) + '/16 关 · ' + game.title, tc.x + tc.w * 0.5, tc.y + 24);

    const rescuedCount = app.store.state.rescuedToys.length;
    ctx.fillStyle = '#00f5d4';
    ctx.font = 'bold 13px ' + font;
    ctx.fillText(game.toy.name + ' · 已救 ' + rescuedCount + '/8 款', tc.x + tc.w * 0.5, tc.y + 50);
    ctx.restore();

    // Cabinet toggle button
    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = cabinetOpen ? '#00f5d4' : (pressedKey === 'cabinet' ? '#1e293b' : '#0f172a');
    roundRectPath(ctx, cb.x, cb.y + 10, cb.w, cb.h - 20, 18);
    ctx.fill();
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = '#00f5d4';
    ctx.stroke();
    ctx.fillStyle = cabinetOpen ? '#08101d' : '#00f5d4';
    ctx.font = 'bold 16px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cabinetOpen ? '返回工坊' : '潮玩柜 16', cb.x + cb.w * 0.5, cb.y + cb.h * 0.5);
    ctx.restore();
  }

  function renderBottomTools(ctx, font, game) {
    if (game.won) {
      const b1 = metrics.winCabBtn;
      const b2 = metrics.winNextBtn;

      ctx.save();
      ctx.fillStyle = '#0f172a';
      roundRectPath(ctx, b1.x, b1.y, b1.w, b1.h, 24);
      ctx.fill();
      ctx.lineWidth = 2.0;
      ctx.strokeStyle = '#38bdf8';
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 18px ' + font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('潮玩图鉴', b1.x + b1.w * 0.5, b1.y + b1.h * 0.5);

      const grad = ctx.createLinearGradient(b2.x, b2.y, b2.x + b2.w, b2.y + b2.h);
      grad.addColorStop(0, '#00f5d4');
      grad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = grad;
      roundRectPath(ctx, b2.x, b2.y, b2.w, b2.h, 24);
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#ecfeff';
      ctx.stroke();
      ctx.fillStyle = '#08101d';
      ctx.font = 'bold 20px ' + font;
      ctx.fillText('下一关 · 继续拆解 ▶', b2.x + b2.w * 0.5, b2.y + b2.h * 0.5);
      ctx.restore();
      return;
    }

    const specs = [
      {
        key: 'magnet',
        title: '磁吸清空',
        sub: '直装满箱',
        count: game.charges.magnet,
        accent: '#00f5d4'
      },
      {
        key: 'expand',
        title: '扩孔 +2',
        sub: game.maxSpare >= 7 ? '已扩至7孔' : '5孔变7孔',
        count: game.charges.expand,
        accent: '#ffd166'
      },
      {
        key: 'hammer',
        title: '破板重锤',
        sub: '敲碎顶板',
        count: game.charges.hammer,
        accent: '#ff4d6d'
      }
    ];

    for (let i = 0; i < 3; i++) {
      const btn = metrics.toolBtns[i];
      const sp = specs[i];
      const avail = sp.count > 0;
      const isDown = pressedKey === sp.key;

      ctx.save();
      ctx.globalAlpha = avail ? 0.95 : 0.46;
      ctx.fillStyle = isDown ? '#1e293b' : '#0f172a';
      roundRectPath(ctx, btn.x, btn.y + (isDown ? 2 : 0), btn.w, btn.h, 22);
      ctx.fill();

      ctx.lineWidth = (game.bufferFullWarnT > 0 && (sp.key === 'magnet' || sp.key === 'expand') && avail) ? 3.0 : 2.0;
      ctx.strokeStyle = avail ? sp.accent : '#475569';
      ctx.stroke();

      // Remaining count badge pill
      ctx.fillStyle = avail ? sp.accent : '#334155';
      roundRectPath(ctx, btn.x + btn.w - 38, btn.y + 8, 30, 22, 11);
      ctx.fill();
      ctx.fillStyle = avail ? '#08101d' : '#94a3b8';
      ctx.font = 'bold 13px ' + font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('x' + sp.count, btn.x + btn.w - 23, btn.y + 19);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 17px ' + font;
      ctx.textAlign = 'center';
      ctx.fillText(sp.title, btn.x + btn.w * 0.5, btn.y + 42);

      ctx.fillStyle = avail ? sp.accent : '#94a3b8';
      ctx.font = 'bold 12px ' + font;
      ctx.fillText(sp.sub, btn.x + btn.w * 0.5, btn.y + 68);
      ctx.restore();
    }
  }

  function renderCabinetDrawer(ctx, font, game) {
    const cx = DESIGN_W * 0.5;
    ctx.save();

    // Header summary banner
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = '#0f172a';
    roundRectPath(ctx, metrics.contentLeft, metrics.cabTop, metrics.contentW, 44, 16);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    let totalStars = 0;
    const starsMap = app.store.state.stars;
    for (let i = 0; i < TOTAL_LEVELS; i++) totalStars += (starsMap[i] || 0);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 15px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      '16关机关选关 · 已救潮玩 ' + app.store.state.rescuedToys.length + '/8 · 累计 ★' + totalStars + '/48',
      cx,
      metrics.cabTop + 22
    );

    // 4x4 Level & Collectible Figure Cards
    for (let i = 0; i < metrics.cabinetCells.length; i++) {
      const cell = metrics.cabinetCells[i];
      const bp = LEVEL_BLUEPRINTS[i];
      const toy = TOY_CATALOG[bp.toyId];
      const unlocked = app.store.isLevelUnlocked(i);
      const isCurrent = game.levelId === i;
      const stCount = starsMap[i] || 0;

      ctx.save();
      ctx.globalAlpha = unlocked ? 0.95 : 0.52;
      ctx.fillStyle = isCurrent ? '#172554' : '#0f172a';
      roundRectPath(ctx, cell.x, cell.y, cell.w, cell.h, 16);
      ctx.fill();

      ctx.lineWidth = isCurrent ? 2.8 : 1.6;
      ctx.strokeStyle = isCurrent ? '#00f5d4' : (stCount > 0 ? toy.accent : '#334155');
      ctx.stroke();

      // Level number tag
      ctx.fillStyle = unlocked ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 12px ' + font;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText((i + 1 < 10 ? '0' : '') + (i + 1), cell.x + 8, cell.y + 6);

      // Toy miniature thumbnail
      const img = getToyImage(toy.id);
      const iconSize = Math.min(cell.w * 0.56, cell.h * 0.54);
      if (img && img.width > 0) {
        ctx.globalAlpha = unlocked ? 1.0 : 0.25;
        ctx.drawImage(
          img,
          cell.x + (cell.w - iconSize) * 0.5,
          cell.y + cell.h * 0.44 - iconSize * 0.5,
          iconSize,
          iconSize
        );
      }

      ctx.globalAlpha = 1.0;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      if (!unlocked) {
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 13px ' + font;
        ctx.fillText('待解锁', cell.x + cell.w * 0.5, cell.y + cell.h - 8);
      } else if (stCount > 0) {
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 13px ' + font;
        const starStr = stCount === 3 ? '★★★' : (stCount === 2 ? '★★☆' : '★☆☆');
        ctx.fillText(starStr, cell.x + cell.w * 0.5, cell.y + cell.h - 7);
      } else {
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px ' + font;
        ctx.fillText(i >= 8 ? '进阶可玩' : '点击挑战', cell.x + cell.w * 0.5, cell.y + cell.h - 8);
      }

      ctx.restore();
    }

    // Bottom close button
    const cb = metrics.cabCloseBtn;
    const grad = ctx.createLinearGradient(cb.x, cb.y, cb.x + cb.w, cb.y + cb.h);
    grad.addColorStop(0, '#00f5d4');
    grad.addColorStop(1, '#38bdf8');
    ctx.fillStyle = grad;
    roundRectPath(ctx, cb.x, cb.y, cb.w, cb.h, 45);
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#ecfeff';
    ctx.stroke();
    ctx.fillStyle = '#08101d';
    ctx.font = 'bold 20px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('返回当前机关拆解', cb.x + cb.w * 0.5, cb.y + cb.h * 0.5);

    ctx.restore();
  }

  return {
    mount(nextApp) {
      app = nextApp;
      cabinetOpen = false;
      pressedKey = '';
      computeLayout();
    },

    unmount() {
      pressedKey = '';
    },

    onLayout() {
      computeLayout();
    },

    update(dt) {
      const prevSpare = getGameState().maxSpare;
      const keep = stepEngine(dt, app);
      if (getGameState().maxSpare !== prevSpare) {
        computeLayout();
      }
      return keep;
    },

    onPointer(type, pt) {
      if (!app || !metrics || !pt) return;
      if (type === 'pointermove') return;

      if (!app.regions.isPointInteractive(pt, 0)) {
        if (type === 'pointerup' || type === 'pointercancel') pressedKey = '';
        return;
      }

      const game = getGameState();

      if (type === 'pointerdown') {
        pressedKey = '';
        if (hitRect(pt, metrics.resetBtn)) {
          pressedKey = 'reset';
          app.invalidate();
          return;
        }
        if (hitRect(pt, metrics.cabinetBtn)) {
          pressedKey = 'cabinet';
          app.invalidate();
          return;
        }

        if (cabinetOpen) {
          if (hitRect(pt, metrics.cabCloseBtn)) {
            pressedKey = 'cabClose';
            app.invalidate();
            return;
          }
          for (let i = 0; i < metrics.cabinetCells.length; i++) {
            const cell = metrics.cabinetCells[i];
            if (hitRect(pt, cell)) {
              if (app.store.isLevelUnlocked(cell.levelId)) {
                loadLevel(cell.levelId);
                cabinetOpen = false;
                computeLayout();
                app.vibrate();
              } else {
                app.audio.playBlocked();
              }
              app.invalidate();
              return;
            }
          }
          return;
        }

        if (game.won) {
          if (hitRect(pt, metrics.winCabBtn)) {
            pressedKey = 'winCab';
            app.invalidate();
            return;
          }
          if (hitRect(pt, metrics.winNextBtn)) {
            pressedKey = 'winNext';
            app.invalidate();
            return;
          }
          return;
        }

        for (let i = 0; i < 3; i++) {
          if (hitRect(pt, metrics.toolBtns[i])) {
            pressedKey = metrics.toolBtns[i].key;
            app.invalidate();
            return;
          }
        }

        // Direct board unbolting tap!
        tryTapBoardAt(pt, app, false);
        return;
      }

      if (type === 'pointerup') {
        const key = pressedKey;
        pressedKey = '';
        if (key === 'reset' && hitRect(pt, metrics.resetBtn)) {
          cabinetOpen = false;
          loadLevel(game.levelId);
          computeLayout();
          app.vibrate();
        } else if (key === 'cabinet' && hitRect(pt, metrics.cabinetBtn)) {
          cabinetOpen = !cabinetOpen;
          app.vibrate();
        } else if (key === 'cabClose' && hitRect(pt, metrics.cabCloseBtn)) {
          cabinetOpen = false;
        } else if (key === 'winCab' && hitRect(pt, metrics.winCabBtn)) {
          cabinetOpen = true;
        } else if (key === 'winNext' && hitRect(pt, metrics.winNextBtn)) {
          loadLevel((game.levelId + 1) % TOTAL_LEVELS);
          computeLayout();
          app.vibrate();
        } else if (key === 'magnet' && hitRect(pt, metrics.toolBtns[0])) {
          useMagnetTool(app);
        } else if (key === 'expand' && hitRect(pt, metrics.toolBtns[1])) {
          if (useExpandTool(app)) computeLayout();
        } else if (key === 'hammer' && hitRect(pt, metrics.toolBtns[2])) {
          useHammerTool(app);
        }
        app.invalidate();
        return;
      }

      if (type === 'pointercancel') {
        pressedKey = '';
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

      renderTopBar(ctx, font, game);

      if (cabinetOpen) {
        renderCabinetDrawer(ctx, font, game);
      } else {
        drawToolboxesAndBuffer(ctx, font, metrics);
        drawStageBoard(ctx, font, metrics.stage);
        renderBottomTools(ctx, font, game);
      }

      ctx.restore();
    }
  };
}
