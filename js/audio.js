window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var APP = window.WITCHER_APP;
  var PREFS_KEY = 'witcher_kulvegumus_prefs_v1';

  var MUSIC_TRACKS = {
    title:     { src: 'assets/audio/music/01_title_kul_ve_gumus.mp3',     gain: 0.72 },
    explore:   { src: 'assets/audio/music/02_explore_vranica.mp3',        gain: 0.64 },
    tavern:    { src: 'assets/audio/music/03_tavern_kirik_testi.mp3',     gain: 0.62 },
    mystery:   { src: 'assets/audio/music/04_mystery_kara_sazlik.mp3',    gain: 0.66 },
    tension:   { src: 'assets/audio/music/05_tension_morvan_manor.mp3',   gain: 0.66 },
    combat:    { src: 'assets/audio/music/06_combat_celik_ve_gumus.mp3',  gain: 0.74 },
    boss:      { src: 'assets/audio/music/07_boss_kan_ayi_kurtadam.mp3',  gain: 0.78 },
    ending:    { src: 'assets/audio/music/08_ending_uc_yilin_kulu.mp3',   gain: 0.72 },
    interlude: { src: 'assets/audio/music/09_interlude_mevsimler.mp3',    gain: 0.68 }
  };

  var AMBIENT_TRACKS = {
    rain:   { src: 'assets/audio/ambient/amb_rain.mp3',   gain: 0.62 },
    storm:  { src: 'assets/audio/ambient/amb_storm.mp3',  gain: 0.72 },
    fog:    { src: 'assets/audio/ambient/amb_fog.mp3',    gain: 0.56 },
    snow:   { src: 'assets/audio/ambient/amb_fog.mp3',    gain: 0.52 },
    embers: { src: 'assets/audio/ambient/amb_embers.mp3', gain: 0.64 },
    candle: { src: 'assets/audio/ambient/amb_embers.mp3', gain: 0.34 },
    none:   { src: 'assets/audio/ambient/amb_field.mp3',  gain: 0.44 }
  };

  var SFX_FILES = {
    sword_draw:      { src: 'assets/audio/sfx/sfx_sword_draw.mp3',  gain: 0.80 },
    sword_light:     { src: 'assets/audio/sfx/sfx_sword_light.mp3', gain: 0.85 },
    sword_heavy:     { src: 'assets/audio/sfx/sfx_sword_heavy.mp3', gain: 0.90 },
    parry:           { src: 'assets/audio/sfx/sfx_parry.mp3',       gain: 0.82 },
    dodge:           { src: 'assets/audio/sfx/sfx_dodge.mp3',       gain: 0.78 },
    player_hit:      { src: 'assets/audio/sfx/sfx_player_hit.mp3',  gain: 0.88 },
    enrage:          { src: 'assets/audio/sfx/sfx_enrage.mp3',      gain: 0.92 },
    oil_apply:       { src: 'assets/audio/sfx/sfx_oil_apply.mp3',   gain: 0.78 },
    potion:          { src: 'assets/audio/sfx/sfx_potion.mp3',      gain: 0.80 },
    craft:           { src: 'assets/audio/sfx/sfx_craft.mp3',       gain: 0.82 },
    coin:            { src: 'assets/audio/sfx/sfx_coin.mp3',        gain: 0.78 },
    parchment:       { src: 'assets/audio/sfx/sfx_parchment.mp3',   gain: 0.62 },
    confront_unlock: { src: 'assets/audio/sfx/sfx_confront.mp3',    gain: 0.84 },
    inspect:         { src: 'assets/audio/sfx/sfx_parchment.mp3',   gain: 0.56, withChime: true },
    sign_Igni:       { src: 'assets/audio/sfx/sfx_sign_igni.mp3',   gain: 0.88 },
    sign_Quen:       { src: 'assets/audio/sfx/sfx_sign_quen.mp3',   gain: 0.82 },
    sign_Yrden:      { src: 'assets/audio/sfx/sfx_sign_yrden.mp3',  gain: 0.84 },
    sign_Aard:       { src: 'assets/audio/sfx/sfx_sign_aard.mp3',   gain: 0.90 },
    sign_Axii:       { src: 'assets/audio/sfx/sfx_sign_axii.mp3',   gain: 0.80 },
    // İsteğe bağlı zar oyunu sesleri (MP3 eklenirse otomatik kullanılır, yoksa prosedürel Web Audio çalar)
    dice_roll:       { src: 'assets/audio/sfx/sfx_dice_roll.mp3',   gain: 0.84, optional: true },
    dice_pick:       { src: 'assets/audio/sfx/sfx_dice_pick.mp3',   gain: 0.78, optional: true },
    dice_bank:       { src: 'assets/audio/sfx/sfx_dice_bank.mp3',   gain: 0.80, optional: true },
    dice_bust:       { src: 'assets/audio/sfx/sfx_dice_bust.mp3',   gain: 0.85, optional: true },
    dice_hot:        { src: 'assets/audio/sfx/sfx_dice_hot.mp3',    gain: 0.82, optional: true }
  };

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function getDefaultPrefs() {
    return {
      muted: false,
      volume: 0.75,
      musicVolume: 0.58,
      ambientVolume: 0.48,
      sfxVolume: 0.85,
      fontSize: 'normal'
    };
  }

  function readPrefs() {
    var def = getDefaultPrefs();
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        var raw = window.localStorage.getItem(PREFS_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            if (typeof parsed.muted === 'boolean') def.muted = parsed.muted;
            if (typeof parsed.volume === 'number' && !isNaN(parsed.volume)) {
              def.volume = clamp(parsed.volume, 0, 1);
            }
            if (typeof parsed.musicVolume === 'number' && !isNaN(parsed.musicVolume)) {
              def.musicVolume = clamp(parsed.musicVolume, 0, 1);
            }
            if (typeof parsed.ambientVolume === 'number' && !isNaN(parsed.ambientVolume)) {
              def.ambientVolume = clamp(parsed.ambientVolume, 0, 1);
            }
            if (typeof parsed.sfxVolume === 'number' && !isNaN(parsed.sfxVolume)) {
              def.sfxVolume = clamp(parsed.sfxVolume, 0, 1);
            }
            if (parsed.fontSize === 'large' || parsed.fontSize === 'normal') {
              def.fontSize = parsed.fontSize;
            }
          }
        }
      }
    } catch (e) {}
    return def;
  }

  function writePrefs(prefs) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
      }
    } catch (e) {}
  }

  function safePlay(audioEl) {
    if (!audioEl) return null;
    try {
      var p = audioEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {});
      }
      return p;
    } catch (e) {
      return null;
    }
  }

  var AUDIO_ENGINE = {
    // Web Audio (used for fallback & subtle inspect chime)
    ctx: null,
    masterGain: null,
    ambientBus: null,
    sfxBus: null,
    pinkBuffer: null,
    brownBuffer: null,

    // State & preferences
    unlocked: false,
    prefs: readPrefs(),
    currentWeather: null,
    currentMusic: null,
    activeAmbient: null,        // procedural fallback handle
    activeMusicHandle: null,    // HTMLAudio handle for current music
    activeAmbientHandle: null,  // HTMLAudio handle for current ambient
    fadingHandles: [],          // handles currently fading out
    musicCache: {},
    ambientCache: {},
    sfxPools: {},
    failedFiles: {},
    readyOptionalFiles: {},
    _gestureBound: false,
    _visibilityBound: false,

    getPrefs: function () {
      return {
        muted: !!this.prefs.muted,
        volume: clamp(typeof this.prefs.volume === 'number' ? this.prefs.volume : 0.75, 0, 1),
        musicVolume: clamp(typeof this.prefs.musicVolume === 'number' ? this.prefs.musicVolume : 0.58, 0, 1),
        ambientVolume: clamp(typeof this.prefs.ambientVolume === 'number' ? this.prefs.ambientVolume : 0.48, 0, 1),
        sfxVolume: clamp(typeof this.prefs.sfxVolume === 'number' ? this.prefs.sfxVolume : 0.85, 0, 1),
        fontSize: this.prefs.fontSize === 'large' ? 'large' : 'normal'
      };
    },

    updatePrefs: function (patch) {
      if (!patch || typeof patch !== 'object') return this.getPrefs();
      if (typeof patch.muted === 'boolean') this.prefs.muted = patch.muted;
      if (typeof patch.volume === 'number' && !isNaN(patch.volume)) {
        this.prefs.volume = clamp(patch.volume, 0, 1);
      }
      if (typeof patch.musicVolume === 'number' && !isNaN(patch.musicVolume)) {
        this.prefs.musicVolume = clamp(patch.musicVolume, 0, 1);
      }
      if (typeof patch.ambientVolume === 'number' && !isNaN(patch.ambientVolume)) {
        this.prefs.ambientVolume = clamp(patch.ambientVolume, 0, 1);
      }
      if (typeof patch.sfxVolume === 'number' && !isNaN(patch.sfxVolume)) {
        this.prefs.sfxVolume = clamp(patch.sfxVolume, 0, 1);
      }
      if (patch.fontSize === 'large' || patch.fontSize === 'normal') {
        this.prefs.fontSize = patch.fontSize;
      }
      writePrefs(this.prefs);
      this._applyMasterGain();
      return this.getPrefs();
    },

    resetPrefs: function () {
      this.prefs = getDefaultPrefs();
      writePrefs(this.prefs);
      if (this.unlocked && this.ctx && this.ctx.state === 'suspended') {
        try { this.ctx.resume(); } catch (e) {}
      }
      this._applyMasterGain();
      return this.getPrefs();
    },

    init: function () {
      if (typeof document === 'undefined' || typeof window === 'undefined') return;
      var self = this;

      if (!this._gestureBound) {
        this._gestureBound = true;
        var unlockHandler = function () {
          self.unlock();
        };
        document.addEventListener('pointerdown', unlockHandler, { passive: true });
        document.addEventListener('click', unlockHandler, { passive: true });
        document.addEventListener('keydown', unlockHandler, { passive: true });
      }

      if (!this._visibilityBound) {
        this._visibilityBound = true;
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) {
            self._pauseAllForHidden();
          } else if (self.unlocked && !self.prefs.muted) {
            self._resumeAllFromHidden();
          }
        });
      }
    },

    _pauseAllForHidden: function () {
      if (this.ctx) {
        try { this.ctx.suspend(); } catch (e) {}
      }
      if (this.activeMusicHandle && this.activeMusicHandle.audio) {
        try { this.activeMusicHandle.audio.pause(); } catch (e) {}
      }
      if (this.activeAmbientHandle && this.activeAmbientHandle.audio) {
        try { this.activeAmbientHandle.audio.pause(); } catch (e) {}
      }
    },

    _resumeAllFromHidden: function () {
      if (this.ctx && this.ctx.state === 'suspended') {
        try { this.ctx.resume(); } catch (e) {}
      }
      if (this.activeMusicHandle && this.activeMusicHandle.audio && this.activeMusicHandle.fadeFactor > 0) {
        safePlay(this.activeMusicHandle.audio);
      }
      if (this.activeAmbientHandle && this.activeAmbientHandle.audio && this.activeAmbientHandle.fadeFactor > 0) {
        safePlay(this.activeAmbientHandle.audio);
      }
    },

    _ensureContext: function () {
      if (typeof window === 'undefined') return null;
      if (this.ctx) return this.ctx;
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.ambientBus = this.ctx.createGain();
        this.sfxBus = this.ctx.createGain();

        this.ambientBus.gain.value = 0.42 * this.prefs.ambientVolume;
        this.sfxBus.gain.value = 0.78 * this.prefs.sfxVolume;
        this.masterGain.gain.value = this.prefs.muted ? 0 : this.prefs.volume;

        this.ambientBus.connect(this.masterGain);
        this.sfxBus.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        this._buildNoiseBuffers();
      } catch (e) {
        this.ctx = null;
        return null;
      }
      return this.ctx;
    },

    _buildNoiseBuffers: function () {
      if (!this.ctx) return;
      var sr = this.ctx.sampleRate || 44100;
      var len = Math.floor(sr * 6);
      var fadeSamples = Math.floor(sr * 0.15);

      var pink = this.ctx.createBuffer(2, len, sr);
      for (var ch = 0; ch < 2; ch++) {
        var pData = pink.getChannelData(ch);
        var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (var i = 0; i < len; i++) {
          var white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
          b6 = white * 0.115926;
        }
        this._crossfadeLoop(pData, fadeSamples);
      }
      this.pinkBuffer = pink;

      var brown = this.ctx.createBuffer(2, len, sr);
      for (var bCh = 0; bCh < 2; bCh++) {
        var brData = brown.getChannelData(bCh);
        var lastOut = 0;
        for (var j = 0; j < len; j++) {
          var w = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.02 * w) / 1.02;
          brData[j] = lastOut * 2.4;
        }
        this._crossfadeLoop(brData, fadeSamples);
      }
      this.brownBuffer = brown;
    },

    _crossfadeLoop: function (data, fadeSamples) {
      var n = data.length;
      if (fadeSamples <= 0 || fadeSamples * 2 >= n) return;
      for (var i = 0; i < fadeSamples; i++) {
        var t = i / fadeSamples;
        var tailIdx = n - fadeSamples + i;
        data[tailIdx] = data[tailIdx] * (1 - t) + data[i] * t;
      }
    },

    unlock: function () {
      var wasUnlocked = this.unlocked;
      this.unlocked = true;
      var ctx = this._ensureContext();
      if (ctx && ctx.state === 'suspended') {
        try { ctx.resume(); } catch (e) {}
      }
      this._applyMasterGain();

      if (this.currentMusic) {
        if (!this.activeMusicHandle || this.activeMusicHandle.key !== this.currentMusic) {
          this._startMusicFile(this.currentMusic);
        } else if (!this.prefs.muted && !document.hidden && this.activeMusicHandle.audio && this.activeMusicHandle.audio.paused) {
          safePlay(this.activeMusicHandle.audio);
        }
      }

      if (this.currentWeather) {
        if (!this.activeAmbientHandle && !this.activeAmbient) {
          this._startAmbient(this.currentWeather);
        } else if (this.activeAmbientHandle && !this.prefs.muted && !document.hidden && this.activeAmbientHandle.audio && this.activeAmbientHandle.audio.paused) {
          safePlay(this.activeAmbientHandle.audio);
        }
      }

      if (!wasUnlocked) {
        this._warmSfxPool();
      }
    },

    _warmSfxPool: function () {
      // Pre-create lightweight audio elements for frequently used UI/combat SFX
      var hotKeys = ['parchment', 'sword_light', 'sword_heavy', 'parry', 'dodge', 'potion', 'coin'];
      for (var i = 0; i < hotKeys.length; i++) {
        this._getSfxPool(hotKeys[i]);
      }
    },

    _computeChannelVol: function (channel) {
      if (this.prefs.muted) return 0;
      var master = clamp(this.prefs.volume, 0, 1);
      if (channel === 'music') return master * clamp(this.prefs.musicVolume, 0, 1);
      if (channel === 'ambient') return master * clamp(this.prefs.ambientVolume, 0, 1);
      if (channel === 'sfx') return master * clamp(this.prefs.sfxVolume, 0, 1);
      return master;
    },

    _applyHandleVolume: function (handle) {
      if (!handle || !handle.audio) return;
      var chVol = this._computeChannelVol(handle.channel);
      var vol = clamp(chVol * (handle.baseGain || 1) * (handle.fadeFactor || 0), 0, 1);
      try {
        handle.audio.volume = vol;
      } catch (e) {}
    },

    _applyMasterGain: function () {
      if (this.ctx && this.masterGain) {
        var now = this.ctx.currentTime;
        var target = this.prefs.muted ? 0 : clamp(this.prefs.volume, 0, 1);
        try {
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.setTargetAtTime(target, now, 0.04);
          if (this.ambientBus) {
            this.ambientBus.gain.setTargetAtTime(0.42 * clamp(this.prefs.ambientVolume, 0, 1), now, 0.04);
          }
          if (this.sfxBus) {
            this.sfxBus.gain.setTargetAtTime(0.78 * clamp(this.prefs.sfxVolume, 0, 1), now, 0.04);
          }
        } catch (e) {
          this.masterGain.gain.value = target;
        }
      }

      if (this.activeMusicHandle) {
        this._applyHandleVolume(this.activeMusicHandle);
        if (this.prefs.muted) {
          try { this.activeMusicHandle.audio.pause(); } catch (e) {}
        } else if (this.unlocked && !document.hidden && this.activeMusicHandle.fadeFactor > 0 && this.activeMusicHandle.audio.paused) {
          safePlay(this.activeMusicHandle.audio);
        }
      }

      if (this.activeAmbientHandle) {
        this._applyHandleVolume(this.activeAmbientHandle);
        if (this.prefs.muted) {
          try { this.activeAmbientHandle.audio.pause(); } catch (e) {}
        } else if (this.unlocked && !document.hidden && this.activeAmbientHandle.fadeFactor > 0 && this.activeAmbientHandle.audio.paused) {
          safePlay(this.activeAmbientHandle.audio);
        }
      }

      for (var i = 0; i < this.fadingHandles.length; i++) {
        this._applyHandleVolume(this.fadingHandles[i]);
      }
    },

    _fadeHandle: function (handle, targetFactor, durationMs, onDone) {
      if (!handle) {
        if (onDone) onDone();
        return;
      }
      if (handle.fadeTimer) {
        clearInterval(handle.fadeTimer);
        handle.fadeTimer = null;
      }
      var self = this;
      var startFactor = typeof handle.fadeFactor === 'number' ? handle.fadeFactor : 0;
      var dur = Math.max(40, durationMs || 900);
      var steps = Math.max(1, Math.round(dur / 30));
      var step = 0;

      handle.fadeTimer = setInterval(function () {
        step++;
        var t = Math.min(1, step / steps);
        // Smooth ease-in-out curve
        var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        handle.fadeFactor = startFactor + (targetFactor - startFactor) * eased;
        self._applyHandleVolume(handle);

        if (t >= 1) {
          clearInterval(handle.fadeTimer);
          handle.fadeTimer = null;
          handle.fadeFactor = targetFactor;
          self._applyHandleVolume(handle);
          if (onDone) onDone();
        }
      }, 30);
    },

    _fadeOutAndStopHandle: function (handle, durationMs) {
      if (!handle) return;
      var self = this;
      if (this.fadingHandles.indexOf(handle) === -1) {
        this.fadingHandles.push(handle);
      }
      this._fadeHandle(handle, 0, durationMs || 900, function () {
        try {
          if (handle.audio) {
            handle.audio.pause();
            if (handle.resetOnStop) handle.audio.currentTime = 0;
          }
        } catch (e) {}
        var idx = self.fadingHandles.indexOf(handle);
        if (idx !== -1) self.fadingHandles.splice(idx, 1);
      });
    },

    isMuted: function () {
      return !!this.prefs.muted;
    },

    getVolume: function () {
      return clamp(this.prefs.volume, 0, 1);
    },

    getChannelVolume: function (channel) {
      if (channel === 'music') return clamp(this.prefs.musicVolume, 0, 1);
      if (channel === 'ambient') return clamp(this.prefs.ambientVolume, 0, 1);
      if (channel === 'sfx') return clamp(this.prefs.sfxVolume, 0, 1);
      return this.getVolume();
    },

    setChannelVolume: function (channel, vol) {
      var v = clamp(Number(vol), 0, 1);
      if (channel === 'music') this.prefs.musicVolume = v;
      else if (channel === 'ambient') this.prefs.ambientVolume = v;
      else if (channel === 'sfx') this.prefs.sfxVolume = v;
      else this.prefs.volume = v;
      if (v > 0 && this.prefs.muted) {
        this.prefs.muted = false;
      }
      writePrefs(this.prefs);
      this._applyMasterGain();
      return v;
    },

    setMuted: function (muted) {
      this.prefs.muted = !!muted;
      writePrefs(this.prefs);
      if (this.unlocked && this.ctx && !this.prefs.muted && this.ctx.state === 'suspended') {
        try { this.ctx.resume(); } catch (e) {}
      }
      this._applyMasterGain();
      return this.prefs.muted;
    },

    toggleMute: function () {
      return this.setMuted(!this.prefs.muted);
    },

    setVolume: function (vol) {
      this.prefs.volume = clamp(Number(vol), 0, 1);
      if (this.prefs.volume > 0 && this.prefs.muted) {
        this.prefs.muted = false;
      }
      writePrefs(this.prefs);
      this._applyMasterGain();
      return this.prefs.volume;
    },

    syncFromSettings: function (settings) {
      if (!settings || typeof settings !== 'object') return;
      if (typeof settings.audioMuted === 'boolean') this.prefs.muted = settings.audioMuted;
      if (typeof settings.audioVolume === 'number' && !isNaN(settings.audioVolume)) {
        this.prefs.volume = clamp(settings.audioVolume, 0, 1);
      }
      if (typeof settings.musicVolume === 'number' && !isNaN(settings.musicVolume)) {
        this.prefs.musicVolume = clamp(settings.musicVolume, 0, 1);
      }
      if (typeof settings.ambientVolume === 'number' && !isNaN(settings.ambientVolume)) {
        this.prefs.ambientVolume = clamp(settings.ambientVolume, 0, 1);
      }
      if (typeof settings.sfxVolume === 'number' && !isNaN(settings.sfxVolume)) {
        this.prefs.sfxVolume = clamp(settings.sfxVolume, 0, 1);
      }
      if (settings.fontSize === 'large' || settings.fontSize === 'normal') {
        this.prefs.fontSize = settings.fontSize;
      }
      writePrefs(this.prefs);
      this._applyMasterGain();
    },

    // ==================== MUSIC CHANNEL ====================

    setMusic: function (trackKey) {
      if (!trackKey || !MUSIC_TRACKS[trackKey]) return;
      if (this.currentMusic === trackKey && this.activeMusicHandle) {
        if (this.unlocked && !this.prefs.muted && !document.hidden && this.activeMusicHandle.audio && this.activeMusicHandle.audio.paused) {
          safePlay(this.activeMusicHandle.audio);
        }
        return;
      }
      this.currentMusic = trackKey;
      if (!this.unlocked) return;
      this._startMusicFile(trackKey);
    },

    stopMusic: function (fadeMs) {
      this.currentMusic = null;
      if (this.activeMusicHandle) {
        this._fadeOutAndStopHandle(this.activeMusicHandle, fadeMs || 800);
        this.activeMusicHandle = null;
      }
    },

    _startMusicFile: function (trackKey) {
      if (typeof Audio === 'undefined') return;
      var spec = MUSIC_TRACKS[trackKey];
      if (!spec || this.failedFiles[spec.src]) return;

      if (this.activeMusicHandle && this.activeMusicHandle.key === trackKey) {
        this._fadeHandle(this.activeMusicHandle, 1, 900);
        if (!this.prefs.muted && !document.hidden) safePlay(this.activeMusicHandle.audio);
        return;
      }

      if (this.activeMusicHandle) {
        this._fadeOutAndStopHandle(this.activeMusicHandle, 1100);
        this.activeMusicHandle = null;
      }

      var self = this;
      var handle = this.musicCache[trackKey];
      if (!handle) {
        var el = new Audio(spec.src);
        el.loop = true;
        el.preload = 'auto';
        el.volume = 0;
        el.addEventListener('error', function () {
          self.failedFiles[spec.src] = true;
        });
        handle = {
          key: trackKey,
          channel: 'music',
          audio: el,
          baseGain: spec.gain,
          fadeFactor: 0,
          fadeTimer: null,
          resetOnStop: trackKey === 'combat' || trackKey === 'boss' || trackKey === 'ending' || trackKey === 'interlude'
        };
        this.musicCache[trackKey] = handle;
      } else {
        // Remove from fadingHandles if we are returning to a track mid-fadeout
        var fIdx = this.fadingHandles.indexOf(handle);
        if (fIdx !== -1) this.fadingHandles.splice(fIdx, 1);
      }

      this.activeMusicHandle = handle;
      this._applyHandleVolume(handle);
      if (!this.prefs.muted && !document.hidden) {
        safePlay(handle.audio);
      }
      var fadeInMs = (trackKey === 'combat' || trackKey === 'boss') ? 650 : 1200;
      this._fadeHandle(handle, 1, fadeInMs);
    },

    // ==================== AMBIENT / WEATHER CHANNEL ====================

    setWeather: function (weatherKey) {
      var key = weatherKey || 'none';
      if (this.currentWeather === key && (this.activeAmbientHandle || this.activeAmbient)) {
        if (this.activeAmbientHandle && this.unlocked && !this.prefs.muted && !document.hidden && this.activeAmbientHandle.audio.paused) {
          safePlay(this.activeAmbientHandle.audio);
        }
        return;
      }
      this.currentWeather = key;
      if (!this.unlocked) return;
      this._startAmbient(key);
    },

    _startAmbient: function (weather) {
      var spec = AMBIENT_TRACKS[weather] || AMBIENT_TRACKS.none;
      if (typeof Audio !== 'undefined' && spec && !this.failedFiles[spec.src]) {
        // Stop any procedural ambient if running
        if (this.activeAmbient) {
          this._stopProceduralAmbient(this.activeAmbient);
          this.activeAmbient = null;
        }
        this._startAmbientFile(weather, spec);
        return;
      }
      // Fallback to procedural Web Audio ambient
      this._startProceduralAmbient(weather);
    },

    _startAmbientFile: function (weather, spec) {
      var self = this;

      // If same audio file is already playing (e.g., embers <-> candle or fog <-> snow), just smoothly adjust gain!
      if (this.activeAmbientHandle && this.activeAmbientHandle.src === spec.src) {
        this.activeAmbientHandle.key = weather;
        this.activeAmbientHandle.baseGain = spec.gain;
        this._applyHandleVolume(this.activeAmbientHandle);
        if (!this.prefs.muted && !document.hidden && this.activeAmbientHandle.audio.paused) {
          safePlay(this.activeAmbientHandle.audio);
        }
        return;
      }

      if (this.activeAmbientHandle) {
        this._fadeOutAndStopHandle(this.activeAmbientHandle, 950);
        this.activeAmbientHandle = null;
      }

      var handle = this.ambientCache[spec.src];
      if (!handle) {
        var el = new Audio(spec.src);
        el.loop = true;
        el.preload = 'auto';
        el.volume = 0;
        el.addEventListener('error', function () {
          self.failedFiles[spec.src] = true;
          if (self.activeAmbientHandle === handle) {
            self.activeAmbientHandle = null;
            self._startProceduralAmbient(self.currentWeather || weather);
          }
        });
        handle = {
          key: weather,
          src: spec.src,
          channel: 'ambient',
          audio: el,
          baseGain: spec.gain,
          fadeFactor: 0,
          fadeTimer: null,
          resetOnStop: false
        };
        this.ambientCache[spec.src] = handle;
      } else {
        handle.key = weather;
        handle.baseGain = spec.gain;
        var fIdx = this.fadingHandles.indexOf(handle);
        if (fIdx !== -1) this.fadingHandles.splice(fIdx, 1);
      }

      this.activeAmbientHandle = handle;
      this._applyHandleVolume(handle);
      if (!this.prefs.muted && !document.hidden) {
        safePlay(handle.audio);
      }
      this._fadeHandle(handle, 1, 1000);
    },

    _stopProceduralAmbient: function (handle) {
      if (!handle) return;
      var ctx = this.ctx;
      if (handle.timers) {
        handle.timers.forEach(function (tid) { clearInterval(tid); clearTimeout(tid); });
      }
      if (ctx && handle.groupGain) {
        var now = ctx.currentTime;
        try {
          handle.groupGain.gain.cancelScheduledValues(now);
          handle.groupGain.gain.setTargetAtTime(0.0001, now, 0.22);
        } catch (e) {}
      }
      setTimeout(function () {
        if (handle.sources) {
          handle.sources.forEach(function (src) {
            try { src.stop(); } catch (e) {}
            try { src.disconnect(); } catch (e) {}
          });
        }
        if (handle.groupGain) {
          try { handle.groupGain.disconnect(); } catch (e) {}
        }
      }, 850);
    },

    _startProceduralAmbient: function (weather) {
      var ctx = this._ensureContext();
      if (!ctx || !this.ambientBus || !this.pinkBuffer || !this.brownBuffer) return;

      if (this.activeAmbient) {
        this._stopProceduralAmbient(this.activeAmbient);
        this.activeAmbient = null;
      }

      var now = ctx.currentTime;
      var groupGain = ctx.createGain();
      groupGain.gain.setValueAtTime(0.0001, now);
      groupGain.gain.setTargetAtTime(1.0, now, 0.32);
      groupGain.connect(this.ambientBus);

      var sources = [];
      var timers = [];
      var self = this;

      function addLoopNoise(buffer, filterType, freq, q, gainVal) {
        var src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        var filter = ctx.createBiquadFilter();
        filter.type = filterType;
        filter.frequency.value = freq;
        if (typeof q === 'number') filter.Q.value = q;
        var g = ctx.createGain();
        g.gain.value = gainVal;
        src.connect(filter);
        filter.connect(g);
        g.connect(groupGain);
        src.start(now);
        sources.push(src);
        return { src: src, filter: filter, gain: g };
      }

      if (weather === 'rain' || weather === 'storm') {
        var isStorm = weather === 'storm';
        addLoopNoise(this.brownBuffer, 'lowpass', isStorm ? 460 : 350, 0.55, isStorm ? 0.22 : 0.16);
        addLoopNoise(this.pinkBuffer, 'bandpass', isStorm ? 1200 : 950, 0.9, isStorm ? 0.08 : 0.05);
      } else if (weather === 'fog' || weather === 'snow') {
        addLoopNoise(this.brownBuffer, 'bandpass', 230, 1.9, 0.28);
      } else if (weather === 'candle' || weather === 'embers') {
        addLoopNoise(this.brownBuffer, 'lowpass', 155, 0.8, 0.22);
        var scheduleCrackle = function () {
          var wait = 180 + Math.floor(Math.random() * 260);
          var tId = setTimeout(function () {
            if (self.activeAmbient && self.activeAmbient.groupGain === groupGain) {
              if (!self.prefs.muted && !document.hidden) {
                self._triggerCrackle(groupGain);
              }
              scheduleCrackle();
            }
          }, wait);
          timers.push(tId);
        };
        scheduleCrackle();
      } else {
        addLoopNoise(this.pinkBuffer, 'bandpass', 420, 1.2, 0.055);
      }

      this.activeAmbient = {
        weather: weather,
        groupGain: groupGain,
        sources: sources,
        timers: timers
      };
    },

    _triggerCrackle: function (destGain) {
      var ctx = this.ctx;
      if (!ctx || !this.pinkBuffer) return;
      var now = ctx.currentTime;
      var src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      var offset = Math.random() * 2.5;
      var dur = 0.01 + Math.random() * 0.018;
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1400 + Math.random() * 1500;
      bp.Q.value = 2.4;
      var g = ctx.createGain();
      var peak = 0.06 + Math.random() * 0.12;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(bp);
      bp.connect(g);
      g.connect(destGain);
      src.start(now, offset, dur + 0.01);
    },

    // ==================== SFX CHANNEL ====================

    _getSfxPool: function (kind) {
      var spec = SFX_FILES[kind];
      if (!spec || typeof Audio === 'undefined' || this.failedFiles[spec.src]) return null;

      if (!this.sfxPools[kind]) {
        var self = this;
        var voices = [];
        var poolSize = spec.optional ? 1 : 3;
        for (var i = 0; i < poolSize; i++) {
          var el = new Audio(spec.src);
          el.preload = 'auto';
          if (spec.optional) {
            el.addEventListener('canplaythrough', function () {
              self.readyOptionalFiles[spec.src] = true;
            });
          }
          el.addEventListener('error', function () {
            self.failedFiles[spec.src] = true;
          });
          voices.push(el);
        }
        this.sfxPools[kind] = { voices: voices, idx: 0, gain: spec.gain, withChime: !!spec.withChime, optional: !!spec.optional, src: spec.src };
      }
      var pool = this.sfxPools[kind];
      if (pool.optional && !this.readyOptionalFiles[pool.src]) {
        return null;
      }
      return pool;
    },

    playSfx: function (kind) {
      if (!kind || this.prefs.muted) return;
      if (!this.unlocked) return;

      var sfxMaster = this._computeChannelVol('sfx');
      if (sfxMaster <= 0.001) return;

      var pool = this._getSfxPool(kind);
      if (pool && pool.voices.length) {
        var voice = pool.voices[pool.idx % pool.voices.length];
        pool.idx = (pool.idx + 1) % pool.voices.length;
        try {
          voice.pause();
          voice.currentTime = 0;
        } catch (e) {}
        voice.volume = clamp(sfxMaster * (pool.gain || 0.8), 0, 1);
        safePlay(voice);

        if (pool.withChime) {
          this._playInspectChime();
        }
        return;
      }

      // Fallback to Web Audio procedural SFX
      this._playProceduralSfx(kind);
    },

    _playInspectChime: function () {
      var ctx = this._ensureContext();
      if (!ctx || !this.sfxBus) return;
      if (ctx.state === 'suspended') {
        try { ctx.resume(); } catch (e) {}
      }
      var now = ctx.currentTime;
      var sfxBus = this.sfxBus;
      [880, 1318.5].forEach(function (hz, idx) {
        var o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = hz;
        var startT = now + idx * 0.05;
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.001, startT);
        g.gain.linearRampToValueAtTime(0.055, startT + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, startT + 0.24);
        o.connect(g);
        g.connect(sfxBus);
        o.start(startT);
        o.stop(startT + 0.26);
      });
    },

    _playProceduralSfx: function (kind) {
      var ctx = this._ensureContext();
      if (!ctx || !this.sfxBus) return;
      if (ctx.state === 'suspended') {
        try { ctx.resume(); } catch (e) {}
      }

      var now = ctx.currentTime;
      var sfxBus = this.sfxBus;

      if (kind === 'sword_light' || kind === 'sword_heavy' || kind === 'sword_draw') {
        var heavy = kind === 'sword_heavy';
        var nSrc = ctx.createBufferSource();
        nSrc.buffer = this.pinkBuffer;
        var bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(heavy ? 760 : 1080, now);
        bp.frequency.exponentialRampToValueAtTime(heavy ? 180 : 280, now + (heavy ? 0.16 : 0.1));
        bp.Q.value = 1.4;
        var ng = ctx.createGain();
        ng.gain.setValueAtTime(0.001, now);
        ng.gain.linearRampToValueAtTime(heavy ? 0.42 : 0.3, now + 0.02);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + (heavy ? 0.19 : 0.12));
        nSrc.connect(bp);
        bp.connect(ng);
        ng.connect(sfxBus);
        nSrc.start(now, Math.random() * 2, 0.22);
      } else if (kind === 'parry' || kind === 'coin') {
        var partials = kind === 'coin' ? [2600, 3900] : [1480, 2310, 3690];
        partials.forEach(function (freq, idx) {
          var osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          var g = ctx.createGain();
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.11 / (idx + 1), now + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          osc.connect(g);
          g.connect(sfxBus);
          osc.start(now);
          osc.stop(now + 0.25);
        });
      } else if (kind === 'parchment' || kind === 'inspect' || kind === 'confront_unlock') {
        var pSrc = ctx.createBufferSource();
        pSrc.buffer = this.pinkBuffer;
        var pBp = ctx.createBiquadFilter();
        pBp.type = 'bandpass';
        pBp.frequency.value = 1150;
        var pg = ctx.createGain();
        pg.gain.setValueAtTime(0.001, now);
        pg.gain.linearRampToValueAtTime(0.14, now + 0.012);
        pg.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        pSrc.connect(pBp);
        pBp.connect(pg);
        pg.connect(sfxBus);
        pSrc.start(now, Math.random() * 2, 0.09);
        if (kind === 'inspect' || kind === 'confront_unlock') {
          this._playInspectChime();
        }
      } else if (kind === 'dice_roll') {
        // Kemik zarların ahşap tepsiye çarpıp sekme tıkırtıları
        var selfRef = this;
        var taps = [0.00, 0.055, 0.115, 0.185, 0.27, 0.365, 0.48];
        taps.forEach(function (offset, idx) {
          var t = now + offset + Math.random() * 0.015;
          var amp = Math.max(0.05, 0.34 - idx * 0.042);
          var freq = 820 + Math.random() * 680 - idx * 45;
          selfRef._playWoodBoneClick(t, freq, amp);
        });
      } else if (kind === 'dice_pick') {
        this._playWoodBoneClick(now, 1280 + Math.random() * 240, 0.24);
      } else if (kind === 'dice_bank') {
        this._playWoodBoneClick(now, 740, 0.22);
        [330, 495, 660].forEach(function (hz, idx) {
          var o = ctx.createOscillator();
          o.type = 'triangle';
          o.frequency.setValueAtTime(hz, now + idx * 0.045);
          var g = ctx.createGain();
          g.gain.setValueAtTime(0.001, now + idx * 0.045);
          g.gain.linearRampToValueAtTime(0.08, now + idx * 0.045 + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.26);
          o.connect(g);
          g.connect(sfxBus);
          o.start(now + idx * 0.045);
          o.stop(now + idx * 0.045 + 0.28);
        });
      } else if (kind === 'dice_bust') {
        // El yanması: tok ahşap darbesi + alçalan boğuk ton
        var bOsc = ctx.createOscillator();
        bOsc.type = 'sawtooth';
        bOsc.frequency.setValueAtTime(168, now);
        bOsc.frequency.exponentialRampToValueAtTime(68, now + 0.32);
        var bLp = ctx.createBiquadFilter();
        bLp.type = 'lowpass';
        bLp.frequency.value = 340;
        var bg = ctx.createGain();
        bg.gain.setValueAtTime(0.001, now);
        bg.gain.linearRampToValueAtTime(0.24, now + 0.018);
        bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
        bOsc.connect(bLp);
        bLp.connect(bg);
        bg.connect(sfxBus);
        bOsc.start(now);
        bOsc.stop(now + 0.38);
      } else if (kind === 'dice_hot') {
        // Sıcak Zar: sıcak altın armonik parıltı
        [523.25, 659.25, 783.99, 1046.5].forEach(function (hz, idx) {
          var ho = ctx.createOscillator();
          ho.type = 'sine';
          var st = now + idx * 0.055;
          ho.frequency.setValueAtTime(hz, st);
          var hg = ctx.createGain();
          hg.gain.setValueAtTime(0.001, st);
          hg.gain.linearRampToValueAtTime(0.09, st + 0.015);
          hg.gain.exponentialRampToValueAtTime(0.0001, st + 0.34);
          ho.connect(hg);
          hg.connect(sfxBus);
          ho.start(st);
          ho.stop(st + 0.36);
        });
      } else {
        var ptOsc = ctx.createOscillator();
        ptOsc.type = 'sine';
        ptOsc.frequency.setValueAtTime(420, now);
        ptOsc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
        var ptg = ctx.createGain();
        ptg.gain.setValueAtTime(0.001, now);
        ptg.gain.linearRampToValueAtTime(0.1, now + 0.03);
        ptg.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
        ptOsc.connect(ptg);
        ptg.connect(sfxBus);
        ptOsc.start(now);
        ptOsc.stop(now + 0.22);
      }
    },

    _playWoodBoneClick: function (startTime, centerFreq, amplitude) {
      var ctx = this.ctx;
      if (!ctx || !this.sfxBus) return;
      // 1) Kemik darbe klik sesi (kısa rezonanslı bandpass gürültü)
      if (this.pinkBuffer) {
        var src = ctx.createBufferSource();
        src.buffer = this.pinkBuffer;
        var bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(centerFreq, startTime);
        bp.Q.value = 3.2;
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, startTime);
        g.gain.linearRampToValueAtTime(amplitude, startTime + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.042);
        src.connect(bp);
        bp.connect(g);
        g.connect(this.sfxBus);
        src.start(startTime, Math.random() * 2.5, 0.055);
      }
      // 2) Ahşap gövde tınlaması (kısa üçgen dalga vuruşu)
      var wood = ctx.createOscillator();
      wood.type = 'triangle';
      wood.frequency.setValueAtTime(210 + (centerFreq % 160), startTime);
      wood.frequency.exponentialRampToValueAtTime(115, startTime + 0.036);
      var wg = ctx.createGain();
      wg.gain.setValueAtTime(0.0001, startTime);
      wg.gain.linearRampToValueAtTime(amplitude * 0.45, startTime + 0.002);
      wg.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.038);
      wood.connect(wg);
      wg.connect(this.sfxBus);
      wood.start(startTime);
      wood.stop(startTime + 0.045);
    }
  };

  APP.AUDIO_ENGINE = AUDIO_ENGINE;
})();
