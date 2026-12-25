window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var APP = window.WITCHER_APP;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function getWorld() {
    return APP.WORLD;
  }

  function getStory() {
    return APP.STORY;
  }

  // ==================== GAME_STATE ====================
  var GAME_STATE = {
    data: null,

    createInitialState: function () {
      var world = getWorld();
      var start = world.PROTAGONIST.startingStats;
      var attitudes = {};
      Object.keys(world.NPCS).forEach(function (npcId) {
        attitudes[npcId] = world.NPCS[npcId].initialAttitude;
      });

      return {
        saveVersion: 1,
        phase: 'story', // 'title' | 'story' | 'interlude' | 'combat_prep' | 'combat' | 'death' | 'ending'
        year: 1,
        season: 'Sonbahar',
        currentNode: world.START_NODE,
        activeInterlude: null,
        activeEnding: null,
        hp: start.hp,
        maxHp: start.maxHp,
        toxicity: start.toxicity,
        maxToxicity: start.maxToxicity,
        kron: start.kron,
        reputation: {
          villagers: 50,
          garrison: 45,
          church: 40
        },
        npcAttitudes: attitudes,
        equippedWeapon: 'silver_sword',
        appliedOil: null, // { id: 'oil_necrophage', charges: 4 }
        upgrades: {
          steel_sword: 0,
          silver_sword: 0,
          bear_armor: 0
        },
        trophies: [],
        equippedTrophy: null,
        yearlyContracts: {
          year: 1,
          needsRefresh: true,
          completedIds: [],
          board: []
        },
        diceBankroll: {
          year: 1,
          kron: 150
        },
        activeContract: null,
        freeRoamReturnNode: null,
        activePotions: {
          catActive: false,
          thunderboltTurns: 0,
          swallowTurns: 0
        },
        inventory: {
          steel_sword: 1,
          silver_sword: 1,
          torch: 1,
          potion_swallow: 2,
          potion_thunderbolt: 1,
          potion_cat: 1,
          potion_white_honey: 1,
          oil_necrophage: 1,
          oil_specter: 1,
          oil_relict: 0,
          oil_hanged: 1,
          celandine: 2,
          arenaria: 2,
          crow_eye: 2,
          dwarven_spirit: 2,
          alcohest: 1,
          monster_essence: 1
        },
        clues: [],
        bestiary: ['drowner_pack'],
        discoveredNpcs: [],
        npcNotes: {},
        merchantStocks: {},
        flags: {},
        inspectedHotspots: [],
        askedTopics: [],
        nodeTranscripts: {},
        decisionLog: [],
        unread: {
          clues: false,
          characters: false,
          bestiary: false
        },
        lastObservation: 'Sahnedeki halkalı noktaları inceleyebilir veya konuşma başlıklarını sorgulayabilirsin.',
        combat: null,
        pendingCombat: null,
        settings: (function () {
          var prefs = APP.AUDIO_ENGINE && typeof APP.AUDIO_ENGINE.getPrefs === 'function'
            ? APP.AUDIO_ENGINE.getPrefs()
            : { muted: false, volume: 0.7, fontSize: 'normal' };
          return {
            reducedMotion: false,
            coordMode: false,
            audioMuted: !!prefs.muted,
            audioVolume: typeof prefs.volume === 'number' ? prefs.volume : 0.7,
            fontSize: prefs.fontSize === 'large' ? 'large' : 'normal'
          };
        })(),
        timestamp: Date.now()
      };
    },

    reset: function () {
      this.data = this.createInitialState();
      return this.data;
    },

    get: function () {
      if (!this.data) {
        this.reset();
      }
      return this.data;
    },

    set: function (newState) {
      this.data = newState;
      return this.data;
    },

    getUpgradeBonuses: function (state) {
      var st = state || this.get();
      var world = getWorld();
      var upgradesDef = world.UPGRADES || {};
      var upg = (st && st.upgrades) || {};

      function getTierObj(equipId) {
        var def = upgradesDef[equipId];
        var tier = typeof upg[equipId] === 'number' ? Math.floor(upg[equipId]) : 0;
        if (!def || !Array.isArray(def.tiers) || tier <= 0) return null;
        return def.tiers[Math.min(tier, def.tiers.length) - 1] || null;
      }

      var steelTier = getTierObj('steel_sword');
      var silverTier = getTierObj('silver_sword');
      var armorTier = getTierObj('bear_armor');

      return {
        steelTier: steelTier ? steelTier.tier : 0,
        silverTier: silverTier ? silverTier.tier : 0,
        armorTier: armorTier ? armorTier.tier : 0,
        steelDmgBonus: steelTier ? (steelTier.dmgBonus || 0) : 0,
        silverDmgBonus: silverTier ? (silverTier.dmgBonus || 0) : 0,
        armorMaxHpBonus: armorTier ? (armorTier.maxHpBonus || 0) : 0,
        armorDmgReduction: armorTier ? (armorTier.dmgReduction || 0) : 0
      };
    },

    getTrophyBonuses: function (state) {
      var st = state || this.get();
      var world = getWorld();
      var out = {
        trophyId: null,
        kronBonusPct: 0,
        critBonus: 0,
        maxHpBonus: 0,
        startAdrenaline: 0,
        signVigorDiscount: 0,
        dmgReduction: 0,
        dmgBonus: 0
      };
      if (!st || !st.equippedTrophy || !world.TROPHIES) return out;
      var tr = world.TROPHIES[st.equippedTrophy];
      if (!tr || !tr.bonus) return out;
      out.trophyId = tr.id;
      out.kronBonusPct = tr.bonus.kronBonusPct || 0;
      out.critBonus = tr.bonus.critBonus || 0;
      out.maxHpBonus = tr.bonus.maxHpBonus || 0;
      out.startAdrenaline = tr.bonus.startAdrenaline || 0;
      out.signVigorDiscount = tr.bonus.signVigorDiscount || 0;
      out.dmgReduction = tr.bonus.dmgReduction || 0;
      out.dmgBonus = tr.bonus.dmgBonus || 0;
      return out;
    },

    recalcMaxHp: function (state, adjustCurrentHp) {
      var st = state || this.get();
      var world = getWorld();
      var baseMaxHp = (world.PROTAGONIST && world.PROTAGONIST.startingStats && world.PROTAGONIST.startingStats.maxHp) || 100;
      var upg = this.getUpgradeBonuses(st);
      var tr = this.getTrophyBonuses(st);
      var oldMax = typeof st.maxHp === 'number' ? st.maxHp : baseMaxHp;
      var newMax = baseMaxHp + (upg.armorMaxHpBonus || 0) + (tr.maxHpBonus || 0);
      st.maxHp = newMax;
      if (adjustCurrentHp && newMax > oldMax && st.hp > 0) {
        st.hp = clamp(st.hp + (newMax - oldMax), 0, newMax);
      } else {
        st.hp = clamp(st.hp, 0, newMax);
      }
      return st.maxHp;
    }
  };

  // ==================== INVENTORY_ENGINE ====================
  var INVENTORY_ENGINE = {
    getQty: function (itemId, state) {
      var st = state || GAME_STATE.get();
      return st.inventory[itemId] || 0;
    },

    hasItem: function (itemId, qty, state) {
      var need = qty || 1;
      return this.getQty(itemId, state) >= need;
    },

    addItem: function (itemId, qty, state) {
      var st = state || GAME_STATE.get();
      var world = getWorld();
      if (!world.ITEMS[itemId]) return false;
      var amount = typeof qty === 'number' ? qty : 1;
      st.inventory[itemId] = Math.max(0, (st.inventory[itemId] || 0) + amount);
      return true;
    },

    removeItem: function (itemId, qty, state) {
      var st = state || GAME_STATE.get();
      var amount = typeof qty === 'number' ? qty : 1;
      if ((st.inventory[itemId] || 0) < amount) return false;
      st.inventory[itemId] -= amount;
      return true;
    },

    equipWeapon: function (weaponId, state) {
      var st = state || GAME_STATE.get();
      if (weaponId !== 'steel_sword' && weaponId !== 'silver_sword') return { ok: false, msg: 'Geçersiz silah.' };
      if (!this.hasItem(weaponId, 1, st)) return { ok: false, msg: 'Bu kılıç çantada yok.' };
      st.equippedWeapon = weaponId;
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, msg: getWorld().ITEMS[weaponId].name + ' çekildi.' };
    },

    applyOil: function (oilId, state) {
      var st = state || GAME_STATE.get();
      var item = getWorld().ITEMS[oilId];
      if (!item || item.type !== 'oil') return { ok: false, msg: 'Geçersiz yağ.' };
      if (!this.hasItem(oilId, 1, st)) return { ok: false, msg: 'Bu yağdan kalmadı.' };
      this.removeItem(oilId, 1, st);
      st.appliedOil = { id: oilId, charges: item.charges || 4 };
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, msg: item.name + ' kılıca sürüldü (' + st.appliedOil.charges + ' darbe).' };
    },

    calcKronReward: function (baseAmount, state) {
      var st = state || GAME_STATE.get();
      if (typeof baseAmount !== 'number' || baseAmount <= 0) return baseAmount || 0;
      var tr = GAME_STATE.getTrophyBonuses(st);
      var mult = 1 + (tr.kronBonusPct || 0);
      return Math.round(baseAmount * mult);
    },

    addKron: function (amount, state, opts) {
      var st = state || GAME_STATE.get();
      var finalAmount = amount;
      if (amount > 0 && !(opts && opts.ignoreTrophyBonus)) {
        finalAmount = this.calcKronReward(amount, st);
      }
      st.kron = Math.max(0, st.kron + finalAmount);
      return st.kron;
    },

    getDiceYearConfig: function (year) {
      var y = year === 3 ? 3 : (year === 2 ? 2 : 1);
      if (y === 1) return { year: 1, maxBet: 100, startBankroll: 150 };
      if (y === 2) return { year: 2, maxBet: 200, startBankroll: 300 };
      return { year: 3, maxBet: 300, startBankroll: 450 };
    },

    getDiceBankroll: function (state) {
      var st = state || GAME_STATE.get();
      var y = st.year || 1;
      var cfg = this.getDiceYearConfig(y);
      if (!st.diceBankroll || typeof st.diceBankroll !== 'object' || st.diceBankroll.year !== cfg.year) {
        st.diceBankroll = { year: cfg.year, kron: cfg.startBankroll };
      }
      if (typeof st.diceBankroll.kron !== 'number' || isNaN(st.diceBankroll.kron)) {
        st.diceBankroll.kron = cfg.startBankroll;
      }
      st.diceBankroll.kron = Math.max(0, Math.round(st.diceBankroll.kron));
      return st.diceBankroll.kron;
    },

    adjustDiceBankroll: function (delta, state) {
      var st = state || GAME_STATE.get();
      var cur = this.getDiceBankroll(st);
      st.diceBankroll.kron = Math.max(0, Math.round(cur + delta));
      return st.diceBankroll.kron;
    },

    getUpgradeTier: function (equipId, state) {
      var st = state || GAME_STATE.get();
      if (!st.upgrades || typeof st.upgrades[equipId] !== 'number') return 0;
      return st.upgrades[equipId];
    },

    getNextUpgrade: function (equipId, state) {
      var st = state || GAME_STATE.get();
      var def = getWorld().UPGRADES && getWorld().UPGRADES[equipId];
      if (!def || !Array.isArray(def.tiers)) return null;
      var curTier = this.getUpgradeTier(equipId, st);
      if (curTier >= def.tiers.length) return null;
      return def.tiers[curTier] || null;
    },

    canUpgrade: function (equipId, state) {
      var st = state || GAME_STATE.get();
      var world = getWorld();
      var def = world.UPGRADES && world.UPGRADES[equipId];
      if (!def) return { ok: false, reason: 'Geçersiz ekipman.', nextTier: null, currentTier: 0 };
      var curTier = this.getUpgradeTier(equipId, st);
      var nextTier = this.getNextUpgrade(equipId, st);
      if (!nextTier) {
        return { ok: false, reason: 'Maksimum kademeye ulaşıldı.', nextTier: null, currentTier: curTier };
      }
      if (st.kron < (nextTier.kronCost || 0)) {
        return { ok: false, reason: 'En az ' + nextTier.kronCost + ' Kron gerekiyor.', nextTier: nextTier, currentTier: curTier };
      }
      var mats = nextTier.materials || {};
      var matKeys = Object.keys(mats);
      for (var i = 0; i < matKeys.length; i++) {
        var mid = matKeys[i];
        var need = mats[mid];
        if (!this.hasItem(mid, need, st)) {
          var mName = world.ITEMS[mid] ? world.ITEMS[mid].name : mid;
          return { ok: false, reason: 'Eksik malzeme: ' + need + 'x ' + mName + '.', nextTier: nextTier, currentTier: curTier };
        }
      }
      return { ok: true, reason: '', nextTier: nextTier, currentTier: curTier };
    },

    purchaseUpgrade: function (equipId, state) {
      var st = state || GAME_STATE.get();
      var check = this.canUpgrade(equipId, st);
      if (!check.ok) return { ok: false, msg: check.reason };
      var nextTier = check.nextTier;
      if (nextTier.kronCost > 0) {
        this.addKron(-nextTier.kronCost, st, { ignoreTrophyBonus: true });
      }
      var mats = nextTier.materials || {};
      var self = this;
      Object.keys(mats).forEach(function (mid) {
        self.removeItem(mid, mats[mid], st);
      });
      if (!st.upgrades || typeof st.upgrades !== 'object') {
        st.upgrades = { steel_sword: 0, silver_sword: 0, bear_armor: 0 };
      }
      st.upgrades[equipId] = nextTier.tier;
      GAME_STATE.recalcMaxHp(st, true);
      SAVE_SYSTEM.saveAuto(st);
      return {
        ok: true,
        tier: nextTier.tier,
        upgrade: nextTier,
        msg: nextTier.name + ' dövüldü! (' + nextTier.desc + ')'
      };
    },

    hasTrophy: function (trophyId, state) {
      var st = state || GAME_STATE.get();
      return Array.isArray(st.trophies) && st.trophies.indexOf(trophyId) !== -1;
    },

    addTrophy: function (trophyId, state) {
      var st = state || GAME_STATE.get();
      var world = getWorld();
      if (!trophyId || !world.TROPHIES || !world.TROPHIES[trophyId]) return false;
      if (!Array.isArray(st.trophies)) st.trophies = [];
      if (st.trophies.indexOf(trophyId) !== -1) return false;
      st.trophies.push(trophyId);
      return true;
    },

    equipTrophy: function (trophyId, state) {
      var st = state || GAME_STATE.get();
      var world = getWorld();
      if (!trophyId) {
        if (!st.equippedTrophy) {
          return { ok: true, msg: 'Zaten takılı kupa yok.', trophy: null };
        }
        var prev = world.TROPHIES && world.TROPHIES[st.equippedTrophy];
        st.equippedTrophy = null;
        GAME_STATE.recalcMaxHp(st, false);
        SAVE_SYSTEM.saveAuto(st);
        return { ok: true, msg: (prev ? prev.name : 'Kupa') + ' çıkarıldı.', trophy: null };
      }
      if (!world.TROPHIES || !world.TROPHIES[trophyId]) {
        return { ok: false, msg: 'Geçersiz kupa.' };
      }
      if (!this.hasTrophy(trophyId, st)) {
        return { ok: false, msg: 'Bu kupa henüz elde edilmedi.' };
      }
      st.equippedTrophy = trophyId;
      GAME_STATE.recalcMaxHp(st, true);
      SAVE_SYSTEM.saveAuto(st);
      var tr = world.TROPHIES[trophyId];
      return { ok: true, msg: tr.name + ' takıldı (' + tr.bonusLabel + ').', trophy: tr };
    },

    unequipTrophy: function (state) {
      return this.equipTrophy(null, state);
    }
  };

  // ==================== ALCHEMY_ENGINE ====================
  var ALCHEMY_ENGINE = {
    getRecipeForOutput: function (itemId) {
      return getWorld().RECIPES.find(function (r) { return r.outputId === itemId; }) || null;
    },

    isBearToxicityBonusActive: function (state) {
      var st = state || GAME_STATE.get();
      return st.toxicity >= 50 && st.toxicity < 75;
    },

    canCraft: function (recipeId, state) {
      var st = state || GAME_STATE.get();
      var recipe = getWorld().RECIPES.find(function (r) { return r.id === recipeId; });
      if (!recipe) return false;
      return Object.keys(recipe.ingredients).every(function (ingId) {
        return INVENTORY_ENGINE.hasItem(ingId, recipe.ingredients[ingId], st);
      });
    },

    craft: function (recipeId, state) {
      var st = state || GAME_STATE.get();
      var recipe = getWorld().RECIPES.find(function (r) { return r.id === recipeId; });
      if (!recipe) return { ok: false, msg: 'Tarif bulunamadı.' };
      if (!this.canCraft(recipeId, st)) {
        return { ok: false, msg: 'Malzeme yetersiz.' };
      }
      Object.keys(recipe.ingredients).forEach(function (ingId) {
        INVENTORY_ENGINE.removeItem(ingId, recipe.ingredients[ingId], st);
      });
      INVENTORY_ENGINE.addItem(recipe.outputId, recipe.qty || 1, st);
      var outItem = getWorld().ITEMS[recipe.outputId];
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, msg: outItem.name + ' hazırlandı.' };
    },

    craftAndApplyOil: function (oilId, state) {
      var st = state || GAME_STATE.get();
      if (INVENTORY_ENGINE.hasItem(oilId, 1, st)) {
        return INVENTORY_ENGINE.applyOil(oilId, st);
      }
      var rec = this.getRecipeForOutput(oilId);
      if (!rec) return { ok: false, msg: 'Bu yağ için tarif yok.' };
      if (!this.canCraft(rec.id, st)) return { ok: false, msg: 'Bu yağı üretmek için malzeme yetersiz.' };
      var cr = this.craft(rec.id, st);
      if (!cr.ok) return cr;
      var ap = INVENTORY_ENGINE.applyOil(oilId, st);
      if (!ap.ok) return ap;
      return { ok: true, crafted: true, msg: getWorld().ITEMS[oilId].name + ' üretildi ve kılıca sürüldü (' + st.appliedOil.charges + ' darbe).' };
    },

    craftAndDrinkPotion: function (potionId, state, inCombat) {
      var st = state || GAME_STATE.get();
      var item = getWorld().ITEMS[potionId];
      if (!item || item.type !== 'potion') return { ok: false, msg: 'Geçersiz iksir.' };
      if (INVENTORY_ENGINE.hasItem(potionId, 1, st)) {
        return this.drinkPotion(potionId, st, inCombat);
      }
      var rec = this.getRecipeForOutput(potionId);
      if (!rec) return { ok: false, msg: 'Bu iksir için tarif yok.' };
      if (!this.canCraft(rec.id, st)) return { ok: false, msg: 'Bu iksiri üretmek için malzeme yetersiz.' };
      if (!item.clearsAll && st.toxicity + (item.toxicity || 0) > st.maxToxicity) {
        return { ok: false, msg: 'Toksisite sınırına çok yakınsın! Önce Beyaz Bal içmelisin.' };
      }
      var cr = this.craft(rec.id, st);
      if (!cr.ok) return cr;
      var dr = this.drinkPotion(potionId, st, inCombat);
      if (dr.ok) {
        dr.crafted = true;
        dr.msg = item.name + ' üretildi ve içildi. ' + dr.msg;
      }
      return dr;
    },

    autoPrepareForCombat: function (enemyId, state) {
      var st = state || GAME_STATE.get();
      var world = getWorld();
      var enemy = world.BESTIARY[enemyId];
      if (!enemy) return { ok: false, msg: 'Düşman bulunamadı.' };

      var steps = [];
      if (enemy.preferredSword && st.equippedWeapon !== enemy.preferredSword && INVENTORY_ENGINE.hasItem(enemy.preferredSword, 1, st)) {
        INVENTORY_ENGINE.equipWeapon(enemy.preferredSword, st);
        steps.push(world.ITEMS[enemy.preferredSword].name + ' çekildi');
      }

      if (enemy.weakOil && (!st.appliedOil || st.appliedOil.id !== enemy.weakOil)) {
        var oilRes = this.craftAndApplyOil(enemy.weakOil, st);
        if (oilRes.ok) {
          steps.push(world.ITEMS[enemy.weakOil].name + (oilRes.crafted ? ' üretilip sürüldü' : ' sürüldü'));
        }
      }

      if (st.hp < Math.round(st.maxHp * 0.75) && st.toxicity + 25 <= 74) {
        var swRes = this.craftAndDrinkPotion('potion_swallow', st, false);
        if (swRes.ok) steps.push('Kırlangıç içildi');
      }

      if (st.activePotions.thunderboltTurns <= 0 && st.toxicity + 30 <= 74) {
        var thRes = this.craftAndDrinkPotion('potion_thunderbolt', st, false);
        if (thRes.ok) steps.push('Yıldırım içildi');
      }

      if (!steps.length) {
        return { ok: true, msg: 'Kılıç, yağ ve iksir hazırlığın zaten uygun durumda.' };
      }
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, msg: 'Hazırlık tamamlandı: ' + steps.join(' · ') + '.' };
    },

    drinkPotion: function (potionId, state, inCombat) {
      var st = state || GAME_STATE.get();
      var item = getWorld().ITEMS[potionId];
      if (!item || item.type !== 'potion') {
        return { ok: false, msg: 'Bu eşya bir iksir değil.' };
      }
      if (!INVENTORY_ENGINE.hasItem(potionId, 1, st)) {
        return { ok: false, msg: item.name + ' çantada yok.' };
      }

      if (item.clearsAll) {
        INVENTORY_ENGINE.removeItem(potionId, 1, st);
        st.toxicity = 0;
        st.activePotions.catActive = false;
        st.activePotions.thunderboltTurns = 0;
        st.activePotions.swallowTurns = 0;
        SAVE_SYSTEM.saveAuto(st);
        return { ok: true, msg: 'Beyaz Bal içildi: toksisite ve tüm iksir etkileri sıfırlandı.', healed: 0 };
      }

      var toxGain = item.toxicity || 0;
      if (st.toxicity + toxGain > st.maxToxicity) {
        return { ok: false, msg: 'Toksisite sınırına çok yakınsın! Önce Beyaz Bal içmelisin.' };
      }

      INVENTORY_ENGINE.removeItem(potionId, 1, st);
      st.toxicity = clamp(st.toxicity + toxGain, 0, st.maxToxicity);

      var parts = [item.name + ' içildi (+' + toxGain + ' Toksisite).'];
      var healed = 0;
      if (item.heal) {
        var beforeHp = st.hp;
        st.hp = clamp(st.hp + item.heal, 0, st.maxHp);
        healed = st.hp - beforeHp;
        parts.push('+' + healed + ' Can.');
      }
      if (item.regenTurns) {
        st.activePotions.swallowTurns = Math.max(st.activePotions.swallowTurns, item.regenTurns);
      }
      if (item.buffTurns) {
        st.activePotions.thunderboltTurns = Math.max(st.activePotions.thunderboltTurns, item.buffTurns);
        parts.push('Hasar +' + Math.round(item.dmgBonus * 100) + '%.');
      }
      if (item.revealsDark) {
        st.activePotions.catActive = true;
        parts.push('Karanlık görüş açık.');
      }

      var toxNote = this.applyToxicityConsequences(st, !inCombat);
      if (toxNote) parts.push(toxNote);

      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, msg: parts.join(' '), healed: healed, died: st.hp <= 0 };
    },

    applyToxicityConsequences: function (state, dealImmediateTick) {
      var st = state || GAME_STATE.get();
      if (st.toxicity >= 75) {
        if (dealImmediateTick) {
          st.hp = clamp(st.hp - 6, 0, st.maxHp);
          if (st.hp <= 0) {
            st.phase = 'death';
            st.combat = null;
          }
          return 'Aşırı toksisite kanını yakıyor! (-6 Can)';
        }
        return 'Dikkat: Toksisite kritik seviyede (%75+). Her tur -6 Can kaybedeceksin.';
      }
      if (st.toxicity >= 50) {
        return 'Ayı Okulu Dayanıklılığı (%50–74 Toksisite): Kılıç ve karşı darbe hasarın +%15 arttı.';
      }
      return '';
    },

    meditate: function (state, opts) {
      var st = state || GAME_STATE.get();
      var options = opts || {};
      var consumedLabel = '';

      if (!options.free) {
        if (st.phase === 'combat') {
          return { ok: false, msg: 'Savaş sırasında meditasyon yapılamaz.' };
        }
        if (INVENTORY_ENGINE.hasItem('dwarven_spirit', 1, st)) {
          INVENTORY_ENGINE.removeItem('dwarven_spirit', 1, st);
          consumedLabel = '1 Cüce Alkolü harcandı. ';
        } else if (INVENTORY_ENGINE.hasItem('alcohest', 1, st)) {
          INVENTORY_ENGINE.removeItem('alcohest', 1, st);
          consumedLabel = '1 Alkohest harcandı. ';
        } else {
          return { ok: false, msg: 'Meditasyon için Cüce Alkolü veya Alkohest gerekiyor.' };
        }
      }

      st.hp = st.maxHp;
      st.toxicity = 0;
      st.activePotions.catActive = false;
      st.activePotions.thunderboltTurns = 0;
      st.activePotions.swallowTurns = 0;
      SAVE_SYSTEM.saveAuto(st);
      return {
        ok: true,
        msg: consumedLabel + 'Meditasyon tamamlandı: Can tamamen yenilendi, toksisite sıfırlandı.'
      };
    }
  };

  // ==================== MERCHANT_ENGINE ====================
  var MERCHANT_ENGINE = {
    // Kırık Testi ana hikâye tezgâhlarına yıllara göre eklenen nadir simya malzemeleri
    // (story-y*.js dosyalarına dokunmadan dinamik birleştirilir)
    YEARLY_TAVERN_EXTRAS: {
      y1_n02_tavern: [
        { itemId: 'monster_essence', price: 26, stock: 2 },
        { itemId: 'wolfsbane', price: 22, stock: 1 }
      ],
      y2_n03_tavern: [
        { itemId: 'monster_essence', price: 24, stock: 3 },
        { itemId: 'alcohest', price: 28, stock: 3 }
      ],
      y3_n02_tavern: [
        { itemId: 'monster_essence', price: 22, stock: 4 },
        { itemId: 'crow_eye', price: 15, stock: 2 },
        { itemId: 'potion_white_honey', price: 40, stock: 1 }
      ]
    },

    getFreeTavernMerchant: function (year) {
      var y = year === 3 ? 3 : (year === 2 ? 2 : 1);
      if (y === 1) {
        return {
          name: 'Kırık Testi Tezgâhı',
          npcId: 'npc_lenka',
          factionId: 'villagers',
          greeting: "Tezgâhın altında ot, alkol ve nadir simya özlerinden birkaç şişe ayırdım, Witcher. Yola çıkmadan göz at.",
          items: [
            { itemId: 'dwarven_spirit', price: 18, stock: 3 },
            { itemId: 'alcohest', price: 28, stock: 2 },
            { itemId: 'celandine', price: 12, stock: 3 },
            { itemId: 'arenaria', price: 14, stock: 2 },
            { itemId: 'crow_eye', price: 15, stock: 2 },
            { itemId: 'wolfsbane', price: 22, stock: 1 },
            { itemId: 'monster_essence', price: 26, stock: 2 },
            { itemId: 'potion_swallow', price: 32, stock: 1 },
            { itemId: 'oil_necrophage', price: 36, stock: 1 }
          ]
        };
      }
      if (y === 2) {
        return {
          name: 'Kırık Testi · İkmal Tezgâhı',
          npcId: 'npc_lenka',
          factionId: 'villagers',
          greeting: "Yaz sıcağı otları kuruttu ama nadir simya malzemelerini senin için ayrı rafta tuttum.",
          items: [
            { itemId: 'dwarven_spirit', price: 18, stock: 3 },
            { itemId: 'alcohest', price: 28, stock: 3 },
            { itemId: 'celandine', price: 12, stock: 3 },
            { itemId: 'arenaria', price: 14, stock: 2 },
            { itemId: 'crow_eye', price: 15, stock: 2 },
            { itemId: 'wolfsbane', price: 24, stock: 2 },
            { itemId: 'monster_essence', price: 24, stock: 3 },
            { itemId: 'potion_swallow', price: 32, stock: 1 },
            { itemId: 'potion_thunderbolt', price: 38, stock: 1 },
            { itemId: 'oil_specter', price: 42, stock: 1 },
            { itemId: 'oil_relict', price: 52, stock: 1 }
          ]
        };
      }
      return {
        name: 'Kırık Testi · Son Hazırlık Tezgâhı',
        npcId: 'npc_lenka',
        factionId: 'villagers',
        greeting: "Köyde herkes kapısını sürgülüyor. Nadir özler, alkohest ve şişeler burada — işini şansa bırakma.",
        items: [
          { itemId: 'dwarven_spirit', price: 18, stock: 3 },
          { itemId: 'alcohest', price: 26, stock: 3 },
          { itemId: 'celandine', price: 12, stock: 3 },
          { itemId: 'arenaria', price: 14, stock: 2 },
          { itemId: 'crow_eye', price: 15, stock: 2 },
          { itemId: 'wolfsbane', price: 22, stock: 3 },
          { itemId: 'monster_essence', price: 22, stock: 4 },
          { itemId: 'potion_swallow', price: 32, stock: 2 },
          { itemId: 'potion_thunderbolt', price: 38, stock: 1 },
          { itemId: 'potion_white_honey', price: 40, stock: 1 },
          { itemId: 'oil_relict', price: 50, stock: 1 }
        ]
      };
    },

    getMerchantConfig: function (nodeId, state) {
      var st = state || GAME_STATE.get();
      var node = STORY_ENGINE.getNode(nodeId, st);
      if (!node || !node.merchant || !Array.isArray(node.merchant.items)) return null;
      var base = node.merchant;
      var extras = this.YEARLY_TAVERN_EXTRAS[nodeId];
      if (!extras || !extras.length) {
        return base;
      }
      var merged = base.items.map(function (it) {
        return { itemId: it.itemId, price: it.price, stock: it.stock };
      });
      extras.forEach(function (ex) {
        var existing = merged.find(function (m) { return m.itemId === ex.itemId; });
        if (existing) {
          if (ex.stock > existing.stock) existing.stock = ex.stock;
        } else {
          merged.push({ itemId: ex.itemId, price: ex.price, stock: ex.stock });
        }
      });
      return {
        name: base.name,
        npcId: base.npcId,
        factionId: base.factionId,
        greeting: base.greeting,
        items: merged
      };
    },

    _getStockKey: function (nodeId, state) {
      var st = state || GAME_STATE.get();
      if (nodeId === FREE_ROAM.TAVERN_NODE_ID) {
        var y = (st && st.year === 3) ? 3 : ((st && st.year === 2) ? 2 : 1);
        return nodeId + '_y' + y;
      }
      return nodeId;
    },

    _ensureStocks: function (nodeId, state) {
      var st = state || GAME_STATE.get();
      var merchant = this.getMerchantConfig(nodeId, st);
      if (!merchant || !Array.isArray(merchant.items)) return null;
      if (!st.merchantStocks || typeof st.merchantStocks !== 'object') {
        st.merchantStocks = {};
      }
      var stockKey = this._getStockKey(nodeId, st);
      if (!st.merchantStocks[stockKey]) {
        st.merchantStocks[stockKey] = {};
      }
      merchant.items.forEach(function (entry) {
        if (typeof st.merchantStocks[stockKey][entry.itemId] !== 'number') {
          st.merchantStocks[stockKey][entry.itemId] = typeof entry.stock === 'number' ? entry.stock : 1;
        }
      });
      return st.merchantStocks[stockKey];
    },

    getPricingInfo: function (nodeId, state) {
      var st = state || GAME_STATE.get();
      var m = this.getMerchantConfig(nodeId, st);
      var world = getWorld();
      var factionId = (m && m.factionId) || 'villagers';
      var npcId = m && m.npcId ? m.npcId : null;
      var rep = (st.reputation && typeof st.reputation[factionId] === 'number') ? st.reputation[factionId] : 50;
      var repDelta = rep - 50;
      var npcDef = npcId && world.NPCS ? world.NPCS[npcId] : null;
      var baseAtt = npcDef ? npcDef.initialAttitude : 45;
      var curAtt = (npcId && st.npcAttitudes && typeof st.npcAttitudes[npcId] === 'number') ? st.npcAttitudes[npcId] : null;
      var attDelta = curAtt !== null ? (curAtt - baseAtt) : 0;

      var score = npcId ? (repDelta * 0.6 + attDelta * 0.8) : repDelta;
      var mult = 1.0;
      var pct = 0;
      var tag = 'Standart';
      var kind = 'neutral';
      var reasonParts = [];

      var fName = world.FACTIONS[factionId] ? world.FACTIONS[factionId].name : factionId;
      reasonParts.push(fName + ': ' + rep);
      if (npcDef && curAtt !== null) {
        reasonParts.push(npcDef.name + ' Tavrı: ' + curAtt);
      }

      if (score >= 16 || (rep >= 65 && (curAtt === null || curAtt >= 55))) {
        mult = 0.80;
        pct = -20;
        tag = '-%20 Dost İndirimi';
        kind = 'discount';
      } else if (score >= 7 || rep >= 58 || (curAtt !== null && curAtt >= 58)) {
        mult = 0.90;
        pct = -10;
        tag = '-%10 İtibar İndirimi';
        kind = 'discount';
      } else if (score <= -16 || rep <= 28 || (curAtt !== null && curAtt <= 22)) {
        mult = 1.25;
        pct = 25;
        tag = '+%25 Hasım Zammı';
        kind = 'markup';
      } else if (score <= -7 || rep <= 36 || (curAtt !== null && curAtt <= baseAtt - 10)) {
        mult = 1.15;
        pct = 15;
        tag = '+%15 Soğuk Tavır';
        kind = 'markup';
      }

      return {
        mult: mult,
        pct: pct,
        tag: tag,
        kind: kind,
        factionId: factionId,
        npcId: npcId,
        summary: reasonParts.join(' · ')
      };
    },

    getCatalog: function (nodeId, state) {
      var st = state || GAME_STATE.get();
      var merchant = this.getMerchantConfig(nodeId, st);
      var world = getWorld();
      if (!merchant) return [];
      var stocks = this._ensureStocks(nodeId, st);
      var pricing = this.getPricingInfo(nodeId, st);
      return merchant.items.map(function (entry) {
        var finalPrice = Math.max(1, Math.round(entry.price * pricing.mult));
        return {
          itemId: entry.itemId,
          basePrice: entry.price,
          price: finalPrice,
          priceTag: pricing.tag,
          priceKind: pricing.kind,
          pricingInfo: pricing,
          stock: stocks[entry.itemId],
          maxStock: entry.stock,
          item: world.ITEMS[entry.itemId] || null
        };
      });
    },

    buyItem: function (nodeId, itemId, state) {
      var st = state || GAME_STATE.get();
      var merchant = this.getMerchantConfig(nodeId, st);
      var world = getWorld();
      if (!merchant) return { ok: false, msg: 'Bu sahnede tüccar yok.' };

      var stocks = this._ensureStocks(nodeId, st);
      var entry = merchant.items.find(function (e) { return e.itemId === itemId; });
      if (!entry || !world.ITEMS[itemId]) return { ok: false, msg: 'Ürün bulunamadı.' };

      if ((stocks[itemId] || 0) <= 0) {
        return { ok: false, msg: 'Bu ürün tükendi.' };
      }

      var pricing = this.getPricingInfo(nodeId, st);
      var finalPrice = Math.max(1, Math.round(entry.price * pricing.mult));
      if (st.kron < finalPrice) {
        return { ok: false, msg: 'En az ' + finalPrice + ' Kron gerekiyor' };
      }

      INVENTORY_ENGINE.addKron(-finalPrice, st, { ignoreTrophyBonus: true });
      stocks[itemId] -= 1;
      INVENTORY_ENGINE.addItem(itemId, 1, st);
      SAVE_SYSTEM.saveAuto(st);
      return {
        ok: true,
        price: finalPrice,
        msg: world.ITEMS[itemId].name + ' alındı (-' + finalPrice + ' Kron).'
      };
    }
  };

  // ==================== FREE_ROAM (SERBEST KÖY ERİŞİMİ) ====================
  var FREE_ROAM = {
    SQUARE_NODE_ID: 'free_vranica_square',
    TAVERN_NODE_ID: 'free_broken_jug',
    NOTICE_BOARD_COORDS: { x: 31, y: 48 },
    FORGE_COORDS: { x: 49, y: 47, scale: 0.11 },

    // Kritik savaş, kuşatma ve bodrum sahnelerinde serbest köy gezisi kilitlidir
    LOCKED_NODES: {
      y1_n03_marsh: true,
      y1_n06_verdict: true,
      y2_n01_rye: true,
      y2_n02_marsh: true,
      y3_n03_manor: true,
      y3_n04_cellar: true,
      y3_n04b_judgment: true
    },

    isFreeRoamNode: function (nodeId) {
      return nodeId === this.SQUARE_NODE_ID || nodeId === this.TAVERN_NODE_ID;
    },

    canAccess: function (state) {
      var st = state || GAME_STATE.get();
      if (!st || st.phase !== 'story') {
        return { ok: false, hidden: true, locked: true, inFreeRoam: false, reason: 'Bu ekranda hızlı seyahat kullanılamaz.' };
      }
      if (APP.CONTRACT_ENGINE && APP.CONTRACT_ENGINE.isContractNode(st.currentNode)) {
        return { ok: false, hidden: false, locked: true, inFreeRoam: false, reason: 'Aktif yan kontrat avı sırasında hızlı seyahat kilitlidir.' };
      }
      if (this.isFreeRoamNode(st.currentNode)) {
        return { ok: true, hidden: false, locked: false, inFreeRoam: true, reason: '' };
      }
      var storyNode = getStory().NODES[st.currentNode];
      if (this.LOCKED_NODES[st.currentNode] || (storyNode && storyNode.sceneId === 'manor_cellar')) {
        return {
          ok: false,
          hidden: false,
          locked: true,
          inFreeRoam: false,
          reason: 'Kritik savaş, kuşatma veya bodrum sahnesinde hızlı seyahat kilitlidir.'
        };
      }
      return { ok: true, hidden: false, locked: false, inFreeRoam: false, reason: '' };
    },

    getReturnNodeInfo: function (state) {
      var st = state || GAME_STATE.get();
      var retId = (st && st.freeRoamReturnNode && getStory().NODES[st.freeRoamReturnNode])
        ? st.freeRoamReturnNode
        : getWorld().START_NODE;
      var retNode = getStory().NODES[retId];
      var sc = retNode && getWorld().SCENES[retNode.sceneId] ? getWorld().SCENES[retNode.sceneId] : null;
      return {
        nodeId: retId,
        title: retNode ? retNode.title : 'Ana Görev',
        sceneTitle: sc ? sc.title : ''
      };
    },

    getNode: function (nodeId, state) {
      if (!this.isFreeRoamNode(nodeId)) return null;
      var st = state || GAME_STATE.get();
      var year = (st && typeof st.year === 'number') ? st.year : 1;
      var season = (st && st.season) ? st.season : (year === 2 ? 'Yaz' : 'Sonbahar');
      var retInfo = this.getReturnNodeInfo(st);

      if (nodeId === this.SQUARE_NODE_ID) {
        var sqWeather = year === 2
          ? { effect: 'none', label: 'Bunaltıcı' }
          : (year === 3 ? { effect: 'fog', label: 'Sisli' } : { effect: 'rain', label: 'Yağmurlu' });
        var sqParas = year === 2
          ? [
              "Vranica meydanında tozlu yaz sıcağı asılı. Çitin yanındaki ilan panosu yeni duyurularla kabarmış; sundurmanın altında Demirci Usta Branko'nun örsünden ağır çekiç sesleri yükseliyor.",
              "Ana soruşturmadan kısa bir nefes alıp kılıç ve zırhını güçlendirebilir, ilan panosuna bakabilir ya da Kırık Testi'ne geçebilirsin."
            ]
          : (year === 3
            ? [
                "Üçüncü yılın soğuk sisi Vranica meydanına çökmüş. İlan panosunun tahtası yağmurdan kararmış, ama Branko'nun ocağındaki köz hâlâ harlı yanıyor.",
                "Son hesaplaşmaya girmeden önce kılıçlarını ve Ayı Zırhı'nı gözden geçirebilir, ya da Kırık Testi tezgâhından ikmal yapabilirsin."
              ]
            : [
                "Yağmur Vranica meydanının çamurunu ağırlaştırıyor. Soldaki ahşap ilan panosunda ıslak kâğıtlar rüzgârda kıpırdanırken, sundurmanın altında Demirci Usta Branko'nun ocağından duman yükseliyor.",
                "İstediğin zaman Branko'nun tezgâhında silah ve zırhını güçlendirebilir, ilan panosuna göz atabilir ya da Kırık Testi'ne geçebilirsin."
              ]);

        return {
          id: this.SQUARE_NODE_ID,
          isFreeRoam: true,
          year: year,
          season: season,
          sceneId: 'velen_square_y1',
          title: 'Vranica Meydanı · Serbest Gezi',
          weatherEffect: sqWeather.effect,
          weatherLabel: sqWeather.label,
          speakerId: 'protagonist',
          objective: "Demirci Usta Branko'nun ocağında ekipmanını yükselt, İlan Panosu'nu kontrol et veya Kırık Testi'ne geç.",
          paragraphs: sqParas,
          hotspots: [
            {
              id: 'free_notice_board',
              x: this.NOTICE_BOARD_COORDS.x,
              y: this.NOTICE_BOARD_COORDS.y,
              label: 'İlan Panosu',
              actionType: 'notice_board',
              observation: "Vranica Meydanı'nın ahşap ilan panosu."
            }
          ],
          sceneNpcs: [
            {
              npcId: 'npc_branko',
              label: 'Demirci Usta Branko',
              x: this.FORGE_COORDS.x,
              y: this.FORGE_COORDS.y,
              scale: this.FORGE_COORDS.scale,
              flip: false,
              verb: 'Demirci'
            }
          ],
          topics: [
            {
              id: 'free_branko_craft',
              npcId: 'npc_branko',
              label: 'Ocağında ne tür işler çıkarıyorsun?',
              exchanges: [
                { speaker: 'Varek', text: "Ayı Okulu çeliği ağır, gümüş namlu da ince ayar ister. Buralarda ikisine birden el sürebilen pek kalmadı." },
                { speaker: 'Demirci Usta Branko', text: "Köyün dedikodusu beni ilgilendirmez, Witcher. Kömürüm sağlam, çekicim ağırdır. Kronunu ve özünü getir; çeliğini biler, gümüşüne rün basar, zırhının dikişini pekiştiririm." }
              ]
            }
          ],
          choices: [
            {
              id: 'free_go_tavern',
              label: "Kırık Testi Meyhanesi'ne Geç",
              tag: 'Hızlı Seyahat',
              freeRoamTarget: this.TAVERN_NODE_ID
            },
            {
              id: 'free_return_story',
              label: 'Ana Göreve Dön — ' + retInfo.title,
              tag: 'Ana Hikâye',
              freeRoamReturn: true
            }
          ]
        };
      }

      // Kırık Testi Meyhanesi (Serbest Gezi)
      var tavParas = [
        "Kırık Testi'nin ocağı harlı yanıyor; ardıç ve sıcak arpa kokusu dışarıdaki nemi dağıtıyor. Tezgâhın arkasında Lenka şişeleri diziyor, masanın kenarında Stach zar kupasını çeviriyor.",
        "Yolculuğa dönmeden önce nadir simya malzemeleri ve iksirler alabilir, birkaç el zar atabilir veya meydana çıkıp Demirci Branko'ya uğrayabilirsin."
      ];

      return {
        id: this.TAVERN_NODE_ID,
        isFreeRoam: true,
        year: year,
        season: season,
        sceneId: 'broken_jug_tavern',
        title: 'Kırık Testi · Serbest Gezi',
        weatherEffect: 'candle',
        weatherLabel: 'Ocak Sıcaklığı',
        speakerId: 'protagonist',
        objective: "Lenka'nın tezgâhından ikmal ve nadir simya malzemeleri al, Stach ile zar oyna veya meydana çık.",
        paragraphs: tavParas,
        hotspots: [],
        sceneNpcs: [
          {
            npcId: 'npc_stach',
            label: 'Stach',
            x: 49,
            y: 82,
            scale: 0.36,
            flip: true,
            verb: 'Zar Oyna'
          },
          {
            npcId: 'npc_lenka',
            label: 'Lenka',
            x: 69,
            y: 88,
            scale: 0.39,
            flip: true,
            verb: 'Tezgâh'
          }
        ],
        merchant: MERCHANT_ENGINE.getFreeTavernMerchant(year),
        topics: [],
        choices: [
          {
            id: 'free_go_square',
            label: "Vranica Meydanı'na Çık",
            tag: 'Hızlı Seyahat',
            freeRoamTarget: this.SQUARE_NODE_ID
          },
          {
            id: 'free_return_story',
            label: 'Ana Göreve Dön — ' + retInfo.title,
            tag: 'Ana Hikâye',
            freeRoamReturn: true
          }
        ]
      };
    },

    enterHub: function (hubId, state) {
      var st = state || GAME_STATE.get();
      var targetId = hubId === 'tavern' || hubId === this.TAVERN_NODE_ID
        ? this.TAVERN_NODE_ID
        : this.SQUARE_NODE_ID;
      var access = this.canAccess(st);
      if (!access.ok) {
        return { ok: false, msg: access.reason };
      }
      if (!this.isFreeRoamNode(st.currentNode)) {
        st.freeRoamReturnNode = st.currentNode;
      } else if (!st.freeRoamReturnNode || !getStory().NODES[st.freeRoamReturnNode]) {
        st.freeRoamReturnNode = getWorld().START_NODE;
      }
      st.phase = 'story';
      st.currentNode = targetId;
      st.activeInterlude = null;
      st.activeEnding = null;
      var node = this.getNode(targetId, st);
      st.lastObservation = node ? node.objective : 'Serbest köy gezisi.';
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, node: node };
    },

    returnToStory: function (state) {
      var st = state || GAME_STATE.get();
      if (!this.isFreeRoamNode(st.currentNode)) {
        return { ok: false, msg: 'Zaten ana görev sahnesindesin.' };
      }
      var retInfo = this.getReturnNodeInfo(st);
      st.freeRoamReturnNode = null;
      var res = STORY_ENGINE.enterNode(retInfo.nodeId, st);
      if (!res.ok) return res;
      return { ok: true, nodeId: retInfo.nodeId, node: res.node };
    }
  };

  // ==================== STORY_ENGINE ====================
  var STORY_ENGINE = {
    getNode: function (nodeId, state) {
      if (!nodeId) return null;
      var storyNodes = getStory().NODES;
      if (storyNodes && storyNodes[nodeId]) {
        return storyNodes[nodeId];
      }
      if (FREE_ROAM.isFreeRoamNode(nodeId)) {
        return FREE_ROAM.getNode(nodeId, state);
      }
      if (APP.CONTRACT_ENGINE && APP.CONTRACT_ENGINE.isContractNode(nodeId)) {
        return APP.CONTRACT_ENGINE.getTrackingNode(state);
      }
      return null;
    },

    checkCondition: function (cond, state) {
      if (!cond) return { ok: true, reason: '' };
      var st = state || GAME_STATE.get();
      var world = getWorld();

      if (cond.flags) {
        var flagKeys = Object.keys(cond.flags);
        for (var i = 0; i < flagKeys.length; i++) {
          var fk = flagKeys[i];
          if (st.flags[fk] !== cond.flags[fk]) {
            return { ok: false, reason: 'Gerekli koşul sağlanmadı.' };
          }
        }
      }

      if (cond.notFlags) {
        var nfKeys = Object.keys(cond.notFlags);
        for (var ni = 0; ni < nfKeys.length; ni++) {
          var nfk = nfKeys[ni];
          if (st.flags[nfk] === cond.notFlags[nfk]) {
            return { ok: false, reason: 'Önceki bir karar bu yolu kapattı.' };
          }
        }
      }

      if (cond.anyFlag) {
        var anyF = cond.anyFlag.some(function (f) { return !!st.flags[f]; });
        if (!anyF) return { ok: false, reason: 'Önce gerekli gelişmeyi tetiklemelisin.' };
      }

      if (cond.clues) {
        for (var ci = 0; ci < cond.clues.length; ci++) {
          if (st.clues.indexOf(cond.clues[ci]) === -1) {
            return { ok: false, reason: 'Eksik ipucu gerekiyor.' };
          }
        }
      }

      if (cond.anyClue) {
        var anyC = cond.anyClue.some(function (c) { return st.clues.indexOf(c) !== -1; });
        if (!anyC) return { ok: false, reason: 'Önce ilgili ipucunu bulmalısın.' };
      }

      if (cond.minClueCount && st.clues.length < cond.minClueCount) {
        return { ok: false, reason: 'En az ' + cond.minClueCount + ' ipucu gerekiyor (' + st.clues.length + '/' + cond.minClueCount + ').' };
      }

      if (cond.items) {
        for (var ii = 0; ii < cond.items.length; ii++) {
          var reqItem = cond.items[ii];
          if (!INVENTORY_ENGINE.hasItem(reqItem, 1, st)) {
            var nm = world.ITEMS[reqItem] ? world.ITEMS[reqItem].name : reqItem;
            return { ok: false, reason: 'Gerekli eşya: ' + nm };
          }
        }
      }

      if (cond.potionActive && cond.potionActive === 'potion_cat') {
        if (!st.activePotions.catActive) {
          return { ok: false, reason: 'Kedi iksiri etkin olmalı.' };
        }
      }

      if (cond.anyItem) {
        var hasAny = cond.anyItem.some(function (id) { return INVENTORY_ENGINE.hasItem(id, 1, st); });
        var hasOrPot = cond.orPotion === 'potion_cat' && st.activePotions.catActive;
        if (!hasAny && !hasOrPot) {
          return { ok: false, reason: 'Gerekli araç veya Kedi iksiri yok.' };
        }
      }

      if (typeof cond.minKron === 'number' && st.kron < cond.minKron) {
        return { ok: false, reason: 'En az ' + cond.minKron + ' Kron gerekiyor' };
      }

      if (cond.minRep) {
        var rKeys = Object.keys(cond.minRep);
        for (var ri = 0; ri < rKeys.length; ri++) {
          var rk = rKeys[ri];
          if ((st.reputation[rk] || 0) < cond.minRep[rk]) {
            var rfName = world.FACTIONS[rk] ? world.FACTIONS[rk].name : rk;
            return { ok: false, reason: rfName + ' itibarı en az ' + cond.minRep[rk] + ' olmalı.' };
          }
        }
      }

      if (cond.maxRep) {
        var mrKeys = Object.keys(cond.maxRep);
        for (var mri = 0; mri < mrKeys.length; mri++) {
          var mrk = mrKeys[mri];
          if ((st.reputation[mrk] || 0) > cond.maxRep[mrk]) {
            var mrfName = world.FACTIONS[mrk] ? world.FACTIONS[mrk].name : mrk;
            return { ok: false, reason: mrfName + ' itibarı en fazla ' + cond.maxRep[mrk] + ' olmalı.' };
          }
        }
      }

      if (cond.minAttitude) {
        var aKeys = Object.keys(cond.minAttitude);
        for (var ai = 0; ai < aKeys.length; ai++) {
          var ak = aKeys[ai];
          if ((st.npcAttitudes[ak] || 0) < cond.minAttitude[ak]) {
            var anName = world.NPCS[ak] ? world.NPCS[ak].name : ak;
            return { ok: false, reason: anName + ' tavrı en az ' + cond.minAttitude[ak] + ' olmalı.' };
          }
        }
      }

      if (cond.maxAttitude) {
        var maKeys = Object.keys(cond.maxAttitude);
        for (var mai = 0; mai < maKeys.length; mai++) {
          var mak = maKeys[mai];
          if ((st.npcAttitudes[mak] || 0) > cond.maxAttitude[mak]) {
            var manName = world.NPCS[mak] ? world.NPCS[mak].name : mak;
            return { ok: false, reason: manName + ' tavrı en fazla ' + cond.maxAttitude[mak] + ' olmalı.' };
          }
        }
      }

      if (cond.askedTopic) {
        if (st.askedTopics.indexOf(cond.askedTopic) === -1) {
          return { ok: false, reason: 'Önce ilgili soru sorulmalı.' };
        }
      }

      if (cond.askedTopics && Array.isArray(cond.askedTopics)) {
        for (var ati = 0; ati < cond.askedTopics.length; ati++) {
          if (st.askedTopics.indexOf(cond.askedTopics[ati]) === -1) {
            return { ok: false, reason: 'Önce gerekli sorgular tamamlanmalı.' };
          }
        }
      }

      if (cond.notAskedTopic) {
        if (st.askedTopics.indexOf(cond.notAskedTopic) !== -1) {
          return { ok: false, reason: 'Bu konu zaten soruldu.' };
        }
      }

      if (cond.hasBestiary) {
        var reqBest = Array.isArray(cond.hasBestiary) ? cond.hasBestiary : [cond.hasBestiary];
        for (var bi = 0; bi < reqBest.length; bi++) {
          var bid = reqBest[bi];
          if (st.bestiary.indexOf(bid) === -1) {
            var bName = world.BESTIARY[bid] ? world.BESTIARY[bid].name : bid;
            return { ok: false, reason: 'Bestiary kaydı gerekiyor: ' + bName };
          }
        }
      }

      return { ok: true, reason: '' };
    },

    checkActionRequirements: function (actionObj, state) {
      var st = state || GAME_STATE.get();
      if (actionObj && actionObj.requires) {
        var baseCheck = this.checkCondition(actionObj.requires, st);
        if (!baseCheck.ok) return baseCheck;
      }
      if (actionObj && typeof actionObj.costKron === 'number' && actionObj.costKron > 0) {
        if (st.kron < actionObj.costKron) {
          return { ok: false, reason: 'En az ' + actionObj.costKron + ' Kron gerekiyor' };
        }
      }
      return { ok: true, reason: '' };
    },

    getTopicState: function (topic, state) {
      var st = state || GAME_STATE.get();
      if (!topic) return { visible: false, locked: false, reason: '' };

      if (topic.hideIf && this.checkCondition(topic.hideIf, st).ok) {
        return { visible: false, locked: false, reason: '' };
      }

      // Kron dışındaki gereksinimler sağlanmıyorsa konu gizli kalır
      if (topic.requires) {
        var nonKron = {};
        Object.keys(topic.requires).forEach(function (k) {
          if (k !== 'minKron') nonKron[k] = topic.requires[k];
        });
        if (Object.keys(nonKron).length > 0) {
          var nonKronCheck = this.checkCondition(nonKron, st);
          if (!nonKronCheck.ok) {
            return { visible: false, locked: false, reason: nonKronCheck.reason };
          }
        }
      }

      // Kron gereksinimi (costKron veya requires.minKron) yetersizse kilitli görünür
      var neededKron = 0;
      if (typeof topic.costKron === 'number' && topic.costKron > neededKron) {
        neededKron = topic.costKron;
      }
      if (topic.requires && typeof topic.requires.minKron === 'number' && topic.requires.minKron > neededKron) {
        neededKron = topic.requires.minKron;
      }
      if (neededKron > 0 && st.kron < neededKron) {
        return { visible: true, locked: true, reason: 'En az ' + neededKron + ' Kron gerekiyor' };
      }

      return { visible: true, locked: false, reason: '' };
    },

    getCharacterInfo: function (charId) {
      var world = getWorld();
      if (!charId) return null;
      if (charId === 'protagonist') {
        return {
          id: 'protagonist',
          name: world.PROTAGONIST.name,
          role: world.PROTAGONIST.role,
          monogram: world.PROTAGONIST.monogram,
          portraitBase: world.PROTAGONIST.portraitBase,
          spriteBase: world.PROTAGONIST.spriteBase || 'assets/sprites/protagonist',
          fullSpriteBase: world.PROTAGONIST.fullSpriteBase || 'assets/sprites_full/protagonist',
          isMainNpc: false
        };
      }
      if (world.NPCS && world.NPCS[charId]) {
        var n = world.NPCS[charId];
        return {
          id: n.id,
          name: n.name,
          role: n.role,
          monogram: n.monogram,
          portraitBase: n.portraitBase,
          spriteBase: n.spriteBase || ('assets/sprites/' + n.id),
          fullSpriteBase: n.fullSpriteBase || ('assets/sprites_full/' + n.id),
          isMainNpc: true
        };
      }
      if (world.SIDE_SPEAKERS && world.SIDE_SPEAKERS[charId]) {
        var s = world.SIDE_SPEAKERS[charId];
        return {
          id: s.id,
          name: s.name,
          role: s.role,
          location: s.location || null,
          monogram: s.monogram,
          portraitBase: s.portraitBase || null,
          spriteBase: s.spriteBase || ('assets/sprites/' + s.id),
          fullSpriteBase: s.fullSpriteBase || ('assets/sprites_full/' + s.id),
          isMainNpc: false,
          isServiceNpc: !!s.isServiceNpc
        };
      }
      return null;
    },

    resolveSpeakerId: function (speakerName, fallbackNpcId) {
      if (!speakerName) return fallbackNpcId || 'protagonist';
      var map = {
        'Varek': 'protagonist',
        'Hlavac': 'npc_hlavac',
        'Çavuş Hlavac': 'npc_hlavac',
        'Bogdan Hlavac': 'npc_hlavac',
        'Çavuş Bogdan Hlavac': 'npc_hlavac',
        'Ignacy': 'npc_ignacy',
        'Rahip Ignacy': 'npc_ignacy',
        'Halszka': 'npc_halszka',
        'Leydi Halszka': 'npc_halszka',
        'Leydi Halszka Morvan': 'npc_halszka',
        'Zbyszek': 'npc_zbyszek',
        'Zbyszek Kamień': 'npc_zbyszek',
        'Lenka': 'npc_lenka',
        'Wrona': 'npc_wrona',
        'Nine': 'npc_wrona',
        'Nine Wrona': 'npc_wrona',
        'Dariusz': 'npc_dariusz',
        'Dariusz Morvan': 'npc_dariusz',
        'Dorota': 'npc_dorota',
        'Witek': 'npc_witek',
        'Jurek': 'npc_jurek',
        'Cadı Avcısı': 'npc_hunter',
        'Ebedi Ateş Cadı Avcısı': 'npc_hunter',
        'Branko': 'npc_branko',
        'Usta Branko': 'npc_branko',
        'Demirci Branko': 'npc_branko',
        'Demirci Usta Branko': 'npc_branko',
        'Stach': 'npc_stach',
        'Bahisçi Stach': 'npc_stach'
      };
      if (map[speakerName]) return map[speakerName];
      return fallbackNpcId || 'protagonist';
    },

    getVisibleSceneNpcs: function (node, state) {
      var st = state || GAME_STATE.get();
      if (!node) return [];
      var self = this;
      var list = Array.isArray(node.sceneNpcs)
        ? node.sceneNpcs.filter(function (entry) {
          if (entry.hideIf && self.checkCondition(entry.hideIf, st).ok) return false;
          if (entry.requires && !self.checkCondition(entry.requires, st).ok) return false;
          return true;
        })
        : [];
      // Vranica Meydanı sahnelerinde (giriş sahnesi dâhil) Demirci Usta Branko her zaman ocağında bulunur
      if (node.sceneId === 'velen_square_y1' && !FREE_ROAM.LOCKED_NODES[node.id] && !node.isContractTrack) {
        var hasBranko = list.some(function (n) { return n.npcId === 'npc_branko'; });
        if (!hasBranko) {
          list.push({
            npcId: 'npc_branko',
            label: 'Demirci Usta Branko',
            x: FREE_ROAM.FORGE_COORDS.x,
            y: FREE_ROAM.FORGE_COORDS.y,
            scale: FREE_ROAM.FORGE_COORDS.scale,
            flip: false,
            verb: 'Demirci'
          });
        }
      }
      return list;
    },

    getVisibleHotspots: function (node, state) {
      if (!node) return [];
      var list = Array.isArray(node.hotspots) ? node.hotspots.slice() : [];
      // Vranica Meydanı sahnelerinde (giriş sahnesi dâhil) İlan Panosu her zaman görünür
      if (node.sceneId === 'velen_square_y1' && !FREE_ROAM.LOCKED_NODES[node.id] && !node.isContractTrack) {
        var hasBoard = list.some(function (h) { return h.actionType === 'notice_board'; });
        if (!hasBoard) {
          list.push({
            id: 'free_notice_board',
            x: FREE_ROAM.NOTICE_BOARD_COORDS.x,
            y: FREE_ROAM.NOTICE_BOARD_COORDS.y,
            label: 'İlan Panosu',
            actionType: 'notice_board',
            observation: "Vranica Meydanı'nın ahşap ilan panosu."
          });
        }
      }
      return list;
    },

    getNpcTopics: function (node, npcId, state) {
      var st = state || GAME_STATE.get();
      if (!node || !Array.isArray(node.topics)) return [];
      var self = this;
      var out = [];
      node.topics.forEach(function (t) {
        if (t.isSceneAction || t.npcId !== npcId) return;
        var tState = self.getTopicState(t, st);
        if (tState.visible) {
          out.push({
            topic: t,
            state: tState,
            asked: st.askedTopics.indexOf(t.id) !== -1
          });
        }
      });
      return out;
    },

    hasUnaskedNpcTopics: function (node, npcId, state) {
      var list = this.getNpcTopics(node, npcId, state);
      return list.some(function (entry) { return !entry.asked; });
    },

    hasUnaskedConfrontTopic: function (node, npcId, state) {
      var list = this.getNpcTopics(node, npcId, state);
      return list.some(function (entry) {
        return !entry.asked && entry.topic.isConfront && !entry.state.locked;
      });
    },

    getUnlockedConfrontMap: function (node, state) {
      var st = state || GAME_STATE.get();
      var map = {};
      if (!node) return map;
      var self = this;
      var visibleNpcs = this.getVisibleSceneNpcs(node, st);
      visibleNpcs.forEach(function (npc) {
        var topics = self.getNpcTopics(node, npc.npcId, st);
        var ids = [];
        topics.forEach(function (entry) {
          if (!entry.asked && entry.topic.isConfront && !entry.state.locked) {
            ids.push(entry.topic.id);
          }
        });
        if (ids.length) map[npc.npcId] = ids;
      });
      return map;
    },

    diffUnlockedConfronts: function (beforeMap, afterMap, node) {
      var unlocked = [];
      if (!afterMap || !node) return unlocked;
      var self = this;
      var seenNpc = {};
      Object.keys(afterMap).forEach(function (npcId) {
        var prevList = (beforeMap && beforeMap[npcId]) || [];
        afterMap[npcId].forEach(function (tid) {
          if (prevList.indexOf(tid) === -1 && !seenNpc[npcId]) {
            seenNpc[npcId] = true;
            var info = self.getCharacterInfo(npcId);
            var sceneNpc = (node.sceneNpcs || []).find(function (s) { return s.npcId === npcId; });
            var topicObj = (node.topics || []).find(function (t) { return t.id === tid; });
            unlocked.push({
              npcId: npcId,
              npcName: (sceneNpc && sceneNpc.label) || (info && info.name) || npcId,
              topicId: tid,
              topicLabel: topicObj ? topicObj.label : ''
            });
          }
        });
      });
      return unlocked;
    },

    getSceneInteractionStats: function (node, state) {
      var st = state || GAME_STATE.get();
      if (!node) {
        return {
          uninspectedCount: 0,
          unreadNpcCount: 0,
          inspectedInNodeCount: 0,
          askedInNodeCount: 0,
          hasPendingInteractions: false,
          interactedInScene: false
        };
      }
      var self = this;
      var uninspectedCount = 0;
      var inspectedInNodeCount = 0;
      (node.hotspots || []).forEach(function (hs) {
        if (hs.actionType === 'notice_board') return;
        var inspected = st.inspectedHotspots.indexOf(hs.id) !== -1;
        if (inspected) {
          inspectedInNodeCount += 1;
        } else if (self.checkCondition(hs.requires, st).ok) {
          uninspectedCount += 1;
        }
      });

      var visibleNpcs = this.getVisibleSceneNpcs(node, st);
      var unreadNpcCount = 0;
      visibleNpcs.forEach(function (npc) {
        var info = self.getCharacterInfo(npc.npcId);
        if (info && info.isServiceNpc) return;
        if (self.hasUnaskedNpcTopics(node, npc.npcId, st)) {
          unreadNpcCount += 1;
        }
      });

      var askedInNodeCount = 0;
      (node.topics || []).forEach(function (t) {
        if (st.askedTopics.indexOf(t.id) !== -1) {
          askedInNodeCount += 1;
        }
      });

      return {
        uninspectedCount: uninspectedCount,
        unreadNpcCount: unreadNpcCount,
        inspectedInNodeCount: inspectedInNodeCount,
        askedInNodeCount: askedInNodeCount,
        hasPendingInteractions: uninspectedCount > 0 || unreadNpcCount > 0,
        interactedInScene: inspectedInNodeCount > 0 || askedInNodeCount > 0
      };
    },

    getReputationPassives: function (state) {
      var st = state || GAME_STATE.get();
      var rep = st.reputation || {};
      var v = typeof rep.villagers === 'number' ? rep.villagers : 50;
      var g = typeof rep.garrison === 'number' ? rep.garrison : 45;
      var c = typeof rep.church === 'number' ? rep.church : 40;

      var notes = [];
      var startAdrenaline = 0;
      var humanEnemyDmgMult = 1.0;
      var hunterDmgMult = 1.0;
      var hunterStartAdrenaline = 0;
      var signVigorDiscount = 0;
      var interludeVillagerGift = false;

      if (v >= 60) {
        interludeVillagerGift = true;
        notes.push({ kind: 'positive', title: 'Köyün Güvendiği Kılıç (Köylüler ≥ 60)', text: 'Tüccarlarda indirim ve yıl geçişlerinde eyer çantana ekstra ot + alkol ikmali.' });
      } else if (v <= 30) {
        notes.push({ kind: 'negative', title: 'Korkulan Mutant (Köylüler ≤ 30)', text: 'Köy tüccarları sana temkinli ve zamlı fiyat uyguluyor.' });
      }

      if (g >= 55) {
        startAdrenaline += 15;
        notes.push({ kind: 'positive', title: 'Eski Asker Disiplini (Muhafızlar ≥ 55)', text: 'Tüm çatışmalara +15 Ayı Okulu Adrenalini ile başlarsın.' });
      } else if (g <= 30) {
        humanEnemyDmgMult = 1.1;
        notes.push({ kind: 'negative', title: 'Garnizon Hasımlığı (Muhafızlar ≤ 30)', text: 'İnsan düşmanlar çatışmada +%10 daha sert vuruyor.' });
      }

      if (c >= 55) {
        signVigorDiscount = 5;
        notes.push({ kind: 'positive', title: 'Sunağın Sükûneti (Ebedi Ateş ≥ 55)', text: 'Witcher işaretleri savaşta 5 Güç daha az harcar.' });
      } else if (c <= 25) {
        hunterDmgMult = 1.1;
        hunterStartAdrenaline = 20;
        notes.push({ kind: 'mixed', title: 'Ateşin Hedefi (Ebedi Ateş ≤ 25)', text: 'Cadı Avcıları +%10 öfkeli saldırır; Varek onlara karşı +20 başlangıç Adrenalini kazanır.' });
      }

      return {
        startAdrenaline: startAdrenaline,
        humanEnemyDmgMult: humanEnemyDmgMult,
        hunterDmgMult: hunterDmgMult,
        hunterStartAdrenaline: hunterStartAdrenaline,
        signVigorDiscount: signVigorDiscount,
        interludeVillagerGift: interludeVillagerGift,
        notes: notes
      };
    },

    getNpcAttitudeNote: function (npcId, state) {
      var st = state || GAME_STATE.get();
      var att = (st.npcAttitudes && typeof st.npcAttitudes[npcId] === 'number') ? st.npcAttitudes[npcId] : 45;
      if (att >= 60) {
        return { tier: 'Güveniyor', kind: 'positive', note: 'Sana güveniyor; sözünü sakınmıyor ve ticarette kolaylık sağlıyor.' };
      }
      if (att <= 25) {
        return { tier: 'Cephe Almış', kind: 'negative', note: 'Sana karşı mesafeli ve kuşkulu; ticarette zamlı ve temkinli davranıyor.' };
      }
      if (att >= 35) {
        return { tier: 'Temkinli', kind: 'neutral', note: 'Seni tartıyor; kanıt ve eylemlerine göre tavrı değişebilir.' };
      }
      return { tier: 'Mesafeli', kind: 'neutral', note: 'Güvenini henüz kazanmadın.' };
    },

    getSceneActionTopics: function (node, state) {
      var st = state || GAME_STATE.get();
      if (!node || !Array.isArray(node.topics)) return [];
      var self = this;
      var visibleNpcIds = this.getVisibleSceneNpcs(node, st).map(function (n) { return n.npcId; });
      var out = [];
      node.topics.forEach(function (t) {
        var isAction = !!t.isSceneAction || !t.npcId || visibleNpcIds.indexOf(t.npcId) === -1;
        if (!isAction) return;
        var tState = self.getTopicState(t, st);
        if (tState.visible) {
          out.push({
            topic: t,
            state: tState,
            asked: st.askedTopics.indexOf(t.id) !== -1
          });
        }
      });
      return out;
    },

    getStandaloneMerchant: function (node, state) {
      var st = state || GAME_STATE.get();
      if (!node || !node.merchant) return null;
      if (!node.merchant.npcId) return node.merchant;
      var visibleNpcIds = this.getVisibleSceneNpcs(node, st).map(function (n) { return n.npcId; });
      if (visibleNpcIds.indexOf(node.merchant.npcId) === -1) {
        return node.merchant;
      }
      return null;
    },

    canAskTopic: function (topicId, state) {
      var st = state || GAME_STATE.get();
      var node = this.getNode(st.currentNode, st);
      if (!node || !node.topics) return { ok: false, msg: 'Konu bulunamadı.' };
      var topic = node.topics.find(function (t) { return t.id === topicId; });
      if (!topic) return { ok: false, msg: 'Konu bulunamadı.' };
      if (topic.hideIf && this.checkCondition(topic.hideIf, st).ok) {
        return { ok: false, msg: 'Bu konu artık geçerli değil.' };
      }
      var alreadyAsked = st.askedTopics.indexOf(topic.id) !== -1;
      if (!alreadyAsked) {
        var reqCheck = this.checkActionRequirements(topic, st);
        if (!reqCheck.ok) return { ok: false, msg: reqCheck.reason };
      }
      return { ok: true, topic: topic, alreadyAsked: alreadyAsked };
    },

    discoverNpc: function (npcId, state, silent) {
      var st = state || GAME_STATE.get();
      var world = getWorld();
      if (!npcId || !world.NPCS[npcId]) return false;
      if (!Array.isArray(st.discoveredNpcs)) st.discoveredNpcs = [];
      if (st.discoveredNpcs.indexOf(npcId) === -1) {
        st.discoveredNpcs.push(npcId);
        if (!silent) {
          if (!st.unread) st.unread = { clues: false, characters: false, bestiary: false };
          st.unread.characters = true;
        }
        return true;
      }
      return false;
    },

    addNpcNote: function (npcId, noteText, state) {
      var st = state || GAME_STATE.get();
      var world = getWorld();
      if (!npcId || !world.NPCS[npcId] || !noteText) return false;
      this.discoverNpc(npcId, st, true);
      if (!st.npcNotes || typeof st.npcNotes !== 'object') st.npcNotes = {};
      if (!Array.isArray(st.npcNotes[npcId])) st.npcNotes[npcId] = [];
      if (st.npcNotes[npcId].indexOf(noteText) === -1) {
        st.npcNotes[npcId].push(noteText);
        if (!st.unread) st.unread = { clues: false, characters: false, bestiary: false };
        st.unread.characters = true;
        return true;
      }
      return false;
    },

    applyEffects: function (effects, state) {
      if (!effects) return [];
      var st = state || GAME_STATE.get();
      var world = getWorld();
      var notes = [];

      if (effects.addItems) {
        Object.keys(effects.addItems).forEach(function (id) {
          var qty = effects.addItems[id];
          INVENTORY_ENGINE.addItem(id, qty, st);
          if (world.ITEMS[id]) {
            notes.push('+' + qty + ' ' + world.ITEMS[id].name);
          }
        });
      }

      if (effects.removeItems) {
        Object.keys(effects.removeItems).forEach(function (id) {
          INVENTORY_ENGINE.removeItem(id, effects.removeItems[id], st);
        });
      }

      if (effects.kron) {
        var beforeKron = st.kron;
        INVENTORY_ENGINE.addKron(effects.kron, st);
        var kronDelta = st.kron - beforeKron;
        notes.push((kronDelta >= 0 ? '+' : '') + kronDelta + ' Kron');
      }

      if (effects.addTrophy && INVENTORY_ENGINE.addTrophy(effects.addTrophy, st)) {
        var trDef = world.TROPHIES && world.TROPHIES[effects.addTrophy];
        if (trDef) notes.push('Kupa: ' + trDef.name);
      }

      if (effects.hpDelta) {
        st.hp = clamp(st.hp + effects.hpDelta, 0, st.maxHp);
        notes.push((effects.hpDelta >= 0 ? '+' : '') + effects.hpDelta + ' Can');
      }

      if (effects.reputation) {
        Object.keys(effects.reputation).forEach(function (fid) {
          st.reputation[fid] = clamp((st.reputation[fid] || 0) + effects.reputation[fid], 0, 100);
          var fName = world.FACTIONS[fid] ? world.FACTIONS[fid].name : fid;
          var sign = effects.reputation[fid] >= 0 ? '+' : '';
          notes.push(fName + ' ' + sign + effects.reputation[fid]);
        });
      }

      if (effects.attitude) {
        Object.keys(effects.attitude).forEach(function (npcId) {
          st.npcAttitudes[npcId] = clamp((st.npcAttitudes[npcId] || 0) + effects.attitude[npcId], 0, 100);
        });
      }

      if (effects.flags) {
        Object.keys(effects.flags).forEach(function (fk) {
          st.flags[fk] = effects.flags[fk];
        });
      }

      if (effects.clueId && st.clues.indexOf(effects.clueId) === -1 && world.CLUES[effects.clueId]) {
        st.clues.push(effects.clueId);
        if (!st.unread) st.unread = { clues: false, characters: false, bestiary: false };
        st.unread.clues = true;
        notes.push('İpucu: ' + world.CLUES[effects.clueId].title);
      }

      if (effects.unlockBestiary) {
        effects.unlockBestiary.forEach(function (bid) {
          if (st.bestiary.indexOf(bid) === -1 && world.BESTIARY[bid]) {
            st.bestiary.push(bid);
            if (!st.unread) st.unread = { clues: false, characters: false, bestiary: false };
            st.unread.bestiary = true;
            notes.push('Bestiary: ' + world.BESTIARY[bid].name);
          }
        });
      }

      if (effects.discoverNpcs && Array.isArray(effects.discoverNpcs)) {
        effects.discoverNpcs.forEach(function (nid) {
          if (STORY_ENGINE.discoverNpc(nid, st) && world.NPCS[nid]) {
            notes.push('Karakter: ' + world.NPCS[nid].name);
          }
        });
      }

      if (effects.addNpcNote && typeof effects.addNpcNote === 'object') {
        Object.keys(effects.addNpcNote).forEach(function (nid) {
          var val = effects.addNpcNote[nid];
          var list = Array.isArray(val) ? val : [val];
          list.forEach(function (txt) {
            if (STORY_ENGINE.addNpcNote(nid, txt, st) && world.NPCS[nid]) {
              notes.push('Not (' + world.NPCS[nid].name + ')');
            }
          });
        });
      }

      if (effects.decision) {
        st.decisionLog.push({
          year: st.year,
          nodeId: st.currentNode,
          text: effects.decision
        });
      }

      if (st.hp <= 0) {
        st.phase = 'death';
        st.combat = null;
      }

      return notes;
    },

    enterNode: function (nodeId, state) {
      var st = state || GAME_STATE.get();
      var node = this.getNode(nodeId, st);
      if (!node) return { ok: false, msg: 'Düğüm bulunamadı: ' + nodeId };

      st.phase = 'story';
      st.currentNode = nodeId;
      st.activeInterlude = null;
      st.activeEnding = null;
      if (!node.isFreeRoam) {
        st.freeRoamReturnNode = null;
      }
      st.year = node.year;
      st.season = node.season;
      if (!st.nodeTranscripts[nodeId]) {
        st.nodeTranscripts[nodeId] = [];
      }
      var isInitialStart = (nodeId === getWorld().START_NODE && st.discoveredNpcs.length === 0);
      if (node.speakerId && node.speakerId !== 'protagonist') {
        this.discoverNpc(node.speakerId, st, isInitialStart);
      }
      if (Array.isArray(node.discoverNpcs)) {
        node.discoverNpcs.forEach(function (nid) {
          STORY_ENGINE.discoverNpc(nid, st, isInitialStart);
        });
      }
      st.lastObservation = node.objective || 'Sahneyi incele veya kararını ver.';

      // Yıllık ilan panosu henüz üretilmemişse kayıt öncesi üret (anti-exploit: F5 ile yenilenemez)
      if (APP.CONTRACT_ENGINE && typeof APP.CONTRACT_ENGINE.ensureBoard === 'function') {
        APP.CONTRACT_ENGINE.ensureBoard(st, true);
      }

      // Yıl/düğüm geçişinde kritik toksisite uyarısı (savaş dışı küçük tick yok, sadece ölüm güvenliği)
      if (st.hp > 0 && !node.isFreeRoam) {
        SAVE_SYSTEM.saveCheckpoint(st);
      }
      SAVE_SYSTEM.saveAuto(st);
      if (APP.CONTRACT_ENGINE) {
        APP.CONTRACT_ENGINE._boardUnsaved = false;
      }
      return { ok: true, node: node };
    },

    enterInterlude: function (interludeId, state) {
      var st = state || GAME_STATE.get();
      var il = getStory().INTERLUDES[interludeId];
      if (!il) return { ok: false, msg: 'Ara bölüm bulunamadı.' };

      st.phase = 'interlude';
      st.activeInterlude = interludeId;
      st.year = il.targetYear;
      st.season = il.targetSeason;

      // Yıl geçişi serbest dinlenme ve ufak ikmal (alkol harcamaz)
      ALCHEMY_ENGINE.meditate(st, { free: true });
      if (interludeId === 'interlude_y1_y2') {
        INVENTORY_ENGINE.addItem('celandine', 2, st);
        INVENTORY_ENGINE.addItem('dwarven_spirit', 1, st);
      } else if (interludeId === 'interlude_y2_y3') {
        INVENTORY_ENGINE.addItem('alcohest', 1, st);
        INVENTORY_ENGINE.addItem('arenaria', 1, st);
      }

      var passives = this.getReputationPassives(st);
      if (passives.interludeVillagerGift) {
        INVENTORY_ENGINE.addItem('celandine', 1, st);
        INVENTORY_ENGINE.addItem('dwarven_spirit', 1, st);
        st.flags._interludeVillagerGift = true;
      } else {
        st.flags._interludeVillagerGift = false;
      }

      // Yıl geçişinde yıllık kontrat panosunu yenile (tamamlanmamış kontratlar düşer, 3 yeni kontrat üretilir)
      var prevBoardIds = (st.yearlyContracts && Array.isArray(st.yearlyContracts.board))
        ? st.yearlyContracts.board.map(function (b) { return b && b.contractId; }).filter(Boolean)
        : [];
      if (!st.yearlyContracts || typeof st.yearlyContracts !== 'object') {
        st.yearlyContracts = {
          year: il.targetYear,
          needsRefresh: true,
          completedIds: [],
          board: []
        };
      } else {
        st.yearlyContracts.year = il.targetYear;
        st.yearlyContracts.needsRefresh = true;
        st.yearlyContracts.board = [];
        if (!Array.isArray(st.yearlyContracts.completedIds)) {
          st.yearlyContracts.completedIds = [];
        }
      }
      if (APP.CONTRACT_ENGINE && typeof APP.CONTRACT_ENGINE.refreshForYear === 'function') {
        APP.CONTRACT_ENGINE.refreshForYear(il.targetYear, st, prevBoardIds);
      }
      st.activeContract = null;
      st.freeRoamReturnNode = null;
      var nextDiceCfg = INVENTORY_ENGINE.getDiceYearConfig(il.targetYear);
      st.diceBankroll = { year: nextDiceCfg.year, kron: nextDiceCfg.startBankroll };

      SAVE_SYSTEM.saveCheckpoint(st);
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, interlude: il };
    },

    continueFromInterlude: function (state) {
      var st = state || GAME_STATE.get();
      var il = getStory().INTERLUDES[st.activeInterlude];
      if (!il) return { ok: false, msg: 'Aktif ara bölüm yok.' };
      return this.enterNode(il.nextNode, st);
    },

    inspectHotspot: function (hotspotId, state) {
      var st = state || GAME_STATE.get();
      var node = this.getNode(st.currentNode, st);
      if (!node || !node.hotspots) return { ok: false, msg: 'Nokta bulunamadı.' };

      var hs = node.hotspots.find(function (h) { return h.id === hotspotId; });
      if (!hs) return { ok: false, msg: 'Nokta bulunamadı.' };

      if (hs.requires) {
        var check = this.checkCondition(hs.requires, st);
        if (!check.ok) {
          st.lastObservation = hs.lockedMsg || check.reason;
          return { ok: false, locked: true, hotspot: hs, msg: st.lastObservation };
        }
      }

      var beforeConfronts = this.getUnlockedConfrontMap(node, st);
      var already = st.inspectedHotspots.indexOf(hs.id) !== -1;
      var notes = [];
      var foundClueId = hs.clueId || (hs.effects && hs.effects.clueId) || null;
      if (!already) {
        st.inspectedHotspots.push(hs.id);
        if (hs.clueId && st.clues.indexOf(hs.clueId) === -1 && getWorld().CLUES[hs.clueId]) {
          st.clues.push(hs.clueId);
          if (!st.unread) st.unread = { clues: false, characters: false, bestiary: false };
          st.unread.clues = true;
          notes.push('İpucu: ' + getWorld().CLUES[hs.clueId].title);
        }
        notes = notes.concat(this.applyEffects(hs.effects, st));

        if (!st.nodeTranscripts[node.id]) {
          st.nodeTranscripts[node.id] = [];
        }
        var alreadyInStream = st.nodeTranscripts[node.id].some(function (e) {
          return e.kind === 'inspection' && e.hotspotId === hs.id;
        });
        if (!alreadyInStream) {
          st.nodeTranscripts[node.id].push({
            kind: 'inspection',
            hotspotId: hs.id,
            title: hs.label,
            text: hs.observation,
            clueId: foundClueId,
            notes: notes.slice()
          });
        }
      }

      var afterConfronts = this.getUnlockedConfrontMap(node, st);
      var unlockedConfronts = this.diffUnlockedConfronts(beforeConfronts, afterConfronts, node);

      st.lastObservation = hs.observation + (notes.length ? ' [' + notes.join(' · ') + ']' : '');
      SAVE_SYSTEM.saveAuto(st);
      return {
        ok: true,
        already: already,
        hotspot: hs,
        clueId: foundClueId,
        observation: hs.observation,
        fullObservation: st.lastObservation,
        notes: notes,
        unlockedConfronts: unlockedConfronts
      };
    },

    askTopic: function (topicId, state) {
      var st = state || GAME_STATE.get();
      var node = this.getNode(st.currentNode, st);
      if (!node || !node.topics) return { ok: false, msg: 'Konu bulunamadı.' };

      var topic = node.topics.find(function (t) { return t.id === topicId; });
      if (!topic) return { ok: false, msg: 'Konu bulunamadı.' };

      if (topic.hideIf && this.checkCondition(topic.hideIf, st).ok) {
        return { ok: false, msg: 'Bu konu artık geçerli değil.' };
      }

      var reqCheck = this.checkActionRequirements(topic, st);
      if (!reqCheck.ok) return { ok: false, msg: reqCheck.reason };

      var beforeConfronts = this.getUnlockedConfrontMap(node, st);
      var alreadyAsked = st.askedTopics.indexOf(topic.id) !== -1;
      var notes = [];
      if (!alreadyAsked) {
        st.askedTopics.push(topic.id);
        if (typeof topic.costKron === 'number' && topic.costKron > 0) {
          INVENTORY_ENGINE.addKron(-topic.costKron, st);
          notes.push('-' + topic.costKron + ' Kron');
        }
        notes = notes.concat(this.applyEffects(topic.effects, st));
        if (!st.nodeTranscripts[node.id]) {
          st.nodeTranscripts[node.id] = [];
        }
        st.nodeTranscripts[node.id].push({
          topicId: topic.id,
          prompt: topic.prompt || null,
          reply: topic.reply || null,
          exchanges: Array.isArray(topic.exchanges) ? clone(topic.exchanges) : null,
          isAxii: !!topic.isAxii,
          isConfront: !!topic.isConfront,
          notes: notes
        });
      }

      var afterConfronts = this.getUnlockedConfrontMap(node, st);
      var unlockedConfronts = this.diffUnlockedConfronts(beforeConfronts, afterConfronts, node);

      st.lastObservation = notes.length ? notes.join(' · ') : topic.label + ' sorgulandı.';
      SAVE_SYSTEM.saveAuto(st);
      return {
        ok: true,
        alreadyAsked: alreadyAsked,
        notes: notes,
        topic: topic,
        unlockedConfronts: unlockedConfronts
      };
    },

    chooseOption: function (choiceId, state) {
      var st = state || GAME_STATE.get();
      var node = this.getNode(st.currentNode, st);
      if (!node || !node.choices) return { ok: false, msg: 'Seçenek bulunamadı.' };

      var choice = node.choices.find(function (c) { return c.id === choiceId; });
      if (!choice) return { ok: false, msg: 'Seçenek bulunamadı.' };

      var reqCheck = this.checkActionRequirements(choice, st);
      if (!reqCheck.ok) return { ok: false, msg: reqCheck.reason };

      if (choice.freeRoamTarget) {
        var hubRes = FREE_ROAM.enterHub(choice.freeRoamTarget, st);
        if (!hubRes.ok) return hubRes;
        return { ok: true, type: 'free_roam', nodeId: choice.freeRoamTarget, notes: [] };
      }

      if (choice.freeRoamReturn) {
        var retRes = FREE_ROAM.returnToStory(st);
        if (!retRes.ok) return retRes;
        return { ok: true, type: 'free_roam_return', nodeId: retRes.nodeId, notes: [] };
      }

      if (choice.contractPostpone && APP.CONTRACT_ENGINE) {
        return APP.CONTRACT_ENGINE.postponeContract(st);
      }

      if (choice.contractTrackChoiceId && APP.CONTRACT_ENGINE) {
        return APP.CONTRACT_ENGINE.resolveTrackingChoice(choice.contractTrackChoiceId, st);
      }

      var notes = [];
      if (typeof choice.costKron === 'number' && choice.costKron > 0) {
        INVENTORY_ENGINE.addKron(-choice.costKron, st);
        notes.push('-' + choice.costKron + ' Kron');
      }
      notes = notes.concat(this.applyEffects(choice.effects, st));
      if (st.phase === 'death') {
        return { ok: true, type: 'death', notes: notes };
      }

      if (choice.combat) {
        COMBAT_ENGINE.startPrep(choice.combat, st);
        return { ok: true, type: 'combat_prep', notes: notes };
      }

      if (choice.ending) {
        var resolvedEnding = choice.ending;
        if (choice.ending === 'auto') {
          if (typeof getStory().resolveEnding === 'function') {
            resolvedEnding = getStory().resolveEnding(st, choice.id);
          } else {
            resolvedEnding = 'ending_3';
          }
        }
        st.phase = 'ending';
        st.activeEnding = resolvedEnding;
        SAVE_SYSTEM.saveAuto(st);
        return { ok: true, type: 'ending', endingId: resolvedEnding, notes: notes };
      }

      if (choice.nextInterlude) {
        this.enterInterlude(choice.nextInterlude, st);
        return { ok: true, type: 'interlude', interludeId: choice.nextInterlude, notes: notes };
      }

      if (choice.nextNode) {
        this.enterNode(choice.nextNode, st);
        return { ok: true, type: 'node', nodeId: choice.nextNode, notes: notes };
      }

      return { ok: false, msg: 'Seçenek hedefi tanımsız.' };
    },

    buildEndingSummary: function (endingId, state) {
      var st = state || GAME_STATE.get();
      var story = getStory();
      var ending = story.ENDINGS[endingId];
      if (!ending) return null;

      var resolvedParagraphs = (ending.paragraphs || []).slice();
      if (Array.isArray(ending.conditionalParagraphs)) {
        ending.conditionalParagraphs.forEach(function (cp) {
          if (cp && cp.text && (!cp.cond || STORY_ENGINE.checkCondition(cp.cond, st).ok)) {
            resolvedParagraphs.push(cp.text);
          }
        });
      }
      var lines = typeof story.buildEndingFates === 'function' ? story.buildEndingFates(st) : [];
      var compareCode = COMPARE_SYSTEM.encodeFromState(st);
      COMPARE_SYSTEM.saveLastEndingCode(compareCode);

      return {
        ending: ending,
        paragraphs: resolvedParagraphs,
        clueCount: st.clues.length,
        totalClues: Object.keys(getWorld().CLUES).length,
        summaryLines: lines,
        compareCode: compareCode
      };
    }
  };

  // ==================== COMBAT_ENGINE ====================
  var COMBAT_ENGINE = {
    startPrep: function (config, state) {
      var st = state || GAME_STATE.get();
      var enemy = getWorld().BESTIARY[config.enemyId];
      if (!enemy) return { ok: false, msg: 'Düşman bulunamadı.' };

      st.pendingCombat = {
        enemyId: config.enemyId,
        weakened: !!(config.weakened || (config.weakenedFlag && st.flags[config.weakenedFlag])),
        introText: config.introText || '',
        victoryNode: config.victoryNode || null,
        victoryEffects: config.victoryEffects || null,
        isSideContract: !!config.isSideContract,
        contractId: config.contractId || null,
        contractTitle: config.contractTitle || null,
        returnNode: config.returnNode || null,
        customMaxHp: typeof config.customMaxHp === 'number' ? config.customMaxHp : null,
        customBaseDmg: typeof config.customBaseDmg === 'number' ? config.customBaseDmg : null,
        hpScaleOverride: typeof config.hpScaleOverride === 'number' ? config.hpScaleOverride : null,
        dmgScaleOverride: typeof config.dmgScaleOverride === 'number' ? config.dmgScaleOverride : null,
        trackBonus: config.trackBonus ? clone(config.trackBonus) : null,
        contractRewards: config.contractRewards ? clone(config.contractRewards) : null
      };
      st.phase = 'combat_prep';
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, pending: st.pendingCombat };
    },

    beginBattle: function (state) {
      var st = state || GAME_STATE.get();
      if (!st.pendingCombat) return { ok: false, msg: 'Hazırlıkta savaş yok.' };
      var p = st.pendingCombat;
      var enemy = getWorld().BESTIARY[p.enemyId];
      var baseHp = (typeof p.customMaxHp === 'number' && p.customMaxHp > 0) ? p.customMaxHp : enemy.maxHp;
      var baseDmg = (typeof p.customBaseDmg === 'number' && p.customBaseDmg > 0) ? p.customBaseDmg : enemy.baseDmg;
      var hpScale = typeof p.hpScaleOverride === 'number' ? p.hpScaleOverride : (p.weakened ? 0.78 : 1.0);
      var dmgScale = typeof p.dmgScaleOverride === 'number' ? p.dmgScaleOverride : (p.weakened ? 0.85 : 1.0);
      var maxHp = Math.max(20, Math.round(baseHp * hpScale));
      var passives = STORY_ENGINE.getReputationPassives(st);
      var trophyBonuses = GAME_STATE.getTrophyBonuses(st);
      var tb = p.trackBonus || {};
      var initAdr = passives.startAdrenaline +
        (enemy.id === 'witch_hunters' ? passives.hunterStartAdrenaline : 0) +
        (trophyBonuses.startAdrenaline || 0) +
        (tb.startAdrenaline || 0);

      st.combat = {
        enemyId: enemy.id,
        enemyName: enemy.name,
        category: enemy.category,
        enemyHp: maxHp,
        enemyMaxHp: maxHp,
        baseDmg: baseDmg,
        dmgScale: dmgScale,
        weakened: !!p.weakened,
        isSideContract: !!p.isSideContract,
        contractId: p.contractId || null,
        contractTitle: p.contractTitle || null,
        returnNode: p.returnNode || null,
        contractRewards: p.contractRewards ? clone(p.contractRewards) : null,
        turn: 1,
        intentIndex: 0,
        currentIntentId: enemy.intentPattern[0].id,
        lastIntentId: null,
        enraged: false,
        vigor: 100,
        adrenaline: clamp(initAdr, 0, 100),
        quenActive: !!tb.startQuen,
        quenExplosive: false,
        yrdenTurns: tb.yrdenTurns || 0,
        yrdenWeakens: false,
        burnTurns: tb.burnTurns || 0,
        enemyStunned: !!tb.enemyStunned,
        enemyGuard: false,
        mistCloak: false,
        quickPotionUsedThisTurn: false,
        victoryNode: p.victoryNode,
        victoryEffects: p.victoryEffects,
        log: [
          { kind: 'system', text: p.introText || (enemy.name + ' karşında!') }
        ]
      };
      if (tb.summaryText) {
        st.combat.log.push({ kind: 'system', text: 'İz sürme hazırlığı: ' + tb.summaryText + '.' });
      } else if (p.weakened) {
        st.combat.log.push({ kind: 'system', text: 'Önceki hazırlığın sayesinde düşman belirgin biçimde zayıflamış.' });
      }
      if (initAdr > 0) {
        st.combat.log.push({ kind: 'system', text: 'İtibar, kupa ve hazırlık disipliniyle savaşa +' + initAdr + ' Adrenalinle başladın.' });
      }
      if (st.activeContract && p.isSideContract) {
        st.activeContract.stage = 'combat';
      }
      st.pendingCombat = null;
      st.phase = 'combat';
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, combat: st.combat };
    },

    retreatFromSideContract: function (state) {
      var st = state || GAME_STATE.get();
      if (st.phase !== 'combat' || !st.combat || !st.combat.isSideContract) {
        return { ok: false, msg: 'Yalnızca yan kontrat savaşlarından geri çekilebilirsin.' };
      }
      if (APP.CONTRACT_ENGINE && typeof APP.CONTRACT_ENGINE.retreatFromBattle === 'function') {
        return APP.CONTRACT_ENGINE.retreatFromBattle(st);
      }
      var halfMax = Math.floor(st.maxHp / 2);
      st.hp = Math.max(1, Math.min(st.hp, halfMax));
      var retNode = st.combat.returnNode || FREE_ROAM.SQUARE_NODE_ID;
      st.combat = null;
      st.pendingCombat = null;
      st.activeContract = null;
      st.phase = 'story';
      st.currentNode = retNode;
      SAVE_SYSTEM.saveAuto(st);
      return { ok: true, hp: st.hp, maxHp: st.maxHp, returnNode: retNode, msg: "Geri çekilip Vranica Meydanı'na döndün." };
    },

    getCurrentIntent: function (combat) {
      if (!combat) return null;
      var enemy = getWorld().BESTIARY[combat.enemyId];
      if (!enemy || !enemy.intentPattern || !enemy.intentPattern.length) return null;
      if (combat.currentIntentId) {
        var found = enemy.intentPattern.find(function (p) { return p.id === combat.currentIntentId; });
        if (found) return found;
      }
      return enemy.intentPattern[combat.intentIndex % enemy.intentPattern.length];
    },

    pickNextIntent: function (enemy, c) {
      var patterns = enemy.intentPattern || [];
      if (!patterns.length) return null;
      if (patterns.length === 1) return patterns[0];

      var weighted = patterns.map(function (p) {
        var w = 1.0;
        if (p.setsGuard && c.enemyGuard) w = 0;
        if (p.setsMist && c.mistCloak) w = 0;
        if (w > 0) {
          if (p.id === c.lastIntentId) w *= 0.2;
          if (c.enraged && (p.heavy || p.drainHeal)) w *= 2.2;
          if (p.drainHeal && c.enemyHp < c.enemyMaxHp * 0.72) w *= 1.5;
          if (p.drainHeal && c.enemyHp >= c.enemyMaxHp * 0.95) w *= 0.25;
        }
        return { intent: p, weight: w };
      });

      var total = weighted.reduce(function (acc, item) { return acc + item.weight; }, 0);
      if (total <= 0) {
        return patterns[(c.intentIndex + 1) % patterns.length];
      }
      var r = Math.random() * total;
      for (var i = 0; i < weighted.length; i++) {
        r -= weighted[i].weight;
        if (r <= 0) return weighted[i].intent;
      }
      return weighted[weighted.length - 1].intent;
    },

    getEffectiveSignCost: function (signId, combat, state) {
      var st = state || GAME_STATE.get();
      var world = getWorld();
      var sign = world.SIGNS[signId];
      if (!sign) return 0;
      var passives = STORY_ENGINE.getReputationPassives(st);
      var trophyBonuses = GAME_STATE.getTrophyBonuses(st);
      var totalDiscount = (passives.signVigorDiscount || 0) + (trophyBonuses.signVigorDiscount || 0);
      var cost = Math.max(15, sign.vigorCost - totalDiscount);
      if (combat && combat.adrenaline >= 100) {
        cost = Math.max(10, Math.floor(cost * 0.5));
      }
      return cost;
    },

    _finalizeVictory: function (enemy, c, st, fxEvents, sfx) {
      if (c.isSideContract && APP.CONTRACT_ENGINE && typeof APP.CONTRACT_ENGINE.completeContractVictory === 'function') {
        return APP.CONTRACT_ENGINE.completeContractVictory(c, st, fxEvents, sfx);
      }
      var world = getWorld();
      var winNotes = STORY_ENGINE.applyEffects(c.victoryEffects, st);
      if (enemy.rewards) {
        if (enemy.rewards.kron) {
          var beforeWinKron = st.kron;
          INVENTORY_ENGINE.addKron(enemy.rewards.kron, st);
          var gainedKron = st.kron - beforeWinKron;
          winNotes.push('+' + gainedKron + ' Kron');
        }
        if (enemy.rewards.items) {
          Object.keys(enemy.rewards.items).forEach(function (iid) {
            var qty = enemy.rewards.items[iid];
            INVENTORY_ENGINE.addItem(iid, qty, st);
            if (world.ITEMS[iid]) {
              winNotes.push('+' + qty + ' ' + world.ITEMS[iid].name);
            }
          });
        }
        if (enemy.rewards.trophyId && INVENTORY_ENGINE.addTrophy(enemy.rewards.trophyId, st)) {
          var winTrophy = world.TROPHIES && world.TROPHIES[enemy.rewards.trophyId];
          if (winTrophy) {
            winNotes.push('Kupa: ' + winTrophy.name);
          }
        }
      }
      if (st.bestiary.indexOf(enemy.id) === -1) {
        st.bestiary.push(enemy.id);
        if (!st.unread) st.unread = { clues: false, characters: false, bestiary: false };
        st.unread.bestiary = true;
      }
      var nextNode = c.victoryNode;
      st.combat = null;
      STORY_ENGINE.enterNode(nextNode, st);
      return {
        ok: true,
        outcome: 'victory',
        notes: winNotes,
        fxEvents: fxEvents || [],
        sfx: sfx || 'sword_heavy'
      };
    },

    _checkEnrageTrigger: function (enemy, c, fxEvents) {
      if (!c.enraged && c.enemyHp > 0 && c.enemyHp <= Math.floor(c.enemyMaxHp * 0.4)) {
        c.enraged = true;
        c.log.push({
          kind: 'enrage',
          text: 'ÖFKE FAZI! ' + enemy.name + ' ağır yaralarından kudurdu — saldırıları artık +%20 daha yıkıcı!'
        });
        fxEvents.push({
          target: 'enemy',
          text: 'ÖFKE FAZI!',
          variant: 'enrage',
          shake: 'heavy',
          flash: 'enrage'
        });
        return true;
      }
      return false;
    },

    drinkCombatPotion: function (potionId, state) {
      var st = state || GAME_STATE.get();
      if (st.phase !== 'combat' || !st.combat) return { ok: false, msg: 'Savaşta değilsin.' };
      if (st.combat.quickPotionUsedThisTurn) {
        return { ok: false, msg: 'Bu turda zaten iksir içtin.' };
      }
      var res = ALCHEMY_ENGINE.drinkPotion(potionId, st, true);
      if (res.ok) {
        st.combat.quickPotionUsedThisTurn = true;
        st.combat.log.push({ kind: 'system', text: res.msg });
        res.sfx = 'potion';
        res.fxEvents = [];
        if (res.healed && res.healed > 0) {
          res.fxEvents.push({ target: 'player', text: '+' + res.healed + ' Can', variant: 'heal', shake: 'none', flash: 'none' });
        } else {
          res.fxEvents.push({ target: 'player', text: getWorld().ITEMS[potionId].name, variant: 'heal', shake: 'none', flash: 'none' });
        }
      }
      return res;
    },

    performAction: function (actionType, signId, state) {
      var st = state || GAME_STATE.get();
      if (st.phase !== 'combat' || !st.combat) return { ok: false, msg: 'Aktif savaş yok.' };

      var c = st.combat;
      var enemy = getWorld().BESTIARY[c.enemyId];
      var intent = this.getCurrentIntent(c);
      var world = getWorld();
      var passives = STORY_ENGINE.getReputationPassives(st);
      var upgBonuses = GAME_STATE.getUpgradeBonuses(st);
      var trophyBonuses = GAME_STATE.getTrophyBonuses(st);

      var fxEvents = [];
      var primarySfx = 'sword_light';
      var adrenalineReady = (c.adrenaline || 0) >= 100;
      var spentAdrenaline = false;

      var playerSwordOk = (st.equippedWeapon === enemy.preferredSword);
      var swordUpgBonus = st.equippedWeapon === 'steel_sword'
        ? (upgBonuses.steelDmgBonus || 0)
        : (upgBonuses.silverDmgBonus || 0);
      var totalSwordBonus = swordUpgBonus + (trophyBonuses.dmgBonus || 0);
      var totalDmgReduction = clamp((upgBonuses.armorDmgReduction || 0) + (trophyBonuses.dmgReduction || 0), 0, 0.5);
      var oilMatches = !!(st.appliedOil && world.ITEMS[st.appliedOil.id].targetCategory === enemy.category);
      var thunderMult = st.activePotions.thunderboltTurns > 0 ? 1.35 : 1.0;
      var toxBearMult = ALCHEMY_ENGINE.isBearToxicityBonusActive(st) ? 1.15 : 1.0;
      var catCrit = clamp((st.activePotions.catActive ? 0.25 : 0.08) + (trophyBonuses.critBonus || 0), 0, 0.95);
      var isCrit = Math.random() < catCrit;

      var damageReduction = 1.0;
      if (enemy.category === 'Hayalet' && c.yrdenTurns <= 0) {
        damageReduction *= 0.55;
      }
      if (c.mistCloak) {
        damageReduction *= 0.5;
      }
      if (c.enemyGuard && actionType === 'light') {
        damageReduction *= 0.55;
      }

      var defending = false;
      var empoweredParry = false;
      var dodging = false;
      var playerNote = '';

      function calcSwordDmg(base, extraMult) {
        var mult = (playerSwordOk ? 1.15 : 0.62) * (oilMatches ? 1.3 : 1.0) * thunderMult * toxBearMult * damageReduction * (extraMult || 1.0);
        if (isCrit) mult *= 1.35;
        var out = Math.max(4, Math.round((base + totalSwordBonus) * mult));
        if (oilMatches && st.appliedOil) {
          st.appliedOil.charges -= 1;
          if (st.appliedOil.charges <= 0) st.appliedOil = null;
        }
        return out;
      }

      if (actionType === 'light') {
        primarySfx = 'sword_light';
        var ld = calcSwordDmg(20, 1.0);
        c.enemyHp = Math.max(0, c.enemyHp - ld);
        playerNote = 'Hafif saldırı: ' + ld + ' hasar' + (isCrit ? ' (Kritik!)' : '') + (toxBearMult > 1 ? ' [Ayı Toksisitesi]' : '') + (playerSwordOk ? '' : ' [Yanlış kılıç!]');
        c.log.push({ kind: 'player', text: playerNote });
        c.vigor = clamp(c.vigor + 18, 0, 100);
        c.adrenaline = clamp((c.adrenaline || 0) + 10, 0, 100);
        fxEvents.push({
          target: 'enemy',
          text: '-' + ld + (isCrit ? '!' : ''),
          variant: isCrit ? 'crit' : 'dmg',
          shake: isCrit ? 'heavy' : 'light',
          flash: 'slash'
        });
      } else if (actionType === 'heavy') {
        primarySfx = 'sword_heavy';
        var brokeGuard = c.enemyGuard;
        var brokeMist = false;
        var extraHeavyMult = 1.0;
        if (brokeGuard) c.enemyGuard = false;

        if (adrenalineReady) {
          spentAdrenaline = true;
          c.adrenaline = 0;
          extraHeavyMult = 1.45;
          if (c.mistCloak) {
            c.mistCloak = false;
            brokeMist = true;
            damageReduction = enemy.category === 'Hayalet' && c.yrdenTurns <= 0 ? 0.55 : 1.0;
          }
        }

        var hd = calcSwordDmg(30, extraHeavyMult);
        c.enemyHp = Math.max(0, c.enemyHp - hd);
        playerNote = (spentAdrenaline ? 'Ayı Okulu Adrenalini! Ezici Ağır Saldırı: ' : 'Ağır saldırı: ') +
          hd + ' hasar' +
          (brokeGuard ? ' (Gard kırıldı!)' : '') +
          (brokeMist ? ' (Sis yarıldı!)' : '') +
          (isCrit ? ' (Kritik!)' : '') +
          (toxBearMult > 1 ? ' [Ayı Toksisitesi]' : '');
        c.log.push({ kind: 'player', text: playerNote });
        c.vigor = clamp(c.vigor + 10, 0, 100);
        if (!spentAdrenaline) {
          c.adrenaline = clamp((c.adrenaline || 0) + 30, 0, 100);
        }
        fxEvents.push({
          target: 'enemy',
          text: '-' + hd + (spentAdrenaline ? ' AYI!' : (isCrit ? '!' : '')),
          variant: spentAdrenaline ? 'adrenaline' : (isCrit ? 'crit' : 'dmg'),
          shake: 'heavy',
          flash: 'slash'
        });
      } else if (actionType === 'parry') {
        primarySfx = 'parry';
        defending = true;
        if (adrenalineReady) {
          spentAdrenaline = true;
          empoweredParry = true;
          c.adrenaline = 0;
          c.log.push({ kind: 'player', text: 'Ayı Okulu Demir Savunması! Adrenalinle güçlenmiş karşı darbe hazırladın.' });
        } else {
          c.log.push({ kind: 'player', text: 'Kılıcını savunmaya kaldırdın ve karşı darbe bekliyorsun.' });
        }
        c.vigor = clamp(c.vigor + 22, 0, 100);
      } else if (actionType === 'dodge') {
        primarySfx = 'dodge';
        dodging = true;
        c.vigor = clamp(c.vigor + 25, 0, 100);
        c.log.push({ kind: 'player', text: 'Yana sıyrılıp ağır darbeden kaçınmaya hazırlandın.' });
      } else if (actionType === 'sign') {
        var sign = world.SIGNS[signId];
        if (!sign) return { ok: false, msg: 'Geçersiz işaret.' };
        var effectiveCost = this.getEffectiveSignCost(signId, c, st);
        if (c.vigor < effectiveCost) {
          return { ok: false, msg: 'Yetersiz Güç! (' + effectiveCost + ' gerek)' };
        }
        c.vigor -= effectiveCost;
        primarySfx = 'sign_' + signId;

        if (adrenalineReady) {
          spentAdrenaline = true;
          c.adrenaline = 0;
        }

        if (signId === 'Igni') {
          var baseIgni = enemy.weakSigns.indexOf('Igni') !== -1 ? 24 : 14;
          var igDmg = Math.round(baseIgni * (spentAdrenaline ? 1.5 : 1.0));
          c.enemyHp = Math.max(0, c.enemyHp - igDmg);
          c.burnTurns = spentAdrenaline ? 3 : 2;
          if (c.mistCloak) c.mistCloak = false;
          c.log.push({
            kind: 'player',
            text: (spentAdrenaline ? 'Güçlenmiş Igni fırtınası: ' : 'Igni alevi: ') + igDmg + ' hasar ve ' + c.burnTurns + ' tur yanma!'
          });
          fxEvents.push({
            target: 'enemy',
            text: '-' + igDmg + ' IGNI',
            variant: spentAdrenaline ? 'adrenaline' : 'sign',
            shake: spentAdrenaline ? 'heavy' : 'light',
            flash: 'sign-Igni'
          });
        } else if (signId === 'Quen') {
          c.quenActive = true;
          c.quenExplosive = !!spentAdrenaline;
          c.log.push({
            kind: 'player',
            text: spentAdrenaline
              ? 'Patlayan Ayı Quen kalkanı örüldü; sonraki darbeyi emip 18 şok hasarı yansıtacak!'
              : 'Quen kalkanı örüldü; bir sonraki darbe emilecek.'
          });
          fxEvents.push({
            target: 'player',
            text: spentAdrenaline ? 'PATLAYAN QUEN' : 'QUEN',
            variant: 'sign',
            shake: 'none',
            flash: 'sign-Quen'
          });
        } else if (signId === 'Yrden') {
          c.yrdenTurns = spentAdrenaline ? 4 : 3;
          c.yrdenWeakens = !!spentAdrenaline;
          c.log.push({
            kind: 'player',
            text: spentAdrenaline
              ? 'Güçlenmiş Yrden çemberi kazındı (4 tur tam hasar ve düşman saldırısı -%20).'
              : 'Yrden çemberi yere kazındı (3 tur tam hasar).'
          });
          fxEvents.push({
            target: 'enemy',
            text: 'YRDEN',
            variant: 'sign',
            shake: 'none',
            flash: 'sign-Yrden'
          });
        } else if (signId === 'Aard') {
          c.enemyGuard = false;
          c.mistCloak = false;
          var baseAard = enemy.weakSigns.indexOf('Aard') !== -1 ? 14 : 8;
          var aardDmg = Math.round(baseAard * (spentAdrenaline ? 1.6 : 1.0));
          c.enemyHp = Math.max(0, c.enemyHp - aardDmg);
          c.enemyStunned = true;
          c.log.push({
            kind: 'player',
            text: (spentAdrenaline ? 'Ezici Aard şoku: ' : 'Aard şoku: ') + aardDmg + ' hasar, savunma kırıldı ve düşman sarsıldı!'
          });
          fxEvents.push({
            target: 'enemy',
            text: '-' + aardDmg + ' AARD',
            variant: spentAdrenaline ? 'adrenaline' : 'sign',
            shake: 'heavy',
            flash: 'sign-Aard'
          });
        }
      }

      // Yanma hasarı tick'i
      if (c.enemyHp > 0 && c.burnTurns > 0) {
        var burnDmg = 8;
        c.enemyHp = Math.max(0, c.enemyHp - burnDmg);
        c.burnTurns -= 1;
        c.log.push({ kind: 'system', text: enemy.name + ' alevlerden ' + burnDmg + ' yanma hasarı aldı.' });
        fxEvents.push({ target: 'enemy', text: '-' + burnDmg + ' Yanma', variant: 'sign', shake: 'none', flash: 'none' });
      }

      // Zafer kontrolü (oyuncu saldırısı / işaret / yanma)
      if (c.enemyHp <= 0) {
        return this._finalizeVictory(enemy, c, st, fxEvents, primarySfx);
      }

      // Öfke fazı eşiği kontrolü (<= %40 can)
      var justEnraged = this._checkEnrageTrigger(enemy, c, fxEvents);

      // Düşman hamlesi
      if (c.enemyStunned) {
        c.enemyStunned = false;
        c.log.push({ kind: 'enemy', text: enemy.name + ' sersemlediği için bu tur saldıramadı.' });
      } else {
        var rawDmg = c.baseDmg * intent.dmgMult;
        var dmgMult = typeof c.dmgScale === 'number' ? c.dmgScale : (c.weakened ? 0.85 : 1.0);
        rawDmg *= dmgMult;
        if (c.enraged) rawDmg *= 1.20;
        if (c.yrdenTurns > 0 && c.yrdenWeakens) rawDmg *= 0.80;
        if (enemy.category === 'İnsan') rawDmg *= passives.humanEnemyDmgMult;
        if (enemy.id === 'witch_hunters') rawDmg *= passives.hunterDmgMult;
        if (totalDmgReduction > 0) rawDmg *= (1 - totalDmgReduction);
        rawDmg = Math.max(1, Math.round(rawDmg));

        if (intent.setsMist) c.mistCloak = true;
        if (intent.setsGuard) c.enemyGuard = true;

        if (c.quenActive) {
          var explosive = !!c.quenExplosive;
          c.quenActive = false;
          c.quenExplosive = false;
          if (!spentAdrenaline) {
            c.adrenaline = clamp((c.adrenaline || 0) + 15, 0, 100);
          }
          if (explosive) {
            var reflectDmg = 18;
            c.enemyHp = Math.max(0, c.enemyHp - reflectDmg);
            c.log.push({ kind: 'enemy', text: enemy.name + ' "' + intent.label + '" vurdu — Patlayan Quen darbeyi emip ' + reflectDmg + ' şok hasarı yansıttı!' });
            fxEvents.push({ target: 'enemy', text: '-' + reflectDmg + ' QUEN!', variant: 'adrenaline', shake: 'heavy', flash: 'sign-Quen' });
            if (c.enemyHp <= 0) {
              return this._finalizeVictory(enemy, c, st, fxEvents, 'sign_Quen');
            }
            justEnraged = this._checkEnrageTrigger(enemy, c, fxEvents) || justEnraged;
          } else {
            c.log.push({ kind: 'enemy', text: enemy.name + ' "' + intent.label + '" vurdu — Quen kalkanı darbeyi tamamen emdi!' });
            fxEvents.push({ target: 'player', text: 'QUEN EMDİ', variant: 'sign', shake: 'light', flash: 'sign-Quen' });
          }
        } else if (dodging) {
          var dodgeDmg = intent.heavy ? 0 : Math.round(rawDmg * 0.35);
          st.hp = clamp(st.hp - dodgeDmg, 0, st.maxHp);
          c.log.push({
            kind: 'enemy',
            text: intent.heavy
              ? enemy.name + ' ağır "' + intent.label + '" savurdu ama boşa gitti!'
              : enemy.name + ' sıyrılışında hafifçe sıyırdı (-' + dodgeDmg + ' Can).'
          });
          if (dodgeDmg > 0) {
            fxEvents.push({ target: 'player', text: '-' + dodgeDmg, variant: 'player-dmg', shake: 'light', flash: 'blood' });
          } else {
            fxEvents.push({ target: 'player', text: 'KAÇINDI!', variant: 'heal', shake: 'none', flash: 'none' });
          }
        } else if (defending) {
          var blockRatio = empoweredParry ? 0.10 : 0.35;
          var blockDmg = Math.round(rawDmg * blockRatio);
          st.hp = clamp(st.hp - blockDmg, 0, st.maxHp);
          var counterBase = (playerSwordOk ? 12 : 6) + Math.round(totalSwordBonus * 0.5);
          var counterMult = (empoweredParry ? 2.2 : 1.0) * (oilMatches ? 1.2 : 1.0) * thunderMult * toxBearMult;
          var counter = Math.max(4, Math.round(counterBase * counterMult));
          c.enemyHp = Math.max(0, c.enemyHp - counter);
          if (!spentAdrenaline) {
            c.adrenaline = clamp((c.adrenaline || 0) + 35, 0, 100);
          }
          c.log.push({
            kind: 'enemy',
            text: (empoweredParry ? 'Ayı Demir Savunması (-' + blockDmg + ' Can) ve ' + counter + ' ezici karşı darbe!' : 'Savunmada darbeyi kestin (-' + blockDmg + ' Can) ve ' + counter + ' karşı darbe vurdun!')
          });
          fxEvents.push({
            target: 'enemy',
            text: '-' + counter + (empoweredParry ? ' KARŞI!' : ' Karşı'),
            variant: empoweredParry ? 'adrenaline' : 'dmg',
            shake: empoweredParry ? 'heavy' : 'light',
            flash: 'parry'
          });
          if (blockDmg > 0) {
            fxEvents.push({ target: 'player', text: '-' + blockDmg, variant: 'player-dmg', shake: 'none', flash: 'none' });
          }
          if (c.enemyHp <= 0) {
            return this._finalizeVictory(enemy, c, st, fxEvents, 'parry');
          }
          justEnraged = this._checkEnrageTrigger(enemy, c, fxEvents) || justEnraged;
        } else {
          st.hp = clamp(st.hp - rawDmg, 0, st.maxHp);
          if (!spentAdrenaline) {
            c.adrenaline = clamp((c.adrenaline || 0) + 25, 0, 100);
          }
          var extra = '';
          if (intent.drainHeal) {
            c.enemyHp = Math.min(c.enemyMaxHp, c.enemyHp + intent.drainHeal);
            extra = ' (+' + intent.drainHeal + ' yenilendi)';
            fxEvents.push({ target: 'enemy', text: '+' + intent.drainHeal, variant: 'heal', shake: 'none', flash: 'none' });
          }
          c.log.push({ kind: 'enemy', text: enemy.name + ' "' + intent.label + '" ile vurdu: -' + rawDmg + ' Can' + extra });
          fxEvents.push({ target: 'player', text: '-' + rawDmg, variant: 'player-dmg', shake: intent.heavy ? 'heavy' : 'light', flash: 'blood' });
        }
      }

      // Tur sonu iksir ve toksisite tick'i
      if (st.activePotions.swallowTurns > 0 && st.hp > 0) {
        var preHeal = st.hp;
        st.hp = clamp(st.hp + 10, 0, st.maxHp);
        st.activePotions.swallowTurns -= 1;
        var realHeal = st.hp - preHeal;
        c.log.push({ kind: 'system', text: 'Kırlangıç etkisiyle +10 Can yenilendi.' });
        if (realHeal > 0) {
          fxEvents.push({ target: 'player', text: '+' + realHeal + ' Can', variant: 'heal', shake: 'none', flash: 'none' });
        }
      }
      if (st.activePotions.thunderboltTurns > 0) {
        st.activePotions.thunderboltTurns -= 1;
      }
      if (c.yrdenTurns > 0) {
        c.yrdenTurns -= 1;
        if (c.yrdenTurns <= 0) c.yrdenWeakens = false;
      }
      if (st.toxicity >= 75 && st.hp > 0) {
        st.hp = clamp(st.hp - 6, 0, st.maxHp);
        c.log.push({ kind: 'system', text: 'Aşırı toksisite kanını yakıyor: -6 Can.' });
        fxEvents.push({ target: 'player', text: '-6 Toksisite', variant: 'player-dmg', shake: 'none', flash: 'none' });
      }

      if (st.hp <= 0) {
        st.phase = 'death';
        st.combat = null;
        return { ok: true, outcome: 'defeat', fxEvents: fxEvents, sfx: 'player_hit' };
      }

      c.lastIntentId = intent ? intent.id : c.currentIntentId;
      c.turn += 1;
      c.intentIndex += 1;
      var nextIntent = this.pickNextIntent(enemy, c);
      c.currentIntentId = nextIntent ? nextIntent.id : enemy.intentPattern[0].id;
      c.quickPotionUsedThisTurn = false;
      return {
        ok: true,
        outcome: 'ongoing',
        enragedTriggered: justEnraged,
        fxEvents: fxEvents,
        sfx: justEnraged ? 'enrage' : primarySfx
      };
    }
  };

  // ==================== SAVE_SYSTEM ====================
  var SAVE_SYSTEM = {
    SAVE_VERSION: 1,
    AUTOSAVE_KEY: 'witcher_kulvegumus_autosave_v1',
    CHECKPOINT_KEY: 'witcher_kulvegumus_checkpoint_v1',
    SLOT_KEY_PREFIX: 'witcher_kulvegumus_slot_v1_',
    memoryAutosave: null,
    memoryCheckpoint: null,
    memorySlots: { 1: null, 2: null, 3: null },
    storageFailed: false,

    _safeWrite: function (key, value) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(key, JSON.stringify(value));
          this.storageFailed = false;
          return true;
        }
      } catch (e) {
        this.storageFailed = true;
      }
      return false;
    },

    _safeRead: function (key) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          var raw = window.localStorage.getItem(key);
          if (!raw) return null;
          return JSON.parse(raw);
        }
      } catch (e) {
        this.storageFailed = true;
      }
      return null;
    },

    _safeRemove: function (key) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.removeItem(key);
          return true;
        }
      } catch (e) {
        this.storageFailed = true;
      }
      return false;
    },

    _validateState: function (obj) {
      if (!obj || typeof obj !== 'object') return false;
      if (obj.saveVersion !== this.SAVE_VERSION) return false;
      var isContract = APP.CONTRACT_ENGINE && APP.CONTRACT_ENGINE.isContractNode(obj.currentNode);
      if (!obj.currentNode || (!getStory().NODES[obj.currentNode] && !FREE_ROAM.isFreeRoamNode(obj.currentNode) && !isContract)) return false;
      if (typeof obj.hp !== 'number' || typeof obj.maxHp !== 'number') return false;
      return true;
    },

    _normalizeState: function (obj) {
      if (!obj || typeof obj !== 'object') return obj;
      if (!Array.isArray(obj.discoveredNpcs)) obj.discoveredNpcs = [];
      if (!obj.npcNotes || typeof obj.npcNotes !== 'object') obj.npcNotes = {};
      if (!obj.merchantStocks || typeof obj.merchantStocks !== 'object') obj.merchantStocks = {};
      if (!obj.nodeTranscripts || typeof obj.nodeTranscripts !== 'object') obj.nodeTranscripts = {};
      if (!Array.isArray(obj.askedTopics)) obj.askedTopics = [];
      if (!Array.isArray(obj.inspectedHotspots)) obj.inspectedHotspots = [];
      if (!Array.isArray(obj.clues)) obj.clues = [];
      if (!Array.isArray(obj.bestiary)) obj.bestiary = ['drowner_pack'];
      if (!obj.unread || typeof obj.unread !== 'object') {
        obj.unread = { clues: false, characters: false, bestiary: false };
      } else {
        obj.unread.clues = !!obj.unread.clues;
        obj.unread.characters = !!obj.unread.characters;
        obj.unread.bestiary = !!obj.unread.bestiary;
      }

      var world = getWorld();
      var upgradesDef = world.UPGRADES || {};
      if (!obj.upgrades || typeof obj.upgrades !== 'object') {
        obj.upgrades = { steel_sword: 0, silver_sword: 0, bear_armor: 0 };
      } else {
        ['steel_sword', 'silver_sword', 'bear_armor'].forEach(function (eqId) {
          var maxT = (upgradesDef[eqId] && Array.isArray(upgradesDef[eqId].tiers)) ? upgradesDef[eqId].tiers.length : 2;
          var val = typeof obj.upgrades[eqId] === 'number' ? Math.floor(obj.upgrades[eqId]) : 0;
          obj.upgrades[eqId] = clamp(val, 0, maxT);
        });
      }

      if (!Array.isArray(obj.trophies)) {
        obj.trophies = [];
      } else if (world.TROPHIES) {
        obj.trophies = obj.trophies.filter(function (tid, idx, arr) {
          return !!world.TROPHIES[tid] && arr.indexOf(tid) === idx;
        });
      }
      if (!obj.equippedTrophy || obj.trophies.indexOf(obj.equippedTrophy) === -1 || !(world.TROPHIES && world.TROPHIES[obj.equippedTrophy])) {
        obj.equippedTrophy = null;
      }

      if (!obj.yearlyContracts || typeof obj.yearlyContracts !== 'object') {
        obj.yearlyContracts = {
          year: obj.year || 1,
          needsRefresh: true,
          completedIds: [],
          board: []
        };
      } else {
        if (typeof obj.yearlyContracts.year !== 'number') obj.yearlyContracts.year = obj.year || 1;
        if (typeof obj.yearlyContracts.needsRefresh !== 'boolean') obj.yearlyContracts.needsRefresh = true;
        if (!Array.isArray(obj.yearlyContracts.completedIds)) obj.yearlyContracts.completedIds = [];
        if (!Array.isArray(obj.yearlyContracts.board)) obj.yearlyContracts.board = [];
      }
      if (obj.activeContract === undefined) obj.activeContract = null;
      if (obj.freeRoamReturnNode === undefined) obj.freeRoamReturnNode = null;
      if (APP.CONTRACT_ENGINE && APP.CONTRACT_ENGINE.isContractNode(obj.currentNode) && !obj.activeContract) {
        obj.currentNode = FREE_ROAM.SQUARE_NODE_ID;
        obj.phase = 'story';
      }
      if (FREE_ROAM.isFreeRoamNode(obj.currentNode) && (!obj.freeRoamReturnNode || !getStory().NODES[obj.freeRoamReturnNode])) {
        obj.freeRoamReturnNode = getWorld().START_NODE;
      }
      var savedDiceCfg = INVENTORY_ENGINE.getDiceYearConfig(obj.year || 1);
      if (!obj.diceBankroll || typeof obj.diceBankroll !== 'object' || obj.diceBankroll.year !== savedDiceCfg.year) {
        obj.diceBankroll = { year: savedDiceCfg.year, kron: savedDiceCfg.startBankroll };
      } else if (typeof obj.diceBankroll.kron !== 'number' || isNaN(obj.diceBankroll.kron)) {
        obj.diceBankroll.kron = savedDiceCfg.startBankroll;
      }

      GAME_STATE.recalcMaxHp(obj, false);
      if (!obj.settings || typeof obj.settings !== 'object') obj.settings = {};
      var prefs = APP.AUDIO_ENGINE && typeof APP.AUDIO_ENGINE.getPrefs === 'function'
        ? APP.AUDIO_ENGINE.getPrefs()
        : { muted: false, volume: 0.7, fontSize: 'normal' };
      if (typeof obj.settings.reducedMotion !== 'boolean') obj.settings.reducedMotion = false;
      if (typeof obj.settings.coordMode !== 'boolean') obj.settings.coordMode = false;
      if (typeof obj.settings.audioMuted !== 'boolean') obj.settings.audioMuted = !!prefs.muted;
      if (typeof obj.settings.audioVolume !== 'number') obj.settings.audioVolume = prefs.volume;
      if (obj.settings.fontSize !== 'large' && obj.settings.fontSize !== 'normal') obj.settings.fontSize = prefs.fontSize;

      if (obj.combat && typeof obj.combat === 'object') {
        if (typeof obj.combat.adrenaline !== 'number') obj.combat.adrenaline = 0;
        if (typeof obj.combat.enraged !== 'boolean') {
          obj.combat.enraged = obj.combat.enemyHp <= Math.floor(obj.combat.enemyMaxHp * 0.4);
        }
        if (typeof obj.combat.quenExplosive !== 'boolean') obj.combat.quenExplosive = false;
        if (typeof obj.combat.yrdenWeakens !== 'boolean') obj.combat.yrdenWeakens = false;
        if (!obj.combat.currentIntentId) {
          var en = getWorld().BESTIARY[obj.combat.enemyId];
          if (en && en.intentPattern && en.intentPattern.length) {
            obj.combat.currentIntentId = en.intentPattern[(obj.combat.intentIndex || 0) % en.intentPattern.length].id;
          }
        }
      }

      var node = STORY_ENGINE.getNode(obj.currentNode, obj);
      if (node && node.speakerId && node.speakerId !== 'protagonist') {
        STORY_ENGINE.discoverNpc(node.speakerId, obj, true);
      }
      return obj;
    },

    _formatDate: function (ts) {
      if (!ts) return '-';
      var d = new Date(ts);
      function pad(n) { return n < 10 ? '0' + n : '' + n; }
      return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    },

    getSaveMeta: function (stateObj) {
      if (!this._validateState(stateObj)) return null;
      var world = getWorld();
      var node = STORY_ENGINE.getNode(stateObj.currentNode, stateObj);
      var scene = node && world.SCENES[node.sceneId] ? world.SCENES[node.sceneId] : null;
      var yr = stateObj.year === 1 ? 'Yıl I' : stateObj.year === 2 ? 'Yıl II' : 'Yıl III';
      return {
        exists: true,
        timestamp: stateObj.timestamp || Date.now(),
        dateText: this._formatDate(stateObj.timestamp || Date.now()),
        year: stateObj.year || 1,
        yearLabel: yr + (stateObj.season ? ' · ' + stateObj.season : ''),
        sceneTitle: scene ? scene.title : (node ? node.title : '-'),
        nodeTitle: node ? node.title : '-',
        clueCount: Array.isArray(stateObj.clues) ? stateObj.clues.length : 0,
        totalClues: Object.keys(world.CLUES).length,
        phase: stateObj.phase || 'story',
        hp: stateObj.hp,
        maxHp: stateObj.maxHp
      };
    },

    getAutosaveMeta: function () {
      var loaded = this._safeRead(this.AUTOSAVE_KEY) || this.memoryAutosave;
      return this.getSaveMeta(loaded);
    },

    getSlotMeta: function (slotId) {
      var sid = Number(slotId);
      if (sid < 1 || sid > 3) return null;
      var loaded = this._safeRead(this.SLOT_KEY_PREFIX + sid) || this.memorySlots[sid];
      return this.getSaveMeta(loaded);
    },

    hasAnyManualSave: function () {
      return !!(this.getSlotMeta(1) || this.getSlotMeta(2) || this.getSlotMeta(3));
    },

    _notifyCloudSync: function (immediate) {
      if (APP.CLOUD_SYNC && typeof APP.CLOUD_SYNC.notifyLocalChange === 'function') {
        APP.CLOUD_SYNC.notifyLocalChange(!!immediate);
      }
    },

    saveSlot: function (slotId, state) {
      var sid = Number(slotId);
      if (sid < 1 || sid > 3) return { ok: false, msg: 'Geçersiz kayıt slotu.' };
      var st = clone(state || GAME_STATE.get());
      if (st.phase === 'death' || st.hp <= 0) {
        return { ok: false, msg: 'Ölü karakter durumu manuel slota kaydedilemez.' };
      }
      st.saveVersion = this.SAVE_VERSION;
      st.timestamp = Date.now();
      this.memorySlots[sid] = st;
      this._safeWrite(this.SLOT_KEY_PREFIX + sid, st);
      this._notifyCloudSync(true);
      return { ok: true, msg: 'Slot ' + sid + ' üzerine kaydedildi.', meta: this.getSaveMeta(st) };
    },

    loadSlot: function (slotId) {
      var sid = Number(slotId);
      if (sid < 1 || sid > 3) return { ok: false, msg: 'Geçersiz kayıt slotu.' };
      var loaded = this._safeRead(this.SLOT_KEY_PREFIX + sid) || this.memorySlots[sid];
      if (!this._validateState(loaded)) return { ok: false, msg: 'Slot ' + sid + ' boş veya geçersiz.' };
      var restored = this._normalizeState(clone(loaded));
      GAME_STATE.set(restored);
      this.saveAuto(restored);
      if (restored.phase !== 'combat' && restored.phase !== 'death' && restored.phase !== 'ending') {
        this.saveCheckpoint(restored);
      }
      return { ok: true, state: restored, msg: 'Slot ' + sid + ' yüklendi.' };
    },

    deleteSlot: function (slotId) {
      var sid = Number(slotId);
      if (sid < 1 || sid > 3) return false;
      this.memorySlots[sid] = null;
      this._safeRemove(this.SLOT_KEY_PREFIX + sid);
      this._notifyCloudSync(true);
      return true;
    },

    saveAuto: function (state) {
      var st = clone(state || GAME_STATE.get());
      st.timestamp = Date.now();
      this.memoryAutosave = st;
      this._safeWrite(this.AUTOSAVE_KEY, st);
      this._notifyCloudSync(false);
      return st;
    },

    saveCheckpoint: function (state) {
      var st = state || GAME_STATE.get();
      if (st.hp <= 0 || st.phase === 'combat' || st.phase === 'death' || st.activeContract) {
        return false;
      }
      if (APP.CONTRACT_ENGINE && APP.CONTRACT_ENGINE.isContractNode(st.currentNode)) {
        return false;
      }
      var snap = clone(st);
      snap.combat = null;
      snap.pendingCombat = null;
      snap.activeContract = null;
      snap.phase = st.phase === 'interlude' ? 'interlude' : 'story';
      snap.timestamp = Date.now();
      this.memoryCheckpoint = snap;
      this._safeWrite(this.CHECKPOINT_KEY, snap);
      return true;
    },

    hasAutosave: function () {
      var loaded = this._safeRead(this.AUTOSAVE_KEY) || this.memoryAutosave;
      return this._validateState(loaded);
    },

    loadAuto: function () {
      var loaded = this._safeRead(this.AUTOSAVE_KEY) || this.memoryAutosave;
      if (!this._validateState(loaded)) return null;
      GAME_STATE.set(this._normalizeState(clone(loaded)));
      return GAME_STATE.get();
    },

    loadCheckpoint: function () {
      var cp = this._safeRead(this.CHECKPOINT_KEY) || this.memoryCheckpoint;
      if (!this._validateState(cp) || cp.hp <= 0) {
        var fresh = GAME_STATE.createInitialState();
        GAME_STATE.set(fresh);
        return fresh;
      }
      var restored = this._normalizeState(clone(cp));
      restored.combat = null;
      restored.pendingCombat = null;
      restored.activeContract = null;
      if (APP.CONTRACT_ENGINE && APP.CONTRACT_ENGINE.isContractNode(restored.currentNode)) {
        restored.currentNode = FREE_ROAM.SQUARE_NODE_ID;
      }
      if (restored.phase === 'death' || restored.phase === 'combat') {
        restored.phase = 'story';
      }
      GAME_STATE.set(restored);
      this.saveAuto(restored);
      return restored;
    },

    clearAutosave: function () {
      this.memoryAutosave = null;
      this.memoryCheckpoint = null;
      this._safeRemove(this.AUTOSAVE_KEY);
      this._safeRemove(this.CHECKPOINT_KEY);
    },

    clearAll: function () {
      this.clearAutosave();
      this.deleteSlot(1);
      this.deleteSlot(2);
      this.deleteSlot(3);
      this._notifyCloudSync(true);
    },

    exportSaveJSON: function (state) {
      var st = clone(state || GAME_STATE.get());
      st.saveVersion = this.SAVE_VERSION;
      st.exportedAt = new Date().toISOString();
      return JSON.stringify(st, null, 2);
    },

    importSaveJSON: function (rawText) {
      var parsed;
      try {
        parsed = JSON.parse(rawText);
      } catch (e) {
        return { ok: false, msg: 'Geçersiz JSON biçimi.' };
      }
      if (!this._validateState(parsed)) {
        return { ok: false, msg: 'Kayıt sürümü veya düğüm verisi uyumsuz.' };
      }
      if (parsed.hp <= 0) {
        return { ok: false, msg: 'Ölü karakter kaydı doğrudan yüklenemez.' };
      }
      var normalized = this._normalizeState(parsed);
      GAME_STATE.set(normalized);
      this.saveAuto(normalized);
      if (normalized.phase !== 'combat') {
        this.saveCheckpoint(normalized);
      }
      this._notifyCloudSync(true);
      return { ok: true, state: normalized };
    }
  };

  // ==================== COMPARE_SYSTEM (İKİ ARKADAŞ KIYASLAMA) ====================
  var COMPARE_ALPHABET = '0123456789ABCDEFGHJKLMNPQRSTVWXY'; // 32 unambig chars (no I, O, U, Z)
  var LAST_CODE_KEY = 'witcher_kulvegumus_last_code_v1';

  var COMPARE_SYSTEM = {
    _memoryLastCode: null,

    _getClueOrder: function () {
      return Object.keys(getWorld().CLUES);
    },

    _crc8: function (bytes, len) {
      var crc = 0x5A;
      for (var i = 0; i < len; i++) {
        crc ^= (bytes[i] & 0xFF);
        for (var b = 0; b < 8; b++) {
          crc = (crc & 0x80) ? (((crc << 1) ^ 0x31) & 0xFF) : ((crc << 1) & 0xFF);
        }
      }
      return crc & 0xFF;
    },

    _bytesToBase32: function (bytes) {
      var out = '';
      var buffer = 0;
      var bitsLeft = 0;
      for (var i = 0; i < bytes.length; i++) {
        buffer = (buffer << 8) | (bytes[i] & 0xFF);
        bitsLeft += 8;
        while (bitsLeft >= 5) {
          bitsLeft -= 5;
          out += COMPARE_ALPHABET.charAt((buffer >> bitsLeft) & 31);
        }
      }
      if (bitsLeft > 0) {
        out += COMPARE_ALPHABET.charAt((buffer << (5 - bitsLeft)) & 31);
      }
      return out;
    },

    _base32ToBytes: function (str, expectedLen) {
      var clean = String(str || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
      if (clean.indexOf('KVG') === 0) clean = clean.slice(3);
      var bytes = [];
      var buffer = 0;
      var bitsLeft = 0;
      for (var i = 0; i < clean.length; i++) {
        var idx = COMPARE_ALPHABET.indexOf(clean.charAt(i));
        if (idx === -1) return null;
        buffer = (buffer << 5) | idx;
        bitsLeft += 5;
        if (bitsLeft >= 8) {
          bitsLeft -= 8;
          bytes.push((buffer >> bitsLeft) & 0xFF);
          if (bytes.length === expectedLen) break;
        }
      }
      if (bytes.length !== expectedLen) return null;
      return bytes;
    },

    saveLastEndingCode: function (code) {
      if (!code) return;
      this._memoryLastCode = code;
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(LAST_CODE_KEY, code);
        }
      } catch (e) {}
    },

    getLastEndingCode: function () {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          var v = window.localStorage.getItem(LAST_CODE_KEY);
          if (v) return v;
        }
      } catch (e) {}
      return this._memoryLastCode || '';
    },

    encodeFromState: function (state) {
      var st = state || GAME_STATE.get();
      var flags = st.flags || {};
      var rep = st.reputation || {};
      var clueOrder = this._getClueOrder();

      var endingId = st.activeEnding || (typeof getStory().resolveEnding === 'function' ? getStory().resolveEnding(st, null) : 'ending_ash');
      var endCode = endingId === 'ending_silver' ? 1 : endingId === 'ending_blood' ? 2 : 3;

      var clueMask = 0;
      for (var ci = 0; ci < Math.min(28, clueOrder.length); ci++) {
        if (Array.isArray(st.clues) && st.clues.indexOf(clueOrder[ci]) !== -1) {
          clueMask = (clueMask | (1 << ci)) >>> 0;
        }
      }

      var y1NineCode = 0;
      if (flags.y1_nine_fate === 'handed_over') y1NineCode = 1;
      else if (flags.y1_nine_fate === 'hidden' && flags.y1_nine_way === 'authority') y1NineCode = 2;
      else if (flags.y1_nine_fate === 'hidden' && flags.y1_nine_way === 'steel') y1NineCode = 3;

      var packedClueY1 = ((clueMask & 0x0FFFFFFF) | ((y1NineCode & 0x0F) << 28)) >>> 0;

      var fBits = 0;
      function setBits(val, shift, mask) {
        fBits = (fBits | (((val & mask) << shift) >>> 0)) >>> 0;
      }

      var openVal = flags.y1_opening_stance === 'hlavac' ? 1 : (flags.y1_opening_stance === 'ignacy' ? 2 : (flags.y1_opening_stance === 'villagers' ? 3 : 0));
      setBits(openVal, 0, 3);
      setBits(flags.y1_drowners_slain ? 1 : 0, 2, 1);
      setBits(flags.y1_hunters_fought ? 1 : 0, 3, 1);
      var barnVal = flags.y1_barn_verdict === 'investigate_zbyszek' ? 1 : (flags.y1_barn_verdict === 'trust_dorota' ? 2 : (flags.y1_barn_verdict === 'heed_hlavac' ? 3 : 0));
      setBits(barnVal, 4, 3);
      var klaraAppVal = flags.y2_klara_approach === 'yrden' ? 1 : (flags.y2_klara_approach === 'sword' ? 2 : 0);
      setBits(klaraAppVal, 6, 3);
      setBits(flags.y2_hag_slain ? 1 : 0, 8, 1);
      var lootVal = flags.y2_loot_plan === 'show_dariusz' ? 1 : (flags.y2_loot_plan === 'show_zbyszek' ? 2 : (flags.y2_loot_plan === 'keep_secret' ? 3 : 0));
      setBits(lootVal, 9, 3);
      var klaraSpiritVal = flags.klara_spirit === 'freed' ? 1 : (flags.klara_spirit === 'bound' ? 2 : 0);
      setBits(klaraSpiritVal, 11, 3);
      var authVal = flags.vranica_authority === 'dariusz' ? 1 : (flags.vranica_authority === 'hlavac' ? 2 : (flags.vranica_authority === 'independent' ? 3 : 0));
      setBits(authVal, 13, 3);
      setBits(flags.y3_hlavac_confessed ? 1 : 0, 15, 1);
      setBits(flags.y3_knows_full_confession ? 1 : 0, 16, 1);
      setBits(flags.y3_halszka_confessed ? 1 : 0, 17, 1);
      var siegeVal = flags.y3_siege_way === 'steel' ? 1 : (flags.y3_siege_way === 'barred' ? 2 : 0);
      setBits(siegeVal, 18, 3);
      setBits(flags.y3_hunters_beaten ? 1 : 0, 20, 1);
      setBits(flags.y3_werewolf_beaten ? 1 : 0, 21, 1);

      var axiiCount = 0;
      ['y1_hlavac_axii', 'y1_lenka_axii', 'y1_witek_axii', 'y2_zbyszek_axii', 'y2_witek_axii', 'y3_hunter_axii'].forEach(function (k) {
        if (flags[k]) axiiCount += 1;
      });
      setBits(clamp(axiiCount, 0, 7), 27, 7);

      var bytes = new Array(14);
      bytes[0] = ((2 & 0x0F) << 4) | (endCode & 0x0F);
      bytes[1] = (packedClueY1 >>> 24) & 0xFF;
      bytes[2] = (packedClueY1 >>> 16) & 0xFF;
      bytes[3] = (packedClueY1 >>> 8) & 0xFF;
      bytes[4] = packedClueY1 & 0xFF;
      bytes[5] = clamp(Math.round(rep.villagers || 0), 0, 100);
      bytes[6] = clamp(Math.round(rep.garrison || 0), 0, 100);
      bytes[7] = clamp(Math.round(rep.church || 0), 0, 100);
      bytes[8] = (fBits >>> 24) & 0xFF;
      bytes[9] = (fBits >>> 16) & 0xFF;
      bytes[10] = (fBits >>> 8) & 0xFF;
      bytes[11] = fBits & 0xFF;
      bytes[12] = clamp(Math.round((st.kron || 0) / 2), 0, 255);
      bytes[13] = this._crc8(bytes, 13);

      var b32 = this._bytesToBase32(bytes); // 23 chars
      var groups = [];
      for (var g = 0; g < b32.length; g += 4) {
        groups.push(b32.slice(g, g + 4));
      }
      return 'KVG-' + groups.join('-');
    },

    decodeToSummary: function (rawCode) {
      var bytes = this._base32ToBytes(rawCode, 14);
      if (!bytes) {
        return { ok: false, msg: 'Karşılaştırma kodu biçimi geçersiz.' };
      }
      var expectedCrc = this._crc8(bytes, 13);
      if (bytes[13] !== expectedCrc) {
        return { ok: false, msg: 'Karşılaştırma kodu hatalı veya eksik kopyalanmış.' };
      }

      var version = (bytes[0] >>> 4) & 0x0F;
      var endCode = bytes[0] & 0x0F;
      if ((version !== 1 && version !== 2) || endCode < 1 || endCode > 3) {
        return { ok: false, msg: 'Karşılaştırma kodu sürümü tanınmıyor.' };
      }

      var endingId = endCode === 1 ? 'ending_silver' : endCode === 2 ? 'ending_blood' : 'ending_ash';
      var packedClueY1 = (((bytes[1] << 24) | (bytes[2] << 16) | (bytes[3] << 8) | bytes[4]) >>> 0);
      var clueMask = packedClueY1 & 0x0FFFFFFF;
      var y1NineCode = (packedClueY1 >>> 28) & 0x0F;

      var world = getWorld();
      var story = getStory();
      var clueOrder = this._getClueOrder();
      var clues = [];
      var yearClues = { 'Yıl I': 0, 'Yıl II': 0, 'Yıl III': 0 };
      for (var ci = 0; ci < Math.min(28, clueOrder.length); ci++) {
        if ((clueMask & (1 << ci)) !== 0) {
          var cid = clueOrder[ci];
          clues.push(cid);
          if (world.CLUES[cid] && yearClues[world.CLUES[cid].category] !== undefined) {
            yearClues[world.CLUES[cid].category] += 1;
          }
        }
      }

      var fBits = (((bytes[8] << 24) | (bytes[9] << 16) | (bytes[10] << 8) | bytes[11]) >>> 0);
      function getBits(shift, mask) {
        return (fBits >>> shift) & mask;
      }

      var flags = {};
      if (y1NineCode === 1) flags.y1_nine_fate = 'handed_over';
      else if (y1NineCode === 2) { flags.y1_nine_fate = 'hidden'; flags.y1_nine_way = 'authority'; }
      else if (y1NineCode === 3) { flags.y1_nine_fate = 'hidden'; flags.y1_nine_way = 'steel'; }

      var openVal = getBits(0, 3);
      if (openVal === 1) flags.y1_opening_stance = 'hlavac';
      else if (openVal === 2) flags.y1_opening_stance = 'ignacy';
      else if (openVal === 3) flags.y1_opening_stance = 'villagers';
      if (getBits(2, 1)) flags.y1_drowners_slain = true;
      if (getBits(3, 1)) flags.y1_hunters_fought = true;
      var barnVal = getBits(4, 3);
      if (barnVal === 1) flags.y1_barn_verdict = 'investigate_zbyszek';
      else if (barnVal === 2) flags.y1_barn_verdict = 'trust_dorota';
      else if (barnVal === 3) flags.y1_barn_verdict = 'heed_hlavac';
      var klaraAppVal = getBits(6, 3);
      if (klaraAppVal === 1) flags.y2_klara_approach = 'yrden';
      else if (klaraAppVal === 2) flags.y2_klara_approach = 'sword';
      if (getBits(8, 1)) flags.y2_hag_slain = true;
      var lootVal = getBits(9, 3);
      if (lootVal === 1) flags.y2_loot_plan = 'show_dariusz';
      else if (lootVal === 2) flags.y2_loot_plan = 'show_zbyszek';
      else if (lootVal === 3) flags.y2_loot_plan = 'keep_secret';
      var klaraSpiritVal = getBits(11, 3);
      if (klaraSpiritVal === 1) flags.klara_spirit = 'freed';
      else if (klaraSpiritVal === 2) flags.klara_spirit = 'bound';
      var authVal = getBits(13, 3);
      if (authVal === 1) flags.vranica_authority = 'dariusz';
      else if (authVal === 2) flags.vranica_authority = 'hlavac';
      else if (authVal === 3) flags.vranica_authority = 'independent';
      if (getBits(15, 1)) flags.y3_hlavac_confessed = true;
      if (getBits(16, 1)) flags.y3_knows_full_confession = true;
      if (getBits(17, 1)) flags.y3_halszka_confessed = true;
      var siegeVal = getBits(18, 3);
      if (siegeVal === 1) flags.y3_siege_way = 'steel';
      else if (siegeVal === 2) flags.y3_siege_way = 'barred';
      if (getBits(20, 1)) flags.y3_hunters_beaten = true;
      if (getBits(21, 1)) flags.y3_werewolf_beaten = true;
      var axiiCount = getBits(27, 7);

      var virtualState = {
        activeEnding: endingId,
        clues: clues,
        reputation: {
          villagers: bytes[5],
          garrison: bytes[6],
          church: bytes[7]
        },
        kron: bytes[12] * 2,
        flags: flags
      };

      var ending = story.ENDINGS[endingId] || { id: endingId, title: endingId, subtitle: '' };
      var rawFates = typeof story.buildEndingFates === 'function' ? story.buildEndingFates(virtualState) : [];
      var fates = rawFates.map(function (line) {
        var idx = line.indexOf(':');
        return idx > 0
          ? { label: line.slice(0, idx).trim(), text: line.slice(idx + 1).trim() }
          : { label: 'Kader', text: line };
      });

      var decisions = [
        {
          id: 'y1_opening',
          label: 'Yıl I · Vranica Meydanı',
          value: flags.y1_opening_stance === 'hlavac' ? "Hlavac'ın resmî kontratını kabul etti"
            : flags.y1_opening_stance === 'ignacy' ? "Ignacy'nin iddialarını önceliklendirdi"
            : flags.y1_opening_stance === 'villagers' ? 'Köylüleri açıkça sorguladı' : 'Belirsiz'
        },
        {
          id: 'y1_nine',
          label: 'Yıl I · Nine Wrona Hükmü',
          value: flags.y1_nine_fate === 'handed_over' ? 'Ebedi Ateş muhafızlarına teslim edildi'
            : (flags.y1_nine_fate === 'hidden' && flags.y1_nine_way === 'authority') ? 'Kontrat yetkisiyle korundu (saklandı)'
            : (flags.y1_nine_fate === 'hidden' && flags.y1_nine_way === 'steel') ? 'Çelikle kurtarıldı (saklandı)'
            : 'Belirsiz'
        },
        {
          id: 'y1_barn',
          label: 'Yıl I · Yanık Ambar Odağı',
          value: flags.y1_barn_verdict === 'investigate_zbyszek' ? "Zbyszek'in rolünü merkeze aldı"
            : flags.y1_barn_verdict === 'trust_dorota' ? "Dorota'nın tanıklığını esas aldı"
            : flags.y1_barn_verdict === 'heed_hlavac' ? "Hlavac'ın uyarısıyla kışı bekledi" : 'Belirsiz'
        },
        {
          id: 'y2_klara_meet',
          label: 'Yıl II · Çavdar Tarlası (Öğle Hayaleti)',
          value: flags.y2_klara_approach === 'yrden' ? 'Yrden çemberiyle iletişim kurdu'
            : flags.y2_klara_approach === 'sword' ? 'Gümüş kılıçla saldırıyı bastırdı' : 'Belirsiz'
        },
        {
          id: 'y2_loot',
          label: 'Yıl II · Mezar Cadısı Emanetleri',
          value: flags.y2_loot_plan === 'show_dariusz' ? "Broşu Dariusz'a gösterdi"
            : flags.y2_loot_plan === 'show_zbyszek' ? "Broşu saklayıp Zbyszek'i yokladı"
            : flags.y2_loot_plan === 'keep_secret' ? 'Tüm delilleri gizli tuttu' : 'Belirsiz'
        },
        {
          id: 'y2_klara_spirit',
          label: "Yıl II · Klara'nın Ruhu",
          value: flags.klara_spirit === 'freed' ? 'Serbest bırakıldı (yasın sonu)'
            : flags.klara_spirit === 'bound' ? 'Bağlı tutuldu (gerçeğin tanığı)' : 'Belirsiz'
        },
        {
          id: 'y2_authority',
          label: 'Yıl II · Vranica Otoritesi',
          value: flags.vranica_authority === 'dariusz' ? 'Dariusz Morvan desteklendi'
            : flags.vranica_authority === 'hlavac' ? 'Çavuş Hlavac desteklendi'
            : flags.vranica_authority === 'independent' ? 'Bağımsız kalındı' : 'Belirsiz'
        },
        {
          id: 'y3_siege',
          label: 'Yıl III · Morvan Konağı Kuşatması',
          value: flags.y3_siege_way === 'steel' ? 'Cadı Avcıları çelikle durduruldu'
            : flags.y3_siege_way === 'barred' ? 'Kapılar sürgülenip bodruma inildi' : 'Belirsiz'
        },
        {
          id: 'y3_final',
          label: 'Yıl III · Son Hüküm',
          value: ending.title
        },
        {
          id: 'axii',
          label: 'Axii İşareti Kullanımı',
          value: axiiCount === 0 ? 'Hiç kullanmadı (0)' : (axiiCount + ' kez irade büktü')
        }
      ];

      return {
        ok: true,
        code: String(rawCode || '').trim().toUpperCase(),
        ending: ending,
        clueCount: clues.length,
        totalClues: clueOrder.length,
        clues: clues,
        yearClues: yearClues,
        reputation: virtualState.reputation,
        kron: virtualState.kron,
        axiiCount: axiiCount,
        decisions: decisions,
        fates: fates
      };
    },

    compareTwoCodes: function (codeA, codeB) {
      var a = this.decodeToSummary(codeA);
      if (!a.ok) return { ok: false, which: 'A', msg: '1. Kod: ' + a.msg };
      var b = this.decodeToSummary(codeB);
      if (!b.ok) return { ok: false, which: 'B', msg: '2. Kod: ' + b.msg };

      var sameDecisions = 0;
      var decisionRows = a.decisions.map(function (da, idx) {
        var db = b.decisions[idx];
        var same = da.value === db.value;
        if (same) sameDecisions += 1;
        return {
          label: da.label,
          aValue: da.value,
          bValue: db.value,
          same: same
        };
      });

      var fateRows = a.fates.map(function (fa, idx) {
        var fb = b.fates[idx] || { label: fa.label, text: '-' };
        return {
          label: fa.label,
          aText: fa.text,
          bText: fb.text,
          same: fa.text === fb.text
        };
      });

      var sharedClues = a.clues.filter(function (c) { return b.clues.indexOf(c) !== -1; });
      var onlyAClues = a.clues.filter(function (c) { return b.clues.indexOf(c) === -1; });
      var onlyBClues = b.clues.filter(function (c) { return a.clues.indexOf(c) === -1; });

      var similarity = Math.round((sameDecisions / decisionRows.length) * 100);
      return {
        ok: true,
        a: a,
        b: b,
        sameEnding: a.ending.id === b.ending.id,
        similarity: similarity,
        decisionRows: decisionRows,
        fateRows: fateRows,
        sharedClues: sharedClues,
        onlyAClues: onlyAClues,
        onlyBClues: onlyBClues
      };
    }
  };

  APP.GAME_STATE = GAME_STATE;
  APP.INVENTORY_ENGINE = INVENTORY_ENGINE;
  APP.ALCHEMY_ENGINE = ALCHEMY_ENGINE;
  APP.MERCHANT_ENGINE = MERCHANT_ENGINE;
  APP.FREE_ROAM = FREE_ROAM;
  APP.STORY_ENGINE = STORY_ENGINE;
  APP.COMBAT_ENGINE = COMBAT_ENGINE;
  APP.SAVE_SYSTEM = SAVE_SYSTEM;
  APP.COMPARE_SYSTEM = COMPARE_SYSTEM;
})();
