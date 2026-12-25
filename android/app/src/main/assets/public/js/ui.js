window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var APP = window.WITCHER_APP;
  var EXTS = ['.webp', '.png', '.jpg'];
  var _resolvedSrcCache = Object.create(null);

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripImageExt(path) {
    return String(path || '').replace(/\.(webp|png|jpe?g)$/i, '');
  }

  // ==================== STAGE_RENDERER ====================
  var STAGE_RENDERER = {
    _renderTokens: new WeakMap(),
    _imgTokens: new WeakMap(),

    loadImgWithFallback: function (imgEl, basePath, onLoaded, onAllFailed) {
      if (!imgEl || !basePath) return;
      var cleanBase = stripImageExt(basePath);
      var token = (this._imgTokens.get(imgEl) || 0) + 1;
      this._imgTokens.set(imgEl, token);
      imgEl.setAttribute('data-base-path', cleanBase);

      var cached = _resolvedSrcCache[cleanBase];
      if (cached) {
        imgEl.style.display = '';
        if (imgEl.getAttribute('src') !== cached) {
          imgEl.src = cached;
        }
        if (typeof onLoaded === 'function') onLoaded(cached);
        return;
      }

      if (typeof Image === 'undefined') {
        imgEl.src = cleanBase + EXTS[0];
        return;
      }

      var self = this;
      var tryExt = function (idx) {
        if (self._imgTokens.get(imgEl) !== token) return;
        if (idx >= EXTS.length) {
          imgEl.style.display = 'none';
          if (typeof onAllFailed === 'function') onAllFailed();
          return;
        }
        var src = cleanBase + EXTS[idx];
        var probe = new Image();
        probe.onload = function () {
          if (self._imgTokens.get(imgEl) !== token) return;
          _resolvedSrcCache[cleanBase] = src;
          imgEl.style.display = '';
          imgEl.src = src;
          if (typeof onLoaded === 'function') onLoaded(src);
        };
        probe.onerror = function () {
          tryExt(idx + 1);
        };
        probe.src = src;
      };
      tryExt(0);
    },

    renderMedia: function (container, basePath, opts) {
      if (!container) return;
      var options = opts || {};
      var variant = options.variant || 'scene'; // 'scene' | 'portrait' | 'monster'
      var tone = options.tone || '';
      var kicker = options.kicker || '';
      var title = options.title || '';
      var flavor = options.flavor || '';
      var crest = options.crest || '';
      var cleanBase = stripImageExt(basePath);

      var prevBase = container.getAttribute('data-media-base');
      if (prevBase === cleanBase && container.getAttribute('data-media-variant') === variant) {
        return;
      }

      container.setAttribute('data-media-base', cleanBase || '');
      container.setAttribute('data-media-variant', variant);

      var token = (this._renderTokens.get(container) || 0) + 1;
      this._renderTokens.set(container, token);

      container.innerHTML = '';

      var ph = document.createElement('div');
      ph.className = 'media-placeholder ' +
        (variant === 'portrait' ? 'placeholder-portrait ' : '') +
        (variant === 'monster' ? 'placeholder-monster ' : '') +
        tone;

      if (crest) {
        var cr = document.createElement('div');
        cr.className = 'placeholder-crest';
        cr.textContent = crest;
        ph.appendChild(cr);
      }
      if (kicker && variant !== 'portrait') {
        var kk = document.createElement('span');
        kk.className = 'placeholder-kicker';
        kk.textContent = kicker;
        ph.appendChild(kk);
      }
      if (title) {
        var ti = document.createElement('h3');
        ti.className = 'placeholder-title';
        ti.textContent = title;
        ph.appendChild(ti);
      }
      if (flavor && variant !== 'portrait') {
        var fl = document.createElement('p');
        fl.className = 'placeholder-flavor';
        fl.textContent = flavor;
        ph.appendChild(fl);
      }
      container.appendChild(ph);

      if (!cleanBase || typeof Image === 'undefined') return;

      var self = this;
      var mountLoadedImg = function (src) {
        if (self._renderTokens.get(container) !== token) return;
        var img = document.createElement('img');
        img.className = 'media-img';
        img.alt = title || 'Sahne';
        img.src = src;
        container.appendChild(img);
        setTimeout(function () {
          if (self._renderTokens.get(container) === token) {
            img.classList.add('is-loaded');
          }
        }, 20);
      };

      if (_resolvedSrcCache[cleanBase]) {
        mountLoadedImg(_resolvedSrcCache[cleanBase]);
        return;
      }

      var tryExt = function (idx) {
        if (idx >= EXTS.length) return;
        if (self._renderTokens.get(container) !== token) return;

        var probe = new Image();
        var src = cleanBase + EXTS[idx];
        probe.onload = function () {
          _resolvedSrcCache[cleanBase] = src;
          mountLoadedImg(src);
        };
        probe.onerror = function () {
          tryExt(idx + 1);
        };
        probe.src = src;
      };

      tryExt(0);
    },

    renderAtmosphere: function (container, weather) {
      if (!container) return;
      if (container.getAttribute('data-weather') === weather) return;
      container.setAttribute('data-weather', weather || 'none');
      container.innerHTML = '';

      var i;
      if (weather === 'rain' || weather === 'storm') {
        var dropCount = weather === 'storm' ? 28 : 18;
        for (i = 0; i < dropCount; i++) {
          var drop = document.createElement('span');
          drop.className = 'atmo-rain-drop';
          drop.style.left = ((i * 7 + (i % 5) * 11) % 104 - 2) + '%';
          drop.style.animationDuration = (0.75 + (i % 4) * 0.18) + 's';
          drop.style.animationDelay = (-1 * (i * 0.13) % 1.8) + 's';
          container.appendChild(drop);
        }
        if (weather === 'storm') {
          var flash = document.createElement('div');
          flash.className = 'atmo-storm-flash';
          container.appendChild(flash);
        }
      } else if (weather === 'snow') {
        for (i = 0; i < 20; i++) {
          var flake = document.createElement('span');
          flake.className = 'atmo-snow-flake';
          flake.style.left = ((i * 13) % 98) + '%';
          flake.style.animationDuration = (5 + (i % 5) * 1.4) + 's';
          flake.style.animationDelay = (-1 * (i * 0.45)) + 's';
          container.appendChild(flake);
        }
      } else if (weather === 'fog') {
        for (i = 0; i < 3; i++) {
          var band = document.createElement('div');
          band.className = 'atmo-fog-band';
          band.style.top = (22 + i * 24) + '%';
          band.style.animationDelay = (-i * 5) + 's';
          container.appendChild(band);
        }
      } else if (weather === 'embers') {
        for (i = 0; i < 18; i++) {
          var emb = document.createElement('span');
          emb.className = 'atmo-ember';
          emb.style.left = ((i * 11 + 4) % 94) + '%';
          emb.style.animationDuration = (3.8 + (i % 4) * 1.2) + 's';
          emb.style.animationDelay = (-i * 0.35) + 's';
          container.appendChild(emb);
        }
      } else if (weather === 'candle') {
        var glow = document.createElement('div');
        glow.className = 'atmo-candle-glow';
        container.appendChild(glow);
      }
    },

    renderHotspots: function (container, node, state, onClick) {
      if (!container) return;
      container.innerHTML = '';
      if (!node || state.phase !== 'story') return;
      var hotspots = APP.STORY_ENGINE && typeof APP.STORY_ENGINE.getVisibleHotspots === 'function'
        ? APP.STORY_ENGINE.getVisibleHotspots(node, state)
        : (node.hotspots || []);
      if (!hotspots.length) return;

      hotspots.forEach(function (hs) {
        var isLandmark = hs.actionType === 'notice_board';
        var inspected = !isLandmark && state.inspectedHotspots.indexOf(hs.id) !== -1;
        var req = isLandmark ? { ok: true } : APP.STORY_ENGINE.checkCondition(hs.requires, state);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hotspot-pin' +
          (isLandmark ? ' is-landmark' : '') +
          (inspected ? ' is-inspected' : '') +
          (!req.ok && !inspected ? ' is-locked' : '');
        btn.style.left = hs.x + '%';
        btn.style.top = hs.y + '%';
        btn.setAttribute('data-hotspot-id', hs.id);
        btn.setAttribute('aria-label', hs.label);

        var tip = document.createElement('span');
        tip.className = 'hotspot-tooltip';
        if (isLandmark) {
          var openCnt = APP.CONTRACT_ENGINE && typeof APP.CONTRACT_ENGINE.getOpenCount === 'function'
            ? APP.CONTRACT_ENGINE.getOpenCount(state)
            : 0;
          tip.textContent = '📋 ' + hs.label + (openCnt > 0 ? ' (' + openCnt + ')' : ' (✓)');
        } else {
          tip.textContent = hs.label + (inspected ? ' ✓' : (!req.ok ? ' (Kilitli)' : ''));
        }
        btn.appendChild(tip);

        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          onClick(hs.id);
        });
        container.appendChild(btn);
      });
    },

    // Her full-sprite görselindeki gerçek kafa tepesi koordinatları (% cinsinden, flip=false için)
    _npcHeadAnchors: {
      npc_branko:  { x: 55.5, y: 0.6 },
      npc_dariusz: { x: 50.5, y: 0.6 },
      npc_dorota:  { x: 55.5, y: 0.2 },
      npc_halszka: { x: 53.8, y: 0.1 },
      npc_hlavac:  { x: 55.6, y: 0.3 },
      npc_hunter:  { x: 41.2, y: 0.3 },
      npc_ignacy:  { x: 55.5, y: 0.4 },
      npc_jurek:   { x: 64.1, y: 0.7 },
      npc_lenka:   { x: 48.2, y: 0.3 },
      npc_stach:   { x: 55.1, y: 0.3 },
      npc_witek:   { x: 44.7, y: 7.5 },
      npc_wrona:   { x: 66.0, y: 0.5 },
      npc_zbyszek: { x: 62.7, y: 0.5 },
      protagonist: { x: 56.0, y: 0.5 }
    },

    renderSceneNpcs: function (container, node, state, onClick) {
      if (!container) return;
      container.innerHTML = '';
      if (!node || state.phase !== 'story') return;

      var self = this;
      var npcs = APP.STORY_ENGINE.getVisibleSceneNpcs(node, state);
      npcs.forEach(function (npc, idx) {
        var info = APP.STORY_ENGINE.getCharacterInfo(npc.npcId);
        var label = npc.label || (info ? info.name : npc.npcId);
        var spriteBase = info && info.fullSpriteBase ? info.fullSpriteBase : ('assets/sprites_full/' + npc.npcId);
        var isService = !!(info && info.isServiceNpc) || !!node.isFreeRoam;
        var hasUnread = !isService && APP.STORY_ENGINE.hasUnaskedNpcTopics(node, npc.npcId, state);
        var hasConfront = !isService && APP.STORY_ENGINE.hasUnaskedConfrontTopic(node, npc.npcId, state);
        var head = self._npcHeadAnchors[npc.npcId] || { x: 50, y: 0 };
        var headX = npc.flip ? (100 - head.x) : head.x;
        var headY = head.y || 0;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'stage-npc stage-npc-btn' +
          (hasUnread ? ' has-unread' : '') +
          (hasConfront ? ' has-confront' : '');
        btn.setAttribute('data-npc-id', npc.npcId);
        btn.style.left = npc.x + '%';
        btn.style.top = npc.y + '%';
        btn.style.height = ((npc.scale || 0.30) * 100).toFixed(1) + '%';
        btn.style.zIndex = String(Math.max(1, Math.round(npc.y || 50)));
        if (btn.style.setProperty) {
          btn.style.setProperty('--npc-head-x', headX.toFixed(1) + '%');
          btn.style.setProperty('--npc-head-y', headY.toFixed(1) + '%');
        }
        var isDiceNpc = npc.npcId === 'npc_stach';
        var verbText = hasConfront
          ? 'Yüzleş'
          : (npc.verb ? npc.verb : (isDiceNpc ? 'Zar Oyna' : (npc.npcId === 'npc_branko' ? 'Demirci' : 'Konuş')));
        btn.setAttribute('aria-label', label + ' — ' + verbText);

        var img = document.createElement('img');
        img.className = 'stage-npc-sprite' + (npc.flip ? ' is-flipped' : '');
        img.alt = label;
        img.draggable = false;
        var delaySec = -(((idx * 1.43) + ((npc.x || 0) * 0.037)) % 4.2);
        img.style.animationDelay = delaySec.toFixed(2) + 's';
        self.loadImgWithFallback(img, spriteBase);
        btn.appendChild(img);

        if (hasConfront) {
          var cBeacon = document.createElement('span');
          cBeacon.className = 'stage-npc-beacon is-confront';
          cBeacon.textContent = '◈';
          cBeacon.setAttribute('aria-hidden', 'true');
          btn.appendChild(cBeacon);
        } else if (hasUnread) {
          var beacon = document.createElement('span');
          beacon.className = 'stage-npc-beacon';
          beacon.setAttribute('aria-hidden', 'true');
          btn.appendChild(beacon);
        }

        var plate = document.createElement('span');
        plate.className = 'stage-npc-plate' + (hasConfront ? ' is-confront' : '');
        plate.innerHTML =
          (hasConfront
            ? '<span class="npc-confront-sigil" aria-hidden="true">◈</span>'
            : (hasUnread ? '<span class="npc-unread-dot" aria-hidden="true"></span>' : '')) +
          '<span class="stage-npc-name">' + escapeHtml(label) + '</span>' +
          '<span class="stage-npc-verb"> — ' + escapeHtml(verbText) + '</span>';
        btn.appendChild(plate);

        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          onClick(npc.npcId);
        });
        container.appendChild(btn);
      });
    },

    renderCoordNpcList: function (container, node, state) {
      if (!container) return;
      container.innerHTML = '';
      if (!node || state.phase !== 'story') return;
      var npcs = APP.STORY_ENGINE.getVisibleSceneNpcs(node, state);
      if (!npcs.length) {
        container.innerHTML = '<div class="coord-npc-item">Sahne NPC: Yok</div>';
        return;
      }
      container.innerHTML = npcs.map(function (n) {
        return '<div class="coord-npc-item">' +
          escapeHtml(n.label || n.npcId) + ' · X:' + n.x + '% Y:' + n.y + '% · S:' + (n.scale || 0.42) + (n.flip ? ' (flip)' : '') +
          '</div>';
      }).join('');
    }
  };

  // ==================== UI_CONTROLLER ====================
  var UI_CONTROLLER = {
    activeDrawerTab: 'contract',
    clueYearFilter: 'all',
    drawerOpen: false,
    modalOpen: false,
    hotspotCardOpen: false,
    villageMenuOpen: false,
    coordMode: false,
    narrativeCollapsed: false,
    dialogue: {
      active: false,
      nodeId: null,
      npcId: null,
      mode: 'choices', // 'choices' | 'playing'
      activeTopic: null,
      lines: [],
      lineIndex: 0,
      cameraCharId: null,
      _switchTimer: null
    },

    init: function () {
      if (typeof document === 'undefined') return;
      var self = this;
      if (APP.AUDIO_ENGINE) {
        APP.AUDIO_ENGINE.init();
        var prefs = APP.AUDIO_ENGINE.getPrefs();
        this.applyFontSize(prefs.fontSize);
      }
      if (APP.CLOUD_SYNC) {
        APP.CLOUD_SYNC.onStatusChange(function () {
          self.updateSyncStatusUi();
        });
      }
      this.bindGlobalEvents();
      this.syncAudioUi();
      this.renderTitleScreen();
      if (APP.CLOUD_SYNC) {
        APP.CLOUD_SYNC.init();
      }
      if (APP.ANDROID_BRIDGE) {
        APP.ANDROID_BRIDGE.init();
      }
    },

    updateSyncStatusUi: function () {
      if (!APP.CLOUD_SYNC) return;
      var info = APP.CLOUD_SYNC.getStatusInfo();
      var btn = el('btn-title-sync');
      if (btn) {
        if (!info.enabled) {
          btn.textContent = '☁ Bulut Kayıt';
        } else if (info.tone === 'busy') {
          btn.textContent = '☁ Eşleniyor...';
        } else if (info.tone === 'warn') {
          btn.textContent = '☁ Bulut (!)';
        } else {
          btn.textContent = '☁ Bulut ✓';
        }
      }
      var meta = el('title-sync-meta');
      if (meta) {
        if (info.enabled) {
          meta.textContent = 'Bulut Kayıt (' + info.code + '): ' + info.label + ' · Son: ' + info.lastSyncedText;
          meta.classList.remove('hidden');
          meta.setAttribute('data-tone', info.tone);
        } else {
          meta.textContent = '';
          meta.classList.add('hidden');
          meta.removeAttribute('data-tone');
        }
      }
      if (this.drawerOpen && this.activeDrawerTab === 'settings') {
        var inlineStatus = el('settings-sync-status');
        if (inlineStatus) {
          inlineStatus.textContent = info.label;
          inlineStatus.className = 'sync-status-pill is-' + info.tone;
        }
        var inlineLast = el('settings-sync-last');
        if (inlineLast) {
          inlineLast.textContent = info.lastSyncedText;
        }
      }
    },

    handleBackAction: function () {
      if (this.modalOpen) {
        if (APP.DICE_GAME && APP.DICE_GAME.isOpen) {
          APP.DICE_GAME.requestClose();
          return true;
        }
        var st = APP.GAME_STATE.data;
        var inGame = el('app-shell') && !el('app-shell').classList.contains('hidden');
        if (!inGame) {
          this.closeModal();
          return true;
        }
        if (st && st.phase !== 'death' && st.phase !== 'interlude' && st.phase !== 'combat_prep') {
          if (st.phase === 'ending') {
            if (!el('btn-end-restart')) {
              this.renderEndingModal(st);
              return true;
            }
            return false;
          }
          this.closeModal();
          return true;
        }
        return true;
      }
      if (this.villageMenuOpen) {
        this.closeVillageMenu();
        return true;
      }
      if (this.drawerOpen) {
        this.closeDrawer();
        return true;
      }
      if (this.hotspotCardOpen) {
        this.closeHotspotCard();
        return true;
      }
      if (this.dialogue.active) {
        this.closeDialogue();
        return true;
      }
      return false;
    },

    applyFontSize: function (size) {
      if (typeof document === 'undefined') return;
      var val = size === 'large' ? 'large' : 'normal';
      document.documentElement.setAttribute('data-font-size', val);
      if (APP.AUDIO_ENGINE) {
        APP.AUDIO_ENGINE.updatePrefs({ fontSize: val });
      }
    },

    syncAudioUi: function () {
      var btn = el('btn-hud-mute');
      if (!btn || !APP.AUDIO_ENGINE) return;
      var muted = APP.AUDIO_ENGINE.isMuted();
      btn.textContent = muted ? '🔇' : '🔊';
      btn.classList.toggle('is-muted', muted);
      btn.title = muted ? 'Sesi Aç (M)' : 'Sesi Kapat (M)';
    },

    syncNarrativeToggleUi: function () {
      var split = el('main-split');
      if (split) {
        split.classList.toggle('is-narrative-collapsed', !!this.narrativeCollapsed);
      }
      var btn = el('btn-toggle-narrative');
      if (btn) {
        btn.setAttribute('aria-expanded', String(!this.narrativeCollapsed));
        btn.classList.toggle('is-narrative-hidden', !!this.narrativeCollapsed);
        btn.innerHTML = this.narrativeCollapsed
          ? 'Metni Aç <kbd>T</kbd>'
          : 'Metni Gizle <kbd>T</kbd>';
        btn.title = this.narrativeCollapsed
          ? 'Metin panelini aç (T)'
          : 'Metin panelini gizle (T)';
      }
    },

    toggleNarrativePanel: function (forceState) {
      this.narrativeCollapsed = typeof forceState === 'boolean'
        ? forceState
        : !this.narrativeCollapsed;
      this.syncNarrativeToggleUi();
    },

    playSfx: function (kind) {
      if (APP.AUDIO_ENGINE && typeof APP.AUDIO_ENGINE.playSfx === 'function') {
        APP.AUDIO_ENGINE.playSfx(kind);
      }
    },

    resolveMusicTrack: function (st, node) {
      if (!st) return 'explore';
      if (st.phase === 'ending') return 'ending';
      if (st.phase === 'interlude') return 'interlude';
      if (st.phase === 'combat' && st.combat) {
        return st.combat.enemyId === 'werewolf' ? 'boss' : 'combat';
      }
      if (st.phase === 'combat_prep' || st.phase === 'death') return 'tension';

      var nodeId = (node && node.id) || st.currentNode || '';
      var tensionNodes = {
        y1_n06_verdict: true,
        y1_n07_barn: true,
        y2_n05_manor: true,
        y2_n06_authority: true,
        y3_n01_square: true,
        y3_n02_tavern: true,
        y3_n03_manor: true,
        y3_n04_cellar: true,
        y3_n04b_judgment: true
      };
      if (tensionNodes[nodeId]) return 'tension';

      var sceneId = node ? node.sceneId : '';
      if (sceneId === 'broken_jug_tavern') return 'tavern';
      if (sceneId === 'marsh_causeway' || sceneId === 'crow_hut' || sceneId === 'old_cemetery' || sceneId === 'ruined_bridge') return 'mystery';
      if (sceneId === 'morvan_manor' || sceneId === 'manor_cellar' || sceneId === 'burned_farmstead' || sceneId === 'bandit_camp') return 'tension';
      return 'explore';
    },

    toast: function (message, kind) {
      var box = el('toast-container');
      if (!box) return;
      var t = document.createElement('div');
      t.className = 'toast' + (kind ? ' is-' + kind : '');
      t.textContent = message;
      box.appendChild(t);
      setTimeout(function () {
        if (t.parentNode) t.parentNode.removeChild(t);
      }, 3900);
    },

    notifyUnlockedConfronts: function (list) {
      if (!Array.isArray(list) || !list.length) return;
      var self = this;
      this.playSfx('confront_unlock');
      list.forEach(function (item) {
        self.toast('⚔ Yeni yüzleşme açıldı: ' + item.npcName, 'confront');
      });
    },

    closeHotspotCard: function () {
      var card = el('hotspot-inspect-card');
      if (card) {
        card.classList.add('hidden');
        card.innerHTML = '';
      }
      this.hotspotCardOpen = false;
    },

    openHotspotCard: function (result) {
      var card = el('hotspot-inspect-card');
      if (!card || !result) return;
      var self = this;
      var hs = result.hotspot || {};
      var world = APP.WORLD;
      var isLocked = !result.ok && result.locked;
      var clue = result.clueId && world.CLUES[result.clueId] ? world.CLUES[result.clueId] : null;
      var bodyText = isLocked ? result.msg : (result.observation || hs.observation || '');

      var notesHtml = (result.notes && result.notes.length)
        ? '<div class="inspect-card-notes">' + result.notes.map(function (n) {
          return '<span class="inspect-note-chip">' + escapeHtml(n) + '</span>';
        }).join('') + '</div>'
        : (result.already && !isLocked ? '<p class="inspect-card-meta">✓ Daha önce incelendi — sağdaki akışa kaydedildi.</p>' : '');

      var clueHtml = (!isLocked && clue)
        ? '<div class="inspect-card-clue"><span class="inspect-clue-tag">📜 Kanıt Kaydı</span><strong>' +
          escapeHtml(clue.title) + '</strong><p>' + escapeHtml(clue.text) + '</p></div>'
        : '';

      card.innerHTML =
        '<div class="inspect-card-head">' +
        '<span class="inspect-card-kicker">' + (isLocked ? '🔒 KİLİTLİ NOKTA' : '⌕ WITCHER DUYULARI · İNCELEME') + '</span>' +
        '<button type="button" class="inspect-card-close" id="btn-close-inspect-card" aria-label="İncelemeyi kapat">×</button>' +
        '</div>' +
        '<h4 class="inspect-card-title">' + escapeHtml(hs.label || 'İnceleme') + '</h4>' +
        '<p class="inspect-card-body">' + escapeHtml(bodyText) + '</p>' +
        clueHtml +
        notesHtml;

      card.classList.remove('hidden');
      this.hotspotCardOpen = true;

      var closeBtn = el('btn-close-inspect-card');
      if (closeBtn) {
        closeBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          self.closeHotspotCard();
        });
      }
    },

    playCombatFx: function (fxEvents, sfx) {
      if (sfx) this.playSfx(sfx);
      if (!Array.isArray(fxEvents) || !fxEvents.length) return;
      var st = APP.GAME_STATE.get();
      var reduced = !!(st && st.settings && st.settings.reducedMotion);
      var stageBox = el('stage-box');
      var fxLayer = el('stage-fx-layer');
      if (!stageBox || !fxLayer) return;

      var maxShake = 'none';
      var flashKind = null;
      fxEvents.forEach(function (ev, idx) {
        if (ev.shake === 'heavy') maxShake = 'heavy';
        else if (ev.shake === 'light' && maxShake === 'none') maxShake = 'light';
        if (ev.flash && ev.flash !== 'none' && !flashKind) flashKind = ev.flash;

        if (ev.text) {
          var num = document.createElement('span');
          num.className = 'floating-num is-' + (ev.variant || 'dmg') + (ev.target === 'player' ? ' on-player' : ' on-enemy');
          num.textContent = ev.text;
          var jitterX = ((idx % 3) - 1) * 7;
          var baseLeft = ev.target === 'player' ? 24 : 52;
          var baseTop = ev.target === 'player' ? 72 : (34 + (idx % 3) * 8);
          num.style.left = (baseLeft + jitterX) + '%';
          num.style.top = baseTop + '%';
          num.style.animationDelay = (idx * 90) + 'ms';
          fxLayer.appendChild(num);
          setTimeout(function () {
            if (num.parentNode) num.parentNode.removeChild(num);
          }, 1050 + idx * 90);
        }
      });

      if (!reduced && maxShake !== 'none') {
        stageBox.classList.remove('fx-shake-light', 'fx-shake-heavy');
        void stageBox.offsetWidth;
        var shakeCls = maxShake === 'heavy' ? 'fx-shake-heavy' : 'fx-shake-light';
        stageBox.classList.add(shakeCls);
        setTimeout(function () {
          stageBox.classList.remove(shakeCls);
        }, 320);
      }

      if (flashKind) {
        var fl = document.createElement('div');
        fl.className = 'fx-flash is-' + flashKind;
        fxLayer.appendChild(fl);
        setTimeout(function () {
          if (fl.parentNode) fl.parentNode.removeChild(fl);
        }, 380);
      }
    },

    showConfirm: function (title, bodyText, confirmLabel, onConfirm) {
      var self = this;
      this.openModal(
        '<h3 class="modal-title">' + escapeHtml(title) + '</h3>' +
        '<div class="modal-prose"><p>' + escapeHtml(bodyText) + '</p></div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-ghost" id="modal-cancel">Vazgeç</button>' +
        '<button type="button" class="btn btn-primary" id="modal-confirm">' + escapeHtml(confirmLabel) + '</button>' +
        '</div>'
      );
      el('modal-cancel').addEventListener('click', function () {
        self.closeSubModal();
      });
      el('modal-confirm').addEventListener('click', function () {
        self.closeModal();
        onConfirm();
      });
    },

    openModal: function (innerHtml, parchment, extraClass) {
      var root = el('modal-root');
      if (!root) return;
      var cls = 'modal-card' + (parchment ? ' is-parchment' : '') + (extraClass ? ' ' + extraClass : '');
      root.innerHTML = '<div class="' + cls + '">' + innerHtml + '</div>';
      root.classList.remove('hidden');
      this.modalOpen = true;
    },

    closeModal: function () {
      if (APP.DICE_GAME && APP.DICE_GAME.isOpen) {
        APP.DICE_GAME.cleanup();
      }
      var root = el('modal-root');
      if (!root) return;
      root.classList.add('hidden');
      root.innerHTML = '';
      this.modalOpen = false;
    },

    closeSubModal: function () {
      var st = APP.GAME_STATE.data;
      var inGame = el('app-shell') && !el('app-shell').classList.contains('hidden');
      if (inGame && st && st.phase === 'ending' && st.activeEnding) {
        this.renderEndingModal(st);
        return;
      }
      this.closeModal();
    },

    openImportModal: function (onLoaded) {
      var self = this;
      this.openModal(
        '<h3 class="modal-title">Kayıt İçe Aktar (JSON)</h3>' +
        '<p class="modal-subtitle">Daha önce dışa aktardığınız kayıt metnini aşağıya yapıştırın.</p>' +
        '<textarea id="import-json-input" class="json-textarea" placeholder="{ &quot;saveVersion&quot;: 1, ... }"></textarea>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-ghost" id="import-cancel">Kapat</button>' +
        '<button type="button" class="btn btn-primary" id="import-submit">Yükle</button>' +
        '</div>'
      );
      el('import-cancel').addEventListener('click', function () { self.closeSubModal(); });
      el('import-submit').addEventListener('click', function () {
        var raw = el('import-json-input').value;
        var res = APP.SAVE_SYSTEM.importSaveJSON(raw);
        if (!res.ok) {
          self.toast(res.msg, 'danger');
          return;
        }
        self.closeModal();
        self.toast('Kayıt başarıyla yüklendi.');
        if (onLoaded) onLoaded();
      });
    },

    openExportModal: function () {
      var self = this;
      var json = APP.SAVE_SYSTEM.exportSaveJSON(APP.GAME_STATE.get());
      this.openModal(
        '<h3 class="modal-title">Kayıt Dışa Aktar (JSON)</h3>' +
        '<p class="modal-subtitle">Aşağıdaki metni kopyalayıp saklayabilir veya dosya olarak indirebilirsiniz.</p>' +
        '<textarea id="export-json-output" class="json-textarea" readonly>' + escapeHtml(json) + '</textarea>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-ghost" id="export-close">Kapat</button>' +
        '<button type="button" class="btn btn-secondary" id="export-copy">Panoya Kopyala</button>' +
        '<button type="button" class="btn btn-primary" id="export-download">JSON İndir</button>' +
        '</div>'
      );
      el('export-close').addEventListener('click', function () { self.closeSubModal(); });
      el('export-copy').addEventListener('click', function () {
        var ta = el('export-json-output');
        ta.select();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(json);
          } else {
            document.execCommand('copy');
          }
          self.toast('Kayıt panoya kopyalandı.');
        } catch (e) {
          self.toast('Metni elle seçip kopyalayabilirsin.', 'warn');
        }
      });
      el('export-download').addEventListener('click', function () {
        try {
          var blob = new Blob([json], { type: 'application/json' });
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'kul_ve_gumus_kayit.json';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          self.toast('Kayıt dosyası indirildi.');
        } catch (e) {
          self.toast('İndirme başlatılamadı; panoya kopyalamayı dene.', 'warn');
        }
      });
    },

    renderSlotsHtml: function (inGame) {
      var autoMeta = APP.SAVE_SYSTEM.getAutosaveMeta();
      var autoHtml = '<div class="slot-card is-auto">' +
        '<div class="slot-info">' +
        '<div class="slot-title-row"><strong>Otomatik Kayıt</strong>' +
        (autoMeta ? '<span class="slot-date">' + escapeHtml(autoMeta.dateText) + '</span>' : '<span class="slot-date">Boş</span>') + '</div>' +
        (autoMeta
          ? '<p class="slot-meta">' + escapeHtml(autoMeta.yearLabel) + ' · ' + escapeHtml(autoMeta.sceneTitle) + ' · İpucu: ' + autoMeta.clueCount + '/' + autoMeta.totalClues + '</p>'
          : '<p class="slot-meta">Henüz otomatik kayıt yok.</p>') +
        '</div>' +
        '<div class="slot-actions">' +
        (autoMeta ? '<button type="button" class="btn btn-small btn-secondary" data-slot-load="auto">Yükle</button>' : '') +
        '</div></div>';

      var manualsHtml = [1, 2, 3].map(function (sid) {
        var meta = APP.SAVE_SYSTEM.getSlotMeta(sid);
        return '<div class="slot-card">' +
          '<div class="slot-info">' +
          '<div class="slot-title-row"><strong>Manuel Slot ' + sid + '</strong>' +
          (meta ? '<span class="slot-date">' + escapeHtml(meta.dateText) + '</span>' : '<span class="slot-date">Boş Slot</span>') + '</div>' +
          (meta
            ? '<p class="slot-meta">' + escapeHtml(meta.yearLabel) + ' · ' + escapeHtml(meta.sceneTitle) + ' · İpucu: ' + meta.clueCount + '/' + meta.totalClues + '</p>'
            : '<p class="slot-meta">Bu slotta kayıt bulunmuyor.</p>') +
          '</div>' +
          '<div class="slot-actions">' +
          (inGame ? '<button type="button" class="btn btn-small btn-primary" data-slot-save="' + sid + '">' + (meta ? 'Üzerine Kaydet' : 'Kaydet') + '</button>' : '') +
          (meta ? '<button type="button" class="btn btn-small btn-secondary" data-slot-load="' + sid + '">Yükle</button>' : '') +
          (meta ? '<button type="button" class="btn btn-small btn-ghost" data-slot-delete="' + sid + '">Sil</button>' : '') +
          '</div></div>';
      }).join('');

      return '<div class="slots-list">' + autoHtml + manualsHtml + '</div>';
    },

    bindSlotActions: function (container, inGame, onRefresh) {
      if (!container) return;
      var self = this;

      container.querySelectorAll('[data-slot-save]').forEach(function (b) {
        b.addEventListener('click', function () {
          var sid = Number(b.getAttribute('data-slot-save'));
          var existing = APP.SAVE_SYSTEM.getSlotMeta(sid);
          var doSave = function () {
            var r = APP.SAVE_SYSTEM.saveSlot(sid, APP.GAME_STATE.get());
            self.toast(r.msg, r.ok ? '' : 'warn');
            if (onRefresh) onRefresh();
          };
          if (existing) {
            self.showConfirm('Slot ' + sid + ' Üzerine Yaz', existing.yearLabel + ' · ' + existing.sceneTitle + ' kaydının üzerine mevcut oyun kaydedilsin mi?', 'Üzerine Kaydet', doSave);
          } else {
            doSave();
          }
        });
      });

      container.querySelectorAll('[data-slot-load]').forEach(function (b) {
        b.addEventListener('click', function () {
          var target = b.getAttribute('data-slot-load');
          var doLoad = function () {
            if (target === 'auto') {
              var loaded = APP.SAVE_SYSTEM.loadAuto();
              if (!loaded) {
                self.toast('Otomatik kayıt yüklenemedi.', 'warn');
                return;
              }
              self.toast('Otomatik kayıt yüklendi.');
            } else {
              var r = APP.SAVE_SYSTEM.loadSlot(Number(target));
              if (!r.ok) {
                self.toast(r.msg, 'warn');
                return;
              }
              self.toast(r.msg);
            }
            self.closeModal();
            self.closeDrawer();
            self.closeHotspotCard();
            if (self.dialogue.active) self.closeDialogue(true);
            self.enterGameView();
          };
          if (inGame) {
            self.showConfirm('Kayıt Yükle', 'Kaydedilmemiş ilerleme kaybolabilir. Seçili kayıt yüklensin mi?', 'Yükle', doLoad);
          } else {
            doLoad();
          }
        });
      });

      container.querySelectorAll('[data-slot-delete]').forEach(function (b) {
        b.addEventListener('click', function () {
          var sid = Number(b.getAttribute('data-slot-delete'));
          self.showConfirm('Slot ' + sid + ' Sil', 'Manuel Slot ' + sid + ' kalıcı olarak silinsin mi?', 'Sil', function () {
            APP.SAVE_SYSTEM.deleteSlot(sid);
            self.toast('Slot ' + sid + ' silindi.');
            if (onRefresh) onRefresh();
          });
        });
      });
    },

    openSlotsModal: function (inGame) {
      var self = this;
      this.openModal(
        '<p class="modal-subtitle">Otomatik Kayıt ve 3 Manuel Slot</p>' +
        '<h3 class="modal-title">Kayıtlar</h3>' +
        this.renderSlotsHtml(inGame) +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-secondary" id="slots-close">Kapat</button>' +
        '</div>'
      );
      this.bindSlotActions(el('modal-root'), inGame, function () {
        if (inGame) self.openSlotsModal(true);
        else {
          self.renderTitleScreen();
          self.openSlotsModal(false);
        }
      });
      el('slots-close').addEventListener('click', function () {
        self.closeSubModal();
      });
    },

    openCloudSyncModal: function () {
      var self = this;
      if (!APP.CLOUD_SYNC) return;
      var sync = APP.CLOUD_SYNC;
      var info = sync.getStatusInfo();
      var suggested = info.code || '';

      this.openModal(
        '<p class="modal-subtitle">Android ↔ PC Çapraz Kayıt (Ücretsiz)</p>' +
        '<h3 class="modal-title">☁ Bulut Kayıt Eşleme</h3>' +
        '<p class="compare-intro">Aynı eşleme kodunu PC ve Android\'de girdiğinde otomatik kayıt, checkpoint ve 3 manuel slot otomatik senkronize olur.</p>' +
        '<div class="sync-status-card">' +
        '<div class="sync-status-row"><span>Durum</span><span class="sync-status-pill is-' + info.tone + '" id="sync-modal-status">' + escapeHtml(info.label) + '</span></div>' +
        '<div class="sync-status-row"><span>Cihaz</span><strong>' + escapeHtml(info.deviceLabel) + '</strong></div>' +
        '<div class="sync-status-row"><span>Son Eşleme</span><strong id="sync-modal-last">' + escapeHtml(info.lastSyncedText) + '</strong></div>' +
        (info.lastError ? '<div class="sync-status-row"><span>Son Not</span><span class="panel-meta">' + escapeHtml(info.lastError) + '</span></div>' : '') +
        '</div>' +
        '<div class="compare-field sync-code-box">' +
        '<label for="sync-code-input">Eşleme Kodu</label>' +
        '<input type="text" id="sync-code-input" class="compare-input" value="' + escapeHtml(suggested) + '" placeholder="KUL-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false" />' +
        '<div class="card-actions">' +
        '<button type="button" class="btn btn-small btn-secondary" id="btn-sync-gen">Yeni Kod Üret</button>' +
        '<button type="button" class="btn btn-small btn-ghost" id="btn-sync-copy">Kodu Kopyala</button>' +
        '<button type="button" class="btn btn-small btn-primary" id="btn-sync-connect">' + (info.enabled ? 'Güncelle ve Eşle' : 'Bağla ve Eşle') + '</button>' +
        '</div>' +
        '</div>' +
        (info.enabled
          ? '<div class="card-actions sync-extra-actions">' +
            '<button type="button" class="btn btn-small btn-secondary" id="btn-sync-now">Şimdi Eşle</button>' +
            '<button type="button" class="btn btn-small btn-secondary" id="btn-sync-push">Buluta Gönder</button>' +
            '<button type="button" class="btn btn-small btn-secondary" id="btn-sync-pull">Buluttan Al</button>' +
            '<button type="button" class="btn btn-small btn-ghost" id="btn-sync-disconnect">Bağlantıyı Kes</button>' +
            '</div>'
          : '') +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-secondary" id="sync-modal-close">Kapat</button>' +
        '</div>'
      );

      var input = el('sync-code-input');
      var refreshModal = function () {
        if (self.modalOpen && el('sync-code-input')) {
          self.openCloudSyncModal();
        }
        self.updateSyncStatusUi();
      };

      el('btn-sync-gen').addEventListener('click', function () {
        if (input) input.value = sync.generateCode();
      });

      el('btn-sync-copy').addEventListener('click', function () {
        var val = input ? input.value.trim() : '';
        if (!val) {
          self.toast('Kopyalanacak kod yok.', 'warn');
          return;
        }
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(val).then(function () {
            self.toast('Eşleme kodu kopyalandı.');
          }).catch(function () {
            if (input) input.select();
            self.toast('Kodu seçip kopyalayabilirsin.');
          });
        } else {
          if (input) input.select();
          self.toast('Kodu seçip kopyalayabilirsin.');
        }
      });

      el('btn-sync-connect').addEventListener('click', function () {
        var raw = input ? input.value : '';
        var btn = el('btn-sync-connect');
        if (btn) btn.disabled = true;
        sync.connectCode(raw).then(function (r) {
          if (!r.ok) {
            self.toast(r.msg, 'warn');
            if (btn) btn.disabled = false;
            return;
          }
          if (!(r.syncResult && r.syncResult.conflict)) {
            refreshModal();
          }
        });
      });

      var btnNow = el('btn-sync-now');
      if (btnNow) {
        btnNow.addEventListener('click', function () {
          btnNow.disabled = true;
          sync.syncNow({ silent: false }).then(function (r) {
            if (!(r && r.conflict)) refreshModal();
          });
        });
      }

      var btnPush = el('btn-sync-push');
      if (btnPush) {
        btnPush.addEventListener('click', function () {
          btnPush.disabled = true;
          sync.forcePush().then(function () {
            refreshModal();
          });
        });
      }

      var btnPull = el('btn-sync-pull');
      if (btnPull) {
        btnPull.addEventListener('click', function () {
          self.showConfirm(
            'Buluttan Al',
            'Bu cihazdaki kayıtların üzerine buluttaki kayıt yazılacak. Emin misin?',
            'Buluttan İndir',
            function () {
              sync.forcePull().then(function () {
                self.updateSyncStatusUi();
              });
            }
          );
        });
      }

      var btnDisc = el('btn-sync-disconnect');
      if (btnDisc) {
        btnDisc.addEventListener('click', function () {
          self.showConfirm(
            'Bulut Bağlantısını Kes',
            'Yerel kayıtların silinmez; sadece bu cihazda otomatik eşleme durdurulur.',
            'Bağlantıyı Kes',
            function () {
              sync.disconnect();
              refreshModal();
              self.toast('Bulut bağlantısı kesildi.');
            }
          );
        });
      }

      el('sync-modal-close').addEventListener('click', function () {
        self.closeSubModal();
      });
    },

    openSyncConflictModal: function (localSummary, remote) {
      var self = this;
      if (!APP.CLOUD_SYNC || !remote) return;
      var remSum = remote.summary || {};
      var remDate = remote.updatedAt ? new Date(remote.updatedAt).toLocaleString('tr-TR') : '-';
      var remDevice = remote.deviceLabel || 'Diğer Cihaz';

      this.openModal(
        '<p class="modal-subtitle">İki Cihazda Farklı Değişiklik</p>' +
        '<h3 class="modal-title">Kayıt Çakışması</h3>' +
        '<p class="compare-intro">Hem bu cihazda hem bulutta yeni değişiklik var. Hangisi korunsun?</p>' +
        '<div class="sync-conflict-grid">' +
        '<div class="panel-card">' +
        '<h4>Bu Cihaz (' + escapeHtml(APP.CLOUD_SYNC.cfg.deviceLabel) + ')</h4>' +
        '<p class="panel-meta">' + escapeHtml(localSummary.yearLabel || '-') + ' · ' + escapeHtml(localSummary.sceneTitle || '-') + '</p>' +
        '<p class="panel-meta">İpucu: ' + (localSummary.clueCount || 0) + ' · Manuel Slot: ' + (localSummary.slotCount || 0) + '</p>' +
        '<p class="panel-meta">Tarih: ' + escapeHtml(localSummary.dateText || '-') + '</p>' +
        '<div class="card-actions"><button type="button" class="btn btn-small btn-primary" id="btn-conflict-local">Bu Cihazın Kaydını Kullan</button></div>' +
        '</div>' +
        '<div class="panel-card">' +
        '<h4>Bulut (' + escapeHtml(remDevice) + ')</h4>' +
        '<p class="panel-meta">' + escapeHtml(remSum.yearLabel || '-') + ' · ' + escapeHtml(remSum.sceneTitle || '-') + '</p>' +
        '<p class="panel-meta">İpucu: ' + (remSum.clueCount || 0) + ' · Manuel Slot: ' + (remSum.slotCount || 0) + '</p>' +
        '<p class="panel-meta">Tarih: ' + escapeHtml(remDate) + '</p>' +
        '<div class="card-actions"><button type="button" class="btn btn-small btn-secondary" id="btn-conflict-remote">Bulut Kaydını Yükle</button></div>' +
        '</div>' +
        '</div>'
      );

      el('btn-conflict-local').addEventListener('click', function () {
        self.closeModal();
        APP.CLOUD_SYNC.syncNow({ prefer: 'local', silent: false }).then(function () {
          self.updateSyncStatusUi();
        });
      });

      el('btn-conflict-remote').addEventListener('click', function () {
        self.closeModal();
        APP.CLOUD_SYNC.syncNow({ prefer: 'remote', silent: false }).then(function () {
          self.updateSyncStatusUi();
        });
      });
    },

    openCompareModal: function (prefillOwnCode) {
      var self = this;
      var ownCode = prefillOwnCode || (APP.COMPARE_SYSTEM ? APP.COMPARE_SYSTEM.getLastEndingCode() : '');

      this.openModal(
        '<p class="modal-subtitle">İki Arkadaş Yolculuk Kıyaslaması</p>' +
        '<h3 class="modal-title">Vranica Kroniği · Yan Yana Kıyaslama</h3>' +
        '<p class="compare-intro">Oyun sonu ekranında üretilen kısa Karşılaştırma Kodlarını yapıştırarak iki yolculuğun sonunu, kararlarını, ipuçlarını, itibarlarını ve tüm karakter kaderlerini yan yana gör.</p>' +
        '<div class="compare-inputs-grid">' +
        '<div class="compare-field">' +
        '<label for="cmp-code-a">Senin Kodun</label>' +
        '<input type="text" id="cmp-code-a" class="compare-input" value="' + escapeHtml(ownCode) + '" placeholder="KVG-XXXX-XXXX-XXXX-XXXX-XXXX" />' +
        '</div>' +
        '<div class="compare-field">' +
        '<label for="cmp-code-b">Arkadaşının Kodu</label>' +
        '<input type="text" id="cmp-code-b" class="compare-input" placeholder="Arkadaşının KVG-... kodunu yapıştır" />' +
        '</div>' +
        '</div>' +
        '<div class="compare-action-row">' +
        '<button type="button" class="btn btn-primary" id="btn-run-compare">Yan Yana Kıyasla</button>' +
        (ownCode ? '<button type="button" class="btn btn-ghost btn-small" id="btn-copy-own-code">Kendi Kodumu Kopyala</button>' : '') +
        '</div>' +
        '<div id="compare-results" class="compare-results"></div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-secondary" id="compare-close">Kapat</button>' +
        '</div>',
        false,
        'is-compare'
      );

      el('compare-close').addEventListener('click', function () {
        self.closeSubModal();
      });

      var copyBtn = el('btn-copy-own-code');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var val = el('cmp-code-a').value.trim();
          if (!val) return;
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(val);
            self.toast('Karşılaştırma kodun panoya kopyalandı.');
          } catch (e) {
            self.toast('Kodu kutudan elle kopyalayabilirsin.', 'warn');
          }
        });
      }

      el('btn-run-compare').addEventListener('click', function () {
        var cA = el('cmp-code-a').value.trim();
        var cB = el('cmp-code-b').value.trim();
        var box = el('compare-results');
        if (!cA || !cB) {
          self.toast('Kıyaslama için her iki kodu da gir.', 'warn');
          return;
        }
        var cmp = APP.COMPARE_SYSTEM.compareTwoCodes(cA, cB);
        if (!cmp.ok) {
          box.innerHTML = '<div class="panel-card"><p>' + escapeHtml(cmp.msg) + '</p></div>';
          self.toast(cmp.msg, 'danger');
          return;
        }
        self.playSfx('parchment');

        var world = APP.WORLD;
        var repsHtml = Object.keys(world.FACTIONS).map(function (fid) {
          var fName = world.FACTIONS[fid].name;
          var va = cmp.a.reputation[fid] || 0;
          var vb = cmp.b.reputation[fid] || 0;
          return '<div class="cmp-rep-row">' +
            '<span class="cmp-rep-label">' + escapeHtml(fName) + '</span>' +
            '<div class="cmp-rep-pair">' +
            '<span class="cmp-rep-val">Sen: <strong>' + va + '</strong></span>' +
            '<span class="cmp-rep-val">Arkadaşın: <strong>' + vb + '</strong></span>' +
            '</div></div>';
        }).join('');

        var decRowsHtml = cmp.decisionRows.map(function (row) {
          return '<div class="cmp-row ' + (row.same ? 'is-same' : 'is-diff') + '">' +
            '<div class="cmp-row-head"><strong>' + escapeHtml(row.label) + '</strong>' +
            '<span class="cmp-badge ' + (row.same ? 'is-same' : 'is-diff') + '">' + (row.same ? '✓ Ortak Seçim' : '⚡ Farklı Seçim') + '</span></div>' +
            '<div class="cmp-cols"><div><span class="cmp-col-tag">Sen</span><p>' + escapeHtml(row.aValue) + '</p></div>' +
            '<div><span class="cmp-col-tag">Arkadaşın</span><p>' + escapeHtml(row.bValue) + '</p></div></div>' +
            '</div>';
        }).join('');

        var fateRowsHtml = cmp.fateRows.map(function (row) {
          return '<div class="cmp-row ' + (row.same ? 'is-same' : 'is-diff') + '">' +
            '<div class="cmp-row-head"><strong>' + escapeHtml(row.label) + '</strong>' +
            '<span class="cmp-badge ' + (row.same ? 'is-same' : 'is-diff') + '">' + (row.same ? 'Aynı Kader' : 'Farklı Kader') + '</span></div>' +
            '<div class="cmp-cols"><div><span class="cmp-col-tag">Sen</span><p>' + escapeHtml(row.aText) + '</p></div>' +
            '<div><span class="cmp-col-tag">Arkadaşın</span><p>' + escapeHtml(row.bText) + '</p></div></div>' +
            '</div>';
        }).join('');

        box.innerHTML =
          '<div class="cmp-banner">' +
          '<span class="cmp-banner-pill">' + (cmp.sameEnding ? 'Aynı Sona Ulaştınız' : 'Farklı Sonlara Ulaştınız') + '</span>' +
          '<span class="cmp-banner-pill">Karar Benzerliği: %' + cmp.similarity + '</span>' +
          '<span class="cmp-banner-pill">Ortak İpucu: ' + cmp.sharedClues.length + ' · Sadece Sende: ' + cmp.onlyAClues.length + ' · Sadece Arkadaşında: ' + cmp.onlyBClues.length + '</span>' +
          '</div>' +
          '<div class="cmp-summary-grid">' +
          '<div class="panel-card"><h4>Sen · ' + escapeHtml(cmp.a.ending.title) + '</h4>' +
          '<p class="panel-meta">' + escapeHtml(cmp.a.ending.subtitle) + '</p>' +
          '<p>İpucu: <strong>' + cmp.a.clueCount + '/' + cmp.a.totalClues + '</strong> (Y1: ' + cmp.a.yearClues['Yıl I'] + ', Y2: ' + cmp.a.yearClues['Yıl II'] + ', Y3: ' + cmp.a.yearClues['Yıl III'] + ')</p></div>' +
          '<div class="panel-card"><h4>Arkadaşın · ' + escapeHtml(cmp.b.ending.title) + '</h4>' +
          '<p class="panel-meta">' + escapeHtml(cmp.b.ending.subtitle) + '</p>' +
          '<p>İpucu: <strong>' + cmp.b.clueCount + '/' + cmp.b.totalClues + '</strong> (Y1: ' + cmp.b.yearClues['Yıl I'] + ', Y2: ' + cmp.b.yearClues['Yıl II'] + ', Y3: ' + cmp.b.yearClues['Yıl III'] + ')</p></div>' +
          '</div>' +
          '<div class="panel-card"><h4>Grup İtibarları</h4>' + repsHtml + '</div>' +
          '<h4 class="cmp-section-title">Kritik Kararlar</h4>' + decRowsHtml +
          '<h4 class="cmp-section-title">Karakter Kaderleri</h4>' + fateRowsHtml;
      });
    },

    renderTitleScreen: function () {
      var world = APP.WORLD;
      var cover = world.SCENES.title_cover;
      document.body.classList.remove('in-game');
      document.body.classList.add('on-title');
      el('title-screen').classList.remove('hidden');
      el('app-shell').classList.add('hidden');
      this.closeHotspotCard();
      this.closeVillageMenu();

      STAGE_RENDERER.renderMedia(el('title-bg'), cover.imageBase, {
        variant: 'scene',
        tone: cover.tone,
        kicker: cover.region,
        title: world.GAME_TITLE,
        flavor: cover.placeholderFlavor
      });
      STAGE_RENDERER.renderAtmosphere(el('title-atmo'), 'fog');
      if (APP.AUDIO_ENGINE) {
        APP.AUDIO_ENGINE.setWeather('fog');
        APP.AUDIO_ENGINE.setMusic('title');
      }

      var btnContinue = el('btn-continue-game');
      var btnNew = el('btn-new-game');
      var metaLine = el('title-save-meta');
      var autoMeta = APP.SAVE_SYSTEM.getAutosaveMeta();

      if (autoMeta) {
        btnContinue.classList.remove('hidden', 'btn-secondary');
        btnContinue.classList.add('btn-primary');
        btnNew.classList.remove('btn-primary');
        btnNew.classList.add('btn-secondary');
        if (metaLine) {
          metaLine.textContent = 'Aktif otomatik kayıt: ' + autoMeta.yearLabel + ' · ' + autoMeta.sceneTitle + ' · İpucu: ' + autoMeta.clueCount + '/' + autoMeta.totalClues + ' (' + autoMeta.dateText + ')';
          metaLine.classList.remove('hidden');
        }
      } else {
        btnContinue.classList.add('hidden');
        btnNew.classList.remove('btn-secondary');
        btnNew.classList.add('btn-primary');
        if (metaLine) {
          metaLine.textContent = '';
          metaLine.classList.add('hidden');
        }
      }
      this.updateSyncStatusUi();
    },

    enterGameView: function () {
      document.body.classList.remove('on-title');
      document.body.classList.add('in-game');
      el('title-screen').classList.add('hidden');
      el('app-shell').classList.remove('hidden');
      var st = APP.GAME_STATE.get();
      if (st && st.settings && APP.AUDIO_ENGINE) {
        var prefs = APP.AUDIO_ENGINE.getPrefs();
        st.settings.audioMuted = prefs.muted;
        st.settings.audioVolume = prefs.volume;
        st.settings.fontSize = prefs.fontSize;
        this.applyFontSize(prefs.fontSize);
      }
      this.syncAudioUi();
      this.syncNarrativeToggleUi();
      this.renderAll();
    },

    toggleCoordMode: function (forceState) {
      this.coordMode = typeof forceState === 'boolean' ? forceState : !this.coordMode;
      var st = APP.GAME_STATE.get();
      if (st && st.settings) st.settings.coordMode = this.coordMode;
      var overlay = el('coord-overlay');
      if (overlay) {
        overlay.classList.toggle('hidden', !this.coordMode);
      }
      this.toast(this.coordMode
        ? 'Koordinat Ölçer açık. Sahneye tıklayarak %X, %Y kopyalayabilirsin.'
        : 'Koordinat Ölçer kapatıldı.');
    },

    bindGlobalEvents: function () {
      var self = this;

      var startFreshGame = function () {
        APP.SAVE_SYSTEM.clearAutosave();
        APP.GAME_STATE.reset();
        APP.STORY_ENGINE.enterNode(APP.WORLD.START_NODE);
        self.closeHotspotCard();
        self.enterGameView();
      };

      el('btn-new-game').addEventListener('click', function () {
        if (APP.SAVE_SYSTEM.hasAutosave()) {
          self.showConfirm(
            'Yeni Oyun Başlat',
            'Mevcut otomatik kaydın üzerine yazılacak (3 manuel kayıt slotun korunur). Baştan başlamak istediğine emin misin?',
            'Yeni Oyuna Başla',
            startFreshGame
          );
        } else {
          startFreshGame();
        }
      });

      el('btn-continue-game').addEventListener('click', function () {
        var loaded = APP.SAVE_SYSTEM.loadAuto();
        if (!loaded) {
          self.toast('Geçerli kayıt bulunamadı; yeni oyun başlatılıyor.', 'warn');
          startFreshGame();
          return;
        }
        self.enterGameView();
      });

      var btnTitleSlots = el('btn-title-slots');
      if (btnTitleSlots) {
        btnTitleSlots.addEventListener('click', function () {
          self.openSlotsModal(false);
        });
      }

      var btnTitleSync = el('btn-title-sync');
      if (btnTitleSync) {
        btnTitleSync.addEventListener('click', function () {
          self.openCloudSyncModal();
        });
      }

      var btnTitleCompare = el('btn-title-compare');
      if (btnTitleCompare) {
        btnTitleCompare.addEventListener('click', function () {
          self.openCompareModal(null);
        });
      }

      el('btn-title-import').addEventListener('click', function () {
        self.openImportModal(function () {
          self.enterGameView();
        });
      });

      var btnToggleNarrative = el('btn-toggle-narrative');
      if (btnToggleNarrative) {
        btnToggleNarrative.addEventListener('click', function () {
          self.toggleNarrativePanel();
        });
      }

      // Serbest Köy Erişimi HUD menüsü
      var btnHudVillage = el('btn-hud-village');
      if (btnHudVillage) {
        btnHudVillage.addEventListener('click', function (ev) {
          ev.stopPropagation();
          self.toggleVillageMenu();
        });
      }
      var btnVSquare = el('btn-village-square');
      if (btnVSquare) {
        btnVSquare.addEventListener('click', function () {
          self.enterFreeRoamHub('square');
        });
      }
      var btnVTavern = el('btn-village-tavern');
      if (btnVTavern) {
        btnVTavern.addEventListener('click', function () {
          self.enterFreeRoamHub('tavern');
        });
      }
      var btnVReturn = el('btn-village-return');
      if (btnVReturn) {
        btnVReturn.addEventListener('click', function () {
          self.returnFromFreeRoam();
        });
      }
      document.addEventListener('click', function (ev) {
        if (!self.villageMenuOpen) return;
        if (ev.target && ev.target.closest && (ev.target.closest('#hud-village-menu') || ev.target.closest('#btn-hud-village'))) {
          return;
        }
        self.closeVillageMenu();
      });

      var btnMute = el('btn-hud-mute');
      if (btnMute) {
        btnMute.addEventListener('click', function () {
          if (!APP.AUDIO_ENGINE) return;
          var muted = APP.AUDIO_ENGINE.toggleMute();
          var st = APP.GAME_STATE.data;
          if (st && st.settings) {
            st.settings.audioMuted = muted;
            APP.SAVE_SYSTEM.saveAuto(st);
          }
          self.syncAudioUi();
          if (self.drawerOpen && self.activeDrawerTab === 'settings') {
            self.renderDrawer();
          }
          self.toast(muted ? 'Ses kapatıldı.' : 'Ses açıldı.');
        });
      }

      // Sahne boşluğuna tıklayınca inceleme kartını kapat
      var stageBox = el('stage-box');
      if (stageBox) {
        stageBox.addEventListener('click', function (ev) {
          if (!self.hotspotCardOpen) return;
          if (ev.target && ev.target.closest && (ev.target.closest('#hotspot-inspect-card') || ev.target.closest('.hotspot-pin'))) {
            return;
          }
          self.closeHotspotCard();
        });
      }

      // Üst HUD çekmece butonları
      document.querySelectorAll('[data-open-drawer]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetTab = btn.getAttribute('data-open-drawer');
          var st = APP.GAME_STATE.get();
          if (targetTab === 'contract' && st && st.unread) {
            if (st.unread.clues) targetTab = 'clues';
            else if (st.unread.characters) targetTab = 'characters';
          }
          self.openDrawer(targetTab);
        });
      });

      el('btn-close-drawer').addEventListener('click', function () { self.closeDrawer(); });
      el('drawer-backdrop').addEventListener('click', function () { self.closeDrawer(); });

      document.querySelectorAll('.drawer-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          self.playSfx('parchment');
          self.activeDrawerTab = tab.getAttribute('data-tab');
          self.renderDrawer();
        });
      });

      // Savaş aksiyonları
      document.querySelectorAll('[data-combat-action]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.handleCombatMove(btn.getAttribute('data-combat-action'), null);
        });
      });
      document.querySelectorAll('[data-combat-sign]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.handleCombatMove('sign', btn.getAttribute('data-combat-sign'));
        });
      });

      var btnCombatRetreat = el('btn-combat-retreat');
      if (btnCombatRetreat) {
        btnCombatRetreat.addEventListener('click', function () {
          var st = APP.GAME_STATE.get();
          if (!st || st.phase !== 'combat' || !st.combat || !st.combat.isSideContract) return;
          var safeHp = Math.max(1, Math.min(st.hp, Math.floor(st.maxHp / 2)));
          self.showConfirm(
            'Avdan Geri Çekil',
            "Geri çekilirsen Vranica Meydanı'na Can: " + safeHp + '/' + st.maxHp + ' ile döneceksin ve kontrat ilan panosunda açık kalacak. Geri çekilmek istiyor musun?',
            'Geri Çekil',
            function () {
              var r = APP.COMBAT_ENGINE.retreatFromSideContract(APP.GAME_STATE.get());
              if (!r.ok) {
                self.toast(r.msg, 'warn');
                return;
              }
              self.playSfx('dodge');
              self.toast(r.msg, 'warn');
              var sc = el('narrative-scroll');
              if (sc) sc.scrollTop = 0;
              self.renderAll();
            }
          );
        });
      }

      // Koordinat ölçer (geliştirici aracı - arayüzden gizli)
      var coordOverlay = el('coord-overlay');
      coordOverlay.addEventListener('mousemove', function (ev) {
        var rect = el('stage-box').getBoundingClientRect();
        var px = Math.max(0, Math.min(100, ((ev.clientX - rect.left) / rect.width) * 100));
        var py = Math.max(0, Math.min(100, ((ev.clientY - rect.top) / rect.height) * 100));
        var cx = coordOverlay.querySelector('.coord-crosshair-x');
        var cy = coordOverlay.querySelector('.coord-crosshair-y');
        var readout = el('coord-readout');
        if (cx) cx.style.top = py.toFixed(1) + '%';
        if (cy) cy.style.left = px.toFixed(1) + '%';
        if (readout) readout.textContent = 'ÖLÇER · X: ' + px.toFixed(1) + '%  Y: ' + py.toFixed(1) + '%  (Tıkla: Kopyala)';
      });
      coordOverlay.addEventListener('click', function (ev) {
        var rect = el('stage-box').getBoundingClientRect();
        var px = Math.max(0, Math.min(100, ((ev.clientX - rect.left) / rect.width) * 100));
        var py = Math.max(0, Math.min(100, ((ev.clientY - rect.top) / rect.height) * 100));
        var snippet = '{ x: ' + Math.round(px) + ', y: ' + Math.round(py) + ' }';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(snippet);
          }
        } catch (e) {}
        self.toast('Koordinat kopyalandı: ' + snippet);
      });

      // Witcher 3 Diyalog tıklama / hızlı geç
      var dlgOverlay = el('dialogue-overlay');
      if (dlgOverlay) {
        dlgOverlay.addEventListener('click', function (ev) {
          if (!self.dialogue.active || self.dialogue.mode !== 'playing') return;
          if (ev.target && ev.target.closest && (ev.target.closest('#dlg-skip-btn') || ev.target.closest('#dlg-choices-panel'))) {
            return;
          }
          self.advanceDialogueLine();
        });
      }
      var dlgSkipBtn = el('dlg-skip-btn');
      if (dlgSkipBtn) {
        dlgSkipBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (self.dialogue.active && self.dialogue.mode === 'playing') {
            self.finishDialogueTopic();
          }
        });
      }

      // Klavye kısayolları
      document.addEventListener('keydown', function (ev) {
        var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

        if (ev.key === 'Escape') {
          if (self.handleBackAction()) {
            ev.preventDefault();
          }
          return;
        }

        if ((ev.key === 'm' || ev.key === 'M') && !ev.ctrlKey && !ev.altKey && !ev.metaKey) {
          if (APP.AUDIO_ENGINE) {
            ev.preventDefault();
            var muted = APP.AUDIO_ENGINE.toggleMute();
            var stM = APP.GAME_STATE.data;
            if (stM && stM.settings) {
              stM.settings.audioMuted = muted;
              APP.SAVE_SYSTEM.saveAuto(stM);
            }
            self.syncAudioUi();
            if (self.drawerOpen && self.activeDrawerTab === 'settings') {
              self.renderDrawer();
            }
            self.toast(muted ? 'Ses kapatıldı.' : 'Ses açıldı.');
          }
          return;
        }

        if (el('app-shell').classList.contains('hidden')) return;

        if (ev.shiftKey && (ev.key === 'D' || ev.key === 'd')) {
          ev.preventDefault();
          self.toggleCoordMode();
          return;
        }

        if (self.modalOpen) {
          if (APP.DICE_GAME && APP.DICE_GAME.isOpen && (ev.key === ' ' || ev.code === 'Space')) {
            ev.preventDefault();
            var dm = APP.DICE_GAME.match;
            if (dm && (dm.phase === 'player_ready' || dm.phase === 'player_pick')) {
              APP.DICE_GAME.playerRoll();
            }
          }
          return;
        }

        if (ev.key === 'j' || ev.key === 'J') {
          ev.preventDefault();
          if (self.drawerOpen) {
            self.closeDrawer();
          } else {
            var stJ = APP.GAME_STATE.get();
            var jTab = 'contract';
            if (stJ && stJ.unread) {
              if (stJ.unread.clues) jTab = 'clues';
              else if (stJ.unread.characters) jTab = 'characters';
            }
            self.openDrawer(jTab);
          }
          return;
        }

        if (self.drawerOpen) return;

        if ((ev.key === 't' || ev.key === 'T') && !ev.ctrlKey && !ev.altKey && !ev.metaKey) {
          ev.preventDefault();
          self.toggleNarrativePanel();
          return;
        }

        // Diyalog açıkken Witcher 3 klavye kontrolleri (sağ sütun seçimleri kilitli)
        if (self.dialogue.active) {
          if (self.dialogue.mode === 'playing') {
            if (ev.key === ' ' || ev.code === 'Space' || ev.key === 'Enter') {
              ev.preventDefault();
              self.advanceDialogueLine();
            }
            return;
          }
          if (self.dialogue.mode === 'choices') {
            if (/^[1-9]$/.test(ev.key)) {
              ev.preventDefault();
              var dlgIdx = parseInt(ev.key, 10) - 1;
              var dlgBtns = el('dlg-choices-panel').querySelectorAll('.dlg-option-btn');
              if (dlgBtns[dlgIdx]) {
                dlgBtns[dlgIdx].click();
              }
            }
            return;
          }
          return;
        }

        if (['1', '2', '3', '4'].indexOf(ev.key) !== -1) {
          var idx = parseInt(ev.key, 10) - 1;
          var state = APP.GAME_STATE.get();
          if (state.phase === 'combat') {
            var map = ['light', 'heavy', 'parry', 'dodge'];
            self.handleCombatMove(map[idx], null);
          } else if (state.phase === 'story') {
            var btns = el('choice-list').querySelectorAll('.choice-btn');
            if (btns[idx] && !btns[idx].disabled) {
              btns[idx].click();
            }
          }
        }
      });
    },

    // ==================== SERBEST KÖY ERİŞİMİ, DEMİRCİ & İLAN PANOSU ====================
    closeVillageMenu: function () {
      var menu = el('hud-village-menu');
      var btn = el('btn-hud-village');
      if (menu) menu.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      this.villageMenuOpen = false;
    },

    toggleVillageMenu: function () {
      var st = APP.GAME_STATE.get();
      var access = APP.FREE_ROAM ? APP.FREE_ROAM.canAccess(st) : { ok: false, hidden: true, reason: '' };
      if (access.hidden) {
        this.closeVillageMenu();
        return;
      }
      if (!access.ok) {
        this.closeVillageMenu();
        this.toast(access.reason, 'warn');
        return;
      }
      if (this.villageMenuOpen) {
        this.closeVillageMenu();
        return;
      }
      var menu = el('hud-village-menu');
      var btn = el('btn-hud-village');
      if (!menu || !btn) return;
      this.syncVillageHud(st, APP.STORY_ENGINE.getNode(st.currentNode, st));
      menu.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
      this.villageMenuOpen = true;

      if (typeof window !== 'undefined' && btn.getBoundingClientRect) {
        var rect = btn.getBoundingClientRect();
        var menuW = 248;
        var maxLeft = Math.max(8, (window.innerWidth || 1280) - menuW - 10);
        var left = Math.max(8, Math.min(rect.left, maxLeft));
        menu.style.top = Math.round(rect.bottom + 6) + 'px';
        menu.style.left = Math.round(left) + 'px';
      }
    },

    syncVillageHud: function (st, node) {
      var btn = el('btn-hud-village');
      var menu = el('hud-village-menu');
      if (!btn || !APP.FREE_ROAM) return;

      var access = APP.FREE_ROAM.canAccess(st);
      if (access.hidden) {
        btn.classList.add('hidden');
        this.closeVillageMenu();
        return;
      }

      btn.classList.remove('hidden');
      btn.disabled = !!access.locked;
      btn.classList.toggle('is-locked', !!access.locked);
      btn.classList.toggle('is-active', !!access.inFreeRoam);

      if (access.locked) {
        btn.textContent = '🔒 Hızlı Seyahat';
        btn.title = access.reason;
        this.closeVillageMenu();
      } else if (access.inFreeRoam) {
        btn.textContent = 'Hızlı Seyahat ▾';
        btn.title = 'Meydan, Kırık Testi veya Ana Göreve Dön';
      } else {
        btn.textContent = 'Hızlı Seyahat ▾';
        btn.title = "Vranica Meydanı ve Kırık Testi'ne hızlı seyahat";
      }

      if (menu) {
        var btnSq = el('btn-village-square');
        var btnTav = el('btn-village-tavern');
        var btnRet = el('btn-village-return');
        var retSub = el('village-return-sub');
        var curId = node ? node.id : (st ? st.currentNode : '');
        if (btnSq) btnSq.classList.toggle('is-current', curId === APP.FREE_ROAM.SQUARE_NODE_ID);
        if (btnTav) btnTav.classList.toggle('is-current', curId === APP.FREE_ROAM.TAVERN_NODE_ID);
        if (btnRet) {
          btnRet.classList.toggle('hidden', !access.inFreeRoam);
          if (access.inFreeRoam && retSub) {
            var info = APP.FREE_ROAM.getReturnNodeInfo(st);
            retSub.textContent = info.title + (info.sceneTitle ? ' · ' + info.sceneTitle : '');
          }
        }
      }
    },

    enterFreeRoamHub: function (hubId) {
      if (!APP.FREE_ROAM) return;
      this.closeVillageMenu();
      this.closeHotspotCard();
      if (this.dialogue.active) this.closeDialogue(true);
      if (this.drawerOpen) this.closeDrawer();

      var r = APP.FREE_ROAM.enterHub(hubId);
      if (!r.ok) {
        this.toast(r.msg, 'warn');
        return;
      }
      this.playSfx('parchment');
      var sc = el('narrative-scroll');
      if (sc) sc.scrollTop = 0;
      this.renderAll();
    },

    returnFromFreeRoam: function () {
      if (!APP.FREE_ROAM) return;
      this.closeVillageMenu();
      this.closeHotspotCard();
      if (this.dialogue.active) this.closeDialogue(true);
      if (this.drawerOpen) this.closeDrawer();

      var r = APP.FREE_ROAM.returnToStory();
      if (!r.ok) {
        this.toast(r.msg, 'warn');
        return;
      }
      this.playSfx('parchment');
      var sc = el('narrative-scroll');
      if (sc) sc.scrollTop = 0;
      this.toast('Ana göreve dönüldü: ' + (r.node ? r.node.title : ''));
      this.renderAll();
    },

    // Faz 3 İlan Panosu kanca noktası
    openNoticeBoard: function () {
      this.closeVillageMenu();
      this.closeHotspotCard();
      if (APP.CONTRACT_BOARD && typeof APP.CONTRACT_BOARD.open === 'function') {
        return APP.CONTRACT_BOARD.open();
      }
      if (APP.CONTRACT_ENGINE && typeof APP.CONTRACT_ENGINE.openBoard === 'function') {
        return APP.CONTRACT_ENGINE.openBoard();
      }
      var self = this;
      var st = APP.GAME_STATE.get();
      var yrLabel = st.year === 1 ? 'Yıl I' : (st.year === 2 ? 'Yıl II' : 'Yıl III');
      this.playSfx('parchment');
      this.openModal(
        '<p class="modal-subtitle">Vranica Meydanı · ' + yrLabel + ' · ' + escapeHtml(st.season || '') + '</p>' +
        '<h3 class="modal-title">Vranica İlan Panosu</h3>' +
        '<div class="notice-board-body">' +
        '<div class="notice-sheet">' +
        '<span class="notice-sheet-tag">Köy Duyurusu</span>' +
        '<h4>Yağmurdan Solmuş Kâğıtlar</h4>' +
        '<p>Panoda şimdilik yalnızca eski vergi fermanları, kayıp sürü ilanları ve Velen yolundaki haydut uyarıları çivili duruyor.</p>' +
        '</div>' +
        '<div class="notice-sheet is-hook">' +
        '<span class="notice-sheet-tag">Witcher Kontratları · Yakında</span>' +
        '<h4>Canavar İlanları Hazırlanıyor</h4>' +
        '<p>Köylülerin astığı yeni canavar kontratları bu panoda açılacak; avladığın yaratıklardan Kron, simya özü ve kuşanılabilir kupalar kazanabileceksin.</p>' +
        '</div>' +
        '</div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-secondary" id="notice-board-close">Kapat</button>' +
        '</div>',
        true,
        'is-notice-board'
      );
      el('notice-board-close').addEventListener('click', function () {
        self.closeModal();
      });
    },

    openBlacksmithModal: function (forgedUpgradeName) {
      var self = this;
      var st = APP.GAME_STATE.get();
      var world = APP.WORLD;
      var upgrades = world.UPGRADES || {};
      var branko = world.SIDE_SPEAKERS && world.SIDE_SPEAKERS.npc_branko
        ? world.SIDE_SPEAKERS.npc_branko
        : { name: 'Demirci Usta Branko', role: 'Silah ve Zırh Ustası', monogram: 'B', portraitBase: 'assets/portraits/npc_branko' };

      this.closeVillageMenu();
      this.closeHotspotCard();

      var equipOrder = [
        { id: 'steel_sword', glyph: '⚔', baseSummary: 'Temel Çelik Kılıç (+0 Hasar)' },
        { id: 'silver_sword', glyph: '✦', baseSummary: 'Temel Gümüş Kılıç (+0 Hasar)' },
        { id: 'bear_armor', glyph: '🛡', baseSummary: 'Temel Ayı Zırhı (+0 Maks. Can · %0 Azaltma)' }
      ];

      var allMaxed = equipOrder.every(function (eq) {
        var def = upgrades[eq.id];
        return def && APP.INVENTORY_ENGINE.getUpgradeTier(eq.id, st) >= def.tiers.length;
      });

      var greeting = forgedUpgradeName
        ? '“' + forgedUpgradeName + ' ocağı gördü, dengesi yerine oturdu. Başka elden geçecek bir şey varsa tezgâha bırak.”'
        : (allMaxed
          ? '“Bu ocaktan çıkabilecek en sağlam işi çıkardık, Witcher. Çeliğin de zırhın da artık usta işi — gerisi bileğine kalmış.”'
          : '“Köyün dedikodusuna kulağım kapalıdır, Witcher. Çeliği, gümüşü ya da zırhı bırak; Kronun ve malzemen tamsa örse vurayım.”');

      var cardsHtml = equipOrder.map(function (eq) {
        var def = upgrades[eq.id];
        if (!def) return '';
        var maxTier = def.tiers.length;
        var curTier = APP.INVENTORY_ENGINE.getUpgradeTier(eq.id, st);
        var curTierObj = curTier > 0 ? def.tiers[curTier - 1] : null;
        var check = APP.INVENTORY_ENGINE.canUpgrade(eq.id, st);
        var nextTier = check.nextTier;

        var pipsHtml = '';
        for (var p = 1; p <= maxTier; p++) {
          pipsHtml += '<span class="tier-pip' + (p <= curTier ? ' is-filled' : '') + '" aria-hidden="true">' + (p <= curTier ? '◆' : '◇') + '</span>';
        }

        var currentBonusText = curTierObj
          ? (curTierObj.name + ' — ' + curTierObj.desc)
          : eq.baseSummary;

        var nextSectionHtml = '';
        if (!nextTier) {
          nextSectionHtml =
            '<div class="smith-maxed-badge">★ Maksimum Kademe · Usta İşi Tamamlandı</div>';
        } else {
          var hasKron = st.kron >= (nextTier.kronCost || 0);
          var costPills = '<span class="ing-pill ' + (hasKron ? 'is-ok' : 'is-missing') + '">' +
            (hasKron ? '✓ ' : '✕ ') + nextTier.kronCost + ' Kr' + (!hasKron ? ' (Mevcut: ' + st.kron + ')' : '') + '</span>';
          var mats = nextTier.materials || {};
          Object.keys(mats).forEach(function (mid) {
            var have = APP.INVENTORY_ENGINE.getQty(mid, st);
            var need = mats[mid];
            var ok = have >= need;
            var mName = world.ITEMS[mid] ? world.ITEMS[mid].name : mid;
            costPills += ' <span class="ing-pill ' + (ok ? 'is-ok' : 'is-missing') + '">' +
              (ok ? '✓ ' : '✕ ') + escapeHtml(mName) + ' ' + have + '/' + need + '</span>';
          });

          nextSectionHtml =
            '<div class="smith-next-box">' +
            '<div class="smith-next-head">' +
            '<span class="smith-next-tag">Kademe ' + nextTier.tier + ' Yükseltmesi</span>' +
            '<strong>' + escapeHtml(nextTier.name) + '</strong>' +
            '</div>' +
            '<p class="smith-next-bonus"><strong>Sonraki Bonus:</strong> ' + escapeHtml(nextTier.desc) + '</p>' +
            '<div class="ing-pill-row">' + costPills + '</div>' +
            '<div class="smith-card-foot">' +
            (!check.ok ? '<span class="smith-lock-reason">' + escapeHtml(check.reason) + '</span>' : '<span class="smith-ready-note">Örste dövmeye hazır</span>') +
            '<button type="button" class="btn btn-small ' + (check.ok ? 'btn-primary' : 'btn-ghost') + '" data-smith-upgrade="' + eq.id + '"' + (check.ok ? '' : ' disabled') + '>⚒ Yükselt (' + nextTier.kronCost + ' Kr)</button>' +
            '</div>' +
            '</div>';
        }

        return '<div class="panel-card smith-card' + (!nextTier ? ' is-maxed' : '') + '">' +
          '<div class="smith-card-head">' +
          '<h4>' + eq.glyph + ' ' + escapeHtml(def.name) + '</h4>' +
          '<span class="smith-tier-pill">Kademe ' + curTier + '/' + maxTier + ' ' + pipsHtml + '</span>' +
          '</div>' +
          '<p class="smith-cur-line"><span class="smith-cur-label">Mevcut:</span> ' + escapeHtml(currentBonusText) + '</p>' +
          nextSectionHtml +
          '</div>';
      }).join('');

      this.openModal(
        '<div class="smith-header">' +
        '<div id="smith-portrait" class="smith-portrait"></div>' +
        '<div class="smith-header-meta">' +
        '<p class="modal-subtitle">Vranica Ocağı · Mevcut Kron: <strong id="smith-kron-val">' + st.kron + ' Kr</strong> · Maks. Can: <strong>' + st.maxHp + '</strong></p>' +
        '<h3 class="modal-title">' + escapeHtml(branko.name) + '</h3>' +
        '<p class="smith-greeting">' + escapeHtml(greeting) + '</p>' +
        '</div>' +
        '</div>' +
        '<div class="smith-list">' + cardsHtml + '</div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-secondary" id="smith-close">Tezgâhtan Ayrıl</button>' +
        '</div>',
        false,
        'is-blacksmith'
      );

      STAGE_RENDERER.renderMedia(el('smith-portrait'), branko.portraitBase, {
        variant: 'portrait',
        crest: branko.monogram,
        title: branko.name
      });

      el('smith-close').addEventListener('click', function () {
        self.closeModal();
      });

      document.querySelectorAll('[data-smith-upgrade]').forEach(function (b) {
        b.addEventListener('click', function () {
          var eqId = b.getAttribute('data-smith-upgrade');
          var r = APP.INVENTORY_ENGINE.purchaseUpgrade(eqId);
          if (!r.ok) {
            self.toast(r.msg, 'warn');
            return;
          }
          self.playSfx('craft');
          setTimeout(function () {
            self.playSfx('coin');
          }, 180);
          self.toast('⚒ ' + r.msg);
          self.renderAll();
          self.openBlacksmithModal(r.upgrade ? r.upgrade.name : null);
        });
      });
    },

    // ==================== WITCHER 3 DİYALOG KONTROLCÜSÜ ====================
    openDialogue: function (npcId) {
      var st = APP.GAME_STATE.get();
      if (!st || st.phase !== 'story') return;
      var node = APP.STORY_ENGINE.getNode(st.currentNode, st);
      if (!node) return;

      this.closeHotspotCard();
      this.playSfx('parchment');
      APP.STORY_ENGINE.discoverNpc(npcId, st);

      if (this.dialogue._switchTimer) {
        clearTimeout(this.dialogue._switchTimer);
        this.dialogue._switchTimer = null;
      }
      this.dialogue.active = true;
      this.dialogue.nodeId = node.id;
      this.dialogue.npcId = npcId;
      this.dialogue.mode = 'choices';
      this.dialogue.activeTopic = null;
      this.dialogue.lines = [];
      this.dialogue.lineIndex = 0;
      this.dialogue.cameraCharId = npcId;

      this.renderDialogueOverlay();
    },

    closeDialogue: function (skipFullRender) {
      if (this.dialogue._switchTimer) {
        clearTimeout(this.dialogue._switchTimer);
        this.dialogue._switchTimer = null;
      }
      this.dialogue.active = false;
      this.dialogue.nodeId = null;
      this.dialogue.npcId = null;
      this.dialogue.mode = 'choices';
      this.dialogue.activeTopic = null;
      this.dialogue.lines = [];
      this.dialogue.lineIndex = 0;
      this.dialogue.cameraCharId = null;

      var box = el('stage-box');
      var overlay = el('dialogue-overlay');
      if (box) box.classList.remove('in-dialogue');
      if (overlay) overlay.classList.add('hidden');
      if (!skipFullRender) {
        this.renderAll();
      }
    },

    _buildDialogueLines: function (topic, npcId) {
      var lines = [];
      if (Array.isArray(topic.exchanges) && topic.exchanges.length > 0) {
        topic.exchanges.forEach(function (ex) {
          if (ex.speaker) {
            var camId = ex.speaker === 'Varek'
              ? 'protagonist'
              : APP.STORY_ENGINE.resolveSpeakerId(ex.speaker, npcId);
            lines.push({
              kind: 'speech',
              speaker: ex.speaker,
              text: ex.text || '',
              cameraCharId: camId
            });
          } else if (ex.thought) {
            lines.push({
              kind: 'thought',
              speaker: 'Varek',
              text: ex.thought,
              cameraCharId: 'protagonist'
            });
          } else if (ex.action) {
            lines.push({
              kind: 'action',
              speaker: null,
              text: ex.action,
              cameraCharId: npcId
            });
          } else if (ex.text) {
            lines.push({
              kind: 'action',
              speaker: null,
              text: ex.text,
              cameraCharId: npcId
            });
          }
        });
      } else {
        if (topic.prompt) {
          lines.push({ kind: 'speech', speaker: 'Varek', text: topic.prompt, cameraCharId: 'protagonist' });
        }
        if (topic.reply) {
          var info = APP.STORY_ENGINE.getCharacterInfo(npcId);
          lines.push({ kind: 'speech', speaker: info ? info.name : '', text: topic.reply, cameraCharId: npcId });
        }
      }
      return lines;
    },

    startDialogueTopic: function (topicId) {
      var check = APP.STORY_ENGINE.canAskTopic(topicId);
      if (!check.ok) {
        this.toast(check.msg, 'warn');
        return;
      }
      var topic = check.topic;
      var lines = this._buildDialogueLines(topic, this.dialogue.npcId);
      this.dialogue.activeTopic = topic;
      this.dialogue.lines = lines;
      this.dialogue.lineIndex = 0;

      if (!lines.length) {
        this.finishDialogueTopic();
        return;
      }

      this.dialogue.mode = 'playing';
      this.renderDialogueOverlay();
    },

    advanceDialogueLine: function () {
      if (!this.dialogue.active || this.dialogue.mode !== 'playing') return;
      this.dialogue.lineIndex += 1;
      if (this.dialogue.lineIndex >= this.dialogue.lines.length) {
        this.finishDialogueTopic();
      } else {
        this.renderDialogueOverlay();
      }
    },

    finishDialogueTopic: function () {
      var topic = this.dialogue.activeTopic;
      this.dialogue.mode = 'choices';
      this.dialogue.activeTopic = null;
      this.dialogue.lines = [];
      this.dialogue.lineIndex = 0;

      if (topic) {
        if (topic.isAxii) this.playSfx('sign_Axii');
        var r = APP.STORY_ENGINE.askTopic(topic.id);
        if (!r.ok) {
          this.toast(r.msg, 'warn');
        } else {
          if (!r.alreadyAsked && typeof topic.costKron === 'number' && topic.costKron > 0) {
            this.playSfx('coin');
          }
          if (!r.alreadyAsked && r.notes && r.notes.length) {
            this.toast(r.notes.join(' · '));
          }
          if (r.unlockedConfronts && r.unlockedConfronts.length) {
            this.notifyUnlockedConfronts(r.unlockedConfronts);
          }
        }
      }

      var st = APP.GAME_STATE.get();
      var node = APP.STORY_ENGINE.getNode(st.currentNode, st);
      var stillVisible = node && APP.STORY_ENGINE.getVisibleSceneNpcs(node, st).some(function (n) {
        return n.npcId === this.dialogue.npcId;
      }, this);

      if (!stillVisible) {
        this.closeDialogue(true);
      } else {
        this.dialogue.cameraCharId = this.dialogue.npcId;
      }

      this.renderAll();
      var sc = el('narrative-scroll');
      if (sc) sc.scrollTop = sc.scrollHeight;
    },

    _setDialogueActor: function (charId) {
      var wrap = el('dlg-actor-wrap');
      var img = el('dlg-actor-img');
      if (!wrap || !img) return;
      var info = APP.STORY_ENGINE.getCharacterInfo(charId);
      var targetBase = stripImageExt((info && info.spriteBase) ? info.spriteBase : ('assets/sprites/' + charId));
      var prevChar = img.getAttribute('data-char-id');
      var prevBase = img.getAttribute('data-base-path');
      var isVarek = charId === 'protagonist';

      if (prevChar === charId && prevBase === targetBase) {
        wrap.classList.toggle('is-varek', isVarek);
        return;
      }

      var self = this;
      if (this.dialogue._switchTimer) {
        clearTimeout(this.dialogue._switchTimer);
        this.dialogue._switchTimer = null;
      }

      if (!prevChar) {
        img.setAttribute('data-char-id', charId);
        img.alt = info ? info.name : '';
        STAGE_RENDERER.loadImgWithFallback(img, targetBase);
        wrap.classList.toggle('is-varek', isVarek);
        return;
      }

      wrap.classList.add('is-switching');
      this.dialogue._switchTimer = setTimeout(function () {
        self.dialogue._switchTimer = null;
        img.setAttribute('data-char-id', charId);
        img.alt = info ? info.name : '';
        STAGE_RENDERER.loadImgWithFallback(img, targetBase);
        wrap.classList.toggle('is-varek', isVarek);
        requestAnimationFrame(function () {
          wrap.classList.remove('is-switching');
        });
      }, 100);
    },

    renderDialogueOverlay: function () {
      var box = el('stage-box');
      var overlay = el('dialogue-overlay');
      if (!box || !overlay) return;

      if (!this.dialogue.active) {
        box.classList.remove('in-dialogue');
        overlay.classList.add('hidden');
        return;
      }

      var st = APP.GAME_STATE.get();
      var node = APP.STORY_ENGINE.getNode(st.currentNode, st);
      if (!node || st.phase !== 'story' || this.dialogue.nodeId !== node.id) {
        this.closeDialogue(true);
        return;
      }

      box.classList.add('in-dialogue');
      overlay.classList.remove('hidden');

      var isPlaying = this.dialogue.mode === 'playing';
      overlay.classList.toggle('is-playing', isPlaying);
      overlay.classList.toggle('is-choices', !isPlaying);

      var activeLine = isPlaying ? this.dialogue.lines[this.dialogue.lineIndex] : null;
      var cameraCharId = activeLine ? activeLine.cameraCharId : this.dialogue.npcId;
      this.dialogue.cameraCharId = cameraCharId;

      var charInfo = APP.STORY_ENGINE.getCharacterInfo(cameraCharId) || APP.STORY_ENGINE.getCharacterInfo(this.dialogue.npcId);
      el('dlg-speaker-name').textContent = charInfo ? charInfo.name : '';
      el('dlg-speaker-role').textContent = charInfo ? charInfo.role : '';
      var attEl = el('dlg-speaker-attitude');
      if (charInfo && charInfo.id === 'protagonist') {
        attEl.textContent = 'Ayı Okulu';
      } else if (charInfo && charInfo.isMainNpc) {
        var att = st.npcAttitudes[charInfo.id] || 50;
        attEl.textContent = att >= 60 ? 'Güveniyor' : att >= 35 ? 'Temkinli' : 'Mesafeli';
      } else if (charInfo && charInfo.id === 'npc_stach') {
        attEl.textContent = 'Bahisçi';
      } else if (charInfo && charInfo.isServiceNpc) {
        attEl.textContent = 'Usta';
      } else {
        attEl.textContent = 'Tanık';
      }

      this._setDialogueActor(cameraCharId);

      var choicesPanel = el('dlg-choices-panel');
      var subBar = el('dlg-subtitle-bar');

      if (isPlaying && activeLine) {
        choicesPanel.classList.add('hidden');
        subBar.classList.remove('hidden');

        var subSpeaker = el('dlg-sub-speaker');
        var subText = el('dlg-sub-text');
        var subProg = el('dlg-sub-progress');

        subBar.classList.remove('kind-speech', 'kind-action', 'kind-thought');
        subBar.classList.add('kind-' + activeLine.kind);

        if (activeLine.kind === 'speech') {
          subSpeaker.textContent = activeLine.speaker || '';
          subText.textContent = '“' + activeLine.text + '”';
        } else if (activeLine.kind === 'thought') {
          subSpeaker.textContent = 'Varek · İç Ses';
          subText.textContent = activeLine.text;
        } else {
          subSpeaker.textContent = '';
          subText.textContent = activeLine.text;
        }
        subProg.textContent = (this.dialogue.lineIndex + 1) + ' / ' + this.dialogue.lines.length;
      } else {
        subBar.classList.add('hidden');
        choicesPanel.classList.remove('hidden');
        choicesPanel.innerHTML = '';

        var self = this;
        var npcTopics = APP.STORY_ENGINE.getNpcTopics(node, this.dialogue.npcId, st);
        var optionNum = 0;

        npcTopics.forEach(function (entry) {
          optionNum += 1;
          var t = entry.topic;
          var tState = entry.state;
          var asked = entry.asked;
          var locked = tState.locked && !asked;

          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'dlg-option-btn' +
            (asked ? ' is-asked' : ' is-unasked') +
            (t.isAxii ? ' is-axii' : '') +
            (t.isConfront ? ' is-confront' : '') +
            (locked ? ' is-locked' : '');

          var glyph = '▸';
          if (t.isAxii) glyph = '▽';
          else if (t.isConfront) glyph = '◈';
          else if (asked) glyph = '✓';

          var costHtml = (!asked && typeof t.costKron === 'number' && t.costKron > 0)
            ? '<span class="dlg-opt-cost">◉ (' + t.costKron + ' Kr)</span> '
            : '';
          var axiiWarn = (!asked && t.isAxii)
            ? ' <span class="dlg-opt-note">[İşaret · dikkat çeker]</span>'
            : '';
          var lockNote = locked
            ? ' <span class="dlg-opt-lock">(' + escapeHtml(tState.reason) + ')</span>'
            : '';

          btn.innerHTML =
            '<span class="dlg-opt-key">' + optionNum + '</span>' +
            '<span class="dlg-opt-glyph" aria-hidden="true">' + glyph + '</span>' +
            '<span class="dlg-opt-label">' + costHtml + escapeHtml(t.label) + axiiWarn + lockNote + '</span>';

          if (locked) {
            btn.title = tState.reason;
            btn.setAttribute('aria-disabled', 'true');
          }

          btn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (locked) {
              self.toast(tState.reason, 'warn');
              return;
            }
            self.startDialogueTopic(t.id);
          });
          choicesPanel.appendChild(btn);
        });

        if (this.dialogue.npcId === 'npc_branko') {
          optionNum += 1;
          var bBtn = document.createElement('button');
          bBtn.type = 'button';
          bBtn.className = 'dlg-option-btn is-merchant';
          bBtn.id = 'btn-dlg-open-blacksmith';
          bBtn.innerHTML =
            '<span class="dlg-opt-key">' + optionNum + '</span>' +
            '<span class="dlg-opt-glyph" aria-hidden="true">⚒</span>' +
            '<span class="dlg-opt-label">Yükseltme tezgâhına bakalım.</span>';
          bBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            self.closeDialogue(true);
            self.openBlacksmithModal();
          });
          choicesPanel.appendChild(bBtn);
        }

        if (this.dialogue.npcId === 'npc_stach' && APP.DICE_GAME) {
          optionNum += 1;
          var stachBank = APP.INVENTORY_ENGINE && APP.INVENTORY_ENGINE.getDiceBankroll
            ? APP.INVENTORY_ENGINE.getDiceBankroll(st)
            : 150;
          var dBtn = document.createElement('button');
          dBtn.type = 'button';
          dBtn.className = 'dlg-option-btn is-merchant';
          dBtn.id = 'btn-dlg-open-dice';
          dBtn.innerHTML =
            '<span class="dlg-opt-key">' + optionNum + '</span>' +
            '<span class="dlg-opt-glyph" aria-hidden="true">🎲</span>' +
            '<span class="dlg-opt-label">Zar oynayalım. <span class="dlg-opt-note">(Kasa: ' + stachBank + ' Kr)</span></span>';
          dBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            self.closeDialogue(true);
            APP.DICE_GAME.open();
          });
          choicesPanel.appendChild(dBtn);
        }

        if (node.merchant && node.merchant.npcId === this.dialogue.npcId) {
          optionNum += 1;
          var mBtn = document.createElement('button');
          mBtn.type = 'button';
          mBtn.className = 'dlg-option-btn is-merchant';
          mBtn.innerHTML =
            '<span class="dlg-opt-key">' + optionNum + '</span>' +
            '<span class="dlg-opt-glyph" aria-hidden="true">⚯</span>' +
            '<span class="dlg-opt-label">Mallarına bir bakayım.</span>';
          mBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            self.openMerchantModal(node.id);
          });
          choicesPanel.appendChild(mBtn);
        }

        if (optionNum === 0) {
          var emptyMsg = document.createElement('p');
          emptyMsg.className = 'dlg-empty-note';
          emptyMsg.textContent = 'Şu an konuşulacak başka bir konu yok.';
          choicesPanel.appendChild(emptyMsg);
        }

        optionNum += 1;
        var leaveBtn = document.createElement('button');
        leaveBtn.type = 'button';
        leaveBtn.className = 'dlg-option-btn is-leave';
        leaveBtn.innerHTML =
          '<span class="dlg-opt-key">' + optionNum + '</span>' +
          '<span class="dlg-opt-glyph" aria-hidden="true">↩</span>' +
          '<span class="dlg-opt-label">Ayrıl.</span>';
        leaveBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          self.closeDialogue();
        });
        choicesPanel.appendChild(leaveBtn);
      }
    },

    handleCombatMove: function (actionType, signId) {
      var res = APP.COMBAT_ENGINE.performAction(actionType, signId);
      if (!res.ok) {
        this.toast(res.msg, 'warn');
        return;
      }
      this.playCombatFx(res.fxEvents, res.sfx);
      if (res.outcome === 'victory') {
        if (res.isSideContract && res.contractSummary && APP.CONTRACT_ENGINE) {
          this.renderAll();
          APP.CONTRACT_ENGINE.openVictorySummaryModal(res.contractSummary);
          return;
        }
        this.toast('Çatışma kazanıldı!' + (res.notes && res.notes.length ? ' ' + res.notes.join(' · ') : ''));
      } else if (res.outcome === 'defeat') {
        this.toast('Yere yığıldın...', 'danger');
      } else if (res.enragedTriggered) {
        this.toast('Düşman ÖFKE FAZINA girdi!', 'danger');
      }
      this.renderAll();
    },

    openDrawer: function (tab) {
      this.closeVillageMenu();
      this.playSfx('parchment');
      this.activeDrawerTab = tab || this.activeDrawerTab || 'contract';
      this.drawerOpen = true;
      el('drawer-backdrop').classList.remove('hidden');
      el('journal-drawer').classList.remove('hidden');
      this.renderDrawer();
    },

    closeDrawer: function () {
      this.drawerOpen = false;
      el('drawer-backdrop').classList.add('hidden');
      el('journal-drawer').classList.add('hidden');
    },

    updateUnreadBadges: function (st) {
      var u = (st && st.unread) || {};
      var hudJ = el('hud-dot-journal');
      var hudB = el('hud-dot-bestiary');
      var tabC = el('tab-dot-clues');
      var tabCh = el('tab-dot-characters');
      var tabB = el('tab-dot-bestiary');
      if (hudJ) hudJ.classList.toggle('hidden', !(u.clues || u.characters));
      if (hudB) hudB.classList.toggle('hidden', !u.bestiary);
      if (tabC) tabC.classList.toggle('hidden', !u.clues);
      if (tabCh) tabCh.classList.toggle('hidden', !u.characters);
      if (tabB) tabB.classList.toggle('hidden', !u.bestiary);
    },

    renderAll: function () {
      var st = APP.GAME_STATE.get();
      var world = APP.WORLD;
      var story = APP.STORY;

      if (APP.SAVE_SYSTEM.storageFailed) {
        this.toast('Tarayıcı depolama erişimi engelli; oyun bellekte devam ediyor.', 'warn');
        APP.SAVE_SYSTEM.storageFailed = false;
      }

      document.body.classList.toggle('reduced-motion', !!st.settings.reducedMotion);
      this.applyFontSize(st.settings.fontSize || 'normal');
      this.syncAudioUi();
      if (st.toxicity >= 75) document.body.setAttribute('data-toxicity', 'critical');
      else if (st.toxicity >= 50) document.body.setAttribute('data-toxicity', 'high');
      else document.body.setAttribute('data-toxicity', 'normal');

      var node = APP.STORY_ENGINE.getNode(st.currentNode, st) || story.NODES[world.START_NODE];
      var scene = world.SCENES[node.sceneId] || world.SCENES.velen_square_y1;

      // Üst HUD
      el('hud-year').textContent = 'Yıl ' + (st.year === 1 ? 'I' : st.year === 2 ? 'II' : 'III') + ' · ' + st.season;
      el('hud-location').textContent = scene.title + (node.isContractTrack ? ' (Yan Kontrat)' : (node.isFreeRoam ? ' (Serbest)' : ''));
      el('hud-weather').textContent = node.weatherLabel || '';
      el('hud-hp-fill').style.width = Math.max(0, Math.min(100, (st.hp / st.maxHp) * 100)) + '%';
      el('hud-hp-text').textContent = st.hp + '/' + st.maxHp;
      el('hud-tox-fill').style.width = Math.max(0, Math.min(100, (st.toxicity / st.maxToxicity) * 100)) + '%';
      el('hud-tox-text').textContent = st.toxicity;
      el('hud-kron').textContent = st.kron + ' Kr';
      this.syncVillageHud(st, node);

      // Ayı Madalyonu Titreşimi
      var medallion = el('bear-medallion');
      if (medallion) {
        var stats = APP.STORY_ENGINE.getSceneInteractionStats(node, st);
        var shouldVibrate = st.phase === 'story' && !node.isFreeRoam && stats.hasPendingInteractions;
        medallion.classList.toggle('is-vibrating', shouldVibrate);
        if (shouldVibrate) {
          var parts = [];
          if (stats.uninspectedCount > 0) parts.push(stats.uninspectedCount + ' incelenmemiş iz');
          if (stats.unreadNpcCount > 0) parts.push(stats.unreadNpcCount + ' konuşulmamış karakter');
          medallion.title = 'Ayı Madalyonu titriyor: ' + parts.join(', ');
        } else {
          medallion.title = node.isFreeRoam
            ? 'Ayı Madalyonu sakin — serbest köy gezisindesin.'
            : 'Ayı Madalyonu sakin — sahnedeki erişilebilir etkileşimler tamamlandı.';
        }
      }

      this.updateUnreadBadges(st);

      // Sol Sahne
      var activeWeather = node.weatherEffect || scene.defaultWeather || 'none';
      el('stage-box').setAttribute('data-weather', activeWeather);
      if (APP.AUDIO_ENGINE) {
        APP.AUDIO_ENGINE.setWeather(activeWeather);
        APP.AUDIO_ENGINE.setMusic(this.resolveMusicTrack(st, node));
      }
      STAGE_RENDERER.renderMedia(el('stage-media'), scene.imageBase, {
        variant: 'scene',
        tone: scene.tone,
        kicker: scene.region,
        title: scene.title,
        flavor: scene.placeholderFlavor
      });
      STAGE_RENDERER.renderAtmosphere(el('stage-atmo'), activeWeather);

      var self = this;
      STAGE_RENDERER.renderSceneNpcs(el('stage-npcs'), node, st, function (npcId) {
        self.openDialogue(npcId);
      });
      STAGE_RENDERER.renderCoordNpcList(el('coord-npc-list'), node, st);

      STAGE_RENDERER.renderHotspots(el('stage-hotspots'), node, st, function (hsId) {
        var visibleHs = APP.STORY_ENGINE && typeof APP.STORY_ENGINE.getVisibleHotspots === 'function'
          ? APP.STORY_ENGINE.getVisibleHotspots(node, st)
          : (node.hotspots || []);
        var hsObj = visibleHs.find(function (h) { return h.id === hsId; });
        if (hsObj && hsObj.actionType === 'notice_board') {
          self.openNoticeBoard();
          return;
        }
        var r = APP.STORY_ENGINE.inspectHotspot(hsId);
        self.playSfx('inspect');
        self.openHotspotCard(r);
        if (!r.ok && r.locked) {
          self.toast(r.msg, 'warn');
        } else {
          if (r.notes && r.notes.length) {
            self.toast(r.notes.join(' · '));
          }
          if (r.unlockedConfronts && r.unlockedConfronts.length) {
            self.notifyUnlockedConfronts(r.unlockedConfronts);
          }
        }
        self.renderAll();
        if (r.ok && !r.already) {
          var sc = el('narrative-scroll');
          if (sc) sc.scrollTop = sc.scrollHeight;
        }
      });

      // Speaker Portre & Gözlem
      var speaker = node.speakerId === 'protagonist' || !world.NPCS[node.speakerId]
        ? world.PROTAGONIST
        : world.NPCS[node.speakerId];
      STAGE_RENDERER.renderMedia(el('speaker-portrait'), speaker.portraitBase, {
        variant: 'portrait',
        crest: speaker.monogram,
        title: speaker.name
      });
      el('speaker-name').textContent = speaker.name;
      el('speaker-role').textContent = speaker.role;
      var attBadge = el('speaker-attitude');
      if (speaker.id === 'protagonist') {
        attBadge.textContent = 'Ayı Okulu';
      } else {
        var attInfo = APP.STORY_ENGINE.getNpcAttitudeNote(speaker.id, st);
        attBadge.textContent = attInfo.tier;
      }
      el('observation-text').textContent = st.lastObservation || '';

      // Aktif bufflar
      var buffs = [];
      if (st.equippedTrophy && world.TROPHIES && world.TROPHIES[st.equippedTrophy]) {
        var eqTr = world.TROPHIES[st.equippedTrophy];
        buffs.push(eqTr.glyph + ' ' + eqTr.bonusLabel);
      }
      if (APP.ALCHEMY_ENGINE.isBearToxicityBonusActive(st)) buffs.push('Ayı Toksisitesi (+%15 Hasar)');
      if (st.activePotions.catActive) buffs.push('Kedi');
      if (st.activePotions.thunderboltTurns > 0) buffs.push('Yıldırım (' + st.activePotions.thunderboltTurns + ')');
      if (st.activePotions.swallowTurns > 0) buffs.push('Kırlangıç (' + st.activePotions.swallowTurns + ')');
      if (st.appliedOil) buffs.push(world.ITEMS[st.appliedOil.id].name + ' (' + st.appliedOil.charges + ')');
      el('active-buffs').innerHTML = buffs.map(function (b) {
        return '<span class="buff-pill">' + escapeHtml(b) + '</span>';
      }).join('');

      // Sağ Sütun: Anlatı veya Savaş
      el('scene-kicker').textContent = 'Yıl ' + (st.year === 1 ? 'I' : st.year === 2 ? 'II' : 'III') + ' · ' + scene.region;
      el('scene-title').textContent = node.title;

      if (st.phase === 'combat' && st.combat) {
        if (this.dialogue.active) this.closeDialogue(true);
        this.closeHotspotCard();
        el('stage-box').classList.add('in-combat');
        this.renderCombatView(st);
      } else {
        el('stage-box').classList.remove('in-combat');
        el('combat-stage-overlay').classList.add('hidden');
        el('combat-log').classList.add('hidden');
        el('combat-controls').classList.add('hidden');
        el('narrative-prose').classList.remove('hidden');
        el('dialogue-stream').classList.remove('hidden');
        el('story-controls').classList.remove('hidden');
        this.renderStoryView(node, st);
        if (this.dialogue.active) {
          if (st.phase !== 'story' || this.dialogue.nodeId !== node.id) {
            this.closeDialogue(true);
          } else {
            this.renderDialogueOverlay();
          }
        }
      }

      if (this.drawerOpen) {
        this.renderDrawer();
      }

      // Modallar: Savaş hazırlığı, ara bölüm, ölüm, son
      if (st.phase === 'combat_prep' && st.pendingCombat) {
        this.closeHotspotCard();
        this.renderCombatPrepModal(st);
      } else if (st.phase === 'interlude' && st.activeInterlude) {
        this.closeHotspotCard();
        this.renderInterludeModal(st);
      } else if (st.phase === 'death') {
        this.closeHotspotCard();
        this.renderDeathModal();
      } else if (st.phase === 'ending' && st.activeEnding) {
        this.closeHotspotCard();
        this.renderEndingModal(st);
      }
    },

    renderStoryView: function (node, st) {
      var self = this;
      var world = APP.WORLD;
      var proseHtml = '';
      (node.paragraphs || []).forEach(function (p) {
        if (typeof p === 'string') {
          proseHtml += '<p>' + escapeHtml(p) + '</p>';
        } else if (p.speaker) {
          proseHtml += '<p class="dialogue-line"><strong>' + escapeHtml(p.speaker) + ':</strong> “' + escapeHtml(p.text) + '”</p>';
        } else if (p.thought) {
          proseHtml += '<p class="witcher-thought">' + escapeHtml(p.thought) + '</p>';
        }
      });

      (node.conditionalParagraphs || []).forEach(function (cp) {
        if (APP.STORY_ENGINE.checkCondition(cp.cond, st).ok) {
          proseHtml += '<p>' + escapeHtml(cp.text) + '</p>';
        }
      });
      el('narrative-prose').innerHTML = proseHtml;

      // Sorgu transkripti + kalıcı Witcher İncelemesi kartları
      var stream = st.nodeTranscripts[node.id] || [];
      el('dialogue-stream').innerHTML = stream.map(function (entry) {
        if (entry.kind === 'inspection') {
          var clueObj = entry.clueId && world.CLUES[entry.clueId] ? world.CLUES[entry.clueId] : null;
          return '<div class="stream-entry is-inspection">' +
            '<div class="stream-inspect-head">' +
            '<span class="stream-inspect-badge">⌕ Witcher İncelemesi</span>' +
            '<strong>' + escapeHtml(entry.title || 'İnceleme') + '</strong>' +
            '</div>' +
            '<p class="stream-reply">' + escapeHtml(entry.text || '') + '</p>' +
            (clueObj ? '<p class="stream-clue-box">📜 <strong>' + escapeHtml(clueObj.title) + ':</strong> ' + escapeHtml(clueObj.text) + '</p>' : '') +
            (entry.notes && entry.notes.length ? '<p class="stream-note">' + escapeHtml(entry.notes.join(' · ')) + '</p>' : '') +
            '</div>';
        }

        var cls = 'stream-entry' + (entry.isAxii ? ' is-axii' : (entry.isConfront ? ' is-clue' : ''));
        var bodyHtml = '';
        if (Array.isArray(entry.exchanges) && entry.exchanges.length > 0) {
          bodyHtml = entry.exchanges.map(function (line) {
            if (line.speaker) {
              var isWitcher = line.speaker === 'Varek';
              return '<p class="stream-exchange-line' + (isWitcher ? ' is-witcher' : '') + '">' +
                '<strong class="stream-speaker">' + escapeHtml(line.speaker) + ':</strong> “' + escapeHtml(line.text) + '”</p>';
            }
            if (line.action) {
              return '<p class="stream-action">' + escapeHtml(line.action) + '</p>';
            }
            if (line.thought) {
              return '<p class="stream-thought">' + escapeHtml(line.thought) + '</p>';
            }
            if (line.text) {
              return '<p class="stream-reply">' + escapeHtml(line.text) + '</p>';
            }
            return '';
          }).join('');
        } else {
          bodyHtml =
            (entry.prompt ? '<p class="stream-prompt">Varek: “' + escapeHtml(entry.prompt) + '”</p>' : '') +
            (entry.reply ? '<p class="stream-reply">' + escapeHtml(entry.reply) + '</p>' : '');
        }
        return '<div class="' + cls + '">' +
          bodyHtml +
          (entry.notes && entry.notes.length ? '<p class="stream-note">' + escapeHtml(entry.notes.join(' · ')) + '</p>' : '') +
          '</div>';
      }).join('');

      // Sağ Sütun #topic-bar: Vranica Meydanı (Demirci & İlan Panosu), Serbest Köy hızlı eylemleri, NPC dışı Sahne Eylemleri ve harici Tüccar
      var topicBar = el('topic-bar');
      var sceneActions = APP.STORY_ENGINE.getSceneActionTopics(node, st);
      var standaloneMerchant = APP.STORY_ENGINE.getStandaloneMerchant(node, st);
      var isSquareWithServices = node.sceneId === 'velen_square_y1' &&
        !(APP.FREE_ROAM && APP.FREE_ROAM.LOCKED_NODES[node.id]) &&
        !node.isContractTrack;
      var isFreeTavern = APP.FREE_ROAM && node.id === APP.FREE_ROAM.TAVERN_NODE_ID;

      if (sceneActions.length > 0 || standaloneMerchant || isSquareWithServices || isFreeTavern) {
        topicBar.classList.remove('hidden');
        topicBar.innerHTML = '';

        if (isSquareWithServices) {
          var smithBtn = document.createElement('button');
          smithBtn.type = 'button';
          smithBtn.className = 'topic-chip is-merchant';
          smithBtn.id = 'btn-free-blacksmith';
          smithBtn.textContent = '⚒ Demirci Usta Branko';
          smithBtn.addEventListener('click', function () {
            self.openBlacksmithModal();
          });
          topicBar.appendChild(smithBtn);

          var openContractCnt = APP.CONTRACT_ENGINE && typeof APP.CONTRACT_ENGINE.getOpenCount === 'function'
            ? APP.CONTRACT_ENGINE.getOpenCount(st)
            : 0;
          var boardBtn = document.createElement('button');
          boardBtn.type = 'button';
          boardBtn.className = 'topic-chip is-scene-action';
          boardBtn.id = 'btn-free-notice-board';
          boardBtn.textContent = '📋 İlan Panosu' + (openContractCnt > 0 ? ' (' + openContractCnt + ')' : ' (✓)');
          boardBtn.addEventListener('click', function () {
            self.openNoticeBoard();
          });
          topicBar.appendChild(boardBtn);
        }

        if (isFreeTavern) {
          var tavShopBtn = document.createElement('button');
          tavShopBtn.type = 'button';
          tavShopBtn.className = 'topic-chip is-merchant';
          tavShopBtn.id = 'btn-free-tavern-shop';
          tavShopBtn.textContent = "⚯ Lenka'nın Tezgâhı";
          tavShopBtn.addEventListener('click', function () {
            self.openMerchantModal(node.id);
          });
          topicBar.appendChild(tavShopBtn);

          if (APP.DICE_GAME) {
            var tavDiceBtn = document.createElement('button');
            tavDiceBtn.type = 'button';
            tavDiceBtn.className = 'topic-chip is-scene-action';
            tavDiceBtn.id = 'btn-free-tavern-dice';
            tavDiceBtn.textContent = '🎲 Zar Masası (Stach)';
            tavDiceBtn.addEventListener('click', function () {
              APP.DICE_GAME.open();
            });
            topicBar.appendChild(tavDiceBtn);
          }
        }

        if (standaloneMerchant) {
          var mBtn = document.createElement('button');
          mBtn.type = 'button';
          mBtn.className = 'topic-chip is-merchant';
          mBtn.id = 'btn-open-merchant';
          mBtn.textContent = '⚯ ' + (standaloneMerchant.name || 'Takas / İkmal');
          mBtn.addEventListener('click', function () {
            self.openMerchantModal(node.id);
          });
          topicBar.appendChild(mBtn);
        }

        sceneActions.forEach(function (entry) {
          var t = entry.topic;
          var tState = entry.state;
          var asked = entry.asked;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'topic-chip is-scene-action' +
            (asked ? ' is-asked' : '') +
            (t.isAxii ? ' is-axii' : '') +
            (t.isConfront ? ' is-confront' : '') +
            (tState.locked && !asked ? ' is-locked' : '');

          var costBadge = (!asked && typeof t.costKron === 'number' && t.costKron > 0)
            ? ' (' + t.costKron + ' Kr)'
            : '';
          var lockSuffix = (tState.locked && !asked) ? ' · ' + tState.reason : '';
          btn.textContent = (asked ? '✓ ' : '✦ ') + t.label + costBadge + lockSuffix;
          if (tState.locked && !asked) {
            btn.title = tState.reason;
            btn.setAttribute('aria-disabled', 'true');
          }

          btn.addEventListener('click', function () {
            if (tState.locked && !asked) {
              self.toast(tState.reason, 'warn');
              return;
            }
            if (t.isAxii) self.playSfx('sign_Axii');
            else if (!asked && typeof t.costKron === 'number' && t.costKron > 0) self.playSfx('coin');
            else self.playSfx('parchment');
            var r = APP.STORY_ENGINE.askTopic(t.id);
            if (!r.ok) {
              self.toast(r.msg, 'warn');
              return;
            }
            if (!r.alreadyAsked && r.notes && r.notes.length) {
              self.toast(r.notes.join(' · '));
            }
            if (r.unlockedConfronts && r.unlockedConfronts.length) {
              self.notifyUnlockedConfronts(r.unlockedConfronts);
            }
            self.renderAll();
            var sc = el('narrative-scroll');
            sc.scrollTop = sc.scrollHeight;
          });
          topicBar.appendChild(btn);
        });
      } else {
        topicBar.classList.add('hidden');
        topicBar.innerHTML = '';
      }

      // Seçim butonları (boş geçiş korumalı)
      var choiceList = el('choice-list');
      choiceList.innerHTML = '';
      (node.choices || []).forEach(function (ch, idx) {
        var check = APP.STORY_ENGINE.checkActionRequirements(ch, st);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.disabled = !check.ok;
        btn.title = check.ok ? '' : check.reason;
        var rightTag = '';
        if (!check.ok) {
          rightTag = '<span class="choice-tag">' + escapeHtml(check.reason) + '</span>';
        } else if (ch.tag) {
          rightTag = '<span class="choice-tag">' + escapeHtml(ch.tag) + '</span>';
        } else if (typeof ch.costKron === 'number' && ch.costKron > 0) {
          rightTag = '<span class="choice-tag">' + ch.costKron + ' Kr</span>';
        }
        btn.innerHTML =
          '<span class="choice-key">' + (idx + 1) + '</span>' +
          '<span>' + escapeHtml(ch.label) + '</span>' +
          rightTag;

        var executeChoice = function () {
          if (typeof ch.costKron === 'number' && ch.costKron > 0) self.playSfx('coin');
          else self.playSfx('parchment');
          self.closeHotspotCard();
          if (self.dialogue.active) {
            self.closeDialogue(true);
          }
          var r = APP.STORY_ENGINE.chooseOption(ch.id);
          if (!r.ok) {
            self.toast(r.msg, 'warn');
            return;
          }
          el('narrative-scroll').scrollTop = 0;
          self.renderAll();
        };

        btn.addEventListener('click', function () {
          if (!node.isFreeRoam && !node.isContractTrack) {
            var stats = APP.STORY_ENGINE.getSceneInteractionStats(node, st);
            if (stats.hasPendingInteractions && !stats.interactedInScene) {
              var details = [];
              if (stats.uninspectedCount > 0) details.push(stats.uninspectedCount + ' incelenmemiş iz');
              if (stats.unreadNpcCount > 0) details.push(stats.unreadNpcCount + ' konuşulmamış karakter');
              self.showConfirm(
                'Ayı Madalyonu Titriyor',
                'Bu sahnede henüz hiçbir noktayı incelemedin ve kimseyle konuşmadın (' + details.join(', ') + '). Yine de sahneden ayrılmak istiyor musun?',
                'İncelemeden Ayrıl',
                executeChoice
              );
              return;
            }
          }
          executeChoice();
        });
        choiceList.appendChild(btn);
      });
    },

    openMerchantModal: function (nodeId) {
      var self = this;
      var st = APP.GAME_STATE.get();
      var merchant = APP.MERCHANT_ENGINE.getMerchantConfig(nodeId, st);
      if (!merchant) return;
      var catalog = APP.MERCHANT_ENGINE.getCatalog(nodeId, st);
      var pricing = APP.MERCHANT_ENGINE.getPricingInfo(nodeId, st);

      var readyItems = catalog.filter(function (e) { return e.item && e.item.type !== 'ingredient'; });
      var ingItems = catalog.filter(function (e) { return e.item && e.item.type === 'ingredient'; });

      function renderPriceHtml(entry) {
        var modCls = entry.priceKind === 'discount' ? 'is-discount' : (entry.priceKind === 'markup' ? 'is-markup' : 'is-neutral');
        var strike = entry.price !== entry.basePrice ? '<s class="price-old">' + entry.basePrice + ' Kr</s> ' : '';
        return '<span class="merchant-price-line">' + strike + '<strong>' + entry.price + ' Kr</strong> ' +
          '<span class="price-mod-tag ' + modCls + '">' + escapeHtml(entry.priceTag) + '</span></span>';
      }

      var readyHtml = readyItems.map(function (entry) {
        var soldOut = entry.stock <= 0;
        var tooExpensive = st.kron < entry.price;
        var btnText = soldOut ? 'Tükendi' : (tooExpensive ? entry.price + ' Kr Gerek' : 'Satın Al (' + entry.price + ' Kr)');
        return '<div class="panel-card merchant-row">' +
          '<div class="merchant-item-info">' +
          '<h4>' + escapeHtml(entry.item.glyph + ' ' + entry.item.name) +
          ' <span class="panel-meta">Stok: ' + entry.stock + ' · Çantada: ' + APP.INVENTORY_ENGINE.getQty(entry.itemId, st) + '</span></h4>' +
          '<p>' + escapeHtml(entry.item.desc) + '</p>' +
          renderPriceHtml(entry) +
          '</div>' +
          '<div class="merchant-item-action">' +
          '<button type="button" class="btn btn-small ' + (!soldOut && !tooExpensive ? 'btn-primary' : 'btn-ghost') + '" data-buy-item="' + escapeHtml(entry.itemId) + '"' + (soldOut || tooExpensive ? ' disabled' : '') + '>' + escapeHtml(btnText) + '</button>' +
          '</div>' +
          '</div>';
      }).join('');

      var ingHtml = ingItems.map(function (entry) {
        var soldOut = entry.stock <= 0;
        var tooExpensive = st.kron < entry.price;
        var btnText = soldOut ? 'Tükendi' : ('Al · ' + entry.price + ' Kr');
        return '<div class="merchant-ing-card">' +
          '<div class="merchant-ing-top"><strong>' + escapeHtml(entry.item.glyph + ' ' + entry.item.name) + '</strong>' +
          '<span class="panel-meta">×' + APP.INVENTORY_ENGINE.getQty(entry.itemId, st) + ' (Stok ' + entry.stock + ')</span></div>' +
          (entry.item.usageHint ? '<p class="merchant-ing-hint">Kullanım: ' + escapeHtml(entry.item.usageHint) + '</p>' : '') +
          '<div class="merchant-ing-foot">' + renderPriceHtml(entry) +
          '<button type="button" class="btn btn-small ' + (!soldOut && !tooExpensive ? 'btn-secondary' : 'btn-ghost') + '" data-buy-item="' + escapeHtml(entry.itemId) + '"' + (soldOut || tooExpensive ? ' disabled' : '') + '>' + escapeHtml(btnText) + '</button>' +
          '</div></div>';
      }).join('');

      var bannerCls = pricing.kind === 'discount' ? 'is-discount' : (pricing.kind === 'markup' ? 'is-markup' : 'is-neutral');

      this.openModal(
        '<p class="modal-subtitle">Takas ve İkmal · Mevcut Kron: ' + st.kron + ' Kr</p>' +
        '<h3 class="modal-title">' + escapeHtml(merchant.name) + '</h3>' +
        '<div class="merchant-pricing-banner ' + bannerCls + '"><strong>' + escapeHtml(pricing.tag) + '</strong><span>' + escapeHtml(pricing.summary) + '</span></div>' +
        (merchant.greeting ? '<p class="merchant-greeting">“' + escapeHtml(merchant.greeting) + '”</p>' : '') +
        (readyHtml ? '<h5 class="merchant-group-title">Hazır İksirler ve Kılıç Yağları</h5><div class="merchant-list">' + readyHtml + '</div>' : '') +
        (ingHtml ? '<h5 class="merchant-group-title">Simya Bileşenleri (1+1 Tarifler İçin)</h5><div class="merchant-ing-grid">' + ingHtml + '</div>' : '') +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-secondary" id="merchant-close">Kapat</button>' +
        '</div>'
      );

      el('merchant-close').addEventListener('click', function () {
        self.closeModal();
      });

      document.querySelectorAll('[data-buy-item]').forEach(function (b) {
        b.addEventListener('click', function () {
          var itemId = b.getAttribute('data-buy-item');
          var r = APP.MERCHANT_ENGINE.buyItem(nodeId, itemId);
          if (r.ok) self.playSfx('coin');
          self.toast(r.msg, r.ok ? '' : 'warn');
          self.renderAll();
          self.openMerchantModal(nodeId);
        });
      });
    },

    renderCombatView: function (st) {
      var self = this;
      var c = st.combat;
      var world = APP.WORLD;
      var enemy = world.BESTIARY[c.enemyId];
      var intent = APP.COMBAT_ENGINE.getCurrentIntent(c);

      el('narrative-prose').classList.add('hidden');
      el('dialogue-stream').classList.add('hidden');
      el('story-controls').classList.add('hidden');
      el('combat-stage-overlay').classList.remove('hidden');
      el('combat-log').classList.remove('hidden');
      el('combat-controls').classList.remove('hidden');

      STAGE_RENDERER.renderMedia(el('combat-enemy-media'), enemy.imageBase, {
        variant: 'monster',
        kicker: enemy.category,
        title: enemy.name,
        flavor: enemy.lore
      });
      var enemyCard = document.querySelector('.combat-enemy-card');
      if (enemyCard) enemyCard.classList.toggle('is-enraged', !!c.enraged);

      el('combat-enemy-name').textContent = enemy.name;
      el('combat-enemy-cat').innerHTML = escapeHtml(enemy.category) + (c.enraged ? ' <span class="enrage-badge">🔥 ÖFKE</span>' : '');
      el('combat-enemy-hp-fill').style.width = Math.max(0, (c.enemyHp / c.enemyMaxHp) * 100) + '%';
      el('combat-enemy-hp-text').textContent = c.enemyHp + ' / ' + c.enemyMaxHp;

      var statuses = [];
      if (c.enraged) statuses.push('Öfke (+%20)');
      if (c.yrdenTurns > 0) statuses.push('Yrden(' + c.yrdenTurns + ')');
      if (c.burnTurns > 0) statuses.push('Yanma(' + c.burnTurns + ')');
      if (c.enemyGuard) statuses.push('Gard');
      if (c.mistCloak) statuses.push('Sis');
      if (c.enemyStunned) statuses.push('Sersem');
      el('combat-enemy-statuses').textContent = statuses.join(' · ');
      el('combat-enemy-intent').textContent = 'Öngörü: ' + (intent ? intent.telegraphed : '');

      el('combat-turn-label').textContent = 'Tur ' + c.turn;
      el('combat-vigor-label').textContent = 'Güç: ' + c.vigor + (c.quenActive ? (c.quenExplosive ? ' · Patlayan Quen' : ' · Quen') : '');
      el('combat-weapon-label').textContent = world.ITEMS[st.equippedWeapon].name;
      el('combat-oil-label').textContent = st.appliedOil ? world.ITEMS[st.appliedOil.id].name + ' (' + st.appliedOil.charges + ')' : 'Yağ: Yok';

      // Ayı Okulu Adrenalin Çubuğu
      var adr = Math.max(0, Math.min(100, c.adrenaline || 0));
      var adrReady = adr >= 100;
      var adrWrap = el('combat-adrenaline-wrap');
      if (adrWrap) adrWrap.classList.toggle('is-ready', adrReady);
      var adrFill = el('combat-adrenaline-fill');
      if (adrFill) adrFill.style.width = adr + '%';
      var adrText = el('combat-adrenaline-text');
      if (adrText) adrText.textContent = adrReady ? '100 · GÜÇLENDİRME HAZIR!' : (adr + '/100');

      // Adrenalin hazır vurgusu (Ağır Saldırı, Savunma, İşaretler)
      document.querySelectorAll('[data-combat-action]').forEach(function (btn) {
        var act = btn.getAttribute('data-combat-action');
        btn.classList.toggle('is-adrenaline-ready', adrReady && (act === 'heavy' || act === 'parry'));
      });

      el('combat-log').innerHTML = c.log.map(function (line) {
        return '<div class="combat-log-entry is-' + line.kind + '">' + escapeHtml(line.text) + '</div>';
      }).join('');
      var sc = el('narrative-scroll');
      sc.scrollTop = sc.scrollHeight;

      // Savaş iksirleri
      var potRow = el('combat-potions-row');
      potRow.innerHTML = '';
      ['potion_swallow', 'potion_thunderbolt', 'potion_cat', 'potion_white_honey'].forEach(function (pid) {
        var qty = APP.INVENTORY_ENGINE.getQty(pid, st);
        if (qty <= 0) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'potion-quick-btn';
        b.disabled = c.quickPotionUsedThisTurn;
        b.textContent = world.ITEMS[pid].name + ' (' + qty + ')';
        b.addEventListener('click', function () {
          var r = APP.COMBAT_ENGINE.drinkCombatPotion(pid);
          if (!r.ok) {
            self.toast(r.msg, 'warn');
          } else {
            self.playCombatFx(r.fxEvents, r.sfx);
            self.toast(r.msg);
          }
          self.renderAll();
        });
        potRow.appendChild(b);
      });

      // Yalnızca yan kontrat savaşlarında Geri Çekil butonunu göster
      var retreatRow = el('combat-retreat-row');
      if (retreatRow) {
        retreatRow.classList.toggle('hidden', !c.isSideContract);
      }

      // İşaret butonlarını güç ve adrenalin durumuna göre güncelle
      document.querySelectorAll('[data-combat-sign]').forEach(function (btn) {
        var sid = btn.getAttribute('data-combat-sign');
        var cost = APP.COMBAT_ENGINE.getEffectiveSignCost(sid, c, st);
        btn.disabled = c.vigor < cost;
        btn.classList.toggle('is-adrenaline-ready', adrReady && c.vigor >= cost);
        btn.title = world.SIGNS[sid].desc + ' (Güç: ' + cost + (adrReady ? ' · Adrenalin Güçlendirmeli' : '') + ')';
      });
    },

    renderCombatPrepModal: function (st) {
      var self = this;
      var world = APP.WORLD;
      var p = st.pendingCombat;
      var enemy = world.BESTIARY[p.enemyId];
      var knows = st.bestiary.indexOf(p.enemyId) !== -1;

      var oilsHtml = ['oil_necrophage', 'oil_specter', 'oil_relict', 'oil_hanged'].map(function (oid) {
        var qty = APP.INVENTORY_ENGINE.getQty(oid, st);
        var active = st.appliedOil && st.appliedOil.id === oid;
        var isWeak = enemy.weakOil === oid;
        var rec = APP.ALCHEMY_ENGINE.getRecipeForOutput(oid);
        var canCraft = qty <= 0 && rec && APP.ALCHEMY_ENGINE.canCraft(rec.id, st);
        var missingHint = '';
        if (qty <= 0 && !canCraft && rec) {
          missingHint = 'Eksik: ' + Object.keys(rec.ingredients).filter(function (iid) {
            return !APP.INVENTORY_ENGINE.hasItem(iid, rec.ingredients[iid], st);
          }).map(function (iid) { return world.ITEMS[iid].name; }).join(', ');
        }
        var label = (isWeak ? '★ ' : '') + world.ITEMS[oid].name +
          (active ? ' ✓' : (qty > 0 ? ' (' + qty + ')' : (canCraft ? ' · ⚗ Üret & Sür' : ' (0)')));
        return '<button type="button" class="btn btn-small ' +
          (active ? 'btn-primary' : (canCraft ? 'btn-secondary' : 'btn-ghost')) +
          (isWeak ? ' is-recommended' : '') +
          '" data-prep-oil="' + oid + '"' +
          (qty <= 0 && !canCraft ? ' disabled title="' + escapeHtml(missingHint) + '"' : '') + '>' +
          escapeHtml(label) + '</button>';
      }).join(' ');

      var potsHtml = ['potion_swallow', 'potion_thunderbolt', 'potion_cat', 'potion_white_honey'].map(function (pid) {
        var qty = APP.INVENTORY_ENGINE.getQty(pid, st);
        var rec = APP.ALCHEMY_ENGINE.getRecipeForOutput(pid);
        var canCraft = qty <= 0 && rec && APP.ALCHEMY_ENGINE.canCraft(rec.id, st);
        var it = world.ITEMS[pid];
        var toxTag = it.toxicity ? ' (+' + it.toxicity + ' Tok)' : '';
        var label = it.name + (qty > 0 ? ' (' + qty + ')' + toxTag : (canCraft ? ' · ⚗ Üret & İç' : ' (0)'));
        return '<button type="button" class="btn btn-small ' + (canCraft ? 'btn-secondary' : 'btn-ghost') +
          '" data-prep-pot="' + pid + '"' + (qty <= 0 && !canCraft ? ' disabled' : '') + '>' +
          escapeHtml(label) + '</button>';
      }).join(' ');

      var bearTox = APP.ALCHEMY_ENGINE.isBearToxicityBonusActive(st);
      var toxStatus = st.toxicity >= 75
        ? 'Kritik Toksisite (%75+): Her tur -6 Can!'
        : (bearTox ? 'Ayı Okulu Dayanıklılığı (%50–74): Kılıç hasarın +%15!' : 'Toksisite: ' + st.toxicity + '/100 (%50–74 arası +%15 kılıç hasarı sağlar)');

      var trackAdvHtml = (p.isSideContract && p.trackBonus && p.trackBonus.summaryText)
        ? '<div class="prep-track-banner' + (p.trackBonus.weakened ? ' is-weakened' : '') + '">' +
          '<strong>' + (p.trackBonus.weakened ? '✓ İz Sürme Avantajı: ' : '⚔ Yaklaşım: ') + '</strong>' +
          escapeHtml(p.trackBonus.summaryText) + '</div>'
        : '';

      this.openModal(
        '<p class="modal-subtitle">' + (p.isSideContract ? 'Yan Kontrat · ' : '') + 'Savaş Hazırlığı · Can: ' + st.hp + '/' + st.maxHp + ' · Toksisite: ' + st.toxicity + '/' + st.maxToxicity + '</p>' +
        '<h3 class="modal-title">' + escapeHtml(enemy.name) + ' (' + escapeHtml(enemy.category) + ')</h3>' +
        '<p>' + escapeHtml(p.introText) + '</p>' +
        trackAdvHtml +
        '<p class="panel-meta">' + (knows ? 'Bestiary: ' + escapeHtml(enemy.tactics) : 'Bestiary kaydı kapalı — yine de doğru kılıç ve yağı seçmeye çalış.') + '</p>' +
        '<div class="prep-quick-bar">' +
        '<span class="prep-tox-note' + (bearTox ? ' is-bear' : (st.toxicity >= 75 ? ' is-crit' : '')) + '">' + escapeHtml(toxStatus) + '</span>' +
        '<button type="button" class="btn btn-small btn-primary" id="btn-prep-auto">⚡ Tek Tıkla Önerilen Hazırlık</button>' +
        '</div>' +
        '<div class="prep-grid">' +
        '<div class="prep-section"><h5>Kılıç Seçimi</h5><div class="card-actions">' +
        '<button type="button" class="btn btn-small ' + (st.equippedWeapon === 'steel_sword' ? 'btn-primary' : 'btn-ghost') + (enemy.preferredSword === 'steel_sword' ? ' is-recommended' : '') + '" data-prep-weapon="steel_sword">' + (enemy.preferredSword === 'steel_sword' ? '★ ' : '') + 'Çelik Kılıç</button>' +
        '<button type="button" class="btn btn-small ' + (st.equippedWeapon === 'silver_sword' ? 'btn-primary' : 'btn-ghost') + (enemy.preferredSword === 'silver_sword' ? ' is-recommended' : '') + '" data-prep-weapon="silver_sword">' + (enemy.preferredSword === 'silver_sword' ? '★ ' : '') + 'Gümüş Kılıç</button>' +
        '</div></div>' +
        '<div class="prep-section"><h5>Kılıç Yağı (Eksikse Üret &amp; Sür)</h5><div class="card-actions">' + oilsHtml + '</div></div>' +
        '<div class="prep-section" style="grid-column: 1 / -1;"><h5>İksirler (Eksikse Üret &amp; İç)</h5><div class="card-actions">' + potsHtml + '</div></div>' +
        '</div>' +
        '<div class="modal-footer">' +
        (p.isSideContract ? '<button type="button" class="btn btn-ghost" id="btn-prep-postpone">Avı Ertele (Meydana Dön)</button>' : '') +
        '<button type="button" class="btn btn-primary" id="btn-start-battle">Çatışmaya Gir</button>' +
        '</div>'
      );

      var postponeBtn = el('btn-prep-postpone');
      if (postponeBtn && APP.CONTRACT_ENGINE) {
        postponeBtn.addEventListener('click', function () {
          self.closeModal();
          APP.CONTRACT_ENGINE.postponeContract(APP.GAME_STATE.get());
          self.toast("Av ertelendi; Vranica Meydanı'na döndün.");
          self.renderAll();
        });
      }

      el('btn-prep-auto').addEventListener('click', function () {
        var r = APP.ALCHEMY_ENGINE.autoPrepareForCombat(enemy.id, APP.GAME_STATE.get());
        self.playSfx('oil_apply');
        self.toast(r.msg, r.ok ? '' : 'warn');
        self.renderAll();
      });

      document.querySelectorAll('[data-prep-weapon]').forEach(function (b) {
        b.addEventListener('click', function () {
          var r = APP.INVENTORY_ENGINE.equipWeapon(b.getAttribute('data-prep-weapon'));
          self.playSfx('sword_draw');
          self.toast(r.msg);
          self.renderAll();
        });
      });
      document.querySelectorAll('[data-prep-oil]').forEach(function (b) {
        b.addEventListener('click', function () {
          var r = APP.ALCHEMY_ENGINE.craftAndApplyOil(b.getAttribute('data-prep-oil'), APP.GAME_STATE.get());
          if (r.ok) self.playSfx('oil_apply');
          self.toast(r.msg, r.ok ? '' : 'warn');
          self.renderAll();
        });
      });
      document.querySelectorAll('[data-prep-pot]').forEach(function (b) {
        b.addEventListener('click', function () {
          var r = APP.ALCHEMY_ENGINE.craftAndDrinkPotion(b.getAttribute('data-prep-pot'), APP.GAME_STATE.get(), false);
          if (r.ok) self.playSfx('potion');
          self.toast(r.msg, r.ok ? '' : 'warn');
          self.renderAll();
        });
      });
      el('btn-start-battle').addEventListener('click', function () {
        self.playSfx('sword_draw');
        self.closeModal();
        APP.COMBAT_ENGINE.beginBattle();
        self.renderAll();
      });
    },

    renderInterludeModal: function (st) {
      var self = this;
      var il = APP.STORY.INTERLUDES[st.activeInterlude];
      if (!il) return;
      var prose = il.paragraphs.map(function (t) { return '<p>' + escapeHtml(t) + '</p>'; }).join('');
      (il.conditionalParagraphs || []).forEach(function (cp) {
        if (APP.STORY_ENGINE.checkCondition(cp.cond, st).ok) {
          prose += '<p>' + escapeHtml(cp.text) + '</p>';
        }
      });
      var giftNote = st.flags && st.flags._interludeVillagerGift
        ? '<p class="stream-note">Köylü İtibarı Hediyesi: Eyer çantana +1 Kırlangıçotu ve +1 Cüce Alkolü bırakıldı.</p>'
        : '';
      var yrRoman = il.targetYear === 3 ? 'Yıl III' : (il.targetYear === 2 ? 'Yıl II' : 'Yıl I');
      var boardNote = APP.CONTRACT_ENGINE
        ? '<p class="stream-note">Vranica İlan Panosu yenilendi: ' + yrRoman + ' için 3 yeni yan kontrat asıldı.</p>'
        : '';
      this.openModal(
        '<p class="modal-subtitle">' + escapeHtml(il.subtitle) + '</p>' +
        '<h3 class="modal-title">' + escapeHtml(il.title) + '</h3>' +
        '<div class="modal-prose">' + prose + '<p class="stream-note">' + escapeHtml(il.meditationNote) + '</p>' + giftNote + boardNote + '</div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-primary" id="btn-interlude-next">Devam Et</button>' +
        '</div>',
        true
      );
      el('btn-interlude-next').addEventListener('click', function () {
        self.playSfx('parchment');
        self.closeModal();
        APP.STORY_ENGINE.continueFromInterlude();
        el('narrative-scroll').scrollTop = 0;
        self.renderAll();
      });
    },

    renderDeathModal: function () {
      var self = this;
      this.openModal(
        '<p class="modal-subtitle">Kül ve Gümüş · Ölüm</p>' +
        '<h3 class="modal-title">Varek Yola Devam Edemedi</h3>' +
        '<div class="modal-prose"><p>Gümüş kılıç çamura düştü; ayı madalyonunun titremesi yavaşça sustu. Vranica kendi sessizliğine geri gömülürken son güvenli kayıttan devam edebilirsin.</p></div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-ghost" id="btn-death-title">Ana Ekran</button>' +
        '<button type="button" class="btn btn-primary" id="btn-death-reload">Son Güvenli Kayıttan Devam Et</button>' +
        '</div>'
      );
      el('btn-death-title').addEventListener('click', function () {
        self.closeModal();
        self.renderTitleScreen();
      });
      el('btn-death-reload').addEventListener('click', function () {
        self.closeModal();
        APP.SAVE_SYSTEM.loadCheckpoint();
        self.toast('Son güvenli kayda dönüldü.');
        self.renderAll();
      });
    },

    renderEndingModal: function (st) {
      var self = this;
      var summary = APP.STORY_ENGINE.buildEndingSummary(st.activeEnding, st);
      if (!summary) return;
      var endParas = summary.paragraphs || summary.ending.paragraphs || [];
      var prose = endParas.map(function (t) { return '<p>' + escapeHtml(t) + '</p>'; }).join('');
      var epilogue = summary.summaryLines.map(function (l) { return '<li>' + escapeHtml(l) + '</li>'; }).join('');
      var codeBox =
        '<div class="ending-code-box">' +
        '<span class="ending-code-label">İki Arkadaş Karşılaştırma Kodu</span>' +
        '<div class="ending-code-row">' +
        '<code id="ending-compare-code" class="ending-code-val">' + escapeHtml(summary.compareCode) + '</code>' +
        '<button type="button" class="btn btn-small btn-secondary" id="btn-end-copy-code">Kodu Kopyala</button>' +
        '</div>' +
        '</div>';

      this.openModal(
        '<p class="modal-subtitle">' + escapeHtml(summary.ending.subtitle) + ' · İpucu: ' + summary.clueCount + '/' + summary.totalClues + '</p>' +
        '<h3 class="modal-title">' + escapeHtml(summary.ending.title) + '</h3>' +
        '<div class="modal-prose">' + prose + '<ul>' + epilogue + '</ul></div>' +
        codeBox +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-ghost" id="btn-end-title">Ana Ekran</button>' +
        '<button type="button" class="btn btn-secondary" id="btn-end-compare">Arkadaşınla Kıyasla</button>' +
        '<button type="button" class="btn btn-secondary" id="btn-end-export">JSON Dışa Aktar</button>' +
        '<button type="button" class="btn btn-primary" id="btn-end-restart">Yeni Oyun</button>' +
        '</div>',
        true
      );
      el('btn-end-copy-code').addEventListener('click', function () {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summary.compareCode);
          }
          self.toast('Karşılaştırma kodu kopyalandı!');
        } catch (e) {
          self.toast('Kodu elle seçip kopyalayabilirsin.', 'warn');
        }
      });
      el('btn-end-compare').addEventListener('click', function () {
        self.openCompareModal(summary.compareCode);
      });
      el('btn-end-title').addEventListener('click', function () {
        self.closeModal();
        self.renderTitleScreen();
      });
      el('btn-end-export').addEventListener('click', function () {
        self.openExportModal();
      });
      el('btn-end-restart').addEventListener('click', function () {
        self.closeModal();
        APP.SAVE_SYSTEM.clearAutosave();
        APP.GAME_STATE.reset();
        APP.STORY_ENGINE.enterNode(APP.WORLD.START_NODE);
        self.renderAll();
      });
    },

    renderDrawer: function () {
      var self = this;
      var st = APP.GAME_STATE.get();
      var world = APP.WORLD;
      var body = el('drawer-body');
      var node = APP.STORY_ENGINE.getNode(st.currentNode, st);
      var tab = this.activeDrawerTab;

      // İlgili sekme açılınca okunmamış noktayı temizle
      if (st.unread) {
        var clearedUnread = false;
        if (tab === 'clues' && st.unread.clues) { st.unread.clues = false; clearedUnread = true; }
        if (tab === 'characters' && st.unread.characters) { st.unread.characters = false; clearedUnread = true; }
        if (tab === 'bestiary' && st.unread.bestiary) { st.unread.bestiary = false; clearedUnread = true; }
        if (clearedUnread) {
          APP.SAVE_SYSTEM.saveAuto(st);
          this.updateUnreadBadges(st);
        }
      }

      document.querySelectorAll('.drawer-tab').forEach(function (t) {
        t.classList.toggle('is-active', t.getAttribute('data-tab') === tab);
      });

      if (tab === 'contract') {
        var reps = Object.keys(world.FACTIONS).map(function (fid) {
          var f = world.FACTIONS[fid];
          var val = st.reputation[fid] || 0;
          return '<div class="rep-bar-row"><span>' + escapeHtml(f.name) + '</span>' +
            '<div class="meter-track"><div class="meter-fill meter-tox" style="width:' + val + '%"></div></div>' +
            '<span class="vital-value">' + val + '</span></div>';
        }).join('');
        var passives = APP.STORY_ENGINE.getReputationPassives(st);
        var passivesHtml = passives.notes.length
          ? passives.notes.map(function (p) {
            return '<div class="passive-note is-' + p.kind + '"><strong>' + escapeHtml(p.title) + '</strong><p>' + escapeHtml(p.text) + '</p></div>';
          }).join('')
          : '<p class="panel-meta">Henüz etkin bir itibar eşiği yok (≥55/60 olumlu avantaj, ≤30/25 gerginlik etkisi açar).</p>';

        var upgBonuses = APP.GAME_STATE.getUpgradeBonuses(st);
        var activeWeaponTier = st.equippedWeapon === 'steel_sword' ? upgBonuses.steelTier : upgBonuses.silverTier;
        var activeTrophy = (st.equippedTrophy && world.TROPHIES && world.TROPHIES[st.equippedTrophy])
          ? world.TROPHIES[st.equippedTrophy]
          : null;

        body.innerHTML =
          '<div class="panel-card"><h4>Vranica Kontratı</h4>' +
          '<p class="panel-meta">Aktif Hedef</p><p>' + escapeHtml(node ? node.objective : '') + '</p>' +
          '<p class="panel-meta">Toplanan İpucu: ' + st.clues.length + ' / ' + Object.keys(world.CLUES).length + '</p></div>' +
          '<div class="panel-card"><h4>Grup İtibarları</h4>' + reps + '</div>' +
          '<div class="panel-card"><h4>İtibar ve Tavır Etkileri</h4>' + passivesHtml + '</div>' +
          '<div class="panel-card"><h4>Aktif Donanım</h4>' +
          '<p>Kılıç: <strong>' + escapeHtml(world.ITEMS[st.equippedWeapon].name) + '</strong> <span class="panel-meta">(Kademe ' + activeWeaponTier + '/2)</span></p>' +
          '<p>Zırh: <strong>Ayı Zırhı</strong> <span class="panel-meta">(Kademe ' + upgBonuses.armorTier + '/2' + (upgBonuses.armorMaxHpBonus ? ' · +' + upgBonuses.armorMaxHpBonus + ' Can, -%' + Math.round(upgBonuses.armorDmgReduction * 100) + ' Hasar' : '') + ')</span></p>' +
          '<p>Kupa: <strong>' + (activeTrophy ? escapeHtml(activeTrophy.glyph + ' ' + activeTrophy.name + ' (' + activeTrophy.bonusLabel + ')') : 'Yok') + '</strong></p>' +
          '<p>Sürülü Yağ: <strong>' + (st.appliedOil ? escapeHtml(world.ITEMS[st.appliedOil.id].name) + ' (' + st.appliedOil.charges + ' darbe)' : 'Yok') + '</strong></p>' +
          '</div>';
      } else if (tab === 'clues') {
        var counts = { all: st.clues.length, 'Yıl I': 0, 'Yıl II': 0, 'Yıl III': 0 };
        st.clues.forEach(function (cid) {
          var c = world.CLUES[cid];
          if (c && counts[c.category] !== undefined) counts[c.category] += 1;
        });
        var filters = [
          { key: 'all', label: 'Tümü (' + counts.all + ')' },
          { key: 'Yıl I', label: 'Yıl I (' + counts['Yıl I'] + ')' },
          { key: 'Yıl II', label: 'Yıl II (' + counts['Yıl II'] + ')' },
          { key: 'Yıl III', label: 'Yıl III (' + counts['Yıl III'] + ')' }
        ];
        var filterBarHtml = '<div class="clue-filter-bar">' + filters.map(function (f) {
          return '<button type="button" class="clue-filter-btn' + (self.clueYearFilter === f.key ? ' is-active' : '') + '" data-clue-filter="' + escapeHtml(f.key) + '">' + escapeHtml(f.label) + '</button>';
        }).join('') + '</div>';

        var filtered = st.clues.filter(function (cid) {
          var c = world.CLUES[cid];
          if (!c) return false;
          return self.clueYearFilter === 'all' || c.category === self.clueYearFilter;
        });

        var listHtml = !filtered.length
          ? '<div class="panel-card"><p>' + (st.clues.length ? 'Bu yıla ait kayıtlı ipucu henüz bulunmuyor.' : 'Henüz kayıtlı ipucu yok. Sahnelerdeki halkalı noktaları incele veya sorgu sorularını sor.') + '</p></div>'
          : filtered.map(function (cid) {
            var c = world.CLUES[cid];
            return '<div class="panel-card"><span class="panel-meta">' + escapeHtml(c.category) + '</span><h4>' + escapeHtml(c.title) + '</h4><p>' + escapeHtml(c.text) + '</p></div>';
          }).join('');

        body.innerHTML = filterBarHtml + listHtml;
        body.querySelectorAll('[data-clue-filter]').forEach(function (fb) {
          fb.addEventListener('click', function () {
            self.clueYearFilter = fb.getAttribute('data-clue-filter');
            self.renderDrawer();
          });
        });
      } else if (tab === 'characters') {
        var discovered = (st.discoveredNpcs || []).filter(function (nid) { return !!world.NPCS[nid]; });
        if (!discovered.length) {
          body.innerHTML = '<div class="panel-card"><p>Henüz tanışılmış bir karakter yok. Yolculuğunda karşılaştığın kişiler burada kayda geçer.</p></div>';
        } else {
          body.innerHTML = discovered.map(function (nid) {
            var n = world.NPCS[nid];
            var att = st.npcAttitudes[nid] || 50;
            var attInfo = APP.STORY_ENGINE.getNpcAttitudeNote(nid, st);
            var notes = (st.npcNotes && st.npcNotes[nid]) || [];
            var notesHtml = notes.length
              ? '<ul class="npc-notes-list">' + notes.map(function (ln) { return '<li>' + escapeHtml(ln) + '</li>'; }).join('') + '</ul>'
              : '';
            return '<div class="panel-card"><div class="npc-row">' +
              '<div class="npc-thumb" data-npc-portrait="' + nid + '"></div>' +
              '<div><h4>' + escapeHtml(n.name) + '</h4><p class="panel-meta">' + escapeHtml(n.role) + ' · Tavır: ' + att + ' (' + escapeHtml(attInfo.tier) + ')</p>' +
              '<p class="npc-att-note is-' + attInfo.kind + '">' + escapeHtml(attInfo.note) + '</p>' +
              '<p>' + escapeHtml(n.baseBio) + '</p>' + notesHtml + '</div>' +
              '</div></div>';
          }).join('');
          body.querySelectorAll('[data-npc-portrait]').forEach(function (box) {
            var n = world.NPCS[box.getAttribute('data-npc-portrait')];
            STAGE_RENDERER.renderMedia(box, n.portraitBase, { variant: 'portrait', crest: n.monogram, title: n.name });
          });
        }
      } else if (tab === 'bestiary') {
        body.innerHTML = Object.keys(world.BESTIARY).map(function (bid) {
          var b = world.BESTIARY[bid];
          var unlocked = st.bestiary.indexOf(bid) !== -1;
          return '<div class="panel-card">' +
            (unlocked ? '<div class="bestiary-card-media" data-bestiary-media="' + bid + '"></div>' : '') +
            '<span class="panel-meta">' + escapeHtml(b.category) + (unlocked ? '' : ' · Kilitli') + '</span>' +
            '<h4>' + escapeHtml(unlocked ? b.name : 'Bilinmeyen Kayıt') + '</h4>' +
            (unlocked
              ? '<p>' + escapeHtml(b.lore) + '</p><p><strong>Zayıflık:</strong> ' + escapeHtml(b.tactics) + '</p>'
              : '<p>Bu varlık hakkında yeterli bilgi toplanmadı.</p>') +
            '</div>';
        }).join('');
        body.querySelectorAll('[data-bestiary-media]').forEach(function (box) {
          var b = world.BESTIARY[box.getAttribute('data-bestiary-media')];
          STAGE_RENDERER.renderMedia(box, b.imageBase, { variant: 'monster', kicker: b.category, title: b.name, flavor: b.lore });
        });
      } else if (tab === 'chronicle') {
        if (!st.decisionLog.length) {
          body.innerHTML = '<div class="panel-card"><p>Henüz kayıtlı karar yok.</p></div>';
        } else {
          body.innerHTML = st.decisionLog.slice().reverse().map(function (d) {
            return '<div class="panel-card"><span class="panel-meta">Yıl ' + d.year + '</span><p>' + escapeHtml(d.text) + '</p></div>';
          }).join('');
        }
      } else if (tab === 'inventory') {
        var ownedIds = Object.keys(st.inventory).filter(function (id) { return st.inventory[id] > 0 && world.ITEMS[id]; });
        var questAndTools = ownedIds.filter(function (id) { return world.ITEMS[id].type === 'quest' || world.ITEMS[id].type === 'tool'; });
        var weapons = ownedIds.filter(function (id) { return world.ITEMS[id].type === 'weapon'; });
        var consumables = ownedIds.filter(function (id) { return world.ITEMS[id].type === 'potion' || world.ITEMS[id].type === 'oil'; });
        var ingredients = ownedIds.filter(function (id) { return world.ITEMS[id].type === 'ingredient'; });
        var upgradesDef = world.UPGRADES || {};

        function renderTierBadge(equipId) {
          var def = upgradesDef[equipId];
          if (!def) return '';
          var tier = APP.INVENTORY_ENGINE.getUpgradeTier(equipId, st);
          var maxT = def.tiers ? def.tiers.length : 2;
          var tierObj = tier > 0 && def.tiers ? def.tiers[tier - 1] : null;
          var label = tierObj
            ? ('Kademe ' + tier + '/' + maxT + ' · ' + tierObj.name)
            : ('Standart (0/' + maxT + ')');
          return '<span class="equip-tier-badge is-t' + tier + '">' + escapeHtml(label) + '</span>';
        }

        function renderEquipBonusLine(equipId) {
          var def = upgradesDef[equipId];
          var tier = APP.INVENTORY_ENGINE.getUpgradeTier(equipId, st);
          if (!def || tier <= 0 || !def.tiers || !def.tiers[tier - 1]) {
            return '<p class="equip-bonus-note is-base">Demirci Usta Branko\'da 2 kademeye kadar yükseltilebilir.</p>';
          }
          return '<p class="equip-bonus-note"><strong>Etkin Yükseltme:</strong> ' + escapeHtml(def.tiers[tier - 1].desc) + '</p>';
        }

        function renderStdCard(id) {
          var it = world.ITEMS[id];
          var actionBtn = '';
          var extraHead = '';
          var extraBody = '';
          if (it.type === 'weapon') {
            var eq = st.equippedWeapon === id;
            extraHead = ' ' + renderTierBadge(id);
            extraBody = renderEquipBonusLine(id);
            actionBtn = '<button type="button" class="btn btn-small ' + (eq ? 'btn-primary' : 'btn-ghost') + '" data-inv-equip="' + id + '">' + (eq ? 'Kuşanılı' : 'Çek') + '</button>';
          } else if (it.type === 'potion') {
            actionBtn = '<button type="button" class="btn btn-small btn-secondary" data-inv-drink="' + id + '">İç</button>';
          } else if (it.type === 'oil') {
            actionBtn = '<button type="button" class="btn btn-small btn-secondary" data-inv-oil="' + id + '">Kılıca Sür</button>';
          }
          return '<div class="panel-card"><h4>' + escapeHtml(it.glyph + ' ' + it.name) +
            (it.type !== 'weapon' ? ' <span class="panel-meta">×' + st.inventory[id] + '</span>' : '') +
            extraHead + '</h4><p>' + escapeHtml(it.desc) + '</p>' + extraBody +
            (actionBtn ? '<div class="card-actions">' + actionBtn + '</div>' : '') + '</div>';
        }

        // Ayı Zırhı kartı
        var armorDef = upgradesDef.bear_armor;
        var armorCardHtml = armorDef
          ? '<div class="panel-card equip-armor-card"><h4>🛡 ' + escapeHtml(armorDef.name) + ' ' + renderTierBadge('bear_armor') + '</h4>' +
            '<p>Ağır deri ve demir halkalı Ayı Okulu zırhı; uzun çatışmalarda darbeleri göğüslemek için dövüldü.</p>' +
            renderEquipBonusLine('bear_armor') + '</div>'
          : '';

        // Canavar Kupası (1 Slot) bölümü
        var ownedTrophies = Array.isArray(st.trophies)
          ? st.trophies.filter(function (tid) { return !!(world.TROPHIES && world.TROPHIES[tid]); })
          : [];
        var equippedTr = (st.equippedTrophy && world.TROPHIES && world.TROPHIES[st.equippedTrophy])
          ? world.TROPHIES[st.equippedTrophy]
          : null;

        var activeTrophySlotHtml = equippedTr
          ? '<div class="trophy-slot-banner is-filled">' +
            '<div class="trophy-slot-info">' +
            '<span class="trophy-slot-kicker">Eyer Kayışı · Aktif Kupa Slotu (1/1)</span>' +
            '<strong>' + escapeHtml(equippedTr.glyph + ' ' + equippedTr.name) + '</strong>' +
            '<span class="trophy-bonus-pill">' + escapeHtml(equippedTr.bonusLabel) + '</span>' +
            '</div>' +
            '<button type="button" class="btn btn-small btn-ghost" data-trophy-unequip="1">Çıkar</button>' +
            '</div>'
          : '<div class="trophy-slot-banner is-empty">' +
            '<span class="trophy-slot-kicker">Eyer Kayışı · Kupa Slotu (0/1)</span>' +
            '<p class="trophy-empty-line">Şu an takılı canavar kupası yok.</p>' +
            '</div>';

        var trophyListHtml = ownedTrophies.length
          ? ownedTrophies.map(function (tid) {
            var tr = world.TROPHIES[tid];
            var isEq = st.equippedTrophy === tid;
            return '<div class="panel-card trophy-card' + (isEq ? ' is-equipped' : '') + '">' +
              '<div class="trophy-card-head">' +
              '<h4>' + escapeHtml(tr.glyph + ' ' + tr.name) + '</h4>' +
              '<span class="trophy-bonus-pill">' + escapeHtml(tr.bonusLabel) + '</span>' +
              '</div>' +
              '<p>' + escapeHtml(tr.desc) + '</p>' +
              '<div class="card-actions">' +
              (isEq
                ? '<button type="button" class="btn btn-small btn-secondary" data-trophy-unequip="1">✓ Takılı (Çıkar)</button>'
                : '<button type="button" class="btn btn-small btn-primary" data-trophy-equip="' + escapeHtml(tid) + '">Kuşan</button>') +
              '</div></div>';
          }).join('')
          : '<div class="panel-card"><p class="panel-meta">Henüz sahip olunan canavar kupası yok. İlan Panosu avlarından kazanılan kupalar burada tek tıkla takılıp çıkarılabilir.</p></div>';

        var ingHtml = ingredients.length
          ? '<div class="inv-ing-grid">' + ingredients.map(function (id) {
            var it = world.ITEMS[id];
            return '<div class="inv-ing-chip">' +
              '<div class="inv-ing-head"><strong>' + escapeHtml(it.glyph + ' ' + it.name) + '</strong><span>×' + st.inventory[id] + '</span></div>' +
              (it.usageHint ? '<span class="inv-ing-hint">' + escapeHtml(it.usageHint) + '</span>' : '') +
              '</div>';
          }).join('') + '</div>'
          : '<div class="panel-card"><p>Simya kesesi boş.</p></div>';

        body.innerHTML =
          (questAndTools.length ? '<h5 class="drawer-section-title">Kanıt ve Görev Eşyaları</h5>' + questAndTools.map(renderStdCard).join('') : '') +
          '<h5 class="drawer-section-title">Silahlar ve Zırh</h5>' + weapons.map(renderStdCard).join('') + armorCardHtml +
          '<h5 class="drawer-section-title">Canavar Kupası (1 Slot)</h5>' + activeTrophySlotHtml + trophyListHtml +
          (consumables.length ? '<h5 class="drawer-section-title">Hazır İksirler ve Kılıç Yağları</h5>' + consumables.map(renderStdCard).join('') : '') +
          '<h5 class="drawer-section-title">Simya Kesesi (Bileşenler)</h5>' + ingHtml;

        body.querySelectorAll('[data-inv-equip]').forEach(function (b) {
          b.addEventListener('click', function () {
            self.playSfx('sword_draw');
            self.toast(APP.INVENTORY_ENGINE.equipWeapon(b.getAttribute('data-inv-equip')).msg);
            self.renderAll();
          });
        });
        body.querySelectorAll('[data-trophy-equip]').forEach(function (b) {
          b.addEventListener('click', function () {
            var r = APP.INVENTORY_ENGINE.equipTrophy(b.getAttribute('data-trophy-equip'));
            if (r.ok) self.playSfx('parchment');
            self.toast(r.msg, r.ok ? '' : 'warn');
            self.renderAll();
          });
        });
        body.querySelectorAll('[data-trophy-unequip]').forEach(function (b) {
          b.addEventListener('click', function () {
            var r = APP.INVENTORY_ENGINE.unequipTrophy();
            if (r.ok) self.playSfx('parchment');
            self.toast(r.msg, r.ok ? '' : 'warn');
            self.renderAll();
          });
        });
        body.querySelectorAll('[data-inv-drink]').forEach(function (b) {
          b.addEventListener('click', function () {
            var r = APP.ALCHEMY_ENGINE.drinkPotion(b.getAttribute('data-inv-drink'), st, st.phase === 'combat');
            if (r.ok) self.playSfx('potion');
            self.toast(r.msg, r.ok ? '' : 'warn');
            self.renderAll();
          });
        });
        body.querySelectorAll('[data-inv-oil]').forEach(function (b) {
          b.addEventListener('click', function () {
            var r = APP.INVENTORY_ENGINE.applyOil(b.getAttribute('data-inv-oil'));
            if (r.ok) self.playSfx('oil_apply');
            self.toast(r.msg, r.ok ? '' : 'warn');
            self.renderAll();
          });
        });
      } else if (tab === 'alchemy') {
        function renderRecipeCard(rec) {
          var out = world.ITEMS[rec.outputId];
          var owned = APP.INVENTORY_ENGINE.getQty(rec.outputId, st);
          var can = APP.ALCHEMY_ENGINE.canCraft(rec.id, st);
          var ingPills = Object.keys(rec.ingredients).map(function (iid) {
            var have = APP.INVENTORY_ENGINE.getQty(iid, st);
            var need = rec.ingredients[iid];
            var ok = have >= need;
            return '<span class="ing-pill ' + (ok ? 'is-ok' : 'is-missing') + '">' + (ok ? '✓ ' : '✕ ') + escapeHtml(world.ITEMS[iid].name) + ' ' + have + '/' + need + '</span>';
          }).join(' ');
          var quickBtn = out.type === 'oil'
            ? '<button type="button" class="btn btn-small ' + (can ? 'btn-secondary' : 'btn-ghost') + '" data-craft-use-oil="' + rec.outputId + '"' + (can ? '' : ' disabled') + '>Üret &amp; Sür</button>'
            : '<button type="button" class="btn btn-small ' + (can ? 'btn-secondary' : 'btn-ghost') + '" data-craft-use-pot="' + rec.outputId + '"' + (can ? '' : ' disabled') + '>Üret &amp; İç</button>';

          return '<div class="panel-card"><h4>' + escapeHtml(out.glyph + ' ' + out.name) + ' <span class="panel-meta">Çantada: ×' + owned + '</span></h4>' +
            '<p>' + escapeHtml(rec.note) + '</p>' +
            '<div class="ing-pill-row">' + ingPills + '</div>' +
            '<div class="card-actions">' +
            '<button type="button" class="btn btn-small ' + (can ? 'btn-primary' : 'btn-ghost') + '" data-craft="' + rec.id + '"' + (can ? '' : ' disabled') + '>Hazırla</button>' +
            quickBtn +
            '</div></div>';
        }

        var potRecs = world.RECIPES.filter(function (r) { return world.ITEMS[r.outputId].type === 'potion'; });
        var oilRecs = world.RECIPES.filter(function (r) { return world.ITEMS[r.outputId].type === 'oil'; });
        var spiritQty = APP.INVENTORY_ENGINE.getQty('dwarven_spirit', st);
        var alcoQty = APP.INVENTORY_ENGINE.getQty('alcohest', st);
        var hasAlcohol = spiritQty > 0 || alcoQty > 0;
        var bearTox = APP.ALCHEMY_ENGINE.isBearToxicityBonusActive(st);

        body.innerHTML =
          '<div class="panel-card"><h4>Meditasyon ve Toksisite</h4>' +
          '<p>Mevcut Toksisite: <strong>' + st.toxicity + '/' + st.maxToxicity + '</strong>' +
          (bearTox ? ' · <span class="tox-bear-inline">Ayı Okulu Bonusu (+%15 Kılıç Hasarı) Etkin!</span>' : ' · %50–74 arası +%15 kılıç hasarı verir, %75+ can yakar.') + '</p>' +
          '<p class="panel-meta">Meditasyon Maliyeti: 1 Cüce Alkolü (×' + spiritQty + ') veya 1 Alkohest (×' + alcoQty + ')</p>' +
          '<div class="card-actions"><button type="button" class="btn btn-small ' + (hasAlcohol && st.phase !== 'combat' ? 'btn-secondary' : 'btn-ghost') + '" id="btn-meditate"' + (st.phase === 'combat' ? ' disabled' : '') + '>Meditasyon Yap (1 Alkol)</button></div>' +
          '</div>' +
          '<h5 class="drawer-section-title">İksirler (1+1 Tarif)</h5>' + potRecs.map(renderRecipeCard).join('') +
          '<h5 class="drawer-section-title">Kılıç Yağları (1+1 Tarif)</h5>' + oilRecs.map(renderRecipeCard).join('');

        el('btn-meditate').addEventListener('click', function () {
          var r = APP.ALCHEMY_ENGINE.meditate();
          if (r.ok) self.playSfx('potion');
          self.toast(r.msg, r.ok ? '' : 'warn');
          self.renderAll();
        });
        body.querySelectorAll('[data-craft]').forEach(function (b) {
          b.addEventListener('click', function () {
            var r = APP.ALCHEMY_ENGINE.craft(b.getAttribute('data-craft'));
            if (r.ok) self.playSfx('craft');
            self.toast(r.msg, r.ok ? '' : 'warn');
            self.renderAll();
          });
        });
        body.querySelectorAll('[data-craft-use-oil]').forEach(function (b) {
          b.addEventListener('click', function () {
            var r = APP.ALCHEMY_ENGINE.craftAndApplyOil(b.getAttribute('data-craft-use-oil'), st);
            if (r.ok) self.playSfx('oil_apply');
            self.toast(r.msg, r.ok ? '' : 'warn');
            self.renderAll();
          });
        });
        body.querySelectorAll('[data-craft-use-pot]').forEach(function (b) {
          b.addEventListener('click', function () {
            var r = APP.ALCHEMY_ENGINE.craftAndDrinkPotion(b.getAttribute('data-craft-use-pot'), st, st.phase === 'combat');
            if (r.ok) self.playSfx('potion');
            self.toast(r.msg, r.ok ? '' : 'warn');
            self.renderAll();
          });
        });
      } else if (tab === 'settings') {
        var muted = APP.AUDIO_ENGINE ? APP.AUDIO_ENGINE.isMuted() : !!st.settings.audioMuted;
        var volPct = Math.round((APP.AUDIO_ENGINE ? APP.AUDIO_ENGINE.getVolume() : (st.settings.audioVolume || 0.75)) * 100);
        var musicPct = Math.round((APP.AUDIO_ENGINE ? APP.AUDIO_ENGINE.getChannelVolume('music') : 0.58) * 100);
        var ambPct = Math.round((APP.AUDIO_ENGINE ? APP.AUDIO_ENGINE.getChannelVolume('ambient') : 0.48) * 100);
        var sfxPct = Math.round((APP.AUDIO_ENGINE ? APP.AUDIO_ENGINE.getChannelVolume('sfx') : 0.85) * 100);
        var curFont = st.settings.fontSize === 'large' ? 'large' : 'normal';

        body.innerHTML =
          '<div class="panel-card"><h4>Ses, Müzik ve Atmosfer</h4>' +
          '<div class="audio-setting-row">' +
          '<button type="button" class="btn btn-small ' + (muted ? 'btn-ghost' : 'btn-secondary') + '" id="btn-set-mute">' + (muted ? '🔇 Ses Kapalı (Aç)' : '🔊 Ses Açık (Kapat)') + '</button>' +
          '<label class="vol-slider-wrap" for="set-audio-volume"><span>Genel: <strong id="set-audio-vol-val">%' + volPct + '</strong></span>' +
          '<input type="range" id="set-audio-volume" min="0" max="100" step="1" value="' + volPct + '" /></label>' +
          '</div>' +
          '<div class="audio-mixer-grid">' +
          '<label class="vol-slider-wrap" for="set-music-volume"><span>Müzik: <strong id="set-music-vol-val">%' + musicPct + '</strong></span>' +
          '<input type="range" id="set-music-volume" min="0" max="100" step="1" value="' + musicPct + '" /></label>' +
          '<label class="vol-slider-wrap" for="set-ambient-volume"><span>Ortam: <strong id="set-ambient-vol-val">%' + ambPct + '</strong></span>' +
          '<input type="range" id="set-ambient-volume" min="0" max="100" step="1" value="' + ambPct + '" /></label>' +
          '<label class="vol-slider-wrap" for="set-sfx-volume"><span>Efektler: <strong id="set-sfx-vol-val">%' + sfxPct + '</strong></span>' +
          '<input type="range" id="set-sfx-volume" min="0" max="100" step="1" value="' + sfxPct + '" /></label>' +
          '</div></div>' +
          '<div class="panel-card"><h4>Görünüm ve Okunabilirlik</h4>' +
          '<div class="card-actions">' +
          '<button type="button" class="btn btn-small ' + (curFont === 'normal' ? 'btn-primary' : 'btn-ghost') + '" id="btn-font-normal">Yazı Boyutu: Normal</button>' +
          '<button type="button" class="btn btn-small ' + (curFont === 'large' ? 'btn-primary' : 'btn-ghost') + '" id="btn-font-large">Yazı Boyutu: Büyük</button>' +
          '<button type="button" class="btn btn-small btn-secondary" id="btn-toggle-motion">' + (st.settings.reducedMotion ? 'Atmosfer Hareketi: Kapalı' : 'Atmosfer Hareketi: Açık') + '</button>' +
          '</div></div>' +
          '<div class="card-actions" style="margin: 0 0 0.75rem;">' +
          '<button type="button" class="btn btn-small btn-ghost" id="btn-reset-settings">Varsayılan Ayarlara Sıfırla</button>' +
          '</div>' +
          (function () {
            if (!APP.CLOUD_SYNC) return '';
            var si = APP.CLOUD_SYNC.getStatusInfo();
            return '<div class="panel-card"><h4>☁ Bulut Kayıt (Android ↔ PC)</h4>' +
              '<div class="sync-status-row"><span>Durum</span><span id="settings-sync-status" class="sync-status-pill is-' + si.tone + '">' + escapeHtml(si.label) + '</span></div>' +
              '<p class="panel-meta">' + (si.enabled ? ('Kod: <strong>' + escapeHtml(si.code) + '</strong> · Son: <span id="settings-sync-last">' + escapeHtml(si.lastSyncedText) + '</span>') : 'PC ve Android arasında otomatik eşleme için bir kod bağla.') + '</p>' +
              '<div class="card-actions">' +
              (si.enabled ? '<button type="button" class="btn btn-small btn-secondary" id="btn-set-sync-now">Şimdi Eşle</button>' : '') +
              '<button type="button" class="btn btn-small ' + (si.enabled ? 'btn-ghost' : 'btn-primary') + '" id="btn-set-sync-open">Bulut Ayarları</button>' +
              '</div></div>';
          })() +
          '<div class="panel-card"><h4>Kayıt Slotları (Otomatik + 3 Manuel Slot)</h4>' +
          this.renderSlotsHtml(true) +
          '</div>' +
          '<div class="panel-card"><h4>Yedekleme, Kıyaslama ve Yeni Oyun</h4>' +
          '<p class="panel-meta">Kayıt Sürümü: v' + APP.SAVE_SYSTEM.SAVE_VERSION + '</p>' +
          '<div class="card-actions">' +
          '<button type="button" class="btn btn-small btn-secondary" id="btn-set-compare">Arkadaşla Kıyasla</button>' +
          '<button type="button" class="btn btn-small btn-secondary" id="btn-set-export">JSON Dışa Aktar</button>' +
          '<button type="button" class="btn btn-small btn-secondary" id="btn-set-import">JSON İçe Aktar</button>' +
          '<button type="button" class="btn btn-small btn-ghost" id="btn-set-checkpoint">Son Güvenli Kayda Dön</button>' +
          '<button type="button" class="btn btn-small btn-primary" id="btn-set-restart">Yeni Oyun</button>' +
          '</div></div>';

        this.bindSlotActions(body, true, function () {
          self.renderDrawer();
        });

        var btnSetSyncOpen = el('btn-set-sync-open');
        if (btnSetSyncOpen) {
          btnSetSyncOpen.addEventListener('click', function () {
            self.openCloudSyncModal();
          });
        }
        var btnSetSyncNow = el('btn-set-sync-now');
        if (btnSetSyncNow && APP.CLOUD_SYNC) {
          btnSetSyncNow.addEventListener('click', function () {
            btnSetSyncNow.disabled = true;
            APP.CLOUD_SYNC.syncNow({ silent: false }).then(function () {
              btnSetSyncNow.disabled = false;
              self.updateSyncStatusUi();
            });
          });
        }

        el('btn-set-mute').addEventListener('click', function () {
          if (!APP.AUDIO_ENGINE) return;
          var m = APP.AUDIO_ENGINE.toggleMute();
          st.settings.audioMuted = m;
          APP.SAVE_SYSTEM.saveAuto(st);
          self.syncAudioUi();
          self.renderDrawer();
        });
        el('set-audio-volume').addEventListener('input', function (ev) {
          var v = Number(ev.target.value);
          var lbl = el('set-audio-vol-val');
          if (lbl) lbl.textContent = '%' + v;
          if (APP.AUDIO_ENGINE) {
            APP.AUDIO_ENGINE.setVolume(v / 100);
            st.settings.audioVolume = v / 100;
            st.settings.audioMuted = APP.AUDIO_ENGINE.isMuted();
            self.syncAudioUi();
          }
        });
        el('set-audio-volume').addEventListener('change', function () {
          APP.SAVE_SYSTEM.saveAuto(st);
        });
        [
          { id: 'set-music-volume', lbl: 'set-music-vol-val', ch: 'music', key: 'musicVolume' },
          { id: 'set-ambient-volume', lbl: 'set-ambient-vol-val', ch: 'ambient', key: 'ambientVolume' },
          { id: 'set-sfx-volume', lbl: 'set-sfx-vol-val', ch: 'sfx', key: 'sfxVolume' }
        ].forEach(function (cfg) {
          var inp = el(cfg.id);
          if (!inp) return;
          inp.addEventListener('input', function (ev) {
            var v = Number(ev.target.value);
            var lbl = el(cfg.lbl);
            if (lbl) lbl.textContent = '%' + v;
            if (APP.AUDIO_ENGINE) {
              APP.AUDIO_ENGINE.setChannelVolume(cfg.ch, v / 100);
              st.settings[cfg.key] = v / 100;
              st.settings.audioMuted = APP.AUDIO_ENGINE.isMuted();
              self.syncAudioUi();
            }
          });
          inp.addEventListener('change', function () {
            if (cfg.ch === 'sfx') self.playSfx('coin');
            APP.SAVE_SYSTEM.saveAuto(st);
          });
        });
        el('btn-font-normal').addEventListener('click', function () {
          st.settings.fontSize = 'normal';
          self.applyFontSize('normal');
          APP.SAVE_SYSTEM.saveAuto(st);
          self.renderDrawer();
        });
        el('btn-font-large').addEventListener('click', function () {
          st.settings.fontSize = 'large';
          self.applyFontSize('large');
          APP.SAVE_SYSTEM.saveAuto(st);
          self.renderDrawer();
        });
        el('btn-toggle-motion').addEventListener('click', function () {
          st.settings.reducedMotion = !st.settings.reducedMotion;
          APP.SAVE_SYSTEM.saveAuto(st);
          self.renderAll();
        });
        el('btn-reset-settings').addEventListener('click', function () {
          var defs = APP.AUDIO_ENGINE && typeof APP.AUDIO_ENGINE.resetPrefs === 'function'
            ? APP.AUDIO_ENGINE.resetPrefs()
            : { muted: false, volume: 0.75, musicVolume: 0.58, ambientVolume: 0.48, sfxVolume: 0.85, fontSize: 'normal' };
          st.settings.audioMuted = defs.muted;
          st.settings.audioVolume = defs.volume;
          st.settings.musicVolume = defs.musicVolume;
          st.settings.ambientVolume = defs.ambientVolume;
          st.settings.sfxVolume = defs.sfxVolume;
          st.settings.fontSize = defs.fontSize;
          st.settings.reducedMotion = false;
          APP.SAVE_SYSTEM.saveAuto(st);
          self.toast('Ayarlar varsayılan değerlere sıfırlandı.');
          self.renderAll();
        });
        el('btn-set-compare').addEventListener('click', function () {
          self.openCompareModal(null);
        });
        el('btn-set-export').addEventListener('click', function () { self.openExportModal(); });
        el('btn-set-import').addEventListener('click', function () {
          self.openImportModal(function () {
            self.closeDrawer();
            self.renderAll();
          });
        });
        el('btn-set-checkpoint').addEventListener('click', function () {
          self.showConfirm('Güvenli Kayda Dön', 'Son güvenli düğüme dönmek istiyor musun?', 'Dön', function () {
            APP.SAVE_SYSTEM.loadCheckpoint();
            self.closeDrawer();
            self.toast('Son güvenli kayda dönüldü.');
            self.renderAll();
          });
        });
        el('btn-set-restart').addEventListener('click', function () {
          self.showConfirm('Yeni Oyun', 'Mevcut otomatik kayıt sıfırlanacak (3 manuel kayıt slotun korunur) ve Vranica meydanından yeniden başlayacaksın.', 'Başlat', function () {
            APP.SAVE_SYSTEM.clearAutosave();
            APP.GAME_STATE.reset();
            APP.STORY_ENGINE.enterNode(APP.WORLD.START_NODE);
            self.closeDrawer();
            self.closeHotspotCard();
            self.renderAll();
          });
        });
      }
    }
  };

  APP.STAGE_RENDERER = STAGE_RENDERER;
  APP.UI_CONTROLLER = UI_CONTROLLER;

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      UI_CONTROLLER.init();
    });
  }
})();
