import { DESIGN_W } from '../safe-layout.js';
import { TOTAL_LEVELS } from '../cloud-progress.js';
import {
  LEVEL_BLUEPRINTS,
  TOY_CATALOG,
  getGameState,
  getToyImage,
  isBufferCompletelyFull,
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

    // Top Header Bar inside top band (unaffected by bottom-right music avoidArea!)
    const topY = box.top + 2;
    const topBtnH = 88;
    const topBand = regions.centeredBand(topY, topY + topBtnH + 170, 10);
    const contentW = Math.min(548, topBand.width);
    const leftX = cx - contentW * 0.5;

    const resetBtn = { x: leftX, y: topY, w: 116, h: topBtnH };
    const cabinetBtn = { x: leftX + contentW - 126, y: topY, w: 126, h: topBtnH };
    const titleCard = {
      x: resetBtn.x + resetBtn.w + 10,
      y: topY + 8,
      w: Math.max(140, cabinetBtn.x - (resetBtn.x + resetBtn.w) - 20),
      h: 72
    };

    // Active 2 Toolboxes + Next-Box Preview
    const boxY = topY + topBtnH + 8;
    const boxH = 84;
    const nextW = 58;
    const gap = 14;
    const boxGroupW = Math.min(contentW, 488);
    const singleBoxW = Math.max(138, Math.floor((boxGroupW - nextW - gap * 2) * 0.5));
    const actualGroupW = singleBoxW * 2 + nextW + gap * 2;
    const groupLeft = cx - actualGroupW * 0.5;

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

    // Spare Buffer Holes (5 or 7 holes dynamically centered!)
    const game = getGameState();
    const spareCount = game.maxSpare || 5;
    const spareY = boxY + boxH + 30;
    const spareGap = Math.min(48, Math.floor((contentW - 56) / Math.max(1, spareCount - 1)));
    const spareStartX = cx - ((spareCount - 1) * spareGap) * 0.5;
    const spareCenters = [];
    for (let i = 0; i < spareCount; i++) {
      spareCenters.push({ x: spareStartX + i * spareGap, y: spareY });
    }

    // Bottom Power-Up Bar placed via placeCenteredHitbox so it respects bottom avoidAreas!
    const botHolder = regions.placeCenteredHitbox({
      width: Math.min(540, contentW),
      height: 92,
      hardMinWidth: 320,
      preferredY: regions.safe.bottom - 106,
      bottomGap: 14,
      avoidGap: 12
    });

    const toolGap = 10;
    const toolW = Math.max(96, Math.floor((botHolder.w - toolGap * 2) / 3));
    const toolGroupW = toolW * 3 + toolGap * 2;
    const toolLeft = cx - toolGroupW * 0.5;
    const toolBtns = [
      { key: 'magnet', x: toolLeft, y: botHolder.y, w: toolW, h: botHolder.h },
      { key: 'expand', x: toolLeft + toolW + toolGap, y: botHolder.y, w: toolW, h: botHolder.h },
      { key: 'hammer', x: toolLeft + (toolW + toolGap) * 2, y: botHolder.y, w: toolW, h: botHolder.h }
    ];

    const winCabW = Math.max(124, Math.floor(botHolder.w * 0.34));
    const winNextW = Math.max(180, botHolder.w - winCabW - 12);
    const winLeft = cx - (winCabW + winNextW + 12) * 0.5;
    const winCabBtn = { x: winLeft, y: botHolder.y, w: winCabW, h: botHolder.h };
    const winNextBtn = { x: winLeft + winCabW + 12, y: botHolder.y, w: winNextW, h: botHolder.h };

    // Concentric Central Stage vertically centered between spare holes and bottom tools!
    const topBound = spareY + 30;
    const botBound = botHolder.y - 14;
    const stageBand = regions.centeredBand(topBound, botBound, 10);
    const availH = Math.max(250, botBound - topBound);
    const size = Math.max(260, Math.min(468, stageBand.width - 4, availH));
    const stageCy = (topBound + botBound) * 0.5;

    // Inline quick-reset pill when buffer is completely full and 0 magnet/expand left
    const rescueBtn = {
      x: cx - 170,
      y: botHolder.y - 96,
      w: 340,
      h: 88
    };

    // 4x4 16-Level Toy Cabinet Grid
    const cabTop = topY + topBtnH + 12;
    const cabCloseBtn = regions.placeCenteredHitbox({
      width: 320,
      height: 90,
      hardMinWidth: 220,
      preferredY: regions.safe.bottom - 104,
      bottomGap: 14,
      avoidGap: 12
    });
    const gridTop = cabTop + 54;
    const gridBot = cabCloseBtn.y - 14;
    const gridBand = regions.centeredBand(gridTop, gridBot, 10);
    const gridMaxW = Math.min(540, gridBand.width);
    const gridGap = 10;
    const cellW = Math.max(88, Math.floor((gridMaxW - gridGap * 3) / 4));
    const cellH = Math.max(88, Math.min(128, Math.floor((gridBot - gridTop - gridGap * 3) / 4)));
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
      rescueBtn,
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

    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = pressedKey === 'reset' ? '#1e293b' : '#0f172a';
    roundRectPath(ctx, rb.x, rb.y + 8, rb.w, rb.h - 16, 18);
    ctx.fill();
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = '#64748b';
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 19px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('重拆本关', rb.x + rb.w * 0.5, rb.y + rb.h * 0.5);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = '#0f172a';
    roundRectPath(ctx, tc.x, tc.y, tc.w, tc.h, 20);
    ctx.fill();
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 19px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('第 ' + (game.levelId + 1) + '/16 关 · ' + game.title, tc.x + tc.w * 0.5, tc.y + 24);

    const rescuedCount = app.store.state.rescuedToys.length;
    ctx.fillStyle = '#00f5d4';
    ctx.font = 'bold 15px ' + font;
    ctx.fillText(game.toy.name + ' · 已救 ' + rescuedCount + '/8', tc.x + tc.w * 0.5, tc.y + 50);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = cabinetOpen ? '#00f5d4' : (pressedKey === 'cabinet' ? '#1e293b' : '#0f172a');
    roundRectPath(ctx, cb.x, cb.y + 8, cb.w, cb.h - 16, 18);
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#00f5d4';
    ctx.stroke();
    ctx.fillStyle = cabinetOpen ? '#08101d' : '#00f5d4';
    ctx.font = 'bold 19px ' + font;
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
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#38bdf8';
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 20px ' + font;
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
      ctx.font = 'bold 23px ' + font;
      ctx.fillText('下一关 · 继续拆解 ▶', b2.x + b2.w * 0.5, b2.y + b2.h * 0.5);
      ctx.restore();
      return;
    }

    // Inline rescue button if buffer is 100% full and magnet/expand are exhausted
    if (isBufferCompletelyFull() && game.charges.magnet <= 0 && (game.charges.expand <= 0 || game.maxSpare >= 7)) {
      const rb = metrics.rescueBtn;
      ctx.save();
      ctx.globalAlpha = 0.96;
      ctx.fillStyle = '#7f1d1d';
      roundRectPath(ctx, rb.x, rb.y + 14, rb.w, rb.h - 28, 30);
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#fde047';
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 20px ' + font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('缓冲孔已满 · 点此一键重拆本关', rb.x + rb.w * 0.5, rb.y + rb.h * 0.5);
      ctx.restore();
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
      ctx.globalAlpha = avail ? 0.96 : 0.46;
      ctx.fillStyle = isDown ? '#1e293b' : '#0f172a';
      roundRectPath(ctx, btn.x, btn.y + (isDown ? 2 : 0), btn.w, btn.h, 22);
      ctx.fill();

      ctx.lineWidth = (game.bufferFullWarnT > 0 && (sp.key === 'magnet' || sp.key === 'expand') && avail) ? 3.4 : 2.2;
      ctx.strokeStyle = avail ? sp.accent : '#475569';
      ctx.stroke();

      ctx.fillStyle = avail ? sp.accent : '#334155';
      roundRectPath(ctx, btn.x + btn.w - 40, btn.y + 7, 32, 22, 11);
      ctx.fill();
      ctx.fillStyle = avail ? '#08101d' : '#94a3b8';
      ctx.font = 'bold 14px ' + font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('x' + sp.count, btn.x + btn.w - 24, btn.y + 18);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 20px ' + font;
      ctx.textAlign = 'center';
      ctx.fillText(sp.title, btn.x + btn.w * 0.5, btn.y + 44);

      ctx.fillStyle = avail ? sp.accent : '#94a3b8';
      ctx.font = 'bold 14px ' + font;
      ctx.fillText(sp.sub, btn.x + btn.w * 0.5, btn.y + 72);
      ctx.restore();
    }
  }

  function renderCabinetDrawer(ctx, font, game) {
    const cx = DESIGN_W * 0.5;
    ctx.save();

    ctx.globalAlpha = 0.94;
    ctx.fillStyle = '#0f172a';
    roundRectPath(ctx, metrics.contentLeft, metrics.cabTop, metrics.contentW, 44, 16);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    let totalStars = 0;
    const starsMap = app.store.state.stars;
    for (let i = 0; i < TOTAL_LEVELS; i++) totalStars += (starsMap[i] || 0);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      '16关机关选关 · 已救潮玩 ' + app.store.state.rescuedToys.length + '/8 · 累计 ★' + totalStars + '/48',
      cx,
      metrics.cabTop + 22
    );

    for (let i = 0; i < metrics.cabinetCells.length; i++) {
      const cell = metrics.cabinetCells[i];
      const bp = LEVEL_BLUEPRINTS[i];
      const toy = TOY_CATALOG[bp.toyId];
      const unlocked = app.store.isLevelUnlocked(i);
      const isCurrent = game.levelId === i;
      const stCount = starsMap[i] || 0;

      ctx.save();
      ctx.globalAlpha = unlocked ? 0.96 : 0.54;
      ctx.fillStyle = isCurrent ? '#172554' : '#0f172a';
      roundRectPath(ctx, cell.x, cell.y, cell.w, cell.h, 16);
      ctx.fill();

      ctx.lineWidth = isCurrent ? 3.0 : 1.8;
      ctx.strokeStyle = isCurrent ? '#00f5d4' : (stCount > 0 ? toy.accent : '#334155');
      ctx.stroke();

      ctx.fillStyle = unlocked ? '#cbd5e1' : '#64748b';
      ctx.font = 'bold 14px ' + font;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText((i + 1 < 10 ? '0' : '') + (i + 1), cell.x + 8, cell.y + 6);

      const img = getToyImage(toy.id);
      const iconSize = Math.min(cell.w * 0.56, cell.h * 0.52);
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
        ctx.font = 'bold 14px ' + font;
        ctx.fillText('待解锁', cell.x + cell.w * 0.5, cell.y + cell.h - 7);
      } else if (stCount > 0) {
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 15px ' + font;
        const starStr = stCount === 3 ? '★★★' : (stCount === 2 ? '★★☆' : '★☆☆');
        ctx.fillText(starStr, cell.x + cell.w * 0.5, cell.y + cell.h - 6);
      } else {
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 14px ' + font;
        ctx.fillText(i >= 8 ? '进阶可玩' : '点击挑战', cell.x + cell.w * 0.5, cell.y + cell.h - 7);
      }

      ctx.restore();
    }

    const cb = metrics.cabCloseBtn;
    const grad = ctx.createLinearGradient(cb.x, cb.y, cb.x + cb.w, cb.y + cb.h);
    grad.addColorStop(0, '#00f5d4');
    grad.addColorStop(1, '#38bdf8');
    ctx.fillStyle = grad;
    roundRectPath(ctx, cb.x, cb.y, cb.w, cb.h, 45);
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#ecfeff';
    ctx.stroke();
    ctx.fillStyle = '#08101d';
    ctx.font = 'bold 22px ' + font;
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

      const game = getGameState();

      if (type === 'pointerdown') {
        pressedKey = '';
        // Check safe-area-placed buttons FIRST before isPointInteractive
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

        if (
          isBufferCompletelyFull() &&
          game.charges.magnet <= 0 &&
          (game.charges.expand <= 0 || game.maxSpare >= 7) &&
          hitRect(pt, metrics.rescueBtn)
        ) {
          pressedKey = 'rescue';
          app.invalidate();
          return;
        }

        for (let i = 0; i < 3; i++) {
          if (hitRect(pt, metrics.toolBtns[i])) {
            pressedKey = metrics.toolBtns[i].key;
            app.invalidate();
            return;
          }
        }

        if (!app.regions.isPointInteractive(pt, 0)) return;
        tryTapBoardAt(pt, app, false);
        return;
      }

      if (type === 'pointerup') {
        const key = pressedKey;
        pressedKey = '';
        if ((key === 'reset' && hitRect(pt, metrics.resetBtn)) || (key === 'rescue' && hitRect(pt, metrics.rescueBtn))) {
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
