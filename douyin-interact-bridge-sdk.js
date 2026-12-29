(function (global) {
  if (global.dy && typeof global.dy.deferFeedReady === 'function') {
    return;
  }

  var currentScene = 'feed';
  var isVisible = true;
  var lifecycleListeners = [];
  var safeAreaListeners = [];
  var memoryArchive = null;

  function computeSnapshot() {
    var w = Math.max(1, global.innerWidth || 360);
    var h = Math.max(1, global.innerHeight || 780);
    if (currentScene === 'detail') {
      return {
        safeArea: {
          left: Math.round(w * 0.06),
          top: Math.round(h * 0.11),
          right: Math.round(w * 0.94),
          bottom: Math.round(h * 0.92)
        },
        avoidAreas: [
          {
            left: Math.round(w * 0.84),
            top: Math.round(h * 0.84),
            right: w,
            bottom: h
          }
        ],
        hasAvoidAreas: true
      };
    }
    return {
      safeArea: {
        left: Math.round(w * 0.06),
        top: Math.round(h * 0.13),
        right: Math.round(w * 0.94),
        bottom: Math.round(h * 0.77)
      },
      avoidAreas: [
        {
          left: Math.round(w * 0.81),
          top: Math.round(h * 0.36),
          right: w,
          bottom: Math.round(h * 0.78)
        }
      ],
      hasAvoidAreas: true
    };
  }

  function notifySafeArea() {
    var snap = computeSnapshot();
    for (var i = 0; i < safeAreaListeners.length; i++) {
      try {
        safeAreaListeners[i](snap);
      } catch (err) {
        console.error(err);
      }
    }
  }

  function notifyLifecycle(type) {
    var payload = {
      type: type,
      visible: isVisible,
      scene: currentScene
    };
    var copy = lifecycleListeners.slice();
    for (var i = 0; i < copy.length; i++) {
      try {
        copy[i](payload);
      } catch (err) {
        console.error(err);
      }
    }
  }

  function switchScene(nextScene) {
    if (nextScene !== 'feed' && nextScene !== 'detail') return;
    if (currentScene === nextScene) return;
    currentScene = nextScene;
    notifySafeArea();
    notifyLifecycle('scene');
    if (typeof global.__onDyPreviewSceneChange === 'function') {
      global.__onDyPreviewSceneChange(currentScene);
    }
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      var nextVisible = !document.hidden;
      if (nextVisible === isVisible) return;
      isVisible = nextVisible;
      notifyLifecycle(isVisible ? 'show' : 'hide');
    });
  }

  if (typeof global.addEventListener === 'function') {
    global.addEventListener('resize', function () {
      notifySafeArea();
    });
  }

  global.dy = {
    deferFeedReady: function () {
      var called = false;
      return function () {
        if (called) return;
        called = true;
      };
    },
    watchSafeArea: function (listener) {
      if (typeof listener === 'function') {
        safeAreaListeners.push(listener);
        listener(computeSnapshot());
      }
      return {
        supportsChanges: true,
        unsubscribe: function () {
          var idx = safeAreaListeners.indexOf(listener);
          if (idx >= 0) safeAreaListeners.splice(idx, 1);
        }
      };
    },
    refreshSafeArea: function () {
      return computeSnapshot();
    },
    onLifecycleChange: function (fn) {
      if (typeof fn !== 'function') return;
      if (lifecycleListeners.indexOf(fn) < 0) {
        lifecycleListeners.push(fn);
      }
      fn({ type: 'init', visible: isVisible, scene: currentScene });
    },
    offLifecycleChange: function (fn) {
      var idx = lifecycleListeners.indexOf(fn);
      if (idx >= 0) lifecycleListeners.splice(idx, 1);
    },
    enterDetail: function (options) {
      switchScene('detail');
      if (options && typeof options.success === 'function') options.success({});
      if (options && typeof options.complete === 'function') options.complete({});
    },
    vibrateShort: function (options) {
      try {
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          navigator.vibrate(14);
        }
      } catch (e) {}
      if (options && typeof options.success === 'function') options.success({});
      if (options && typeof options.complete === 'function') options.complete({});
    },
    loadFont: function () {
      return '';
    },
    loadArchive: function () {
      if (memoryArchive === null) {
        return Promise.resolve({ ok: true, exist: false, data: '' });
      }
      return Promise.resolve({ ok: true, exist: true, data: memoryArchive });
    },
    saveArchive: function (text) {
      memoryArchive = String(text || '');
      return Promise.resolve({ ok: true });
    }
  };

  global.__setDyPreviewScene = switchScene;
  global.__getDyPreviewScene = function () {
    return currentScene;
  };
})(typeof window !== 'undefined' ? window : globalThis);
