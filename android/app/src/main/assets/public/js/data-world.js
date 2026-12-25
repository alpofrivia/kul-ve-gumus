window.WITCHER_APP = window.WITCHER_APP || {};

window.WITCHER_APP.WORLD = {
  GAME_TITLE: 'Kül ve Gümüş',
  START_NODE: 'y1_n01_square',

  PROTAGONIST: {
    id: 'protagonist',
    name: 'Varek',
    role: "Ayı Okulu Witcher'ı",
    monogram: 'V',
    portraitBase: 'assets/portraits/protagonist',
    spriteBase: 'assets/sprites/protagonist',
    fullSpriteBase: 'assets/sprites_full/protagonist',
    startingStats: {
      hp: 100,
      maxHp: 100,
      toxicity: 0,
      maxToxicity: 100,
      kron: 45
    },
    bio: "Haern Caduch'tan ayrılalı uzun kışlar geçti. Üçüncü Kuzey Savaşı'nda ne Temerya'ya ne Nilfgaard'a kılıç sattı; savaşın ardından çamurda kalan leşçilleri ve unutulan yeminlerin izini sürdü. Az konuşur, gördüğü çelişkiyi saklamaz; insanların suskunluğunu canavarların izinden daha dikkatli okur."
  },

  FACTIONS: {
    villagers: {
      id: 'villagers',
      name: 'Vranica Köylüleri',
      desc: 'Savaşın son kışından ve Kara Sazlık çevresindeki kayıplardan yılmış Velen köylüleri. Çitlere kurt postu asıyor, geceleri kapılarını kilitliyor ve geçmişteki yangından söz etmekten kaçınıyorlar.'
    },
    garrison: {
      id: 'garrison',
      name: 'Konak Muhafızları',
      desc: "Vranica'nın güvenliğini ve Morvan Konağı'nın düzenini ayakta tutmaya çalışan, başında Çavuş Bogdan Hlavac'ın bulunduğu eski Temerya askerleri ve yerel muhafızlar."
    },
    church: {
      id: 'church',
      name: 'Ebedi Ateş',
      desc: "Meydandaki taş sunağı yağmura rağmen söndürmeyen genç Rahip Ignacy ve kızıl alev armalı Cadı Avcıları. Köyün korkusu büyüdükçe Ebedi Ateş'in Vranica üzerindeki ağırlığı da artıyor."
    }
  },

  NPCS: {
    npc_hlavac: {
      id: 'npc_hlavac',
      name: 'Çavuş Bogdan Hlavac',
      role: 'Vranica Güvenlik Sorumlusu · Eski Temerya Çavuşu',
      monogram: 'H',
      portraitBase: 'assets/portraits/npc_hlavac',
      spriteBase: 'assets/sprites/npc_hlavac',
      fullSpriteBase: 'assets/sprites_full/npc_hlavac',
      initialAttitude: 45,
      baseBio: "Burnu kırılmış, sol kulağı yarım, mavi-gri Temerya pelerinli eski bir çavuş. Vranica'nın güvenliğinden sorumlu; aceleci, sert ve eski savaş kışının konuşulmasından açıkça rahatsız."
    },
    npc_ignacy: {
      id: 'npc_ignacy',
      name: 'Rahip Ignacy',
      role: 'Ebedi Ateş Vaizi',
      monogram: 'I',
      portraitBase: 'assets/portraits/npc_ignacy',
      spriteBase: 'assets/sprites/npc_ignacy',
      fullSpriteBase: 'assets/sprites_full/npc_ignacy',
      initialAttitude: 38,
      baseBio: "Yirmilerinin ortasında, sıska, uykusuz bakışlı bir Ebedi Ateş rahibi. Yağmur altında bile sönmeyen taş sunağın başında bekliyor; köydeki felaketlerin kaynağını eski otacı geleneklerinde arıyor."
    },
    npc_halszka: {
      id: 'npc_halszka',
      name: 'Leydi Halszka Morvan',
      role: "Morvan Konağı'nın Hanımı",
      monogram: 'M',
      portraitBase: 'assets/portraits/npc_halszka',
      spriteBase: 'assets/sprites/npc_halszka',
      fullSpriteBase: 'assets/sprites_full/npc_halszka',
      initialAttitude: 48,
      baseBio: "Yüz hatları otuzlarında gösteren ama saçları bütünüyle bembeyaz soylu kadın. Boynuna kadar iliklenmiş siyah yün elbise ve siyah deri eldivenler giyer; sesi ölçülü, nezaketi mesafeli ve keskindir."
    },
    npc_zbyszek: {
      id: 'npc_zbyszek',
      name: 'Zbyszek Kamień',
      role: 'Eski Ordu Cerrahı',
      monogram: 'Z',
      portraitBase: 'assets/portraits/npc_zbyszek',
      spriteBase: 'assets/sprites/npc_zbyszek',
      fullSpriteBase: 'assets/sprites_full/npc_zbyszek',
      initialAttitude: 48,
      baseBio: "Rütbe şeritleri sökülmüş Temerya ceketli, kır sakallı eski ordu cerrahı. Eski ama bakımlı alet çantasını yanından ayırmaz; az konuşur, kesin olmayan hiçbir yara hakkında hüküm vermez."
    },
    npc_lenka: {
      id: 'npc_lenka',
      name: 'Lenka',
      role: "Kırık Testi'nin Çalışanı",
      monogram: 'L',
      portraitBase: 'assets/portraits/npc_lenka',
      spriteBase: 'assets/sprites/npc_lenka',
      fullSpriteBase: 'assets/sprites_full/npc_lenka',
      initialAttitude: 44,
      baseBio: "Kırık Testi tezgâhının arkasında çalışan, uyanık ve keskin bakışlı genç kadın. Koyu saç örgüsünün ucunda koyu kızıl bir ipek kurdele taşır; köydeki fısıltıları duyar ama kimin önünde susacağını iyi bilir."
    },
    npc_wrona: {
      id: 'npc_wrona',
      name: 'Nine Wrona',
      role: "Kuzgun Kulübesi'nin Otacısı",
      monogram: 'W',
      portraitBase: 'assets/portraits/npc_wrona',
      spriteBase: 'assets/sprites/npc_wrona',
      fullSpriteBase: 'assets/sprites_full/npc_wrona',
      initialAttitude: 36,
      baseBio: "Köyün dışındaki ağaçlıkta, sundurmasında üç kuzgunun tünediği otacı kulübesinde yaşayan yaşlı kadın. Keskin gözlü, alaycı ve eski Velen geleneklerinin soğukkanlı tanığı."
    },
    npc_dariusz: {
      id: 'npc_dariusz',
      name: 'Dariusz Morvan',
      role: 'Morvan Ailesinin Yeğeni · Eski Temerya Subayı',
      monogram: 'D',
      portraitBase: 'assets/portraits/npc_dariusz',
      spriteBase: 'assets/sprites/npc_dariusz',
      fullSpriteBase: 'assets/sprites_full/npc_dariusz',
      initialAttitude: 45,
      baseBio: "Temerya mavisi subay ceketi ve göğsünde gümüş zambak broşu taşıyan genç Morvan varisi. Uzun süre konaktan uzak yaşadıktan sonra aile hesaplarını ve savaş kışında kaybolan halası Klara'nın izini sürmek için Vranica'ya döndü."
    }
  },

  SIDE_SPEAKERS: {
    npc_dorota: {
      id: 'npc_dorota',
      name: 'Dorota',
      role: 'Köylü Kadın',
      monogram: 'D',
      spriteBase: 'assets/sprites/npc_dorota',
      fullSpriteBase: 'assets/sprites_full/npc_dorota'
    },
    npc_witek: {
      id: 'npc_witek',
      name: 'Witek',
      role: 'Genç Konak Muhafızı',
      monogram: 'W',
      spriteBase: 'assets/sprites/npc_witek',
      fullSpriteBase: 'assets/sprites_full/npc_witek'
    },
    npc_jurek: {
      id: 'npc_jurek',
      name: 'Jurek',
      role: 'Değirmencinin Oğlu',
      monogram: 'J',
      spriteBase: 'assets/sprites/npc_jurek',
      fullSpriteBase: 'assets/sprites_full/npc_jurek'
    },
    npc_hunter: {
      id: 'npc_hunter',
      name: 'Cadı Avcısı',
      role: 'Ebedi Ateş Muhafızı',
      monogram: 'C',
      spriteBase: 'assets/sprites/npc_hunter',
      fullSpriteBase: 'assets/sprites_full/npc_hunter'
    },
    npc_branko: {
      id: 'npc_branko',
      name: 'Demirci Usta Branko',
      role: 'Vranica Meydanı · Silah ve Zırh Ustası',
      location: 'Vranica Meydanı',
      monogram: 'B',
      isServiceNpc: true,
      portraitBase: 'assets/portraits/npc_branko',
      spriteBase: 'assets/sprites/npc_branko',
      fullSpriteBase: 'assets/sprites_full/npc_branko',
      baseBio: "Vranica Meydanı'nın kenarındaki isli ocağın başında çalışan, geniş omuzlu ve ağır elli köy demircisi. Köyün dedikodularına ve mezhep kavgalarına karışmaz; işini bilir, çelik ve gümüşe saygı duyar."
    },
    npc_stach: {
      id: 'npc_stach',
      name: 'Stach',
      role: 'Kırık Testi · Bahisçi',
      location: 'Kırık Testi Meyhanesi',
      monogram: 'S',
      isServiceNpc: true,
      portraitBase: 'assets/portraits/npc_stach',
      spriteBase: 'assets/sprites/npc_stach',
      fullSpriteBase: 'assets/sprites_full/npc_stach',
      baseBio: "Kırık Testi Meyhanesi'nde zar kupası ve kesesiyle oturan yerel bahisçi."
    }
  },

  SCENES: {
    title_cover: {
      id: 'title_cover',
      title: 'Vranica Yolu',
      region: 'Velen · Güney Bataklıkları',
      imageBase: 'assets/scenes/title_cover',
      tone: 'tone-ash',
      defaultWeather: 'fog',
      placeholderFlavor: 'Sisin içinden yükselen Ardıç Tepesi, tepede loş bir taş konak silueti ve çamurlu bataklık yolunda iki kılıçlı bir yolcu.'
    },
    velen_square_y1: {
      id: 'velen_square_y1',
      title: 'Vranica Meydanı',
      region: 'Velen · Kara Dere Ağzı',
      imageBase: 'assets/scenes/velen_square_y1',
      tone: '',
      defaultWeather: 'rain',
      placeholderFlavor: 'Yağmurlu çamurlu meydan, sol çitte asılı üç kurt postu, önde kapı kanadı üzerinde iple sarılı ceset ve sağda alevleri yağmura rağmen yanan taş Ebedi Ateş sunağı.'
    },
    morvan_manor: {
      id: 'morvan_manor',
      title: 'Morvan Konağı',
      region: 'Ardıç Tepesi · Salon',
      imageBase: 'assets/scenes/morvan_manor',
      tone: 'tone-chapel',
      defaultWeather: 'candle',
      placeholderFlavor: 'Tahtalarla kapatılmış pencereler, soğuk şömine üstünde siyah tülle örtülü genç kadın portresi ve erimiş yas mumları, aralık kilerde asılı mor-yeşil otlar ile taş havan ve merdiven altında demir halkalı ağır meşe kapı.'
    },
    broken_jug_tavern: {
      id: 'broken_jug_tavern',
      title: 'Kırık Testi Meyhanesi',
      region: 'Vranica',
      imageBase: 'assets/scenes/broken_jug_tavern',
      tone: 'tone-chapel',
      defaultWeather: 'candle',
      placeholderFlavor: 'Gürül gürül yanan ocak, üst kirişte dört ardıç demeti ve sararmış kâğıt ilan, sol taburede açık deri cerrah çantası ve yağmurlu avluya açılan arka kapı eşiğinde kırmızı çamurlu ahşap takunyalar.'
    },
    marsh_causeway: {
      id: 'marsh_causeway',
      title: 'Kara Sazlık',
      region: 'Vranica Batısı · Bataklık Geçidi',
      imageBase: 'assets/scenes/marsh_causeway',
      tone: 'tone-marsh',
      defaultWeather: 'fog',
      placeholderFlavor: 'Sisli gece, kırık taş geçit ve derin kara su; sol saz köklerinde beyaz kireç dökülen yırtık çuvallar ve sağdaki kuru söğüt dalına asılı kuru mersin çelengi.'
    },
    crow_hut: {
      id: 'crow_hut',
      title: 'Kuzgun Kulübesi',
      region: 'Kara Sazlık · Orman Kenarı',
      imageBase: 'assets/scenes/crow_hut',
      tone: 'tone-grove',
      defaultWeather: 'fog',
      placeholderFlavor: 'Sıcak ocaklı otacı kulübesi; sol taş rafta kızıl ipe dizili beş küçük beyaz kemik, duvar rafında oyma tahta at ve açık kapıdan görünen sundurmada üç kuzgun ile sisin ardındaki yanık ambar iskeleti.'
    },
    burned_farmstead: {
      id: 'burned_farmstead',
      title: 'Yanık Çiftlik',
      region: 'Kara Sazlık · Orman Kenarı',
      imageBase: 'assets/scenes/burned_farmstead',
      tone: 'tone-ash',
      defaultWeather: 'snow',
      placeholderFlavor: 'Kırağılı karlı şafak, dumanı tüten kömürleşmiş ambar kirişleri, sol çalıda kızıl lekeli yırtık kumaş ve gri kıl tutamları, çamurda ormana uzanan izler ve kiriş dibinde istifli taze odun yığını.'
    },
    rye_field: {
      id: 'rye_field',
      title: 'Çavdar Tarlası',
      region: 'Vranica Doğusu',
      imageBase: 'assets/scenes/rye_field',
      tone: 'tone-ash',
      defaultWeather: 'none',
      placeholderFlavor: 'Hareketsiz öğle güneşi altında sararmış çavdar, solda ezilmiş toprak patika, ortada başakları daire biçiminde dışa yatmış eğri ahşap korkuluk ve sağda deve dikenli yıkık taş duvar.'
    },
    manor_cellar: {
      id: 'manor_cellar',
      title: 'Konak Bodrumu',
      region: 'Ardıç Tepesi · Yeraltı',
      imageBase: 'assets/scenes/manor_cellar',
      tone: 'tone-crypt',
      defaultWeather: 'candle',
      placeholderFlavor: 'Nemli taş tonozlar, sol duvara çakılı iki ağır demir pranga ve saman, ortada parmaklıklı hücre ile ağır demir zemin ızgarası ve sağ dipte asma kilitli aile mezarlığı kemeri.'
    },
    old_cemetery: {
      id: 'old_cemetery',
      title: 'Eski Vranica Mezarlığı',
      region: 'Vranica Kuzeyi · Yosunlu Taşlar',
      imageBase: 'assets/scenes/old_cemetery',
      tone: 'tone-crypt',
      defaultWeather: 'fog',
      placeholderFlavor: 'Eğilmiş mezar taşları, çökmüş taş lahitler, sisin örttüğü kuru meşe dalları ve taze eşelenmiş ıslak toprak.'
    },
    ruined_bridge: {
      id: 'ruined_bridge',
      title: 'Yıkık Taş Köprü',
      region: 'Kara Dere Geçidi',
      imageBase: 'assets/scenes/ruined_bridge',
      tone: 'tone-marsh',
      defaultWeather: 'rain',
      placeholderFlavor: 'Yağmurdan şişmiş kara derenin üstünde yarısı çökmüş kemerli taş köprü, sazlık kıyılar ve suyun altında sürüklenen kütükler.'
    },
    bandit_camp: {
      id: 'bandit_camp',
      title: 'Orman Kaçak Kampı',
      region: 'Velen Sık Ormanı',
      imageBase: 'assets/scenes/bandit_camp',
      tone: 'tone-grove',
      defaultWeather: 'candle',
      placeholderFlavor: 'Sık çamların arasında kurulmuş derme çatma çadırlar, közü sönmemiş kamp ateşi, yağmalanmış erzak sandıkları ve ağaç gövdelerine yaslı mızraklar.'
    }
  },

  ITEMS: {
    steel_sword: {
      id: 'steel_sword',
      name: 'Çelik Kılıç',
      type: 'weapon',
      glyph: '⚔',
      desc: 'İnsanlara ve silahlı muhafızlara karşı etkili, ağır dengeli Witcher çeliği.'
    },
    silver_sword: {
      id: 'silver_sword',
      name: 'Gümüş Kılıç',
      type: 'weapon',
      glyph: '✦',
      desc: 'Nekrofajlar, hayaletler ve lanetliler için dövülmüş, meteorit çekirdekli gümüş namlu.'
    },
    potion_swallow: {
      id: 'potion_swallow',
      name: 'Kırlangıç',
      type: 'potion',
      glyph: '◈',
      toxicity: 25,
      heal: 35,
      regenTurns: 2,
      regenPerTurn: 10,
      desc: '+35 Can, 2 tur boyunca +10 can yenileme. (+25 Toksisite)'
    },
    potion_thunderbolt: {
      id: 'potion_thunderbolt',
      name: 'Yıldırım',
      type: 'potion',
      glyph: '⚡',
      toxicity: 30,
      buffTurns: 4,
      dmgBonus: 0.35,
      desc: 'Saldırı hasarını %35 artırır (4 tur). (+30 Toksisite)'
    },
    potion_cat: {
      id: 'potion_cat',
      name: 'Kedi',
      type: 'potion',
      glyph: '◉',
      toxicity: 20,
      critBonus: 0.25,
      revealsDark: true,
      desc: 'Karanlıkta görmeni sağlar, gizli izleri açar; kritik şansını +%25 artırır. (+20 Toksisite)'
    },
    potion_white_honey: {
      id: 'potion_white_honey',
      name: 'Beyaz Bal',
      type: 'potion',
      glyph: '◇',
      toxicity: 0,
      clearsAll: true,
      desc: 'Tüm toksisiteyi ve etkin iksir tesirlerini anında temizler.'
    },
    oil_necrophage: {
      id: 'oil_necrophage',
      name: 'Nekrofaj Yağı',
      type: 'oil',
      targetCategory: 'Nekrofaj',
      charges: 4,
      glyph: '▲',
      desc: 'Boğucu ve Mezar Cadısı gibi leşçillere karşı +%30 kılıç hasarı (4 darbe).'
    },
    oil_specter: {
      id: 'oil_specter',
      name: 'Hayalet Yağı',
      type: 'oil',
      targetCategory: 'Hayalet',
      charges: 4,
      glyph: '△',
      desc: 'Öğle Hayaleti gibi huzursuz ruhlara karşı +%30 kılıç hasarı (4 darbe).'
    },
    oil_relict: {
      id: 'oil_relict',
      name: 'Lanetli Yağı',
      type: 'oil',
      targetCategory: 'Lanetli',
      charges: 4,
      glyph: '◆',
      desc: 'Kurtadam gibi lanetle biçim değiştiren varlıklara karşı +%30 kılıç hasarı (4 darbe). Kurtboğanla kaynatılır.'
    },
    oil_hanged: {
      id: 'oil_hanged',
      name: 'Asılmış Adam Zehri',
      type: 'oil',
      targetCategory: 'İnsan',
      charges: 4,
      glyph: '▼',
      desc: 'Silahlı insan düşmanlara karşı +%30 kılıç hasarı (4 darbe).'
    },
    torch: {
      id: 'torch',
      name: 'Meşale',
      type: 'tool',
      glyph: '♨',
      desc: 'Katranlı bez sarılı ardıç sopası. Karanlık tonozları ve külün altını aydınlatır.'
    },
    celandine: {
      id: 'celandine',
      name: 'Kırlangıçotu',
      type: 'ingredient',
      glyph: '♣',
      usageHint: 'Kırlangıç · Nekrofaj Yağı',
      desc: 'Kırlangıç iksiri ve Nekrofaj Yağı için temel sarı çiçekli şifalı ot.'
    },
    arenaria: {
      id: 'arenaria',
      name: 'Arenarya',
      type: 'ingredient',
      glyph: '✿',
      usageHint: 'Yıldırım · Beyaz Bal · Hayalet Yağı',
      desc: 'Yıldırım, Beyaz Bal ve Hayalet Yağı yapımında kullanılan sert saplı ot.'
    },
    crow_eye: {
      id: 'crow_eye',
      name: 'Kargagözü',
      type: 'ingredient',
      glyph: '●',
      usageHint: 'Kedi · Asılmış Adam Zehri',
      desc: 'Kedi iksiri ve Asılmış Adam Zehri için kullanılan acı kök.'
    },
    wolfsbane: {
      id: 'wolfsbane',
      name: 'Kurtboğan',
      type: 'ingredient',
      glyph: '❦',
      usageHint: 'Lanetli Yağı',
      desc: 'Mor başlıklı, acı kokulu zehirli bitki. Lanetli Yağı için şart; yüksek dozda sinirleri uyuşturur ve dönüşümü bastırır.'
    },
    dwarven_spirit: {
      id: 'dwarven_spirit',
      name: 'Cüce Alkolü',
      type: 'ingredient',
      glyph: '▣',
      usageHint: 'İksir Tabanı · Meditasyon',
      desc: 'İksir damıtımında ve meditasyonda kullanılan sert alkol tabanı.'
    },
    alcohest: {
      id: 'alcohest',
      name: 'Alkohest',
      type: 'ingredient',
      glyph: '▢',
      usageHint: 'Beyaz Bal · Meditasyon',
      desc: 'Yüksek saflıkta simya tabanı.'
    },
    monster_essence: {
      id: 'monster_essence',
      name: 'Yaratık Özü',
      type: 'ingredient',
      glyph: '✧',
      usageHint: 'Canavar Yağları',
      desc: 'Öldürülen veya yaralanan canavarlardan süzülen koyu, kokulu simya özü.'
    },
    morvan_brooch: {
      id: 'morvan_brooch',
      name: 'Gümüş Zambak Broş',
      type: 'quest',
      glyph: '⚜',
      desc: "Morvan aile armasını taşıyan küçük gümüş zambak broş. Arka yüzünde ince bir çizik ve 'K. M.' harfleri işli."
    },
    burned_clasp: {
      id: 'burned_clasp',
      name: 'Yanmış Giysi Kopçası',
      type: 'quest',
      glyph: '◈',
      desc: 'Uzun süre ateşe maruz kalmış, kenarlarına kurum işlemiş eski metal giysi kopçası. Ambar yangını gecesinden kalmış olabilir.'
    },
    shroud_cloth: {
      id: 'shroud_cloth',
      name: 'Eski Mezar Örtüsü Parçası',
      type: 'quest',
      glyph: '☩',
      desc: 'Morvan ailesinin kullandığı eski dokuma türüne benzeyen, bataklıktaki Mezar Cadısı üzerinden çıkan kumaş parçası.'
    },
    klara_note: {
      id: 'klara_note',
      name: 'Tahta Attaki Not',
      type: 'quest',
      glyph: '✉',
      desc: "Oyma tahta atın sırtındaki gizli bölmeden çıkan, Klara Morvan'ın el yazısıyla 'Kan, Kül, Eşik' yeminini anlatan kâğıt."
    }
  },

  RECIPES: [
    {
      id: 'recipe_swallow',
      outputId: 'potion_swallow',
      qty: 1,
      ingredients: { dwarven_spirit: 1, celandine: 1 },
      note: 'Hızlı can yenileme iksiri.'
    },
    {
      id: 'recipe_thunderbolt',
      outputId: 'potion_thunderbolt',
      qty: 1,
      ingredients: { dwarven_spirit: 1, arenaria: 1 },
      note: 'Kılıç darbelerini sertleştirir.'
    },
    {
      id: 'recipe_cat',
      outputId: 'potion_cat',
      qty: 1,
      ingredients: { dwarven_spirit: 1, crow_eye: 1 },
      note: 'Karanlıkta görüş açar ve kritik şansını artırır.'
    },
    {
      id: 'recipe_white_honey',
      outputId: 'potion_white_honey',
      qty: 1,
      ingredients: { alcohest: 1, arenaria: 1 },
      note: 'Toksisiteyi ve tüm iksir etkilerini sıfırlar.'
    },
    {
      id: 'recipe_oil_necrophage',
      outputId: 'oil_necrophage',
      qty: 1,
      ingredients: { celandine: 1, monster_essence: 1 },
      note: 'Leşçil nekrofajlara karşı kılıç yağı.'
    },
    {
      id: 'recipe_oil_specter',
      outputId: 'oil_specter',
      qty: 1,
      ingredients: { arenaria: 1, monster_essence: 1 },
      note: 'Huzursuz ruhlara karşı kılıç yağı.'
    },
    {
      id: 'recipe_oil_relict',
      outputId: 'oil_relict',
      qty: 1,
      ingredients: { wolfsbane: 1, monster_essence: 1 },
      note: 'Lanetlilere karşı kılıç yağı. Kurtboğan buharını solumadan kaynat.'
    },
    {
      id: 'recipe_oil_hanged',
      outputId: 'oil_hanged',
      qty: 1,
      ingredients: { crow_eye: 1, dwarven_spirit: 1 },
      note: 'Silahlı insanlara karşı kılıç zehri.'
    }
  ],

  SIGNS: {
    Igni: {
      id: 'Igni',
      name: 'Igni',
      vigorCost: 35,
      desc: 'Ateş konisi saçar; yanma hasarı verir ve sis perdesini dağıtır.'
    },
    Quen: {
      id: 'Quen',
      name: 'Quen',
      vigorCost: 30,
      desc: 'Bir sonraki düşman darbesini emen koruyucu kalkan açar.'
    },
    Yrden: {
      id: 'Yrden',
      name: 'Yrden',
      vigorCost: 35,
      desc: 'Büyü tuzağı kurar; hayaletleri maddeleştirip tam hasar almalarını sağlar (3 tur).'
    },
    Aard: {
      id: 'Aard',
      name: 'Aard',
      vigorCost: 35,
      desc: 'Telekinetik şok; kalkan ve sis savunmasını kırar, düşmanı sersemletebilir.'
    },
    Axii: {
      id: 'Axii',
      name: 'Axii',
      vigorCost: 0,
      desc: 'Diyalogda karşındakinin iradesini büker; ama bunu fark edenler uzun süre unutmaz.'
    }
  },

  BESTIARY: {
    drowner_pack: {
      id: 'drowner_pack',
      name: 'Boğucu Sürüsü',
      category: 'Nekrofaj',
      imageBase: 'assets/monsters/drowner_pack',
      preferredSword: 'silver_sword',
      weakOil: 'oil_necrophage',
      weakSigns: ['Igni', 'Aard'],
      maxHp: 112,
      baseDmg: 15,
      lore: "Bataklık sularında çürüyüp kalkmış leşçiller. İnsanları avlamaktan çok buldukları taze cesetlerle beslenirler. Aynı geçitte bir sürü toplanıyorsa, birileri suya düzenli olarak leş bırakıyordur.",
      tactics: "Gümüş kılıç ve Nekrofaj Yağı. Aard taş geçide tırmananları geri savurur, Igni çürümüş etlerini yakar.",
      intentPattern: [
        { id: 'claw', label: 'Çamur Pençesi', dmgMult: 1.0, telegraphed: 'Önündeki su kabarıyor — hızla pençe atacak.' },
        { id: 'lunge', label: 'Sıçrama Saldırısı', dmgMult: 1.35, heavy: true, telegraphed: 'İkisi birden çömeliyor — ağır sıçrama geliyor.' },
        { id: 'drag', label: 'Suya Çekiş', dmgMult: 0.9, telegraphed: 'Sazların arasından bileklerine uzanıyorlar.' }
      ],
      rewards: { kron: 20, items: { monster_essence: 2 } }
    },
    werewolf: {
      id: 'werewolf',
      name: 'Kurtadam',
      category: 'Lanetli',
      imageBase: 'assets/monsters/werewolf',
      preferredSword: 'silver_sword',
      weakOil: 'oil_relict',
      weakSigns: ['Igni', 'Aard'],
      maxHp: 168,
      baseDmg: 19,
      lore: "Eski bir yemin ya da ağır bir lanetle insan bedeniyle yırtıcı öfkesi arasında sıkışmış varlık. Dolunayda irade çözülür, yaralar hızla kapanır. Her kurtadamın arkasında bozulmuş ya da bedeli ödenmemiş bir söz vardır.",
      tactics: "Gümüş kılıç ve kurtboğanla kaynatılmış Lanetli Yağı şart. Igni yenilenmesini bozar, Aard atılışını keser; ulumasına fırsat verme.",
      intentPattern: [
        { id: 'rend', label: 'Parçalayış', dmgMult: 1.0, telegraphed: 'Omuzlarını düşürüp pençelerini açıyor — iki yandan yırtacak.' },
        { id: 'pounce', label: 'Atılış', dmgMult: 1.4, heavy: true, telegraphed: 'Arka bacakları geriliyor, taşların üstünden üstüne atlayacak.' },
        { id: 'howl', label: 'Kan Uluması', dmgMult: 0.8, drainHeal: 8, telegraphed: 'Başını geriye atıyor; yaralarının kenarları hızla kapanmaya başladı.' }
      ],
      rewards: { kron: 0, items: { monster_essence: 2 } }
    },
    witch_hunters: {
      id: 'witch_hunters',
      name: 'Ebedi Ateş Cadı Avcıları',
      category: 'İnsan',
      imageBase: 'assets/monsters/witch_hunters',
      preferredSword: 'steel_sword',
      weakOil: 'oil_hanged',
      weakSigns: ['Aard', 'Igni'],
      maxHp: 130,
      baseDmg: 16,
      lore: "Göğüslerine kızıl alev arması dikilmiş silahlı Ebedi Ateş muhafızları. Korkuyla yönetilen köylerde kanun yerine kendi ateşlerinin hükmünü koyarlar.",
      tactics: "Çelik kılıç ve Asılmış Adam Zehri. Kalkan duvarını Aard veya Ağır Saldırı ile kır; Igni saflarını dağıtır.",
      intentPattern: [
        { id: 'shield', label: 'Kalkan Duvarı', dmgMult: 0.75, setsGuard: true, telegraphed: 'Kalkanlarını kaldırıp omuz omuza saf tutuyorlar.' },
        { id: 'pike', label: 'Mızrak ve Balta', dmgMult: 1.3, heavy: true, telegraphed: 'İkisi birden geri çekiliyor — uzun saplarla birlikte yüklenecekler.' },
        { id: 'strike', label: 'Ağır Kılıç', dmgMult: 1.0, telegraphed: 'Biri öfkeyle ileri atılıyor, kılıcını iki eliyle kaldırmış.' }
      ],
      rewards: { kron: 30, items: { dwarven_spirit: 1, arenaria: 1 } }
    },
    noonwraith: {
      id: 'noonwraith',
      name: 'Öğle Hayaleti',
      category: 'Hayalet',
      imageBase: 'assets/monsters/noonwraith',
      preferredSword: 'silver_sword',
      weakOil: 'oil_specter',
      weakSigns: ['Yrden', 'Igni'],
      maxHp: 140,
      baseDmg: 18,
      lore: "Öğle güneşi tam tepedeyken tarlalarda beliren huzursuz ruh. Başaklar rüzgâr yokken eğilir, hava aniden ağırlaşır. Ölüm anısına ya da yarım kalan bir söze bağlı olduğu sürece toprağı bırakmaz.",
      tactics: "Yrden çemberi kurmadan gümüş darbeleri yarı yarıya boşa gider. Hayalet Yağı ve Igni etkilidir; Yrden ile sabitleyip konuşmak da mümkündür.",
      intentPattern: [
        { id: 'scythe', label: 'Kavurucu Pençe', dmgMult: 1.0, telegraphed: 'Hava titriyor, çavdar başakları eğildi — pençe savuracak.' },
        { id: 'mirage', label: 'Öğle Serabı', dmgMult: 1.35, heavy: true, telegraphed: 'Görüntüsü bulanıklaşıp bölünüyor — arkandan ağır darbe geliyor.' },
        { id: 'scorch', label: 'Yanık Nefes', dmgMult: 0.95, drainHeal: 6, telegraphed: 'Başındaki yanık çelenkten kıvılcımlar saçılıyor — sıcak dalgası yaklaşıyor.' }
      ],
      rewards: { kron: 35, items: { monster_essence: 2, alcohest: 1 } }
    },
    grave_hag: {
      id: 'grave_hag',
      name: 'Mezar Cadısı',
      category: 'Nekrofaj',
      imageBase: 'assets/monsters/grave_hag',
      preferredSword: 'silver_sword',
      weakOil: 'oil_necrophage',
      weakSigns: ['Igni', 'Aard'],
      maxHp: 155,
      baseDmg: 18,
      lore: "Bataklık ve eski mezarlık çevrelerinde dolaşan kambur leşçil. Ölülerin üzerinden düşen yüzükleri, broşları ve metal kopçaları sırtındaki şişkin çıkıntılarda biriktirir.",
      tactics: "Gümüş kılıç ve Nekrofaj Yağı. Aard taş geçide çıkmasını engeller, Igni sis örtüsünü dağıtarak açığını yakalar.",
      intentPattern: [
        { id: 'tongue', label: 'Uzun Kol Darbesi', dmgMult: 1.0, telegraphed: 'Taş zemine vurarak sıçramaya hazırlanıyor.' },
        { id: 'vanish', label: 'Bataklık Sisi', dmgMult: 0.8, setsMist: true, telegraphed: 'Suyun üstünde koyu bir buhar yükseliyor; silueti siliniyor.' },
        { id: 'maul', label: 'Leşçil Çullanışı', dmgMult: 1.35, heavy: true, telegraphed: 'Kambur sırtını kaldırıp tüm ağırlığıyla üstüne geliyor.' }
      ],
      rewards: { kron: 40, items: { monster_essence: 3, crow_eye: 2 } }
    },
    ghoul_pack: {
      id: 'ghoul_pack',
      name: 'Gulyabani Sürüsü',
      category: 'Nekrofaj',
      imageBase: 'assets/monsters/ghoul_pack',
      preferredSword: 'silver_sword',
      weakOil: 'oil_necrophage',
      weakSigns: ['Igni', 'Aard'],
      maxHp: 118,
      baseDmg: 15,
      lore: "Savaş alanlarının ve sahipsiz mezarların ardında toplanan açgözlü leşçil sürüsü. Tek başınayken ürkek olsalar da sürü hâlinde yaralı avın üzerine gözü dönmüş biçimde atılırlar.",
      tactics: "Gümüş kılıç ve Nekrofaj Yağı. Igni sürü düzenini dağıtır, Aard atılışlarını keser; yenilenmelerine fırsat vermeden bitir.",
      intentPattern: [
        { id: 'frenzy_bite', label: 'Isırık Akını', dmgMult: 1.0, telegraphed: 'Öndeki gulyabani hırlayarak diz hizandan atılmaya hazırlanıyor.' },
        { id: 'pack_leap', label: 'Sürü Sıçraması', dmgMult: 1.35, heavy: true, telegraphed: 'İkisi birden arkaya yaylanıp aynı anda üstüne sıçrayacak.' },
        { id: 'carcass_feast', label: 'Leş Hırsı', dmgMult: 0.85, drainHeal: 7, telegraphed: 'Kambur sırtı kabarıyor; kan kokusuyla yaralarını kapatmaya çalışıyor.' }
      ],
      rewards: { kron: 30, items: { monster_essence: 2, celandine: 1 }, trophyId: 'trophy_ghoul' }
    },
    foglet: {
      id: 'foglet',
      name: 'Sisli',
      category: 'Nekrofaj',
      imageBase: 'assets/monsters/foglet',
      preferredSword: 'silver_sword',
      weakOil: 'oil_necrophage',
      weakSigns: ['Aard', 'Igni'],
      maxHp: 132,
      baseDmg: 17,
      lore: "Koyu bataklık sisini kendi iradesiyle çağırıp yolcuları saptıran sinsi nekrofaj. Sis perdesinin içinde siluetini gizler, kurbanı yönünü yitirdiğinde uzun pençeleriyle sırtından vurur.",
      tactics: "Gümüş kılıç ve Nekrofaj Yağı. Sis örtüsünü Aard veya Igni ile dağıt; aksi hâlde darbelerin yarısı boşa gider.",
      intentPattern: [
        { id: 'mist_veil', label: 'Kör Edici Sis', dmgMult: 0.75, setsMist: true, telegraphed: 'Etrafında yoğun, soğuk bir sis halkası yükseliyor.' },
        { id: 'ambush_rake', label: 'Sisten Pençe', dmgMult: 1.35, heavy: true, telegraphed: 'Sisin içinden iki soluk göz parladı — ağır pusu darbesi geliyor.' },
        { id: 'phantom_slash', label: 'Aldatıcı Savuruş', dmgMult: 1.0, telegraphed: 'Gölgesi yana kayarken uzun kolunu savuruyor.' }
      ],
      rewards: { kron: 40, items: { monster_essence: 2, arenaria: 1 }, trophyId: 'trophy_foglet' }
    },
    water_hag: {
      id: 'water_hag',
      name: 'Bataklık Cadısı',
      category: 'Nekrofaj',
      imageBase: 'assets/monsters/water_hag',
      preferredSword: 'silver_sword',
      weakOil: 'oil_necrophage',
      weakSigns: ['Igni', 'Quen'],
      maxHp: 138,
      baseDmg: 17,
      lore: "Sığ dere yataklarında ve yıkık köprü ayaklarında pusuya yatan kurnaz nekrofaj. Avının gözüne koyu bataklık çamuru savurup görüşünü kör eder, ardından pençeleriyle yüklenir.",
      tactics: "Gümüş kılıç ve Nekrofaj Yağı. Quen çamur körlüğünden ve ağır çöküşten korur; Igni ıslak derisini kolayca tutuşturur.",
      intentPattern: [
        { id: 'mud_flail', label: 'Çamur Savuruşu', dmgMult: 0.9, setsMist: true, telegraphed: 'Ellerini kara çamura daldırdı — gözlerine doğru savuracak.' },
        { id: 'claw_rush', label: 'Sazlık Hamlesi', dmgMult: 1.05, telegraphed: 'Suyun üstünden kayar gibi hızla yaklaşıyor.' },
        { id: 'bog_slam', label: 'Bataklık Çöküşü', dmgMult: 1.35, heavy: true, telegraphed: 'İki kolunu başının üstüne kaldırdı — ağır bir darbe indirecek.' }
      ],
      rewards: { kron: 42, items: { monster_essence: 2, crow_eye: 1 }, trophyId: 'trophy_water_hag' }
    },
    rotfiend: {
      id: 'rotfiend',
      name: 'Çürükçül',
      category: 'Nekrofaj',
      imageBase: 'assets/monsters/rotfiend',
      preferredSword: 'silver_sword',
      weakOil: 'oil_necrophage',
      weakSigns: ['Igni', 'Aard'],
      maxHp: 126,
      baseDmg: 18,
      lore: "Derisi neredeyse soyulmuş, gövdesi çürüme gazlarıyla şişmiş tehlikeli nekrofaj. Köşeye sıkıştığında zehirli buhar saçar ve dengesiz ama çok sert darbelerle saldırır.",
      tactics: "Gümüş kılıç ve Nekrofaj Yağı. Aard ile mesafeyi koru, ağır çullanışından yana sıyrıl; Igni gövdesindeki gazı tutuşturur.",
      intentPattern: [
        { id: 'bile_swipe', label: 'İrinli Pençe', dmgMult: 1.0, telegraphed: 'Tıslayarak sendeleyip pençesini savuruyor.' },
        { id: 'bloated_charge', label: 'Şişkin Çullanış', dmgMult: 1.4, heavy: true, telegraphed: 'Gövdesi tehlikeli biçimde şişti — tüm ağırlığıyla üstüne atılacak.' },
        { id: 'putrid_burst', label: 'Zehirli Gaz Patlaması', dmgMult: 1.15, telegraphed: 'Göğsündeki yarıklar yeşilimsi duman kaçırmaya başladı.' }
      ],
      rewards: { kron: 38, items: { monster_essence: 3, dwarven_spirit: 1 }, trophyId: 'trophy_rotfiend' }
    },
    nightwraith: {
      id: 'nightwraith',
      name: 'Gece Hayaleti',
      category: 'Hayalet',
      imageBase: 'assets/monsters/nightwraith',
      preferredSword: 'silver_sword',
      weakOil: 'oil_specter',
      weakSigns: ['Yrden', 'Igni'],
      maxHp: 148,
      baseDmg: 19,
      lore: "Ay ışığı altında eski mezarlıklarda ve boş yollarda dolaşan soğuk ruh. Soluk fener ışığıyla kurbanlarının yaşam enerjisini emer; maddeleşmediği sürece çelik de gümüş de içinden geçer.",
      tactics: "Yrden çemberi kurmadan saldırıların yarısı boşa gider. Hayalet Yağı ve Igni ile hızla bastır, yaşam sömürüsüne izin verme.",
      intentPattern: [
        { id: 'pale_reap', label: 'Solgun Tırpan', dmgMult: 1.0, telegraphed: 'Hava buz kesti; soluk kollarını tırpan gibi savuracak.' },
        { id: 'moon_drain', label: 'Ay Işığı Sömürüsü', dmgMult: 0.9, drainHeal: 9, telegraphed: 'Kırık feneri parladı — sıcaklığını ve gücünü kendine çekiyor.' },
        { id: 'wraith_flurry', label: 'Gece Fırtınası', dmgMult: 1.4, heavy: true, telegraphed: 'Görüntüsü üç solgun gölgeye bölündü — ağır saldırı geliyor.' }
      ],
      rewards: { kron: 50, items: { monster_essence: 2, alcohest: 1 }, trophyId: 'trophy_nightwraith' }
    },
    deserters: {
      id: 'deserters',
      name: 'Savaş Kaçağı Haydutlar',
      category: 'İnsan',
      imageBase: 'assets/monsters/deserters',
      preferredSword: 'steel_sword',
      weakOil: 'oil_hanged',
      weakSigns: ['Aard', 'Igni'],
      maxHp: 124,
      baseDmg: 16,
      lore: "Üçüncü Kuzey Savaşı'nın ardından ordularından kaçıp Velen ormanlarına sinen silahlı yağmacılar. Kalkan, satır ve arbaletle yol keser, köylülerin son erzağına göz dikerler.",
      tactics: "Çelik kılıç ve Asılmış Adam Zehri. Kalkan siperini Ağır Saldırı veya Aard ile kır; arbalet salvosundan yana sıyrıl.",
      intentPattern: [
        { id: 'buckler_line', label: 'Kalkan Siperi', dmgMult: 0.75, setsGuard: true, telegraphed: 'Tahta kalkanlarını öne çekip sıkı savunmaya geçtiler.' },
        { id: 'cleaver_rush', label: 'Satır Hücumu', dmgMult: 1.0, telegraphed: 'Öndeki kaçak bağırarak ağır satırıyla üzerine koşuyor.' },
        { id: 'crossbow_volley', label: 'Arbalet ve Balta', dmgMult: 1.35, heavy: true, telegraphed: 'Gerideki nişan aldı, öndeki baltasını kaldırdı — ağır salvo geliyor.' }
      ],
      rewards: { kron: 45, items: { dwarven_spirit: 1, celandine: 1 }, trophyId: 'trophy_deserters' }
    }
  },

  UPGRADES: {
    steel_sword: {
      id: 'steel_sword',
      name: 'Çelik Kılıç',
      slot: 'weapon',
      baseName: 'Witcher Çelik Kılıcı',
      tiers: [
        {
          tier: 1,
          name: 'Bilenmiş Temerya Çeliği',
          kronCost: 45,
          materials: { dwarven_spirit: 1 },
          dmgBonus: 4,
          desc: 'Çelik kılıç temel hasarını +4 artırır.'
        },
        {
          tier: 2,
          name: 'Usta İşi Ayı Çeliği',
          kronCost: 85,
          materials: { monster_essence: 2, dwarven_spirit: 1 },
          dmgBonus: 9,
          desc: 'Çelik kılıç temel hasarını toplam +9 artırır.'
        }
      ]
    },
    silver_sword: {
      id: 'silver_sword',
      name: 'Gümüş Kılıç',
      slot: 'weapon',
      baseName: 'Meteorit Gümüş Kılıcı',
      tiers: [
        {
          tier: 1,
          name: 'Runik Gümüş Namlu',
          kronCost: 55,
          materials: { monster_essence: 2 },
          dmgBonus: 4,
          desc: 'Gümüş kılıç temel hasarını +4 artırır.'
        },
        {
          tier: 2,
          name: 'Usta İşi Ayı Gümüşü',
          kronCost: 100,
          materials: { monster_essence: 3, alcohest: 1 },
          dmgBonus: 9,
          desc: 'Gümüş kılıç temel hasarını toplam +9 artırır.'
        }
      ]
    },
    bear_armor: {
      id: 'bear_armor',
      name: 'Ayı Zırhı',
      slot: 'armor',
      baseName: 'Ayı Okulu Zırhı',
      tiers: [
        {
          tier: 1,
          name: 'Güçlendirilmiş Ayı Zırhı',
          kronCost: 50,
          materials: { monster_essence: 1 },
          maxHpBonus: 15,
          dmgReduction: 0.08,
          desc: '+15 Maksimum Can ve gelen saldırı hasarında %8 azaltma.'
        },
        {
          tier: 2,
          name: 'Usta İşi Ayı Zırhı',
          kronCost: 95,
          materials: { monster_essence: 3, alcohest: 1 },
          maxHpBonus: 30,
          dmgReduction: 0.15,
          desc: 'Toplam +30 Maksimum Can ve gelen saldırı hasarında %15 azaltma.'
        }
      ]
    }
  },

  TROPHIES: {
    trophy_ghoul: {
      id: 'trophy_ghoul',
      name: 'Gulyabani Kafatası',
      monsterId: 'ghoul_pack',
      glyph: '☠',
      bonus: { maxHpBonus: 12 },
      bonusLabel: '+12 Maksimum Can',
      desc: "Eyer kayışına asılı gulyabani kafatası; zorlu avlarda Varek'in dayanıklılığını artırır."
    },
    trophy_foglet: {
      id: 'trophy_foglet',
      name: 'Sisli Gözü',
      monsterId: 'foglet',
      glyph: '◉',
      bonus: { critBonus: 0.10 },
      bonusLabel: '+%10 Kritik Şansı',
      desc: 'Sisin ardındaki zayıf noktaları sezmeni sağlayan solgun sisli kupası.'
    },
    trophy_water_hag: {
      id: 'trophy_water_hag',
      name: 'Bataklık Cadısı Pençesi',
      monsterId: 'water_hag',
      glyph: '◈',
      bonus: { kronBonusPct: 0.15 },
      bonusLabel: '+%15 Kron Kazancı',
      desc: 'Köylüler ve tüccarlar böyle bir avın kanıtını gördüğünde kesenin ağzını daha kolay açar.'
    },
    trophy_rotfiend: {
      id: 'trophy_rotfiend',
      name: 'Çürükçül Çenesi',
      monsterId: 'rotfiend',
      glyph: '✦',
      bonus: { startAdrenaline: 15 },
      bonusLabel: '+15 Başlangıç Adrenalini',
      desc: 'Ölümcül bir leşçilin nişanı; çatışmaya daha yüksek Ayı Okulu odağıyla başlamanı sağlar.'
    },
    trophy_nightwraith: {
      id: 'trophy_nightwraith',
      name: 'Gece Hayaleti Feneri',
      monsterId: 'nightwraith',
      glyph: '△',
      bonus: { signVigorDiscount: 5 },
      bonusLabel: '-5 İşaret Güç Maliyeti',
      desc: 'Soluk ay ışığını tutan kırık fener; Witcher işaretlerinin Güç tüketimini azaltır.'
    },
    trophy_deserters: {
      id: 'trophy_deserters',
      name: 'Kaçak Subay Nişanı',
      monsterId: 'deserters',
      glyph: '⚔',
      bonus: { kronBonusPct: 0.10, critBonus: 0.05 },
      bonusLabel: '+%10 Kron Kazancı · +%5 Kritik',
      desc: 'Orman haydutlarının liderinden alınan gümüş işlemeli nişan; hem gözdağı hem ödül payı kazandırır.'
    }
  },

  CLUES: {
    clue_corpse_moved: {
      id: 'clue_corpse_moved',
      title: 'Taşınmış Ceset ve Bilek İzleri',
      category: 'Yıl I',
      text: "Meydandaki cesedin ölüm yeri ile bulunduğu yer aynı değil. Bilekteki morarmış izler, parmak aralarındaki kurumuş çamur ve kırık tırnaklar, bedenin buraya getirilmeden önce başka bir yerde bekletildiğini gösteriyor."
    },
    clue_wolf_pelts: {
      id: 'clue_wolf_pelts',
      title: 'Çitteki Üç Kurt Postu',
      category: 'Yıl I',
      text: "Meydan çitine asılmış üç kurt postu da yeni değil ve birinin sırtı diğerlerinden belirgin biçimde geniş. Köylüler kurt saldırılarından korkuyor ama postların nereden geldiği konuşulmuyor."
    },
    clue_eternal_fire_grip: {
      id: 'clue_eternal_fire_grip',
      title: 'Sunağın Gölgesi',
      category: 'Yıl I',
      text: "Yağmura rağmen sönmeyen taş sunağın önünde tek bir adak yok ama çevresi ayak izleriyle çamurlanmış. Ebedi Ateş'in Vranica'da yalnızca dinî değil, korku üzerinden kurulan toplumsal bir gücü var."
    },
    clue_surgeon_tools: {
      id: 'clue_surgeon_tools',
      title: 'Ordu Cerrahının Çantası',
      category: 'Yıl I',
      text: "Zbyszek Kamień eski bir ordu cerrahı. Deri çantasındaki kemik saplı cerrahi aletler eski ama bakımlı; derinin iç yüzünde kurumuş kan izleri duruyor."
    },
    clue_juniper_ward: {
      id: 'clue_juniper_ward',
      title: 'Kirişteki Dört Ardıç Demeti',
      category: 'Yıl I',
      text: "Meyhane ocağının üstüne asılan dört ardıç demeti yalnızca hoş koku için değil; bölgede kötü kokuları bastırmak ve eski korunma geleneklerini sürdürmek için kullanılıyor."
    },
    clue_red_clay_clogs: {
      id: 'clue_red_clay_clogs',
      title: 'Kırmızı Killi Takunyalar',
      category: 'Yıl I',
      text: "Lenka'nın arka kapı eşiğinde bıraktığı ahşap takunyaların tabanında taze, kırmızımsı killi çamur var. Bu toprak, köy meydanındaki sıradan kara çamurdan farklı bir bölgeden geliyor."
    },
    clue_corpse_lime: {
      id: 'clue_corpse_lime',
      title: 'Elbisedeki Kireç Tozu',
      category: 'Yıl I',
      text: "Cerrah Zbyszek'in incelemesine göre cesetteki yaraların bir kısmı ölümden sonra açılmış, bileklerde tutulma ya da bağlanma izi var ve elbisenin dikişlerine kadar beyaz kireç tozu işlemiş."
    },
    clue_marsh_lime_sacks: {
      id: 'clue_marsh_lime_sacks',
      title: 'Sazlıktaki Kireç Çuvalları',
      category: 'Yıl I',
      text: "Kara Sazlık köklerine takılmış yırtık kenevir çuvallardan dökülen beyaz toz, meydandaki cesette bulunan kireçle aynı türde. İpler hayvan dişiyle değil, insan eliyle çözülüp bırakılmış."
    },
    clue_drowner_feast: {
      id: 'clue_drowner_feast',
      title: 'Beslenen Leşçiler',
      category: 'Yıl I',
      text: "Kara Sazlık'taki Boğucular insan avlamıyor; suya bırakılan taze cesetlerle besleniyor. Sazlık, birilerinin iz saklamak için kullandığı bir boşaltma noktasına dönüşmüş."
    },
    clue_myrtle_wreath: {
      id: 'clue_myrtle_wreath',
      title: 'Söğüt Dalındaki Mersin Çelengi',
      category: 'Yıl I',
      text: "Kırık taş geçidin yanındaki kuru söğüt dalına isimsiz bir mersin çelengi asılmış. Nine Wrona'ya göre mersin, yaşayanların mezarı olmayan ölüler için tuttuğu yastır."
    },
    clue_five_bones: {
      id: 'clue_five_bones',
      title: 'Kızıl İpteki Beş Beyaz Kemik',
      category: 'Yıl I',
      text: "Nine Wrona'nın taş rafında kızıl ipe dizili, uçları özenle delinmiş beş küçük beyaz kemik asılı. Eski bir ritüel düzenine ve unutulmaması gereken bir söze işaret ediyor."
    },
    clue_wooden_horse: {
      id: 'clue_wooden_horse',
      title: 'Oyma Tahta At',
      category: 'Yıl I',
      text: "Nine Wrona'nın göz hizasında sakladığı, bir ayağı kısa ve sırtı çizikli eski oyma tahta at. Sonradan Klara Morvan ile Dariusz'un çocukluğundan kalma bir emanet olduğu ortaya çıkıyor."
    },
    clue_klara_portrait: {
      id: 'clue_klara_portrait',
      title: 'Örtülü Portre ve Erimiş Mumlar',
      category: 'Yıl I',
      text: "Morvan Konağı şöminesinin üstündeki siyah tüllü genç kadın portresi, savaşın son kışında kaybolduğu söylenen Klara Morvan'a ait. Altında yıllardır yenilenen erimiş yas mumları birikmiş."
    },
    clue_manor_herbs: {
      id: 'clue_manor_herbs',
      title: 'Kilerdeki Acı Otlar ve Taş Havan',
      category: 'Yıl I',
      text: "Konak kilerinde baş aşağı asılmış mor ve yeşil ot demetleri ile içinde taze ezilmiş acı toz bulunan bir taş havan var. Halszka bunları uyku ve ağrı için kullandığını söylüyor ama düzenli yenileniyor."
    },
    clue_locked_cellar: {
      id: 'clue_locked_cellar',
      title: 'Merdiven Altındaki Meşe Kapı',
      category: 'Yıl I',
      text: "Morvan Konağı merdiven altındaki ağır demir halkalı bodrum kapısının önündeki toz yakın zamanda silinmiş ve taş zeminde sürtünme izleri var; ancak Halszka kimsenin içeri girmesine izin vermiyor."
    },
    clue_barn_cloth_fur: {
      id: 'clue_barn_cloth_fur',
      title: 'Yanık Ambardaki Kumaş ve Gri Kıllar',
      category: 'Yıl I',
      text: "Yanık Çiftlik'te çalıya takılmış kızıl lekeli ince kumaş parçası, sıradan kurt postuna benzemeyen kaba gri kıllar ve ormana doğru uzanan sürüklenme izleri o gece büyük bir yaratığın burada olduğunu gösteriyor."
    },
    clue_klara_opened_barn: {
      id: 'clue_klara_opened_barn',
      title: 'Açılan Ambar Kapısı ve Tahıl Suskunluğu',
      category: 'Yıl I',
      text: "Dorota'nın tanıklığına göre Klara yangın gecesi tahıl dağıtmak için ambarı açıp köylüleri dışarı çıkarmış, içeride kalanlar için geri dönüp kaybolmuş. Jurek ise yangından günler sonra tahıl karşılığında Hlavac'ın emriyle kireç çuvallarını bataklığa taşımış."
    },
    clue_rye_circle: {
      id: 'clue_rye_circle',
      title: 'Korkuluk Çemberi ve Sınır Patikası',
      category: 'Yıl II',
      text: "Doğu çavdar tarlasındaki eğri korkuluğun çevresinde başaklar daire biçiminde dışa yatmış, ahşapta derin çizikler var. Yıkık taş duvarın ötesi eski Morvan sınırına ve bataklık yoluna açılıyor."
    },
    clue_noonwraith_klara: {
      id: 'clue_noonwraith_klara',
      title: 'Çavdarın İçindeki Gelin: Klara',
      category: 'Yıl II',
      text: "Öğle güneşinde beliren yırtık gelinlikli ve yanık çelenkli Öğle Hayaleti adını söyledi: Klara. Ambar kapısını açtığını, geri döndüğünü ve kendisine saldıran şeyi tanıdığını fısıldadı."
    },
    clue_morvan_brooch: {
      id: 'clue_morvan_brooch',
      title: 'K. M. İşlemeli Gümüş Zambak Broş',
      category: 'Yıl II',
      text: "Mezar Cadısı'nın üzerinden çıkan gümüş zambak broşun arkasında 'K. M.' harfleri işli. Yanında yangından kalma kavruk bir giysi kopçası ve Morvan dokumasına benzeyen eski bir mezar örtüsü parçası bulundu."
    },
    clue_missing_records: {
      id: 'clue_missing_records',
      title: 'Silinmiş Savaş Kışı Kayıtları',
      category: 'Yıl II',
      text: "Dariusz Morvan'a göre aile arşivinde savaşın son kışına ait tahıl dağıtım belgeleri ve yalnızca Klara'nın ölüm/kayıp satırı eksilmiş; köydeki eski ilanlarda da Morvan adı öne çıkıyor."
    },
    clue_ash_oath: {
      id: 'clue_ash_oath',
      title: 'Kül Yemini: Kan, Kül ve Eşik',
      category: 'Yıl II',
      text: "Bir haneyi korumak için hanenin kanı, ocağının külü ve eşiği birleştirilerek yapılan eski yemin. Bedeli yemini edenin bedenine yazılır; kişi sözünü bozamaz ve bazı geceler kendini zincirlemek zorunda kalır."
    },
    clue_silent_notice: {
      id: 'clue_silent_notice',
      title: 'İlanlarda Yazılmayan İsim',
      category: 'Yıl III',
      text: "Kırık Testi'nin kirişindeki üç yıllık kayıp ilanlarında Klara Morvan'ın adı hiç yer almamış. Lenka'ya göre savaş döneminde onun hakkında bilinçli bir sessizlik dayatılmış."
    },
    clue_hlavac_burial: {
      id: 'clue_hlavac_burial',
      title: 'Bodruma Taşınan Beden',
      category: 'Yıl III',
      text: "Çavuş Hlavac sonunda itiraf etti: savaşın son kışında Klara'nın cesedini kendi elleriyle Morvan Konağı'nın altındaki kapalı aile mezarlığına taşıyıp gizlemiş."
    },
    clue_white_hair_night: {
      id: 'clue_white_hair_night',
      title: 'Saçların Ağardığı Gece ve Eldivenlerin Altı',
      category: 'Yıl III',
      text: "Cerrah Zbyszek ambar gecesinin sabahında Leydi Halszka'nın derin yırtıklarını sarmış: koyu saçları o gece saatler içinde ağarmış, avuçları ve tırnak dipleri parçalanmıştı. Ardından göğsü parçalanmış Klara'nın cesedini aile mezarlığına indirmişler."
    },
    clue_cellar_truth: {
      id: 'clue_cellar_truth',
      title: 'İki Demir Pranga ve Mühürlü Lahit',
      category: 'Yıl III',
      text: "Konak bodrumunun sol duvarındaki iki ağır pranga tutsaklar için değil, Leydi Halszka'nın dolunayda kendini zincirlemesi içindi. Sağdaki asma kilitli aile mezarlığında ise Klara Morvan'ın gizli lahdi yatıyor."
    }
  }
};
