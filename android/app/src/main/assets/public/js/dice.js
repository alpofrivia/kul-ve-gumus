window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var APP = window.WITCHER_APP;
  var EXTS = ['.webp', '.png', '.jpg'];

  // =========================================================================
  // 1. DROP-IN GÖRSEL KEŞİF ÖNBELLEĞİ
  // =========================================================================
  var ASSET_CACHE = {
    probed: false,
    faces: {},
    trayBg: null,
    portrait: 'assets/portraits/npc_stach.webp'
  };

  function probeOptionalAsset(basePath, onFound) {
    if (typeof Image === 'undefined') return;
    var tryIdx = function (idx) {
      if (idx >= EXTS.length) return;
      var src = basePath + EXTS[idx];
      var img = new Image();
      img.onload = function () {
        if (typeof onFound === 'function') onFound(src);
      };
      img.onerror = function () {
        tryIdx(idx + 1);
      };
      img.src = src;
    };
    tryIdx(0);
  }

  function probeAllOptionalDiceAssets(onAnyFound) {
    if (ASSET_CACHE.probed) return;
    ASSET_CACHE.probed = true;
    for (var v = 1; v <= 6; v++) {
      (function (faceVal) {
        probeOptionalAsset('assets/dice/face_' + faceVal, function (src) {
          ASSET_CACHE.faces[faceVal] = src;
          if (typeof onAnyFound === 'function') onAnyFound();
        });
      })(v);
    }
    probeOptionalAsset('assets/dice/tray_bg', function (src) {
      ASSET_CACHE.trayBg = src;
      if (typeof onAnyFound === 'function') onAnyFound();
    });
  }

  // =========================================================================
  // 2. ZAR TİPLERİ (İleride özel / ağırlıklı zarlara açık mimari)
  // =========================================================================
  var DIE_TYPES = {
    bone: {
      id: 'bone',
      name: 'Kemik Zar',
      weights: [1, 1, 1, 1, 1, 1]
    }
  };

  function rollWeightedFace(dieTypeId) {
    var def = DIE_TYPES[dieTypeId] || DIE_TYPES.bone;
    var w = def.weights || [1, 1, 1, 1, 1, 1];
    var total = 0;
    var i;
    for (i = 0; i < 6; i++) total += w[i];
    var r = Math.random() * total;
    var acc = 0;
    for (i = 0; i < 6; i++) {
      acc += w[i];
      if (r <= acc) return i + 1;
    }
    return 6;
  }

  // =========================================================================
  // 3. FARKLE PUANLAMA MOTORU (KCD2 Kuralları)
  // =========================================================================
  function scoreSetsOnly(counts) {
    var score = 0;
    var parts = [];
    var usedCount = 0;
    var face;
    for (face = 1; face <= 6; face++) {
      var c = counts[face] || 0;
      if (c >= 3) {
        var base = face === 1 ? 1000 : face * 100;
        var mult = Math.pow(2, c - 3);
        var pts = base * mult;
        score += pts;
        usedCount += c;
        var label = c === 3 ? 'Üçlü ' + face : (c === 4 ? 'Dörtlü ' + face : (c === 5 ? 'Beşli ' + face : 'Altılı ' + face));
        parts.push(label + ' (+' + pts + ')');
      } else if (c > 0 && (face === 1 || face === 5)) {
        var unit = face === 1 ? 100 : 50;
        var sPts = c * unit;
        score += sPts;
        usedCount += c;
        parts.push((c > 1 ? c + '×' : '') + face + ' (+' + sPts + ')');
      }
    }
    return { score: score, parts: parts, usedCount: usedCount };
  }

  function evaluateSelection(values) {
    if (!values || !values.length) {
      return { valid: false, score: 0, parts: [], allUsed: false };
    }
    var n = values.length;
    var counts = [0, 0, 0, 0, 0, 0, 0];
    var i;
    for (i = 0; i < n; i++) {
      var v = values[i];
      if (v >= 1 && v <= 6) counts[v]++;
    }

    var candidates = [];

    // 1) Normal set + 1/5 kombinasyonu
    var baseRes = scoreSetsOnly(counts);
    if (baseRes.usedCount === n && baseRes.score > 0) {
      candidates.push({ score: baseRes.score, parts: baseRes.parts });
    }

    // 2) Büyük Kent (1-2-3-4-5-6 = 1500)
    if (n === 6 && counts[1] === 1 && counts[2] === 1 && counts[3] === 1 &&
        counts[4] === 1 && counts[5] === 1 && counts[6] === 1) {
      candidates.push({ score: 1500, parts: ['Kent 1–6 (+1500)'] });
    }

    // 3) Üç Çift (ör. 2-2-4-4-6-6 veya 2-2-2-2-3-3 = 750)
    if (n === 6) {
      var pairSlots = 0;
      var allEven = true;
      for (i = 1; i <= 6; i++) {
        if (counts[i] % 2 !== 0) { allEven = false; break; }
        pairSlots += counts[i] / 2;
      }
      if (allEven && pairSlots === 3) {
        candidates.push({ score: 750, parts: ['Üç Çift (+750)'] });
      }
    }

    // 4) Küçük Kent 1-2-3-4-5 (+500)
    if (n >= 5 && counts[1] >= 1 && counts[2] >= 1 && counts[3] >= 1 && counts[4] >= 1 && counts[5] >= 1) {
      var remA = counts.slice();
      remA[1]--; remA[2]--; remA[3]--; remA[4]--; remA[5]--;
      var remARes = scoreSetsOnly(remA);
      if (5 + remARes.usedCount === n) {
        candidates.push({
          score: 500 + remARes.score,
          parts: ['Kent 1–5 (+500)'].concat(remARes.parts)
        });
      }
    }

    // 5) Yarım Kent 2-3-4-5-6 (+750)
    if (n >= 5 && counts[2] >= 1 && counts[3] >= 1 && counts[4] >= 1 && counts[5] >= 1 && counts[6] >= 1) {
      var remB = counts.slice();
      remB[2]--; remB[3]--; remB[4]--; remB[5]--; remB[6]--;
      var remBRes = scoreSetsOnly(remB);
      if (5 + remBRes.usedCount === n) {
        candidates.push({
          score: 750 + remBRes.score,
          parts: ['Kent 2–6 (+750)'].concat(remBRes.parts)
        });
      }
    }

    if (!candidates.length) {
      return { valid: false, score: 0, parts: [], allUsed: false };
    }

    candidates.sort(function (a, b) { return b.score - a.score; });
    return {
      valid: true,
      score: candidates[0].score,
      parts: candidates[0].parts,
      allUsed: true
    };
  }

  function getScorableIndices(values) {
    var n = values.length;
    var scorable = {};
    var i;
    var counts = [0, 0, 0, 0, 0, 0, 0];
    for (i = 0; i < n; i++) counts[values[i]]++;

    if (n === 6) {
      if (counts[1] === 1 && counts[2] === 1 && counts[3] === 1 &&
          counts[4] === 1 && counts[5] === 1 && counts[6] === 1) {
        for (i = 0; i < n; i++) scorable[i] = true;
        return scorable;
      }
      var pairSlots = 0;
      var allEven = true;
      for (i = 1; i <= 6; i++) {
        if (counts[i] % 2 !== 0) { allEven = false; break; }
        pairSlots += counts[i] / 2;
      }
      if (allEven && pairSlots === 3) {
        for (i = 0; i < n; i++) scorable[i] = true;
        return scorable;
      }
    }

    var hasLowStraight = counts[1] >= 1 && counts[2] >= 1 && counts[3] >= 1 && counts[4] >= 1 && counts[5] >= 1;
    var hasHighStraight = counts[2] >= 1 && counts[3] >= 1 && counts[4] >= 1 && counts[5] >= 1 && counts[6] >= 1;

    for (i = 0; i < n; i++) {
      var v = values[i];
      if (v === 1 || v === 5 || counts[v] >= 3) {
        scorable[i] = true;
      } else if (hasLowStraight && v >= 1 && v <= 5) {
        scorable[i] = true;
      } else if (hasHighStraight && v >= 2 && v <= 6) {
        scorable[i] = true;
      }
    }
    return scorable;
  }

  function hasAnyScoringCombo(values) {
    var map = getScorableIndices(values);
    return Object.keys(map).length > 0;
  }

  function findBestScoringSubset(values) {
    var n = values.length;
    var best = null;
    var maxMask = (1 << n) - 1;
    for (var mask = 1; mask <= maxMask; mask++) {
      var subVals = [];
      var idxs = [];
      for (var bit = 0; bit < n; bit++) {
        if (mask & (1 << bit)) {
          subVals.push(values[bit]);
          idxs.push(bit);
        }
      }
      var res = evaluateSelection(subVals);
      if (!res.valid) continue;
      if (!best ||
          res.score > best.score ||
          (res.score === best.score && idxs.length === n && best.indices.length < n) ||
          (res.score === best.score && idxs.length < best.indices.length && best.indices.length !== n)) {
        best = { indices: idxs, score: res.score, parts: res.parts };
      }
    }
    return best;
  }

  function chooseAiPick(values, aiTotal, playerTotal, turnScore, targetScore) {
    var bestAll = findBestScoringSubset(values);
    if (!bestAll) return null;

    var n = values.length;
    if (bestAll.indices.length === n) {
      return { indices: bestAll.indices, score: bestAll.score, parts: bestAll.parts, willHotDice: true };
    }
    if (aiTotal + turnScore + bestAll.score >= targetScore) {
      return { indices: bestAll.indices, score: bestAll.score, parts: bestAll.parts, willHotDice: false };
    }
    if (bestAll.score >= 250 || n <= 3) {
      return { indices: bestAll.indices, score: bestAll.score, parts: bestAll.parts, willHotDice: false };
    }
    if (bestAll.indices.length >= 2 && n >= 4) {
      for (var i = 0; i < n; i++) {
        if (values[i] === 1) {
          return { indices: [i], score: 100, parts: ['1 (+100)'], willHotDice: false };
        }
      }
    }
    return { indices: bestAll.indices, score: bestAll.score, parts: bestAll.parts, willHotDice: false };
  }

  function shouldAiBank(projectedTurnScore, remainingDiceCount, aiTotal, playerTotal, targetScore) {
    if (aiTotal + projectedTurnScore >= targetScore) return true;
    if (remainingDiceCount === 0) return false;
    if (remainingDiceCount >= 5) return projectedTurnScore >= 900;
    if (remainingDiceCount === 4) return projectedTurnScore >= 650;
    if (remainingDiceCount === 3) {
      return projectedTurnScore >= (playerTotal > aiTotal + 400 ? 550 : 400);
    }
    if (remainingDiceCount === 2) {
      return projectedTurnScore >= (playerTotal > aiTotal + 500 ? 350 : 250);
    }
    return projectedTurnScore >= 150;
  }

  // =========================================================================
  // 4. 3D KÜP YÖNELİMİ, DOĞAL DAĞINIK YERLEŞİM VE KEMİK SVG ÜRETİCİ
  // =========================================================================
  var FACE_ROTATIONS = {
    1: { rx: 0,   ry: 0 },
    2: { rx: -90, ry: 0 },
    3: { rx: 0,   ry: -90 },
    4: { rx: 0,   ry: 90 },
    5: { rx: 90,  ry: 0 },
    6: { rx: 0,   ry: 180 }
  };

  var PIP_LAYOUTS = {
    1: [[50, 50]],
    2: [[28, 28], [72, 72]],
    3: [[27, 27], [50, 50], [73, 73]],
    4: [[28, 28], [72, 28], [28, 72], [72, 72]],
    5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]],
    6: [[28, 24], [72, 24], [28, 50], [72, 50], [28, 76], [72, 76]]
  };

  var BONE_WEATHER_PATHS = {
    1: 'M14 22 Q24 27 29 18 M76 82 Q82 74 88 77',
    2: 'M78 16 Q72 26 83 34 M18 76 Q28 70 23 86',
    3: 'M16 64 Q26 60 32 70 M66 15 Q74 22 84 18',
    4: 'M46 14 Q51 24 44 31 M52 86 Q56 76 62 82',
    5: 'M15 48 Q24 52 20 60 M84 44 Q76 50 82 58',
    6: 'M48 16 Q52 34 49 46 M50 84 Q47 72 53 64'
  };

  var _svgUid = 0;

  function buildFaceInnerHtml(value) {
    if (ASSET_CACHE.faces[value]) {
      return '<img class="dice-face-img" src="' + ASSET_CACHE.faces[value] + '" alt="Zar ' + value + '" draggable="false" />';
    }
    var uid = 'dg' + (++_svgUid);
    var boneId = uid + '_b';
    var inkId = uid + '_i';
    var aceId = uid + '_a';
    var pips = PIP_LAYOUTS[value] || PIP_LAYOUTS[1];
    var isAce = value === 1;
    var pipsSvg = pips.map(function (pt) {
      var r = isAce ? 12.2 : 8.6;
      var fill = isAce ? 'url(#' + aceId + ')' : 'url(#' + inkId + ')';
      var ring = isAce
        ? '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="16.2" fill="none" stroke="rgba(122,35,35,0.42)" stroke-width="1.3" stroke-dasharray="3 2.5"/>'
        : '';
      return ring +
        '<circle cx="' + (pt[0] + 0.9) + '" cy="' + (pt[1] + 1.1) + '" r="' + (r + 0.7) + '" fill="rgba(255,248,230,0.52)"/>' +
        '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + r + '" fill="' + fill + '" stroke="rgba(20,14,10,0.65)" stroke-width="1.1"/>' +
        '<circle cx="' + (pt[0] - r * 0.28) + '" cy="' + (pt[1] - r * 0.28) + '" r="' + (r * 0.22) + '" fill="rgba(255,235,205,0.28)"/>';
    }).join('');

    return '<svg class="dice-face-svg" viewBox="0 0 100 100" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="' + boneId + '" cx="38%" cy="32%" r="72%">' +
          '<stop offset="0%" stop-color="#f3ead2"/>' +
          '<stop offset="56%" stop-color="#dfd0ae"/>' +
          '<stop offset="88%" stop-color="#bda57b"/>' +
          '<stop offset="100%" stop-color="#967c55"/>' +
        '</radialGradient>' +
        '<radialGradient id="' + inkId + '" cx="35%" cy="35%" r="70%">' +
          '<stop offset="0%" stop-color="#3c2b20"/>' +
          '<stop offset="65%" stop-color="#1c140f"/>' +
          '<stop offset="100%" stop-color="#0d0907"/>' +
        '</radialGradient>' +
        '<radialGradient id="' + aceId + '" cx="35%" cy="35%" r="70%">' +
          '<stop offset="0%" stop-color="#a83535"/>' +
          '<stop offset="65%" stop-color="#6c1c1c"/>' +
          '<stop offset="100%" stop-color="#360c0c"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<rect x="2" y="2" width="96" height="96" rx="14" ry="14" fill="url(#' + boneId + ')" stroke="#7a6140" stroke-width="2.4"/>' +
      '<rect x="7.5" y="7.5" width="85" height="85" rx="10" ry="10" fill="none" stroke="rgba(255,247,226,0.38)" stroke-width="1.2"/>' +
      '<path d="' + (BONE_WEATHER_PATHS[value] || '') + '" fill="none" stroke="rgba(96,72,46,0.28)" stroke-width="1.2" stroke-linecap="round"/>' +
      '<circle cx="19" cy="82" r="1.4" fill="rgba(92,68,42,0.28)"/>' +
      '<circle cx="83" cy="21" r="1.2" fill="rgba(92,68,42,0.25)"/>' +
      '<circle cx="79" cy="84" r="1.6" fill="rgba(92,68,42,0.2)"/>' +
      pipsSvg +
      '</svg>';
  }

  function buildMiniDiceRow(vals) {
    return '<span class="guide-dice-row">' + vals.map(function (v) {
      return '<span class="guide-mini-die">' + buildFaceInnerHtml(v) + '</span>';
    }).join('') + '</span>';
  }

  var SCATTER_ZONES = [
    { x: 22, y: 31 },
    { x: 50, y: 27 },
    { x: 78, y: 32 },
    { x: 24, y: 69 },
    { x: 51, y: 72 },
    { x: 77, y: 68 }
  ];

  function generateNaturalScatter(count) {
    var zones = SCATTER_ZONES.slice();
    var i;
    for (i = zones.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = zones[i];
      zones[i] = zones[j];
      zones[j] = tmp;
    }

    var placed = [];
    for (i = 0; i < count; i++) {
      var z = zones[i];
      var bestX = z.x;
      var bestY = z.y;
      for (var tries = 0; tries < 10; tries++) {
        var cx = z.x + (Math.random() * 11 - 5.5);
        var cy = z.y + (Math.random() * 11 - 5.5);
        cx = Math.max(15, Math.min(85, cx));
        cy = Math.max(20, Math.min(80, cy));
        var ok = true;
        for (var k = 0; k < placed.length; k++) {
          var dx = placed[k].x - cx;
          var dy = placed[k].y - cy;
          if (Math.sqrt(dx * dx + dy * dy) < 20) {
            ok = false;
            break;
          }
        }
        if (ok) {
          bestX = cx;
          bestY = cy;
          break;
        }
      }
      placed.push({
        x: Math.round(bestX * 10) / 10,
        y: Math.round(bestY * 10) / 10,
        tiltZ: Math.round((Math.random() * 26 - 13) * 10) / 10
      });
    }
    return placed;
  }

  function calcTargetForBet(bet) {
    if (bet > 150) return 3000;
    if (bet > 50) return 2000;
    return 1500;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isReducedMotion() {
    if (typeof document !== 'undefined' && document.body && document.body.classList.contains('reduced-motion')) {
      return true;
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
      try {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      } catch (e) {}
    }
    return false;
  }

  // =========================================================================
  // 5. SAYFA SAYFA "NASIL OYNANIR?" REHBERİ (4 Sayfa, Sıfırdan Öğretici)
  // =========================================================================
  var GUIDE_TOTAL_PAGES = 4;

  function renderGuidePageBody(pageIndex) {
    if (pageIndex === 0) {
      return '<h4 class="guide-page-title">1. Amaç ve Sıra Nasıl İşler?</h4>' +
        '<p class="guide-lead">Oyun <strong>6 zarla</strong> oynanır. Hedef puana (ör. 1500) rakibinden önce ulaşan kazanır.</p>' +
        '<ol class="guide-steps">' +
          '<li><strong>Zarları At:</strong> Turun başında 6 zarın tamamını tahtaya atarsın.</li>' +
          '<li><strong>Puanlı Zarları Seç:</strong> Puan getiren (parlayan) zarlardan <em>en az birini</em> tıklayarak seçersin.</li>' +
          '<li><strong>Karar Ver:</strong> İki seçeneğin vardır:' +
            '<ul class="guide-sublist">' +
              '<li><strong>Bankala:</strong> Bu turda topladığın puanı toplam skoruna ekler ve sırayı Stach\'a verirsin.</li>' +
              '<li><strong>Tekrar At:</strong> Seçtiğin zarlar kenara ayrılır; elinde kalan zarları tekrar atarak puanını büyütürsün.</li>' +
            '</ul>' +
          '</li>' +
        '</ol>';
    }

    if (pageIndex === 1) {
      return '<h4 class="guide-page-title">2. Hangi Zarlar Puan Verir?</h4>' +
        '<p class="guide-lead">Tek başına yalnızca <strong>1</strong> ve <strong>5</strong> puan verir. Diğer sayılar ancak en az 3 tane yan yana geldiğinde puan kazandırır.</p>' +
        '<div class="guide-combo-list">' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([1]) + '<span>Tek 1</span><strong>100</strong></div>' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([5]) + '<span>Tek 5</span><strong>50</strong></div>' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([1, 1, 1]) + '<span>Üçlü 1</span><strong>1000</strong></div>' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([2, 2, 2]) + '<span>Üçlü 2 – 6 (Sayı × 100)</span><strong>200 – 600</strong></div>' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([2, 2, 2, 2]) + '<span>3\'ten sonraki her aynı zar puanı 2\'ye katlar</span><strong>×2 / ×4 / ×8</strong></div>' +
        '</div>' +
        '<p class="guide-note">Örnek: Üçlü 2 = <strong>200</strong>, Dörtlü 2 = <strong>400</strong>, Beşli 2 = <strong>800</strong>, Altılı 2 = <strong>1600</strong>.</p>';
    }

    if (pageIndex === 2) {
      return '<h4 class="guide-page-title">3. Özel Dizilimler (Kentler)</h4>' +
        '<p class="guide-lead">Sıralı gelen zarlar yüksek puan kazandırır. Tüm özel dizilimler <strong>tek atışta</strong> gelmelidir.</p>' +
        '<div class="guide-combo-list">' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([1, 2, 3, 4, 5]) + '<span>Küçük Kent (1–5)</span><strong>500</strong></div>' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([2, 3, 4, 5, 6]) + '<span>Yarım Kent (2–6)</span><strong>750</strong></div>' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([1, 2, 3, 4, 5, 6]) + '<span>Büyük Kent (1–6)</span><strong>1500</strong></div>' +
          '<div class="guide-combo-row">' + buildMiniDiceRow([2, 2, 4, 4, 6, 6]) + '<span>Üç Çift</span><strong>750</strong></div>' +
        '</div>' +
        '<p class="guide-note">Not: Önceki atışta ayırdığın zarlar yeni atışla birleşip üçlü veya kent oluşturmaz.</p>';
    }

    return '<h4 class="guide-page-title">4. El Yanması ve Sıcak Zar</h4>' +
      '<div class="guide-callout is-bust">' +
        '<strong>El Yanması:</strong> Attığın zarlardan hiçbiri puan vermezse turun anında biter ve <strong>o turda bankalamadığın tüm puan silinir</strong>. Daha önce bankaladığın toplam skor güvende kalır.' +
      '</div>' +
      '<div class="guide-callout is-hot">' +
        '<strong>Sıcak Zar:</strong> 6 zarın tamamını puanlı olarak ayırırsan tur puanını koruyup <strong>6 taze zarla</strong> tekrar atabilirsin.' +
      '</div>' +
      '<p class="guide-prob-title">Kalan zar sayısına göre El Yanma ihtimali:</p>' +
      '<div class="guide-prob-grid">' +
        '<div><span>6 zar</span><strong>%3.9</strong></div>' +
        '<div><span>5 zar</span><strong>%7.7</strong></div>' +
        '<div><span>4 zar</span><strong>%15.7</strong></div>' +
        '<div><span>3 zar</span><strong>%27.7</strong></div>' +
        '<div><span>2 zar</span><strong>%44.4</strong></div>' +
        '<div><span>1 zar</span><strong>%66.7</strong></div>' +
      '</div>' +
      '<p class="guide-note">İpucu: 1 veya 2 zar kaldığında el yanma riski çok yüksektir; puanı bankalamak genelde en doğru hamledir.</p>';
  }

  // =========================================================================
  // 6. ANA ZAR OYUNU KONTROLCÜSÜ
  // =========================================================================
  var DICE_GAME = {
    isOpen: false,
    timers: [],
    showGuide: false,
    guidePage: 0,
    match: null,

    // Saf motor fonksiyonları (test edilebilir)
    evaluateSelection: evaluateSelection,
    getScorableIndices: getScorableIndices,
    hasAnyScoringCombo: hasAnyScoringCombo,
    findBestScoringSubset: findBestScoringSubset,
    chooseAiPick: chooseAiPick,
    shouldAiBank: shouldAiBank,

    _getUi: function () {
      return APP.UI_CONTROLLER || APP.UI || null;
    },

    _schedule: function (fn, ms) {
      var self = this;
      var id = setTimeout(function () {
        var idx = self.timers.indexOf(id);
        if (idx !== -1) self.timers.splice(idx, 1);
        if (!self.isOpen) return;
        fn();
      }, ms);
      this.timers.push(id);
      return id;
    },

    _clearTimers: function () {
      for (var i = 0; i < this.timers.length; i++) {
        clearTimeout(this.timers[i]);
      }
      this.timers = [];
    },

    _playSfx: function (kind) {
      if (APP.AUDIO_ENGINE && typeof APP.AUDIO_ENGINE.playSfx === 'function') {
        APP.AUDIO_ENGINE.playSfx(kind);
      }
    },

    _getCurrentYear: function () {
      var st = APP.GAME_STATE && APP.GAME_STATE.get ? APP.GAME_STATE.get() : null;
      if (st && typeof st.year === 'number') return st.year;
      if (st && APP.STORY && APP.STORY.NODES && APP.STORY.NODES[st.currentNode]) {
        return APP.STORY.NODES[st.currentNode].year || 1;
      }
      return 1;
    },

    _getYearConfig: function () {
      var y = this._getCurrentYear();
      if (APP.INVENTORY_ENGINE && APP.INVENTORY_ENGINE.getDiceYearConfig) {
        return APP.INVENTORY_ENGINE.getDiceYearConfig(y);
      }
      if (y === 3) return { year: 3, maxBet: 300, startBankroll: 450 };
      if (y === 2) return { year: 2, maxBet: 200, startBankroll: 300 };
      return { year: 1, maxBet: 100, startBankroll: 150 };
    },

    _getPlayerKron: function () {
      var st = APP.GAME_STATE && APP.GAME_STATE.get ? APP.GAME_STATE.get() : null;
      return st && typeof st.kron === 'number' ? Math.max(0, Math.floor(st.kron)) : 0;
    },

    _getBankroll: function () {
      if (APP.INVENTORY_ENGINE && APP.INVENTORY_ENGINE.getDiceBankroll) {
        return APP.INVENTORY_ENGINE.getDiceBankroll(APP.GAME_STATE.get());
      }
      return this._getYearConfig().startBankroll;
    },

    _adjustBankroll: function (delta) {
      if (APP.INVENTORY_ENGINE && APP.INVENTORY_ENGINE.adjustDiceBankroll) {
        return APP.INVENTORY_ENGINE.adjustDiceBankroll(delta, APP.GAME_STATE.get());
      }
      return 0;
    },

    _getEffectiveMaxBet: function () {
      var cfg = this._getYearConfig();
      var kron = this._getPlayerKron();
      var bank = this._getBankroll();
      return Math.max(0, Math.min(cfg.maxBet, kron, bank));
    },

    _createInitialMatch: function () {
      var maxBet = this._getEffectiveMaxBet();
      var defaultBet = maxBet > 0 ? Math.min(maxBet, 25) : 0;
      return {
        phase: 'setup',         // 'setup' | 'player_ready' | 'player_rolling' | 'player_pick' | 'player_bust' | 'ai_turn' | 'finished'
        bet: defaultBet,
        targetScore: calcTargetForBet(defaultBet),
        betCommitted: false,
        playerScore: 0,
        aiScore: 0,
        turnScore: 0,
        turnOwner: 'player',
        activeDice: [],
        heldDice: [],
        rollSeq: 0,
        hotDiceFlash: false,
        bustFlash: false,
        winner: null,
        statusNote: ''
      };
    },

    open: function () {
      var self = this;
      this._clearTimers();
      this.isOpen = true;
      this.showGuide = false;
      this.guidePage = 0;
      this.match = this._createInitialMatch();

      probeAllOptionalDiceAssets(function () {
        if (self.isOpen) self.render();
      });

      this._playSfx('parchment');
      this.render();
    },

    cleanup: function () {
      this._clearTimers();
      this.isOpen = false;
      this.showGuide = false;
      this.match = null;
    },

    requestClose: function () {
      var m = this.match;
      var ui = this._getUi();
      if (m && m.betCommitted && m.phase !== 'finished' && m.bet > 0) {
        this._adjustBankroll(m.bet);
        if (APP.SAVE_SYSTEM && APP.GAME_STATE) APP.SAVE_SYSTEM.saveAuto(APP.GAME_STATE.get());
        if (ui && typeof ui.toast === 'function') {
          ui.toast(m.bet + ' Kron bahis Stach\'ın kasasına geçti.', 'warn');
        }
      }
      this.cleanup();
      if (ui && typeof ui.closeModal === 'function') {
        ui.closeModal();
        if (typeof ui.renderAll === 'function') ui.renderAll();
      }
    },

    // ---- BAHİS SLIDER & BAŞLATMA ----
    setBetAmount: function (amount) {
      if (!this.match || this.match.phase !== 'setup') return;
      var maxBet = this._getEffectiveMaxBet();
      var clamped = Math.max(0, Math.min(maxBet, Math.round(Number(amount) || 0)));
      this.match.bet = clamped;
      this.match.targetScore = calcTargetForBet(clamped);
    },

    startMatch: function () {
      var m = this.match;
      if (!m || m.phase !== 'setup') return;
      var ui = this._getUi();
      var maxBet = this._getEffectiveMaxBet();
      if (m.bet > maxBet) {
        m.bet = maxBet;
        m.targetScore = calcTargetForBet(m.bet);
      }

      if (m.bet > 0 && APP.INVENTORY_ENGINE) {
        APP.INVENTORY_ENGINE.addKron(-m.bet, APP.GAME_STATE.get(), { ignoreTrophyBonus: true });
        if (APP.SAVE_SYSTEM) APP.SAVE_SYSTEM.saveAuto(APP.GAME_STATE.get());
        if (ui && ui.renderHud) ui.renderHud(APP.GAME_STATE.get());
        this._playSfx('coin');
      } else {
        this._playSfx('parchment');
      }

      m.betCommitted = true;
      m.playerScore = 0;
      m.aiScore = 0;
      m.turnScore = 0;
      m.turnOwner = 'player';
      m.heldDice = [];
      m.activeDice = [];
      m.winner = null;
      m.phase = 'player_ready';
      m.statusNote = 'Sıra sende';
      this.render();
    },

    resetForRematch: function () {
      this._clearTimers();
      this.match = this._createInitialMatch();
      this._playSfx('parchment');
      this.render();
    },

    // ---- 3D ZAR ATMA ----
    _createRolledDiceSet: function (count, fromTop) {
      var m = this.match;
      m.rollSeq += 1;
      var scatter = generateNaturalScatter(count);
      var out = [];
      for (var i = 0; i < count; i++) {
        var val = rollWeightedFace('bone');
        var target = FACE_ROTATIONS[val];
        var turnsX = (Math.random() < 0.5 ? 2 : 3) * 360;
        var turnsY = (Math.random() < 0.5 ? 2 : 3) * 360;
        var signX = Math.random() < 0.5 ? 1 : -1;
        var signY = Math.random() < 0.5 ? 1 : -1;
        var startRx = target.rx + signX * turnsX + (Math.random() * 60 - 30);
        var startRy = target.ry + signY * turnsY + (Math.random() * 60 - 30);
        var fromX = (Math.random() * 44 - 22);
        var fromY = fromTop ? -125 : 125;

        out.push({
          id: 'd_' + m.rollSeq + '_' + i,
          value: val,
          type: 'bone',
          x: scatter[i].x,
          y: scatter[i].y,
          tiltZ: scatter[i].tiltZ,
          selected: false,
          rolling: true,
          rollSeq: m.rollSeq,
          fromX: Math.round(fromX),
          fromY: Math.round(fromY),
          startRx: Math.round(startRx),
          startRy: Math.round(startRy),
          endRx: target.rx,
          endRy: target.ry,
          delayMs: i * 42
        });
      }
      return out;
    },

    _finishRollingAnimationFlags: function () {
      var m = this.match;
      if (!m) return;
      for (var i = 0; i < m.activeDice.length; i++) {
        m.activeDice[i].rolling = false;
      }
    },

    // ---- OYUNCU HAREKETLERİ ----
    playerRoll: function () {
      var self = this;
      var m = this.match;
      if (!m) return;

      var countToRoll = 6;

      if (m.phase === 'player_ready') {
        countToRoll = 6;
        m.heldDice = [];
        m.turnScore = 0;
      } else if (m.phase === 'player_pick') {
        var selRes = this._commitPlayerSelection();
        if (!selRes.ok) {
          var uiRoll = this._getUi();
          if (uiRoll && uiRoll.toast) uiRoll.toast(selRes.msg, 'warn');
          return;
        }
        countToRoll = selRes.remaining;
        if (countToRoll === 0) {
          countToRoll = 6;
          m.heldDice = [];
          m.hotDiceFlash = true;
          this._playSfx('dice_hot');
        }
      } else {
        return;
      }

      m.phase = 'player_rolling';
      m.bustFlash = false;
      m.activeDice = this._createRolledDiceSet(countToRoll, false);
      m.statusNote = '';
      this._playSfx('dice_roll');
      this.render();

      var settleMs = isReducedMotion() ? 180 : (690 + countToRoll * 40);
      this._schedule(function () {
        if (!self.match) return;
        self._finishRollingAnimationFlags();
        self.match.hotDiceFlash = false;

        var vals = self.match.activeDice.map(function (d) { return d.value; });
        if (!hasAnyScoringCombo(vals)) {
          self.match.phase = 'player_bust';
          self.match.bustFlash = true;
          self.match.turnScore = 0;
          self.match.statusNote = 'El yandı';
          self._playSfx('dice_bust');
          self.render();

          self._schedule(function () {
            if (!self.match) return;
            self.match.bustFlash = false;
            self._startAiTurn();
          }, isReducedMotion() ? 550 : 1200);
          return;
        }

        self.match.phase = 'player_pick';
        self.match.statusNote = '';
        self.render();
      }, settleMs);
    },

    toggleDieSelection: function (dieId) {
      var m = this.match;
      if (!m || m.phase !== 'player_pick') return;
      var vals = m.activeDice.map(function (d) { return d.value; });
      var scorable = getScorableIndices(vals);

      for (var i = 0; i < m.activeDice.length; i++) {
        if (m.activeDice[i].id === dieId) {
          if (!scorable[i] && !m.activeDice[i].selected) return;
          m.activeDice[i].selected = !m.activeDice[i].selected;
          this._playSfx('dice_pick');
          this.render();
          return;
        }
      }
    },

    selectAllBestScoring: function () {
      var m = this.match;
      if (!m || m.phase !== 'player_pick') return;
      var vals = m.activeDice.map(function (d) { return d.value; });
      var best = findBestScoringSubset(vals);
      if (!best) return;
      for (var i = 0; i < m.activeDice.length; i++) {
        m.activeDice[i].selected = best.indices.indexOf(i) !== -1;
      }
      this._playSfx('dice_pick');
      this.render();
    },

    _getSelectedEvaluation: function () {
      var m = this.match;
      if (!m) return { valid: false, score: 0, parts: [], count: 0 };
      var selVals = [];
      for (var i = 0; i < m.activeDice.length; i++) {
        if (m.activeDice[i].selected) selVals.push(m.activeDice[i].value);
      }
      var res = evaluateSelection(selVals);
      res.count = selVals.length;
      return res;
    },

    _commitPlayerSelection: function () {
      var m = this.match;
      var evalRes = this._getSelectedEvaluation();
      if (evalRes.count === 0) {
        return { ok: false, msg: 'En az bir puanlı zar seç.' };
      }
      if (!evalRes.valid) {
        return { ok: false, msg: 'Geçersiz zar seçimi.' };
      }

      var remaining = [];
      for (var j = 0; j < m.heldDice.length; j++) {
        m.heldDice[j].justAdded = false;
      }
      for (var i = 0; i < m.activeDice.length; i++) {
        var d = m.activeDice[i];
        if (d.selected) {
          m.heldDice.push({ id: d.id, value: d.value, type: d.type, justAdded: true });
        } else {
          remaining.push(d);
        }
      }
      m.activeDice = remaining;
      m.turnScore += evalRes.score;
      return { ok: true, added: evalRes.score, remaining: remaining.length };
    },

    playerBank: function () {
      var m = this.match;
      if (!m || m.phase !== 'player_pick') return;

      var commit = this._commitPlayerSelection();
      if (!commit.ok) {
        var uiBank = this._getUi();
        if (uiBank && uiBank.toast) uiBank.toast(commit.msg, 'warn');
        return;
      }

      var banked = m.turnScore;
      m.playerScore += banked;
      m.turnScore = 0;
      m.heldDice = [];
      m.activeDice = [];
      this._playSfx('dice_bank');

      if (m.playerScore >= m.targetScore) {
        this._finishMatch('player');
        return;
      }

      m.statusNote = '+' + banked + ' bankalandı';
      this.render();

      var self = this;
      this._schedule(function () {
        self._startAiTurn();
      }, isReducedMotion() ? 220 : 560);
    },

    // ---- STACH (AI) TURU ----
    _startAiTurn: function () {
      var m = this.match;
      if (!m) return;
      m.turnOwner = 'ai';
      m.phase = 'ai_turn';
      m.turnScore = 0;
      m.heldDice = [];
      m.activeDice = [];
      m.hotDiceFlash = false;
      m.bustFlash = false;
      m.statusNote = 'Stach oynuyor...';
      this.render();

      var self = this;
      this._schedule(function () {
        self._aiRollStep(6);
      }, isReducedMotion() ? 180 : 480);
    },

    _aiRollStep: function (diceCount) {
      var self = this;
      var m = this.match;
      if (!m || m.phase !== 'ai_turn') return;

      m.activeDice = this._createRolledDiceSet(diceCount, true);
      m.hotDiceFlash = false;
      m.statusNote = 'Stach oynuyor...';
      this._playSfx('dice_roll');
      this.render();

      var settleMs = isReducedMotion() ? 200 : (700 + diceCount * 40);
      this._schedule(function () {
        if (!self.match || self.match.phase !== 'ai_turn') return;
        self._finishRollingAnimationFlags();

        var vals = self.match.activeDice.map(function (d) { return d.value; });
        var pick = chooseAiPick(vals, self.match.aiScore, self.match.playerScore, self.match.turnScore, self.match.targetScore);

        if (!pick) {
          self.match.bustFlash = true;
          self.match.turnScore = 0;
          self.match.statusNote = 'Stach · El yandı';
          self._playSfx('dice_bust');
          self.render();

          self._schedule(function () {
            if (!self.match) return;
            self.match.bustFlash = false;
            self._startPlayerTurn();
          }, isReducedMotion() ? 450 : 1050);
          return;
        }

        for (var i = 0; i < self.match.activeDice.length; i++) {
          self.match.activeDice[i].selected = pick.indices.indexOf(i) !== -1;
        }
        self._playSfx('dice_pick');
        self.match.statusNote = 'Stach: +' + pick.score;
        self.render();

        self._schedule(function () {
          if (!self.match || self.match.phase !== 'ai_turn') return;
          var rem = [];
          for (var h = 0; h < self.match.heldDice.length; h++) self.match.heldDice[h].justAdded = false;
          for (var k = 0; k < self.match.activeDice.length; k++) {
            var die = self.match.activeDice[k];
            if (die.selected) {
              self.match.heldDice.push({ id: die.id, value: die.value, type: die.type, justAdded: true });
            } else {
              rem.push(die);
            }
          }
          self.match.activeDice = rem;
          self.match.turnScore += pick.score;

          var remCount = rem.length;
          var willBank = shouldAiBank(self.match.turnScore, remCount, self.match.aiScore, self.match.playerScore, self.match.targetScore);

          if (willBank) {
            var banked = self.match.turnScore;
            self.match.aiScore += banked;
            self.match.turnScore = 0;
            self.match.heldDice = [];
            self.match.activeDice = [];
            self._playSfx('dice_bank');

            if (self.match.aiScore >= self.match.targetScore) {
              self._finishMatch('ai');
              return;
            }

            self.match.statusNote = 'Stach +' + banked + ' bankaladı';
            self.render();

            self._schedule(function () {
              self._startPlayerTurn();
            }, isReducedMotion() ? 220 : 620);
          } else {
            var nextCount = remCount === 0 ? 6 : remCount;
            if (remCount === 0) {
              self.match.heldDice = [];
              self.match.hotDiceFlash = true;
              self._playSfx('dice_hot');
            }
            self.render();

            self._schedule(function () {
              self._aiRollStep(nextCount);
            }, isReducedMotion() ? 220 : 560);
          }
        }, isReducedMotion() ? 240 : 620);
      }, settleMs);
    },

    _startPlayerTurn: function () {
      var m = this.match;
      if (!m) return;
      m.turnOwner = 'player';
      m.phase = 'player_ready';
      m.turnScore = 0;
      m.heldDice = [];
      m.activeDice = [];
      m.hotDiceFlash = false;
      m.bustFlash = false;
      m.statusNote = 'Sıra sende';
      this.render();
    },

    _finishMatch: function (winner) {
      var m = this.match;
      if (!m) return;
      var ui = this._getUi();
      m.phase = 'finished';
      m.winner = winner;
      m.betCommitted = false;

      if (winner === 'player') {
        if (m.bet > 0 && APP.INVENTORY_ENGINE) {
          APP.INVENTORY_ENGINE.addKron(m.bet * 2, APP.GAME_STATE.get(), { ignoreTrophyBonus: true });
          this._adjustBankroll(-m.bet);
          if (APP.SAVE_SYSTEM) APP.SAVE_SYSTEM.saveAuto(APP.GAME_STATE.get());
          if (ui && ui.renderHud) ui.renderHud(APP.GAME_STATE.get());
          this._playSfx('coin');
        } else {
          this._playSfx('dice_hot');
        }
      } else {
        if (m.bet > 0) {
          this._adjustBankroll(m.bet);
          if (APP.SAVE_SYSTEM && APP.GAME_STATE) APP.SAVE_SYSTEM.saveAuto(APP.GAME_STATE.get());
        }
        this._playSfx('dice_bust');
      }
      this.render();
    },

    // =========================================================================
    // 7. SADE MEYHANE MASASI MODALI RENDER
    // =========================================================================
    _renderDieCubeHtml: function (die, isScorable, interactive) {
      var cls = 'dice-3d-slot' +
        (die.rolling ? ' is-rolling' : '') +
        (die.selected ? ' is-selected' : '') +
        (interactive && isScorable ? ' is-scorable' : '') +
        (interactive && !isScorable && !die.selected ? ' is-dead' : '');

      var slotStyle =
        'left:' + die.x + '%;' +
        'top:' + die.y + '%;' +
        '--from-x:' + die.fromX + 'px;' +
        '--from-y:' + die.fromY + 'px;' +
        '--delay:' + (die.delayMs || 0) + 'ms;';

      var cubeStyle =
        '--rx-start:' + die.startRx + 'deg;' +
        '--ry-start:' + die.startRy + 'deg;' +
        '--rx-end:' + die.endRx + 'deg;' +
        '--ry-end:' + die.endRy + 'deg;' +
        '--rz-end:' + die.tiltZ + 'deg;' +
        '--delay:' + (die.delayMs || 0) + 'ms;';

      return '<button type="button" class="' + cls + '" data-die-id="' + escapeHtml(die.id) + '" style="' + slotStyle + '"' +
        (interactive ? '' : ' disabled') + ' aria-label="Zar ' + die.value + '">' +
        '<span class="dice-shadow" aria-hidden="true"></span>' +
        '<span class="dice-3d-scene" aria-hidden="true">' +
          '<span class="dice-3d-cube" style="' + cubeStyle + '">' +
            '<span class="dice-face dice-face-1">' + buildFaceInnerHtml(1) + '</span>' +
            '<span class="dice-face dice-face-2">' + buildFaceInnerHtml(2) + '</span>' +
            '<span class="dice-face dice-face-3">' + buildFaceInnerHtml(3) + '</span>' +
            '<span class="dice-face dice-face-4">' + buildFaceInnerHtml(4) + '</span>' +
            '<span class="dice-face dice-face-5">' + buildFaceInnerHtml(5) + '</span>' +
            '<span class="dice-face dice-face-6">' + buildFaceInnerHtml(6) + '</span>' +
          '</span>' +
        '</span>' +
        '<span class="dice-val-pill">' + die.value + '</span>' +
      '</button>';
    },

    _renderGuideOverlayHtml: function () {
      if (!this.showGuide) return '';
      var dots = '';
      for (var p = 0; p < GUIDE_TOTAL_PAGES; p++) {
        dots += '<button type="button" class="guide-dot' + (p === this.guidePage ? ' is-active' : '') + '" data-guide-page="' + p + '" aria-label="Sayfa ' + (p + 1) + '"></button>';
      }
      return '<div class="dice-guide-backdrop" id="dice-guide-backdrop">' +
        '<div class="dice-guide-card" role="dialog" aria-label="Nasıl Oynanır?">' +
          '<div class="dice-guide-head">' +
            '<strong>Nasıl Oynanır?</strong>' +
            '<span class="guide-page-counter">' + (this.guidePage + 1) + ' / ' + GUIDE_TOTAL_PAGES + '</span>' +
            '<button type="button" class="btn-icon-close" id="btn-dice-close-guide" aria-label="Kapat">×</button>' +
          '</div>' +
          '<div class="dice-guide-body">' + renderGuidePageBody(this.guidePage) + '</div>' +
          '<div class="dice-guide-foot">' +
            '<button type="button" class="btn btn-small btn-ghost" id="btn-guide-prev"' + (this.guidePage === 0 ? ' disabled' : '') + '>← Önceki</button>' +
            '<div class="guide-dots">' + dots + '</div>' +
            (this.guidePage < GUIDE_TOTAL_PAGES - 1
              ? '<button type="button" class="btn btn-small btn-primary" id="btn-guide-next">Sonraki →</button>'
              : '<button type="button" class="btn btn-small btn-primary" id="btn-guide-done">Anladım</button>') +
          '</div>' +
        '</div>' +
      '</div>';
    },

    render: function () {
      var ui = this._getUi();
      if (!this.isOpen || !this.match || !ui || !ui.openModal) return;
      var self = this;
      var m = this.match;
      var cfg = this._getYearConfig();
      var kron = this._getPlayerKron();
      var bankroll = this._getBankroll();
      var maxBet = this._getEffectiveMaxBet();

      if (m.phase === 'setup' && m.bet > maxBet) {
        m.bet = maxBet;
        m.targetScore = calcTargetForBet(m.bet);
      }

      var vals = m.activeDice.map(function (d) { return d.value; });
      var scorable = m.phase === 'player_pick' ? getScorableIndices(vals) : {};
      var selEval = m.phase === 'player_pick' ? this._getSelectedEvaluation() : { valid: false, score: 0, parts: [], count: 0 };
      var projectedTurn = m.turnScore + (selEval.valid ? selEval.score : 0);
      var remainingAfterSel = m.activeDice.length - selEval.count;
      var willTriggerHotDice = m.phase === 'player_pick' && selEval.valid && remainingAfterSel === 0;

      var pPct = Math.min(100, Math.round((m.playerScore / m.targetScore) * 100));
      var aPct = Math.min(100, Math.round((m.aiScore / m.targetScore) * 100));

      var trayBgStyle = ASSET_CACHE.trayBg
        ? ' style="background-image: linear-gradient(rgba(14,10,8,0.28), rgba(14,10,8,0.42)), url(\'' + ASSET_CACHE.trayBg + '\'); background-size: cover; background-position: center;"'
        : '';

      var trayCls = 'dice-tray' +
        (m.bustFlash ? ' is-bust' : '') +
        (m.hotDiceFlash ? ' is-hot' : '') +
        (m.turnOwner === 'ai' ? ' is-ai-turn' : '');

      var trayInnerHtml = '';
      if (m.phase === 'setup') {
        var capNote = '';
        if (bankroll <= 0) {
          capNote = 'Stach\'ın kasası boş (0 Kr ile oynanabilir)';
        } else if (kron <= 0) {
          capNote = 'Kronun yok (0 Kr ile oynanabilir)';
        } else {
          capNote = 'Yıl ' + (cfg.year === 1 ? 'I' : (cfg.year === 2 ? 'II' : 'III')) + ' bahis sınırı: 0–' + cfg.maxBet + ' Kr';
        }

        trayInnerHtml =
          '<div class="dice-setup-panel">' +
            '<div class="dice-bet-readout-row">' +
              '<span class="dice-bet-big" id="dice-bet-readout">' + m.bet + ' Kron</span>' +
              '<span class="dice-target-chip" id="dice-target-readout">Hedef: ' + m.targetScore + '</span>' +
            '</div>' +
            '<div class="dice-slider-wrap">' +
              '<input type="range" id="dice-bet-slider" class="dice-bet-slider" min="0" max="' + maxBet + '" step="1" value="' + m.bet + '"' + (maxBet === 0 ? ' disabled' : '') + ' aria-label="Bahis miktarı (Kron)" />' +
              '<div class="dice-slider-bounds"><span>0 Kr</span><span>' + maxBet + ' Kr</span></div>' +
            '</div>' +
            '<p class="dice-cap-note">' + escapeHtml(capNote) + '</p>' +
            '<button type="button" class="btn btn-primary dice-start-btn" id="btn-dice-start">Başla</button>' +
          '</div>';
      } else if (m.phase === 'finished') {
        var isWin = m.winner === 'player';
        var deltaText = m.bet > 0 ? (isWin ? ('+' + m.bet + ' Kr') : ('-' + m.bet + ' Kr')) : '0 Kr';
        trayInnerHtml =
          '<div class="dice-finish-panel ' + (isWin ? 'is-win' : 'is-loss') + '">' +
            '<h4 class="dice-finish-title">' + (isWin ? 'Kazandın' : 'Kaybettin') + ' <span class="dice-finish-delta">' + deltaText + '</span></h4>' +
            '<p class="dice-finish-score">Varek <strong>' + m.playerScore + '</strong> — <strong>' + m.aiScore + '</strong> Stach</p>' +
            '<p class="dice-finish-bank">Stach Kasası: <strong>' + bankroll + ' Kr</strong></p>' +
            '<div class="dice-finish-actions">' +
              '<button type="button" class="btn btn-primary" id="btn-dice-rematch">Tekrar Oyna</button>' +
              '<button type="button" class="btn btn-secondary" id="btn-dice-leave">Kalk</button>' +
            '</div>' +
          '</div>';
      } else {
        var interactive = m.phase === 'player_pick';
        var diceHtml = m.activeDice.map(function (d, idx) {
          return self._renderDieCubeHtml(d, !!scorable[idx], interactive);
        }).join('');

        var bannerHtml = '';
        if (m.bustFlash) {
          bannerHtml = '<div class="dice-event-banner is-bust">EL YANDI</div>';
        } else if (m.hotDiceFlash) {
          bannerHtml = '<div class="dice-event-banner is-hot">SICAK ZAR</div>';
        }

        trayInnerHtml = diceHtml + bannerHtml;
      }

      var heldHtml = m.heldDice.length
        ? m.heldDice.map(function (hd) {
          return '<div class="dice-held-chip' + (hd.justAdded ? ' is-new' : '') + '">' + buildFaceInnerHtml(hd.value) + '</div>';
        }).join('')
        : '<span class="dice-held-empty">—</span>';

      var statusHtml = '';
      if (m.phase === 'player_pick') {
        if (selEval.count === 0) {
          statusHtml = '<span class="dice-sel-hint">Zar seç</span>';
        } else if (selEval.valid) {
          statusHtml = '<span class="dice-sel-valid">Seçili: <strong>+' + selEval.score + '</strong></span>';
        } else {
          statusHtml = '<span class="dice-sel-invalid">Geçersiz seçim</span>';
        }
      } else if (m.statusNote) {
        statusHtml = '<span class="dice-sel-hint">' + escapeHtml(m.statusNote) + '</span>';
      }

      var controlsHtml = '';
      if (m.phase === 'player_ready') {
        controlsHtml = '<button type="button" class="btn btn-primary" id="btn-dice-roll">Zarları At</button>';
      } else if (m.phase === 'player_pick') {
        var canRoll = selEval.valid && selEval.count > 0;
        var canBank = selEval.valid && selEval.count > 0;
        var rollLabel = willTriggerHotDice
          ? 'Sıcak Zar · 6 Zar At'
          : ('Tekrar At (' + (canRoll ? remainingAfterSel : m.activeDice.length) + ')');
        var bankTotal = m.turnScore + (selEval.valid ? selEval.score : 0);

        controlsHtml =
          '<button type="button" class="btn btn-ghost btn-small" id="btn-dice-pick-best">En İyiyi Seç</button>' +
          '<button type="button" class="btn btn-primary" id="btn-dice-roll"' + (canRoll ? '' : ' disabled') + '>' + escapeHtml(rollLabel) + '</button>' +
          '<button type="button" class="btn btn-secondary" id="btn-dice-bank"' + (canBank ? '' : ' disabled') + '>Bankala (+' + bankTotal + ')</button>';
      }

      var modalHtml =
        '<div class="dice-modal-shell">' +
          '<header class="dice-header">' +
            '<div class="dice-bm-block">' +
              '<div class="dice-bm-portrait"><img class="dice-bm-img" src="' + ASSET_CACHE.portrait + '" alt="Stach" /></div>' +
              '<div class="dice-bm-meta">' +
                '<strong class="dice-bm-name">Stach</strong>' +
                '<span class="dice-bm-bank">Kasa: <strong>' + bankroll + ' Kr</strong></span>' +
              '</div>' +
            '</div>' +
            '<div class="dice-header-right">' +
              '<span class="dice-kron-badge">Kron: <strong>' + kron + ' Kr</strong></span>' +
              (m.bet > 0 && m.phase !== 'setup' ? '<span class="dice-pot-badge">Bahis: ' + m.bet + ' Kr</span>' : '') +
              '<button type="button" class="btn btn-small btn-ghost" id="btn-dice-guide">Nasıl Oynanır?</button>' +
              '<button type="button" class="btn-icon-close" id="btn-dice-close" aria-label="Kapat">×</button>' +
            '</div>' +
          '</header>' +

          '<section class="dice-scoreboard" aria-label="Skor">' +
            '<div class="dice-score-card' + (m.turnOwner === 'player' && m.phase !== 'setup' ? ' is-active-turn' : '') + '">' +
              '<div class="dice-score-top"><span>Varek</span><strong>' + m.playerScore + ' / ' + m.targetScore + '</strong></div>' +
              '<div class="meter-track"><div class="meter-fill dice-meter-player" style="width:' + pPct + '%"></div></div>' +
            '</div>' +
            '<div class="dice-turn-pot">' +
              '<span class="dice-turn-pot-label">Tur</span>' +
              '<strong class="dice-turn-pot-val' + (m.bustFlash ? ' is-bust' : '') + '">' + projectedTurn + '</strong>' +
            '</div>' +
            '<div class="dice-score-card' + (m.turnOwner === 'ai' && m.phase !== 'setup' ? ' is-active-turn' : '') + '">' +
              '<div class="dice-score-top"><span>Stach</span><strong>' + m.aiScore + ' / ' + m.targetScore + '</strong></div>' +
              '<div class="meter-track"><div class="meter-fill dice-meter-ai" style="width:' + aPct + '%"></div></div>' +
            '</div>' +
          '</section>' +

          '<div class="dice-board-body">' +
            '<div class="' + trayCls + '"' + trayBgStyle + '>' +
              '<span class="dice-tray-rivet r-tl" aria-hidden="true"></span>' +
              '<span class="dice-tray-rivet r-tr" aria-hidden="true"></span>' +
              '<span class="dice-tray-rivet r-bl" aria-hidden="true"></span>' +
              '<span class="dice-tray-rivet r-br" aria-hidden="true"></span>' +
              trayInnerHtml +
            '</div>' +
            '<aside class="dice-held-groove" aria-label="Ayrılan Zarlar">' +
              '<div class="dice-held-head"><span>Ayrılanlar</span><strong>' + m.turnScore + '</strong></div>' +
              '<div class="dice-held-list">' + heldHtml + '</div>' +
            '</aside>' +
          '</div>' +

          '<footer class="dice-footer">' +
            '<div class="dice-status-bar">' + statusHtml + '</div>' +
            '<div class="dice-controls-row">' + controlsHtml + '</div>' +
          '</footer>' +

          this._renderGuideOverlayHtml() +
        '</div>';

      ui.openModal(modalHtml, false, 'is-dice-table');
      this._bindEvents();
    },

    _bindEvents: function () {
      var self = this;
      var root = document.getElementById('modal-root');
      if (!root) return;

      var closeBtn = document.getElementById('btn-dice-close');
      if (closeBtn) closeBtn.addEventListener('click', function () { self.requestClose(); });

      var guideBtn = document.getElementById('btn-dice-guide');
      if (guideBtn) {
        guideBtn.addEventListener('click', function () {
          self._playSfx('parchment');
          self.showGuide = !self.showGuide;
          self.render();
        });
      }

      var closeGuideBtn = document.getElementById('btn-dice-close-guide');
      if (closeGuideBtn) {
        closeGuideBtn.addEventListener('click', function () {
          self.showGuide = false;
          self.render();
        });
      }

      var guideDoneBtn = document.getElementById('btn-guide-done');
      if (guideDoneBtn) {
        guideDoneBtn.addEventListener('click', function () {
          self.showGuide = false;
          self.render();
        });
      }

      var guidePrevBtn = document.getElementById('btn-guide-prev');
      if (guidePrevBtn) {
        guidePrevBtn.addEventListener('click', function () {
          if (self.guidePage > 0) {
            self._playSfx('parchment');
            self.guidePage -= 1;
            self.render();
          }
        });
      }

      var guideNextBtn = document.getElementById('btn-guide-next');
      if (guideNextBtn) {
        guideNextBtn.addEventListener('click', function () {
          if (self.guidePage < GUIDE_TOTAL_PAGES - 1) {
            self._playSfx('parchment');
            self.guidePage += 1;
            self.render();
          }
        });
      }

      var guideDots = root.querySelectorAll('[data-guide-page]');
      for (var g = 0; g < guideDots.length; g++) {
        (function (dot) {
          dot.addEventListener('click', function () {
            self._playSfx('parchment');
            self.guidePage = parseInt(dot.getAttribute('data-guide-page'), 10) || 0;
            self.render();
          });
        })(guideDots[g]);
      }

      // Slider sürüklerken yeniden render etmeden canlı güncelle
      var slider = document.getElementById('dice-bet-slider');
      if (slider) {
        slider.addEventListener('input', function () {
          self.setBetAmount(slider.value);
          var readout = document.getElementById('dice-bet-readout');
          var targetEl = document.getElementById('dice-target-readout');
          if (readout && self.match) readout.textContent = self.match.bet + ' Kron';
          if (targetEl && self.match) targetEl.textContent = 'Hedef: ' + self.match.targetScore;
        });
      }

      var startBtn = document.getElementById('btn-dice-start');
      if (startBtn) startBtn.addEventListener('click', function () { self.startMatch(); });

      var rollBtn = document.getElementById('btn-dice-roll');
      if (rollBtn) rollBtn.addEventListener('click', function () { self.playerRoll(); });

      var bankBtn = document.getElementById('btn-dice-bank');
      if (bankBtn) bankBtn.addEventListener('click', function () { self.playerBank(); });

      var bestBtn = document.getElementById('btn-dice-pick-best');
      if (bestBtn) bestBtn.addEventListener('click', function () { self.selectAllBestScoring(); });

      var rematchBtn = document.getElementById('btn-dice-rematch');
      if (rematchBtn) rematchBtn.addEventListener('click', function () { self.resetForRematch(); });

      var leaveBtn = document.getElementById('btn-dice-leave');
      if (leaveBtn) leaveBtn.addEventListener('click', function () { self.requestClose(); });

      var dieBtns = root.querySelectorAll('[data-die-id]');
      for (var d = 0; d < dieBtns.length; d++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            self.toggleDieSelection(btn.getAttribute('data-die-id'));
          });
        })(dieBtns[d]);
      }
    }
  };

  APP.DICE_GAME = DICE_GAME;
})();
