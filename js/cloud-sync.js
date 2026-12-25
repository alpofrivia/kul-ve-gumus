window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var APP = window.WITCHER_APP;
  var CFG_KEY = 'witcher_kulvegumus_sync_cfg_v1';
  var LAST_CODE_KEY = 'witcher_kulvegumus_last_code_v1';
  var CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var DEFAULT_API_BASE = 'https://kul-ve-gumus-sync.kulvegumus.workers.dev';
  var DEBOUNCE_MS = 35000;
  var MAX_WAIT_MS = 60000;

  function detectDeviceLabel() {
    try {
      if (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) {
        return 'Android';
      }
      var ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
      if (/Android/i.test(ua)) return 'Android';
    } catch (e) {}
    return 'PC';
  }

  function randomId() {
    var out = 'dev-';
    try {
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        var arr = new Uint8Array(8);
        crypto.getRandomValues(arr);
        for (var i = 0; i < arr.length; i++) {
          out += arr[i].toString(16).padStart(2, '0');
        }
        return out;
      }
    } catch (e) {}
    return out + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }

  function readCfg() {
    var def = {
      code: '',
      enabled: false,
      apiBase: DEFAULT_API_BASE,
      deviceId: randomId(),
      deviceLabel: detectDeviceLabel(),
      lastSyncedAt: null,
      lastCloudUpdatedAt: null,
      localDirtyAt: null
    };
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        var raw = window.localStorage.getItem(CFG_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            if (typeof parsed.code === 'string') def.code = parsed.code;
            if (typeof parsed.enabled === 'boolean') def.enabled = parsed.enabled;
            if (typeof parsed.apiBase === 'string' && /^https?:\/\//i.test(parsed.apiBase)) {
              def.apiBase = parsed.apiBase.replace(/\/+$/, '');
            }
            if (typeof parsed.deviceId === 'string' && parsed.deviceId.trim()) {
              def.deviceId = parsed.deviceId;
            }
            if (typeof parsed.deviceLabel === 'string' && parsed.deviceLabel.trim()) {
              def.deviceLabel = parsed.deviceLabel;
            }
            if (typeof parsed.lastSyncedAt === 'number') def.lastSyncedAt = parsed.lastSyncedAt;
            if (typeof parsed.lastCloudUpdatedAt === 'number') def.lastCloudUpdatedAt = parsed.lastCloudUpdatedAt;
            if (typeof parsed.localDirtyAt === 'number') def.localDirtyAt = parsed.localDirtyAt;
          }
        }
      }
    } catch (e) {}
    return def;
  }

  function writeCfg(cfg) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
      }
    } catch (e) {}
  }

  function formatDate(ts) {
    if (!ts) return '-';
    var d = new Date(ts);
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  var CLOUD_SYNC = {
    DEFAULT_API_BASE: DEFAULT_API_BASE,
    cfg: readCfg(),
    status: 'idle', // 'idle' | 'syncing' | 'synced' | 'offline' | 'conflict' | 'error' | 'dirty'
    lastError: '',
    syncing: false,
    _suppressLocalMark: false,
    _debounceTimer: null,
    _maxWaitTimer: null,
    _listeners: [],
    _bound: false,

    onStatusChange: function (fn) {
      if (typeof fn === 'function') this._listeners.push(fn);
    },

    _emitStatus: function () {
      var info = this.getStatusInfo();
      for (var i = 0; i < this._listeners.length; i++) {
        try { this._listeners[i](info); } catch (e) {}
      }
    },

    _setStatus: function (next, errMsg) {
      this.status = next;
      this.lastError = errMsg || '';
      this._emitStatus();
    },

    _saveCfg: function () {
      writeCfg(this.cfg);
    },

    _toast: function (msg, kind) {
      if (APP.UI_CONTROLLER && typeof APP.UI_CONTROLLER.toast === 'function') {
        APP.UI_CONTROLLER.toast(msg, kind);
      }
    },

    normalizeCode: function (raw) {
      var clean = String(raw || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
      if (clean.length < 8 || clean.length > 40) return '';
      return clean;
    },

    generateCode: function () {
      var bytes = new Uint8Array(12);
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        crypto.getRandomValues(bytes);
      } else {
        for (var k = 0; k < bytes.length; k++) {
          bytes[k] = Math.floor(Math.random() * 256);
        }
      }
      var chars = '';
      for (var i = 0; i < 12; i++) {
        chars += CODE_ALPHABET.charAt(bytes[i] % CODE_ALPHABET.length);
      }
      return 'KUL-' + chars.slice(0, 4) + '-' + chars.slice(4, 8) + '-' + chars.slice(8, 12);
    },

    isEnabled: function () {
      return !!(this.cfg.enabled && this.cfg.code);
    },

    getStatusInfo: function () {
      var label = 'Bağlı değil';
      var tone = 'muted';
      if (!this.isEnabled()) {
        label = 'Kapalı';
        tone = 'muted';
      } else if (this.status === 'syncing') {
        label = 'Eşleniyor...';
        tone = 'busy';
      } else if (this.status === 'conflict') {
        label = 'Çakışma var';
        tone = 'warn';
      } else if (this.status === 'offline') {
        label = 'Çevrimdışı (bekliyor)';
        tone = 'warn';
      } else if (this.status === 'error') {
        label = 'Hata';
        tone = 'warn';
      } else if (this.cfg.localDirtyAt) {
        label = 'Gönderilecek değişiklik var';
        tone = 'busy';
      } else if (this.cfg.lastSyncedAt) {
        label = 'Eşlendi';
        tone = 'ok';
      } else {
        label = 'Bağlı';
        tone = 'ok';
      }
      return {
        enabled: this.isEnabled(),
        code: this.cfg.code,
        apiBase: this.cfg.apiBase,
        deviceLabel: this.cfg.deviceLabel,
        status: this.status,
        label: label,
        tone: tone,
        lastSyncedAt: this.cfg.lastSyncedAt,
        lastSyncedText: this.cfg.lastSyncedAt ? formatDate(this.cfg.lastSyncedAt) : 'Henüz yok',
        lastCloudUpdatedAt: this.cfg.lastCloudUpdatedAt,
        hasDirty: !!this.cfg.localDirtyAt,
        lastError: this.lastError
      };
    },

    collectLocalBundle: function () {
      var saveSys = APP.SAVE_SYSTEM;
      var autosave = null;
      var checkpoint = null;
      var slots = { 1: null, 2: null, 3: null };
      var lastEndingCode = '';

      if (saveSys) {
        autosave = saveSys._safeRead(saveSys.AUTOSAVE_KEY) || saveSys.memoryAutosave || null;
        checkpoint = saveSys._safeRead(saveSys.CHECKPOINT_KEY) || saveSys.memoryCheckpoint || null;
        for (var sid = 1; sid <= 3; sid++) {
          slots[sid] = saveSys._safeRead(saveSys.SLOT_KEY_PREFIX + sid) || (saveSys.memorySlots ? saveSys.memorySlots[sid] : null) || null;
        }
      }

      if (APP.COMPARE_SYSTEM && typeof APP.COMPARE_SYSTEM.getLastEndingCode === 'function') {
        lastEndingCode = APP.COMPARE_SYSTEM.getLastEndingCode() || '';
      } else {
        try {
          if (window.localStorage) lastEndingCode = window.localStorage.getItem(LAST_CODE_KEY) || '';
        } catch (e) {}
      }

      var slotCount = 0;
      var bestMeta = null;
      if (saveSys && autosave) bestMeta = saveSys.getSaveMeta(autosave);
      for (var j = 1; j <= 3; j++) {
        if (slots[j] && (!saveSys || saveSys._validateState(slots[j]))) {
          slotCount++;
          if (!bestMeta && saveSys) bestMeta = saveSys.getSaveMeta(slots[j]);
        }
      }

      var hasData = !!(autosave || checkpoint || slotCount > 0 || lastEndingCode);
      var summary = {
        hasData: hasData,
        yearLabel: bestMeta ? bestMeta.yearLabel : '-',
        sceneTitle: bestMeta ? bestMeta.sceneTitle : (hasData ? 'Kayıt Mevcut' : 'Kayıt Yok'),
        clueCount: bestMeta ? bestMeta.clueCount : 0,
        totalClues: bestMeta ? bestMeta.totalClues : 0,
        dateText: bestMeta ? bestMeta.dateText : '-',
        slotCount: slotCount,
        timestamp: bestMeta ? bestMeta.timestamp : (this.cfg.localDirtyAt || Date.now())
      };

      return {
        bundle: {
          autosave: autosave,
          checkpoint: checkpoint,
          slots: slots,
          lastEndingCode: lastEndingCode
        },
        summary: summary
      };
    },

    applyRemoteBundle: function (remoteRecord) {
      if (!remoteRecord || !remoteRecord.bundle || typeof remoteRecord.bundle !== 'object') {
        return false;
      }
      var saveSys = APP.SAVE_SYSTEM;
      var b = remoteRecord.bundle;
      this._suppressLocalMark = true;
      try {
        if (saveSys) {
          if (b.autosave && saveSys._validateState(b.autosave)) {
            saveSys.memoryAutosave = b.autosave;
            saveSys._safeWrite(saveSys.AUTOSAVE_KEY, b.autosave);
          } else if (b.autosave === null) {
            saveSys.memoryAutosave = null;
            saveSys._safeRemove(saveSys.AUTOSAVE_KEY);
          }

          if (b.checkpoint && saveSys._validateState(b.checkpoint)) {
            saveSys.memoryCheckpoint = b.checkpoint;
            saveSys._safeWrite(saveSys.CHECKPOINT_KEY, b.checkpoint);
          } else if (b.checkpoint === null) {
            saveSys.memoryCheckpoint = null;
            saveSys._safeRemove(saveSys.CHECKPOINT_KEY);
          }

          var slots = b.slots || {};
          for (var sid = 1; sid <= 3; sid++) {
            var sData = slots[sid] || slots[String(sid)] || null;
            if (sData && saveSys._validateState(sData)) {
              saveSys.memorySlots[sid] = sData;
              saveSys._safeWrite(saveSys.SLOT_KEY_PREFIX + sid, sData);
            } else {
              saveSys.memorySlots[sid] = null;
              saveSys._safeRemove(saveSys.SLOT_KEY_PREFIX + sid);
            }
          }

          if (saveSys.hasAutosave()) {
            saveSys.loadAuto();
          }
        }

        if (typeof b.lastEndingCode === 'string' && b.lastEndingCode) {
          if (APP.COMPARE_SYSTEM && typeof APP.COMPARE_SYSTEM.saveLastEndingCode === 'function') {
            APP.COMPARE_SYSTEM.saveLastEndingCode(b.lastEndingCode);
          } else {
            try {
              if (window.localStorage) window.localStorage.setItem(LAST_CODE_KEY, b.lastEndingCode);
            } catch (e) {}
          }
        }

        this.cfg.lastCloudUpdatedAt = typeof remoteRecord.updatedAt === 'number' ? remoteRecord.updatedAt : Date.now();
        this.cfg.lastSyncedAt = Date.now();
        this.cfg.localDirtyAt = null;
        this._clearTimers();
        this._saveCfg();
        this._setStatus('synced');

        if (APP.UI_CONTROLLER) {
          var appShell = document.getElementById('app-shell');
          var inGame = appShell && !appShell.classList.contains('hidden');
          if (inGame && typeof APP.UI_CONTROLLER.renderAll === 'function') {
            APP.UI_CONTROLLER.renderAll();
          } else if (typeof APP.UI_CONTROLLER.renderTitleScreen === 'function') {
            APP.UI_CONTROLLER.renderTitleScreen();
          }
        }
        return true;
      } finally {
        this._suppressLocalMark = false;
      }
    },

    _clearTimers: function () {
      if (this._debounceTimer) {
        clearTimeout(this._debounceTimer);
        this._debounceTimer = null;
      }
      if (this._maxWaitTimer) {
        clearTimeout(this._maxWaitTimer);
        this._maxWaitTimer = null;
      }
    },

    notifyLocalChange: function (immediate) {
      if (this._suppressLocalMark) return;
      this.cfg.localDirtyAt = Date.now();
      this._saveCfg();
      if (!this.isEnabled()) return;
      this._setStatus('dirty');

      if (immediate) {
        this._clearTimers();
        this.pushNow({ silent: true });
        return;
      }

      var self = this;
      if (this._debounceTimer) clearTimeout(this._debounceTimer);
      this._debounceTimer = setTimeout(function () {
        self._clearTimers();
        self.pushNow({ silent: true });
      }, DEBOUNCE_MS);

      if (!this._maxWaitTimer) {
        this._maxWaitTimer = setTimeout(function () {
          self._clearTimers();
          self.pushNow({ silent: true });
        }, MAX_WAIT_MS);
      }
    },

    flushIfDirty: function () {
      if (!this.isEnabled() || !this.cfg.localDirtyAt) return;
      this._clearTimers();
      this.pushNow({ silent: true, keepalive: true });
    },

    _endpoint: function (code) {
      return this.cfg.apiBase.replace(/\/+$/, '') + '/sync/' + encodeURIComponent(code || this.cfg.code);
    },

    pushNow: async function (opts) {
      opts = opts || {};
      if (!this.isEnabled() || this.syncing) return { ok: false, skipped: true };
      var collected = this.collectLocalBundle();
      if (!collected.summary.hasData && !opts.force) {
        return { ok: true, empty: true };
      }

      this.syncing = true;
      this._setStatus('syncing');
      try {
        var payload = {
          schemaVersion: 1,
          deviceId: this.cfg.deviceId,
          deviceLabel: this.cfg.deviceLabel,
          baseUpdatedAt: this.cfg.lastCloudUpdatedAt || 0,
          force: !!opts.force,
          summary: collected.summary,
          bundle: collected.bundle
        };
        var res = await fetch(this._endpoint(), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: !!opts.keepalive
        });

        if (res.status === 409) {
          var conflictData = await res.json().catch(function () { return null; });
          this._setStatus('conflict');
          if (conflictData && conflictData.remote && APP.UI_CONTROLLER && typeof APP.UI_CONTROLLER.openSyncConflictModal === 'function') {
            APP.UI_CONTROLLER.openSyncConflictModal(collected.summary, conflictData.remote);
          }
          return { ok: false, conflict: true, remote: conflictData && conflictData.remote };
        }

        if (!res.ok) {
          this._setStatus('error', 'HTTP ' + res.status);
          if (!opts.silent) this._toast('Buluta gönderilemedi (HTTP ' + res.status + ').', 'warn');
          return { ok: false, status: res.status };
        }

        var data = await res.json();
        this.cfg.lastCloudUpdatedAt = data.updatedAt || Date.now();
        this.cfg.lastSyncedAt = Date.now();
        this.cfg.localDirtyAt = null;
        this._clearTimers();
        this._saveCfg();
        this._setStatus('synced');
        if (!opts.silent) this._toast('Kayıt buluta gönderildi.');
        return { ok: true, updatedAt: this.cfg.lastCloudUpdatedAt };
      } catch (err) {
        this._setStatus('offline', String(err && err.message || err));
        if (!opts.silent) this._toast('Buluta ulaşılamadı. Kayıt cihazda güvende.', 'warn');
        return { ok: false, offline: true };
      } finally {
        this.syncing = false;
      }
    },

    syncNow: async function (opts) {
      opts = opts || {};
      if (!this.isEnabled()) {
        return { ok: false, disabled: true };
      }
      if (this.syncing) {
        return { ok: false, busy: true };
      }

      if (opts.prefer === 'local') {
        return this.pushNow({ force: true, silent: opts.silent });
      }

      this.syncing = true;
      this._setStatus('syncing');
      var collected = this.collectLocalBundle();
      try {
        var res = await fetch(this._endpoint(), {
          method: 'GET',
          headers: { 'Accept': 'application/json' }
        });

        if (res.status === 404) {
          this.syncing = false;
          if (collected.summary.hasData) {
            var pushed = await this.pushNow({ force: true, silent: true });
            if (pushed.ok && !opts.silent) this._toast('İlk kayıt buluta yüklendi.');
            return pushed;
          }
          this.cfg.lastSyncedAt = Date.now();
          this._saveCfg();
          this._setStatus('synced');
          if (!opts.silent) this._toast('Bulut bağlantısı hazır (henüz kayıt yok).');
          return { ok: true, empty: true };
        }

        if (!res.ok) {
          this._setStatus('error', 'HTTP ' + res.status);
          if (!opts.silent) this._toast('Bulut kontrol edilemedi (HTTP ' + res.status + ').', 'warn');
          return { ok: false, status: res.status };
        }

        var remote = await res.json();
        var remoteUpdatedAt = typeof remote.updatedAt === 'number' ? remote.updatedAt : 0;
        var lastKnown = this.cfg.lastCloudUpdatedAt || 0;
        var remoteNewer = remoteUpdatedAt > lastKnown;
        var localDirty = !!this.cfg.localDirtyAt;
        var localHasData = collected.summary.hasData;
        var sameDevice = remote.deviceId === this.cfg.deviceId;

        if (opts.prefer === 'remote') {
          this.applyRemoteBundle(remote);
          if (!opts.silent) this._toast('Bulut kaydı cihaza indirildi.');
          return { ok: true, pulled: true };
        }

        if (!localHasData && remote && remote.bundle) {
          this.applyRemoteBundle(remote);
          if (!opts.silent) this._toast('Buluttan güncel kayıt indirildi.');
          return { ok: true, pulled: true };
        }

        if (remoteNewer && !localDirty) {
          this.applyRemoteBundle(remote);
          this._toast('Buluttan güncel kayıt indirildi.');
          return { ok: true, pulled: true };
        }

        if (!remoteNewer && localDirty) {
          this.syncing = false;
          return this.pushNow({ silent: opts.silent });
        }

        if (remoteNewer && localDirty && !sameDevice) {
          this._setStatus('conflict');
          if (APP.UI_CONTROLLER && typeof APP.UI_CONTROLLER.openSyncConflictModal === 'function') {
            APP.UI_CONTROLLER.openSyncConflictModal(collected.summary, remote);
          }
          return { ok: false, conflict: true, remote: remote };
        }

        if (remoteNewer && localDirty && sameDevice) {
          this.syncing = false;
          return this.pushNow({ force: true, silent: opts.silent });
        }

        this.cfg.lastSyncedAt = Date.now();
        this.cfg.lastCloudUpdatedAt = remoteUpdatedAt || this.cfg.lastCloudUpdatedAt;
        this._saveCfg();
        this._setStatus('synced');
        if (!opts.silent) this._toast('Kayıtlar zaten güncel.');
        return { ok: true, upToDate: true };
      } catch (err) {
        this._setStatus('offline', String(err && err.message || err));
        if (!opts.silent) this._toast('Buluta ulaşılamadı. Çevrimdışı devam ediliyor.', 'warn');
        return { ok: false, offline: true };
      } finally {
        this.syncing = false;
      }
    },

    connectCode: async function (rawCode) {
      var code = this.normalizeCode(rawCode);
      if (!code) {
        return { ok: false, msg: 'Geçerli bir eşleme kodu gir (örn: KUL-8X4M-9P2Q-7R3T).' };
      }
      var prevCode = this.cfg.code;
      this.cfg.code = code;
      this.cfg.enabled = true;
      if (prevCode !== code) {
        this.cfg.lastCloudUpdatedAt = null;
        var local = this.collectLocalBundle();
        if (local.summary.hasData && !this.cfg.localDirtyAt) {
          this.cfg.localDirtyAt = Date.now();
        }
      }
      this._saveCfg();
      this._emitStatus();
      var res = await this.syncNow({ silent: false });
      return { ok: true, syncResult: res, code: code };
    },

    disconnect: function () {
      this._clearTimers();
      this.cfg.enabled = false;
      this.cfg.code = '';
      this.cfg.lastCloudUpdatedAt = null;
      this.cfg.lastSyncedAt = null;
      this._saveCfg();
      this._setStatus('idle');
    },

    forcePush: function () {
      return this.pushNow({ force: true, silent: false });
    },

    forcePull: function () {
      return this.syncNow({ prefer: 'remote', silent: false });
    },

    init: function () {
      if (typeof document === 'undefined' || typeof window === 'undefined') return;
      var self = this;

      if (!this._bound) {
        this._bound = true;
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) {
            self.flushIfDirty();
          }
        });
        window.addEventListener('pagehide', function () {
          self.flushIfDirty();
        });
        window.addEventListener('online', function () {
          if (self.isEnabled()) {
            self.syncNow({ silent: true });
          }
        });
      }

      if (this.isEnabled()) {
        this._emitStatus();
        setTimeout(function () {
          self.syncNow({ silent: true });
        }, 600);
      } else {
        this._setStatus('idle');
      }
    }
  };

  APP.CLOUD_SYNC = CLOUD_SYNC;
})();
