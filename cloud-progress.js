const SAVE_INTERVAL_MS = 3200;
export const TOTAL_LEVELS = 16;
export const TOTAL_TOYS = 8;

export function createCloudStore(onMerged) {
  const state = {
    clearedCount: 0,
    boltsRemoved: 0,
    score: 0,
    unlockedLevels: [0, 1, 2, 3],
    rescuedToys: [],
    stars: {}
  };

  let loadReady = false;
  let loading = false;
  let dirty = false;
  let saving = false;
  let lastSaveAt = 0;
  let saveTimer = null;

  function cleanIntList(arr, maxExclusive) {
    const s = new Set();
    if (Array.isArray(arr)) {
      for (let i = 0; i < arr.length; i++) {
        const id = arr[i];
        if (Number.isInteger(id) && id >= 0 && id < maxExclusive) s.add(id);
      }
    }
    return Array.from(s).sort(function (a, b) { return a - b; });
  }

  function mergeRemote(parsed) {
    if (!parsed || typeof parsed !== 'object') return;
    if (Number.isFinite(parsed.clearedCount) && parsed.clearedCount > state.clearedCount) {
      state.clearedCount = Math.floor(parsed.clearedCount);
    }
    if (Number.isFinite(parsed.boltsRemoved) && parsed.boltsRemoved > state.boltsRemoved) {
      state.boltsRemoved = Math.floor(parsed.boltsRemoved);
    }
    if (Number.isFinite(parsed.score) && parsed.score > state.score) {
      state.score = Math.floor(parsed.score);
    }

    const mergedLevels = new Set(state.unlockedLevels);
    for (const id of cleanIntList(parsed.unlockedLevels, TOTAL_LEVELS)) mergedLevels.add(id);
    mergedLevels.add(0);
    mergedLevels.add(1);
    mergedLevels.add(2);
    mergedLevels.add(3);
    state.unlockedLevels = Array.from(mergedLevels).sort(function (a, b) { return a - b; });

    const mergedToys = new Set(state.rescuedToys);
    for (const tid of cleanIntList(parsed.rescuedToys, TOTAL_TOYS)) mergedToys.add(tid);
    state.rescuedToys = Array.from(mergedToys).sort(function (a, b) { return a - b; });

    if (parsed.stars && typeof parsed.stars === 'object') {
      for (let i = 0; i < TOTAL_LEVELS; i++) {
        const st = parsed.stars[i];
        if (Number.isInteger(st) && st >= 1 && st <= 3) {
          state.stars[i] = Math.max(state.stars[i] || 0, st);
        }
      }
    }
  }

  async function flushSave() {
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (!loadReady || !dirty || saving) return;
    if (typeof dy === 'undefined' || typeof dy.saveArchive !== 'function') return;

    const now = Date.now();
    const wait = SAVE_INTERVAL_MS - (now - lastSaveAt);
    if (wait > 0) {
      saveTimer = setTimeout(function () {
        saveTimer = null;
        void flushSave();
      }, wait);
      return;
    }

    saving = true;
    dirty = false;
    const payload = JSON.stringify({
      version: 1,
      clearedCount: state.clearedCount,
      boltsRemoved: state.boltsRemoved,
      score: state.score,
      unlockedLevels: state.unlockedLevels,
      rescuedToys: state.rescuedToys,
      stars: state.stars
    });

    try {
      const res = await dy.saveArchive(payload);
      lastSaveAt = Date.now();
      if (!res || !res.ok) {
        dirty = true;
      }
    } catch (err) {
      dirty = true;
    } finally {
      saving = false;
      if (dirty) {
        saveTimer = setTimeout(function () {
          saveTimer = null;
          void flushSave();
        }, SAVE_INTERVAL_MS);
      }
    }
  }

  async function start() {
    if (loadReady || loading) return;
    if (typeof dy === 'undefined' || typeof dy.loadArchive !== 'function') return;
    loading = true;
    try {
      const res = await dy.loadArchive();
      if (res && res.ok) {
        if (res.exist && typeof res.data === 'string' && res.data.trim()) {
          mergeRemote(JSON.parse(res.data));
        }
        loadReady = true;
        if (typeof onMerged === 'function') onMerged();
        if (dirty) void flushSave();
      }
    } catch (err) {
      console.warn('loadArchive skipped', err);
    } finally {
      loading = false;
    }
  }

  function addBoltStat(points) {
    state.boltsRemoved += 1;
    state.score += points;
    dirty = true;
  }

  function recordLevelClear(levelId, toyId, starCount, bonusScore) {
    state.clearedCount += 1;
    state.score += bonusScore;
    if (state.unlockedLevels.indexOf(levelId) < 0) state.unlockedLevels.push(levelId);
    const nextId = (levelId + 1) % TOTAL_LEVELS;
    if (state.unlockedLevels.indexOf(nextId) < 0) state.unlockedLevels.push(nextId);
    for (let i = 0; i <= Math.min(TOTAL_LEVELS - 1, state.clearedCount + 3); i++) {
      if (state.unlockedLevels.indexOf(i) < 0) state.unlockedLevels.push(i);
    }
    state.unlockedLevels = cleanIntList(state.unlockedLevels, TOTAL_LEVELS);

    if (Number.isInteger(toyId) && toyId >= 0 && toyId < TOTAL_TOYS) {
      if (state.rescuedToys.indexOf(toyId) < 0) {
        state.rescuedToys.push(toyId);
        state.rescuedToys = cleanIntList(state.rescuedToys, TOTAL_TOYS);
      }
    }

    const cleanStar = Math.max(1, Math.min(3, starCount || 3));
    state.stars[levelId] = Math.max(state.stars[levelId] || 0, cleanStar);
    dirty = true;
    void flushSave();
  }

  function isLevelUnlocked(levelId) {
    return state.unlockedLevels.indexOf(levelId) >= 0 || levelId <= state.clearedCount + 3;
  }

  return {
    state,
    start,
    addBoltStat,
    recordLevelClear,
    isLevelUnlocked
  };
}
