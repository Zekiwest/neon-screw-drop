export const DESIGN_W = 720;
export const DESIGN_H = 1280;

const FALLBACK_FEED = {
  left: DESIGN_W * 0.15,
  top: DESIGN_H * 0.11,
  right: DESIGN_W * 0.85,
  bottom: DESIGN_H * 0.81
};

const FALLBACK_DETAIL = {
  left: DESIGN_W * 0.08,
  top: DESIGN_H * 0.10,
  right: DESIGN_W * 0.92,
  bottom: DESIGN_H * 0.92
};

function clampRect(r) {
  const left = Math.max(0, Math.min(DESIGN_W, r.left));
  const top = Math.max(0, Math.min(DESIGN_H, r.top));
  const right = Math.max(left, Math.min(DESIGN_W, r.right));
  const bottom = Math.max(top, Math.min(DESIGN_H, r.bottom));
  return { left, top, right, bottom };
}

function convertRect(rect, toDesign) {
  const tl = toDesign(rect.left, rect.top);
  const br = toDesign(rect.right, rect.bottom);
  return clampRect({
    left: Math.min(tl.x, br.x),
    top: Math.min(tl.y, br.y),
    right: Math.max(tl.x, br.x),
    bottom: Math.max(tl.y, br.y)
  });
}

export function resolveSafeRegions(snapshot, scene, toDesign) {
  const isDetail = scene === 'detail';
  const fallback = isDetail ? FALLBACK_DETAIL : FALLBACK_FEED;
  let safe = fallback;
  const avoids = [];

  if (snapshot && snapshot.safeArea && typeof toDesign === 'function') {
    const candidate = convertRect(snapshot.safeArea, toDesign);
    if (candidate.right - candidate.left >= 240 && candidate.bottom - candidate.top >= 360) {
      safe = candidate;
    }
    if (Array.isArray(snapshot.avoidAreas)) {
      for (let i = 0; i < snapshot.avoidAreas.length; i++) {
        const av = snapshot.avoidAreas[i];
        if (av && Number.isFinite(av.left) && Number.isFinite(av.right)) {
          const cr = convertRect(av, toDesign);
          if (cr.right > cr.left && cr.bottom > cr.top) {
            avoids.push(cr);
          }
        }
      }
    }
  }

  const cx = DESIGN_W * 0.5;

  function centeredBand(yTop, yBottom, avoidGap = 12) {
    let sL = safe.left;
    let sR = safe.right;
    for (let i = 0; i < avoids.length; i++) {
      const av = avoids[i];
      if (av.bottom <= yTop - avoidGap || av.top >= yBottom + avoidGap) continue;
      if (av.left >= cx) {
        sR = Math.min(sR, av.left - avoidGap);
      } else if (av.right <= cx) {
        sL = Math.max(sL, av.right + avoidGap);
      } else {
        const leftSpan = av.left - avoidGap - sL;
        const rightSpan = sR - (av.right + avoidGap);
        if (leftSpan >= rightSpan) sR = Math.max(sL, av.left - avoidGap);
        else sL = Math.min(sR, av.right + avoidGap);
      }
    }
    const half = Math.max(88, Math.min(cx - sL, sR - cx));
    return {
      left: cx - half,
      right: cx + half,
      width: half * 2,
      cx
    };
  }

  function isPointInteractive(p, pad = 0) {
    if (!p) return false;
    if (
      p.x < safe.left + pad ||
      p.x > safe.right - pad ||
      p.y < safe.top + pad ||
      p.y > safe.bottom - pad
    ) {
      return false;
    }
    for (let i = 0; i < avoids.length; i++) {
      const av = avoids[i];
      if (
        p.x >= av.left - pad &&
        p.x <= av.right + pad &&
        p.y >= av.top - pad &&
        p.y <= av.bottom + pad
      ) {
        return false;
      }
    }
    return true;
  }

  function placeCenteredHitbox(opts) {
    const width = Math.max(88, opts.width || 320);
    const height = Math.max(88, opts.height || 92);
    const hardMinWidth = Math.max(88, opts.hardMinWidth || 180);
    const avoidGap = opts.avoidGap !== undefined ? opts.avoidGap : 16;
    const bottomGap = opts.bottomGap !== undefined ? opts.bottomGap : 28;
    const minY = safe.top + 12;
    const maxY = Math.max(minY, safe.bottom - bottomGap - height);
    let y = opts.preferredY !== undefined ? opts.preferredY : maxY;
    y = Math.max(minY, Math.min(maxY, y));

    const band = centeredBand(y, y + height, avoidGap);
    if (band.width >= width) {
      return {
        x: cx - width * 0.5,
        y,
        w: width,
        h: height,
        collided: false,
        reason: 'fit'
      };
    }
    if (band.width >= hardMinWidth) {
      return {
        x: cx - band.width * 0.5,
        y,
        w: band.width,
        h: height,
        collided: false,
        reason: 'narrowed'
      };
    }
    for (let shift = 24; shift <= 180; shift += 24) {
      const candY = y - shift;
      if (candY < minY) break;
      const b2 = centeredBand(candY, candY + height, avoidGap);
      if (b2.width >= hardMinWidth) {
        const w2 = Math.min(width, b2.width);
        return {
          x: cx - w2 * 0.5,
          y: candY,
          w: w2,
          h: height,
          collided: false,
          reason: 'row-blocked'
        };
      }
    }
    return {
      x: cx - hardMinWidth * 0.5,
      y,
      w: hardMinWidth,
      h: height,
      collided: true,
      reason: 'below-min-width'
    };
  }

  const midBand = centeredBand(safe.top + 96, safe.bottom - 130, 12);
  const box = {
    left: midBand.left,
    top: safe.top,
    right: midBand.right,
    bottom: safe.bottom
  };

  return {
    safe,
    avoids,
    box,
    centeredBand,
    isPointInteractive,
    placeCenteredHitbox
  };
}
