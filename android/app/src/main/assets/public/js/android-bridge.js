window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var APP = window.WITCHER_APP;

  var ANDROID_BRIDGE = {
    isNative: false,
    isTouch: false,
    _lastBackAt: 0,
    _lastActiveSyncCheck: 0,
    _initialized: false,

    detect: function () {
      var native = false;
      var touch = false;
      try {
        native = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
      } catch (e) {}
      try {
        touch = native || !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      } catch (e) {}
      this.isNative = native;
      this.isTouch = touch;
      return { isNative: native, isTouch: touch };
    },

    init: function () {
      if (this._initialized || typeof document === 'undefined' || typeof window === 'undefined') return;
      this._initialized = true;
      var info = this.detect();
      if (document.body) {
        if (info.isNative) document.body.classList.add('is-android-app');
        if (info.isTouch) document.body.classList.add('is-touch-device');
      }

      if (!info.isNative || !window.Capacitor || !window.Capacitor.Plugins) return;
      var plugins = window.Capacitor.Plugins;
      var self = this;

      // StatusBar gizleme (tam ekran yatay oyun)
      try {
        if (plugins.StatusBar && typeof plugins.StatusBar.hide === 'function') {
          plugins.StatusBar.hide().catch(function () {});
        }
      } catch (e) {}

      // Yaşam döngüsü: arka plana gidince ses durdur + bekleyen bulut kaydını gönder
      if (plugins.App && typeof plugins.App.addListener === 'function') {
        plugins.App.addListener('appStateChange', function (state) {
          if (!state || !state.isActive) {
            if (APP.AUDIO_ENGINE && typeof APP.AUDIO_ENGINE._pauseAllForHidden === 'function') {
              APP.AUDIO_ENGINE._pauseAllForHidden();
            }
            if (APP.CLOUD_SYNC && typeof APP.CLOUD_SYNC.flushIfDirty === 'function') {
              APP.CLOUD_SYNC.flushIfDirty();
            }
          } else {
            if (APP.AUDIO_ENGINE && APP.AUDIO_ENGINE.unlocked && !APP.AUDIO_ENGINE.isMuted() && typeof APP.AUDIO_ENGINE._resumeAllFromHidden === 'function') {
              APP.AUDIO_ENGINE._resumeAllFromHidden();
            }
            try {
              if (plugins.StatusBar && typeof plugins.StatusBar.hide === 'function') {
                plugins.StatusBar.hide().catch(function () {});
              }
            } catch (e) {}
            var now = Date.now();
            if (APP.CLOUD_SYNC && APP.CLOUD_SYNC.isEnabled() && (now - self._lastActiveSyncCheck) > 120000) {
              self._lastActiveSyncCheck = now;
              APP.CLOUD_SYNC.syncNow({ silent: true });
            }
          }
        });

        // Android donanım / jest geri tuşu yönetimi
        plugins.App.addListener('backButton', function () {
          var ui = APP.UI_CONTROLLER;
          if (ui && typeof ui.handleBackAction === 'function' && ui.handleBackAction()) {
            return;
          }

          var appShell = document.getElementById('app-shell');
          var inGame = appShell && !appShell.classList.contains('hidden');
          if (inGame && ui) {
            var st = APP.GAME_STATE && APP.GAME_STATE.data;
            if (st && (st.phase === 'death' || st.phase === 'interlude' || st.phase === 'combat_prep')) {
              return;
            }
            ui.showConfirm(
              'Ana Ekrana Dön',
              'Otomatik kaydın korunuyor. Ana ekrana dönmek istiyor musun?',
              'Ana Ekrana Dön',
              function () {
                if (APP.CLOUD_SYNC && typeof APP.CLOUD_SYNC.flushIfDirty === 'function') {
                  APP.CLOUD_SYNC.flushIfDirty();
                }
                ui.renderTitleScreen();
              }
            );
            return;
          }

          var now = Date.now();
          if (now - self._lastBackAt < 2000) {
            if (typeof plugins.App.exitApp === 'function') {
              plugins.App.exitApp();
            }
          } else {
            self._lastBackAt = now;
            if (ui && typeof ui.toast === 'function') {
              ui.toast('Çıkmak için geri tuşuna tekrar bas.');
            }
          }
        });
      }
    }
  };

  APP.ANDROID_BRIDGE = ANDROID_BRIDGE;
})();
