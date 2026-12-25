window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var APP = window.WITCHER_APP;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  var TRACK_NODE_ID = 'contract_hunt_track';
  var NEW_HUNT_SCENES = {
    old_cemetery: true,
    ruined_bridge: true,
    bandit_camp: true
  };

  // =========================================================================
  // 1. ZENGİN YILLIK KONTRAT HAVUZU (6 YENİ CANAVAR + 3 YENİ & MEVCUT AV SAHNESİ)
  // =========================================================================
  var CONTRACT_POOL = [
    {
      id: 'ctr_cemetery_ghouls',
      title: 'Eski Mezarlıkta Eşelenenler',
      poster: 'Mezar Kazıcı Maciek',
      noticeText: "Kuzeydeki eski mezarlıkta üç gecedir taze kazılmış çukurlar ve kemik kırıntıları buluyoruz. Rahibin akşam çanı çaldıktan sonra hırıltılar köye kadar geliyor. Bu işi bitirene köy sandığından hakkı ödenir.",
      sceneId: 'old_cemetery',
      enemyId: 'ghoul_pack',
      factionId: 'villagers',
      baseDanger: 1,
      baseKron: 38,
      baseItems: { monster_essence: 2, celandine: 1 },
      weatherEffect: 'fog',
      weatherLabel: 'Alçak Sis · Mezarlık',
      trackParagraphs: [
        "Eski Vranica Mezarlığı'nın yosunlu taşları arasında rutubetli bir sessizlik asılı. Çökmüş bir lahitin çevresinde toprak taze eşelenmiş; çamurun üstünde dört ayaklı, kambur leşçillerin derin pençe izleri seçiliyor.",
        "Rüzgâr kuzeyden eserken ağır bir çürük kan kokusu taşıyor. İki küçük gulyabani lahitin arkasında kemik kemiriyor; sürü başı ise kırık meşe köklerinin altında pusuda bekliyor."
      ],
      hotspots: [
        {
          id: 'hs_ctr_ghoul_prints',
          label: 'Eşelenmiş Mezar Toprağı',
          x: 42,
          y: 74,
          observation: "Pençe izleri üç ayrı yaratığa ait. Sürü başı diğerlerinden daha ağır; yaralandığında kan kokusuyla hızla kendini toparlayabilir. Ateş ve ani şok sürü düzenini bozacaktır."
        },
        {
          id: 'hs_ctr_ghoul_bones',
          label: 'Çökmüş Lahit Çevresi',
          x: 68,
          y: 58,
          observation: "Lahit taşının ardında kuru çalılar ve reçineli kuru meşe dalları birikmiş. Igni ile tutuşturulursa sürü dağılmak zorunda kalır."
        }
      ],
      trackChoices: [
        {
          id: 'tc_ghoul_ignite',
          label: 'Kuru dalları Igni ile tutuşturup sürüyü açık alana sür',
          tag: 'Taktik · Ateş Tuzağı',
          outcome: {
            weakened: true,
            hpScale: 0.80,
            dmgScale: 0.85,
            burnTurns: 2,
            startAdrenaline: 15,
            introText: "Igni kıvılcımı reçineli kuru dalları bir anda alevlendirdi! Sürü başı alevlerden ürküp yanık sırtıyla açık taşlığa fırladı — düzeni dağıldı.",
            advantageSummary: 'Düşman -%20 Can, -%15 Hasar, 2 tur Yanma ve +15 Adrenalin'
          }
        },
        {
          id: 'tc_ghoul_snare',
          label: 'Gümüş kılıç ve dar taş geçit açısıyla sürüyü tek tek karşıla',
          tag: 'Taktik · Konum Avantajı',
          outcome: {
            weakened: true,
            hpScale: 0.86,
            dmgScale: 0.88,
            startQuen: true,
            introText: "İki devrik mezar taşı arasındaki dar aralığa çekilip Quen ördün. Sürü aynı anda etrafını saramıyor; öne atılan leşçiller tek sıra hâlinde üstüne geliyor.",
            advantageSummary: 'Düşman -%14 Can, -%12 Hasar ve başlangıçta etkin Quen kalkanı'
          }
        },
        {
          id: 'tc_ghoul_rush',
          label: 'Hazırlıkla vakit kaybetmeden doğrudan lahitin üstüne yürü',
          tag: 'Doğrudan Saldırı',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 10,
            introText: "Kılıcını çekip doğrudan lahitin önüne çıktın. Gulyabani sürüsü hırlayarak tüm gücüyle üstüne atıldı!",
            advantageSummary: 'Doğrudan çatışma (+10 Adrenalin)'
          }
        }
      ]
    },
    {
      id: 'ctr_bridge_water_hag',
      title: 'Yıkık Köprüdeki Bataklık Cadısı',
      poster: 'Arabacı Borek',
      noticeText: "Kara Dere üzerindeki yıkık taş köprüden geçmeye çalışan arabamız çamura saplandı; suyun altından çıkan kambur bir yaratık katırımızı parçalayıp arabacıyı balçıkla kör etti. Geçidi açana iyi Kron ödenir.",
      sceneId: 'ruined_bridge',
      enemyId: 'water_hag',
      factionId: 'villagers',
      baseDanger: 2,
      baseKron: 46,
      baseItems: { monster_essence: 2, crow_eye: 1 },
      weatherEffect: 'rain',
      weatherLabel: 'Sağanak · Kara Dere',
      trackParagraphs: [
        "Yağmurdan şişen Kara Dere, yarısı çökmüş taş kemerlerin dibinde köpürerek akıyor. Köprü ayağının hemen yanında devrilmiş bir el arabası ve yüzeye vurmuş kaba pençe izleri var.",
        "Sığ sazlıkta su kabarcıkları yükseliyor. Bataklık Cadısı ıslak çamurun içine sinmiş, yaklaşanın yüzüne kör edici balçık savurmak için bekliyor."
      ],
      hotspots: [
        {
          id: 'hs_ctr_hag_mud',
          label: 'Sığ Sazlıktaki Kabarcıklar',
          x: 56,
          y: 72,
          observation: "Su yüzeyinde düzenli hava kabarcıkları yükseliyor. Yaratık köprü ayağının altındaki sığ çukurda gizleniyor; suya inmek yerine yüksek taş kemerde kalmak görüşünü korur."
        },
        {
          id: 'hs_ctr_hag_cart',
          label: 'Devrilmiş Erzak Arabası',
          x: 27,
          y: 66,
          observation: "Arabanın kasasında dökülmüş kuru kireç ve yağlı bez parçaları var. Çamuru kurutup cadının pusu avantajını elinden alabilirsin."
        }
      ],
      trackChoices: [
        {
          id: 'tc_hag_aard_stone',
          label: 'Yüksek taş kemerden Aard dalgasıyla sazlıktaki pusuyu boz',
          tag: 'Taktik · Aard Pususu',
          outcome: {
            weakened: true,
            hpScale: 0.80,
            dmgScale: 0.85,
            enemyStunned: true,
            introText: "Aard şok dalgası sığ suyu ikiye yardı! Bataklık Cadısı çamur örtüsünden savrulup taş kıyıya vurdu; sersemlemiş hâlde doğrulmaya çalışıyor.",
            advantageSummary: 'Düşman -%20 Can, -%15 Hasar ve 1. tur Sersemlemiş başlar'
          }
        },
        {
          id: 'tc_hag_quen_highground',
          label: 'Quen kalkanını önceden örüp kuru taş kemer üstünde bekle',
          tag: 'Taktik · Savunma Hazırlığı',
          outcome: {
            weakened: true,
            hpScale: 0.85,
            dmgScale: 0.85,
            startQuen: true,
            startAdrenaline: 15,
            introText: "Quen kalkanın altın kıvılcımlarla parladı. Cadının fırlattığı ilk çamur dalgası kalkanında dağılırken yaratık kuru taşa tırmanmak zorunda kaldı.",
            advantageSummary: 'Düşman -%15 Can, -%15 Hasar, etkin Quen ve +15 Adrenalin'
          }
        },
        {
          id: 'tc_hag_charge',
          label: 'Dere kıyısına inip yaratığı sazlıktan çekip çıkar',
          tag: 'Doğrudan Saldırı',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 10,
            introText: "Dizine kadar kara suya girip gümüş kılıcını kaldırdın. Bataklık Cadısı tıslayarak sazların arasından üzerine sıçradı!",
            advantageSummary: 'Doğrudan çatışma (+10 Adrenalin)'
          }
        }
      ]
    },
    {
      id: 'ctr_forest_deserters',
      title: 'Orman Yolunun Savaş Kaçakları',
      poster: 'Çavuş Bogdan Hlavac',
      noticeText: "Sık çamlıkta kamp kuran beş altı silahlı savaş kaçağı değirmen yolunu kesti. Köylülerin un çuvallarını yağmalayıp devriyelerimize arbalet sıkıyorlar. Kampı dağıtan Witcher'a garnizon kasasından ödül verilecektir.",
      sceneId: 'bandit_camp',
      enemyId: 'deserters',
      factionId: 'garrison',
      baseDanger: 1,
      baseKron: 48,
      baseItems: { dwarven_spirit: 1, celandine: 1, crow_eye: 1 },
      weatherEffect: 'candle',
      weatherLabel: 'Kamp Ateşi · Sık Orman',
      trackParagraphs: [
        "Çam ağaçlarının arasında dumanı tüten derme çatma çadırlar görünüyor. Yağmalanmış un çuvallarının çevresinde kalkanlı iki kaçak nöbet tutuyor; arkadaki kütüğün üstünde bir arbaletçi yolu gözlüyor.",
        "Kampın doğusundaki yosunlu kayalık rüzgârı kesiyor. Doğru açıyla yaklaşırsan arbaletçiyi daha ilk saniyede saf dışı bırakabilirsin."
      ],
      hotspots: [
        {
          id: 'hs_ctr_bandit_crossbow',
          label: 'Kütükteki Arbaletçi Nişangâhı',
          x: 72,
          y: 54,
          observation: "Arbaletçi yalnızca ana patikayı görüyor. Sağdaki çam gövdelerinin ardından dolaşılırsa ilk atışını boşa çıkarıp doğrudan yakın dövüşe zorlayabilirsin."
        },
        {
          id: 'hs_ctr_bandit_fire',
          label: 'Kamp Ateşi ve Yağ Fıçısı',
          x: 46,
          y: 72,
          observation: "Ateşin yanında yağmalanmış katranlı lamba yağı testisi duruyor. Bir Igni kıvılcımı kamp düzenini saniyeler içinde bozar."
        }
      ],
      trackChoices: [
        {
          id: 'tc_bandit_flank_fire',
          label: 'Çamların ardından sızıp ateşin yanındaki yağ testisine Igni savur',
          tag: 'Taktik · Sürpriz Baskın',
          outcome: {
            weakened: true,
            hpScale: 0.78,
            dmgScale: 0.85,
            burnTurns: 2,
            startAdrenaline: 20,
            introText: "Igni kıvılcımı yağ testisini patlattı! Alev ve duman çadırları sararken arbaletçi panikle yere yuvarlandı; kaçaklar dağınık hâlde silahlarına sarıldı.",
            advantageSummary: 'Düşman -%22 Can, -%15 Hasar, 2 tur Yanma ve +20 Adrenalin'
          }
        },
        {
          id: 'tc_bandit_stealth_flank',
          label: 'Arka patikadan dolanıp arbaletçinin menzilini kes',
          tag: 'Taktik · Kuşatma',
          outcome: {
            weakened: true,
            hpScale: 0.85,
            dmgScale: 0.82,
            enemyStunned: true,
            introText: "Çam gövdelerinin gölgesinden sessizce yaklaşıp arbaletin kirişini tek darbede kestin. Haydut lideri şaşkınlıkla kalkanını bile tam kaldıramadı!",
            advantageSummary: 'Düşman -%15 Can, -%18 Hasar ve 1. tur Sersemlemiş'
          }
        },
        {
          id: 'tc_bandit_front',
          label: 'Çelik kılıcı çekip ana patikadan kampa yürü',
          tag: 'Doğrudan Çatışma',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 15,
            introText: "Çelik kılıcını kınından çekip kampın ortasına girdin. Kaçaklar kalkanlarını birbirine vurup kükreyerek üstüne yürüdü!",
            advantageSummary: 'Doğrudan çatışma (+15 Adrenalin)'
          }
        }
      ]
    },
    {
      id: 'ctr_marsh_foglet',
      title: 'Sazlık Sisindeki Fısıltı',
      poster: 'Oduncu Szymon',
      noticeText: "Kara Sazlık geçidinde güneş varken bile koyu bir sis çöküyor. İçinden çocuk sesi gibi ıslıklar geliyor; dün iki oduncu yönünü kaybedip yaralı döndü. Sisliyi avlayana Kronumuz hazır.",
      sceneId: 'marsh_causeway',
      enemyId: 'foglet',
      factionId: 'villagers',
      baseDanger: 2,
      baseKron: 44,
      baseItems: { monster_essence: 2, arenaria: 1 },
      weatherEffect: 'fog',
      weatherLabel: 'Boğucu Sis · Kara Sazlık',
      trackParagraphs: [
        "Kara Sazlık'ın kırık taş geçidi doğal olmayan, soğuk bir beyaz sisle kaplı. Madalyonun göğsünde sertçe titriyor: bu sis rüzgârla dağılmıyor, bir Sisli tarafından besleniyor.",
        "Sazların arasında solgun, titrek bir ışık yanıp sönüyor. Gerçek gövde ise ışığın tam tersindeki kuru söğüt köklerinin arkasında çömelmiş."
      ],
      hotspots: [
        {
          id: 'hs_ctr_foglet_decoy',
          label: 'Sisteki Solgun Işık',
          x: 63,
          y: 56,
          observation: "Bu ışık bir yem. Sisli yolcuları suyun derin yerine çekmek için sahte parıltı üretiyor; gerçek ayak izleri soldaki kuru söğüt köküne gidiyor."
        },
        {
          id: 'hs_ctr_foglet_prints',
          label: 'Söğüt Dibindeki Uzun Pençe İzleri',
          x: 34,
          y: 74,
          observation: "Uzun, kemikli parmak izleri çamura gömülmüş. Yaratık sis perdesini kaybettiğinde savunmasız kalıyor."
        }
      ],
      trackChoices: [
        {
          id: 'tc_foglet_cat_potion',
          label: '[Meşale / Kedi Görüşü] Sahte ışığı yok sayıp gerçek gölgeye ilk darbeyi vur',
          tag: 'Eşya · Kusursuz Pusu',
          requires: { anyItem: ['torch'], orPotion: 'potion_cat' },
          outcome: {
            weakened: true,
            hpScale: 0.76,
            dmgScale: 0.82,
            enemyStunned: true,
            startAdrenaline: 20,
            introText: "Meşalenin alevi ve keskin görüşün sahte ışığı anında açığa çıkardı. Söğüt kökündeki gerçek gölgeye savurduğun gümüş darbe Sisli'yi çığlık atarak geriye savurdu!",
            advantageSummary: 'Düşman -%24 Can, -%18 Hasar, 1. tur Sersemlemiş ve +20 Adrenalin'
          }
        },
        {
          id: 'tc_foglet_aard_clear',
          label: 'Söğüt köküne doğru güçlü bir Aard savurup sisi dağıt',
          tag: 'Taktik · Sisi Dağıt',
          outcome: {
            weakened: true,
            hpScale: 0.83,
            dmgScale: 0.86,
            startAdrenaline: 15,
            introText: "Aard şoku taş geçitteki yoğun sis tabakasını ikiye yardı! Saklandığı perdeden koparılan Sisli öfkeyle pençelerini savurarak açığa çıktı.",
            advantageSummary: 'Düşman -%17 Can, -%14 Hasar ve +15 Adrenalin'
          }
        },
        {
          id: 'tc_foglet_walk_in',
          label: 'Kılıcı hazır tutup sisin içine doğrudan ilerle',
          tag: 'Doğrudan Saldırı',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 10,
            introText: "Yoğun sisin içine adım attığın anda solgun iki göz hemen önünde belirdi; Sisli soğuk bir çığlıkla saldırdı!",
            advantageSummary: 'Doğrudan çatışma (+10 Adrenalin)'
          }
        }
      ]
    },
    {
      id: 'ctr_farm_rotfiend',
      title: 'Yanık Çiftlikteki Çürüme',
      poster: 'Muhafız Witek',
      noticeText: "Orman kenarındaki yanık çiftliğin ahırına dadanan şişkin, derisiz bir yaratık leş kokusu saçıyor. Yaklaşan av köpekleri zehirli buhardan telef oldu. Çiftliği temizleyene garnizondan Kron ödenir.",
      sceneId: 'burned_farmstead',
      enemyId: 'rotfiend',
      factionId: 'garrison',
      baseDanger: 2,
      baseKron: 44,
      baseItems: { monster_essence: 3, dwarven_spirit: 1 },
      weatherEffect: 'embers',
      weatherLabel: 'Keskin Koku · Yanık Çiftlik',
      trackParagraphs: [
        "Kömürleşmiş ambar kirişlerinin arasından keskin, boğaz yakan bir çürüme gazı yükseliyor. Yerdeki ıslak külün üstünde sarımsı irin damlaları ve ağır, sendeleyen ayak izleri var.",
        "Çürükçül çökmüş yemliğin arkasında soluk alıp verdikçe gövdesi tehlikeli biçimde şişiyor. Gazını uzaktan patlatmazsan yakın mesafede çok sert vuracaktır."
      ],
      hotspots: [
        {
          id: 'hs_ctr_rot_gas',
          label: 'Kiriş Altındaki Yeşilimsi Buhar',
          x: 52,
          y: 66,
          observation: "Çürükçül'ün gövdesinden sızan gaz son derece yanıcı. Uzaktan savrulacak bir Igni kıvılcımı gövdesini zayıflatıp saldırı gücünü kırar."
        },
        {
          id: 'hs_ctr_rot_beams',
          label: 'İstifli Kuru Odun Yığını',
          x: 74,
          y: 72,
          observation: "Kuru odun yığını yaratığın çıkış yönünü daraltıyor; mesafeyi koruyarak kaçınma alanı kazanabilirsin."
        }
      ],
      trackChoices: [
        {
          id: 'tc_rot_igni_gas',
          label: 'Mesafeyi koruyup sızan gaz bulutunu Igni ile tutuştur',
          tag: 'Taktik · Gaz Patlaması',
          outcome: {
            weakened: true,
            hpScale: 0.78,
            dmgScale: 0.84,
            burnTurns: 2,
            introText: "Igni alevi yeşilimsi buharı boğuk bir gürültüyle tutuşturdu! Çürükçül'ün şişkin gövdesi sarsıldı; yaralı ve yanarak harabeden dışarı fırladı.",
            advantageSummary: 'Düşman -%22 Can, -%16 Hasar ve 2 tur Yanma'
          }
        },
        {
          id: 'tc_rot_quen_distance',
          label: 'Quen kalkanı açıp rüzgârı arkana alarak açık avluya çek',
          tag: 'Taktik · Rüzgâr Üstünlüğü',
          outcome: {
            weakened: true,
            hpScale: 0.86,
            dmgScale: 0.85,
            startQuen: true,
            startAdrenaline: 15,
            introText: "Rüzgârı arkana alıp Quen ördün. Zehirli buhar geriye dağılırken Çürükçül dengesiz adımlarla açık avluya sürüklendi.",
            advantageSummary: 'Düşman -%14 Can, -%15 Hasar, etkin Quen ve +15 Adrenalin'
          }
        },
        {
          id: 'tc_rot_direct',
          label: 'Yemliğin arkasına dalıp hemen gümüş kılıcı indir',
          tag: 'Doğrudan Saldırı',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 10,
            introText: "Doğrudan yıkık duvarın arkasına atladın. Çürükçül tıslayıp zehirli duman saçarak tüm ağırlığıyla üstüne yüklendi!",
            advantageSummary: 'Doğrudan çatışma (+10 Adrenalin)'
          }
        }
      ]
    },
    {
      id: 'ctr_cemetery_nightwraith',
      title: 'Mezar Taşlarındaki Soluk Fener',
      poster: 'Rahip Ignacy',
      noticeText: "Ay yükseldiğinde eski mezarlığın taş kemerinde kırık fenerli solgun bir hayalet beliriyor. Gece nöbetine çıkan bir köylü, kanı çekilmiş gibi soluk ve baygın bulundu. Huzursuz ruhu defedene kilise kesesinden ödül verilir.",
      sceneId: 'old_cemetery',
      enemyId: 'nightwraith',
      factionId: 'church',
      baseDanger: 3,
      baseKron: 54,
      baseItems: { monster_essence: 2, alcohest: 1 },
      weatherEffect: 'fog',
      weatherLabel: 'Ay Işığı ve Sis · Mezarlık',
      trackParagraphs: [
        "Ay ışığı eğilmiş mezar taşlarının üstünde buz gibi parlıyor. Hava aniden soğudu; nefesin sisin içinde beyaz buhara dönüşüyor. Taş kemerin dibinde kırık bir bakır fener ve solmuş kuru çiçekler duruyor.",
        "Gece Hayaleti bu fenerin bağına tutunuyor. Çember kurmadan ya da bağını zayıflatmadan saldırırsan gümüş darbelerin çoğu soğuk havadan geçip gidecek."
      ],
      hotspots: [
        {
          id: 'hs_ctr_nw_lantern',
          label: 'Kırık Bakır Fener',
          x: 50,
          y: 70,
          observation: "Fenerin fitili kuru ama metali el yakacak kadar soğuk. Üzerinde eski bir adak kurdelesi sarılı; yakılırsa ruhun bu dünyaya tutunma gücü ciddi ölçüde zayıflar."
        },
        {
          id: 'hs_ctr_nw_frost',
          label: 'Kırağı Tutmuş Mezar Taşı',
          x: 72,
          y: 62,
          observation: "Taşın çevresinde mükemmel bir daire hâlinde kırağı oluşmuş. Burası ruhun maddeleştiği nokta — Yrden çemberi için ideal zemin."
        }
      ],
      trackChoices: [
        {
          id: 'tc_nw_burn_relic',
          label: 'Fenerdeki adak kurdelesini yakıp yere önceden Yrden çemberi kazı',
          tag: 'Taktik · Ruh Bağını Zayıflat',
          outcome: {
            weakened: true,
            hpScale: 0.78,
            dmgScale: 0.84,
            yrdenTurns: 3,
            startAdrenaline: 15,
            introText: "Kuru kurdele mavi bir kıvılcımla kül oldu, yere kazıdığın Yrden rünleri mor ışıkla parladı! Gece Hayaleti çığlık atarak maddeleşmiş biçimde karşına çıktı.",
            advantageSummary: 'Düşman -%22 Can, -%16 Hasar, 3 tur etkin Yrden ve +15 Adrenalin'
          }
        },
        {
          id: 'tc_nw_yrden_quen',
          label: 'Kırağılı taşın önünde Yrden çemberi açıp kılıcını hazırla',
          tag: 'Taktik · İşaret Hazırlığı',
          outcome: {
            weakened: true,
            hpScale: 0.85,
            dmgScale: 0.88,
            yrdenTurns: 3,
            startQuen: true,
            introText: "Yrden çemberi ay ışığını kesti, Quen kalkanın omzunu sardı. Ruh gölgeden çıkarken hızı kırıldı.",
            advantageSummary: 'Düşman -%15 Can, -%12 Hasar, 3 tur Yrden ve etkin Quen'
          }
        },
        {
          id: 'tc_nw_direct',
          label: 'Gümüş kılıcı kaldırıp hayaleti doğrudan çağır',
          tag: 'Doğrudan Çatışma',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 15,
            introText: "Gümüş kılıcını taşa vurdun; soğuk rüzgârla birlikte kırık fenerin sahibi sisin içinden süzülüp üzerine geldi!",
            advantageSummary: 'Doğrudan çatışma (+15 Adrenalin)'
          }
        }
      ]
    },
    {
      id: 'ctr_bridge_foglet',
      title: 'Dere Üstündeki Kör Sis',
      poster: 'Değirmenci Janek',
      noticeText: "Yıkık taş köprüde şafak sökmeden yoğun bir sis çöküyor. Un çuvallarını geçiren iki çırağım sırtlarından pençelenip canını zor kurtardı. Köprüyü bu beladan temizleyene hakkı eksiksiz ödenir.",
      sceneId: 'ruined_bridge',
      enemyId: 'foglet',
      factionId: 'garrison',
      baseDanger: 2,
      baseKron: 46,
      baseItems: { monster_essence: 2, arenaria: 1, dwarven_spirit: 1 },
      weatherEffect: 'fog',
      weatherLabel: 'Kör Edici Sis · Yıkık Köprü',
      trackParagraphs: [
        "Yıkık taş köprünün çökmüş kemerinden aşağıya yoğun bir sis şelale gibi sarkıyor. Islak taşların üstünde derin tırnak çizikleri ve düşürülmüş bir un çuvalı var.",
        "Sisli, kemerin altındaki gölgede nefesini tutup kurbanın orta açıklığa yürümesini bekliyor."
      ],
      hotspots: [
        {
          id: 'hs_ctr_bfog_flour',
          label: 'Yırtılmış Un Çuvalı',
          x: 40,
          y: 72,
          observation: "Taşlara saçılan beyaz un tozu havaya savrulursa görünmezleşen Sisli'nin siluetini anında ele verir."
        },
        {
          id: 'hs_ctr_bfog_arch',
          label: 'Kemer Altındaki Gölge',
          x: 66,
          y: 60,
          observation: "Kemerin hemen altında su durgunlaşmış; yaratık pusuyu buradan kuruyor."
        }
      ],
      trackChoices: [
        {
          id: 'tc_bfog_flour_aard',
          label: 'Un tozunu Aard ile kemer altına savurup Sisli\'nin yerini açığa çıkar',
          tag: 'Taktik · Un Bulutu',
          outcome: {
            weakened: true,
            hpScale: 0.80,
            dmgScale: 0.85,
            enemyStunned: true,
            introText: "Aard rüzgârı beyaz un tozunu sisin içine yaydı! Görünmez örtüsü anında ele verilen Sisli sendeleyerek köprü taşlarına düştü.",
            advantageSummary: 'Düşman -%20 Can, -%15 Hasar ve 1. tur Sersemlemiş'
          }
        },
        {
          id: 'tc_bfog_igni',
          label: 'Kemer altına Igni savurup yaratığı açık köprüye zorla',
          tag: 'Taktik · Ateşle Çıkar',
          outcome: {
            weakened: true,
            hpScale: 0.84,
            dmgScale: 0.86,
            burnTurns: 2,
            introText: "Alev konisi nemli kemeri aydınlattı; Sisli tıslayıp sırtı tutuşmuş hâlde açık taşlığa sıçradı.",
            advantageSummary: 'Düşman -%16 Can, -%14 Hasar ve 2 tur Yanma'
          }
        },
        {
          id: 'tc_bfog_direct',
          label: 'Köprünün ortasına yürüyüp tuzağı kendi elinle tetikle',
          tag: 'Doğrudan Saldırı',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 10,
            introText: "Köprünün kırık kenarına adım attığın anda sisin içinden uzun pençeler fırladı!",
            advantageSummary: 'Doğrudan çatışma (+10 Adrenalin)'
          }
        }
      ]
    },
    {
      id: 'ctr_camp_rotfiend',
      title: 'Kaçak Kampındaki Leş Yiyici',
      poster: 'Avcı Piotr',
      noticeText: "Ormandaki eski kaçak kampına çöken leş kokusu yüzünden geyikler bölgeyi terk etti. Çadırların arasında irinli, şişkin bir canavar dolaşıyor. Çevreyi temizleyene avcı kesesinden ödeme yapılır.",
      sceneId: 'bandit_camp',
      enemyId: 'rotfiend',
      factionId: 'villagers',
      baseDanger: 2,
      baseKron: 42,
      baseItems: { monster_essence: 3, celandine: 1 },
      weatherEffect: 'fog',
      weatherLabel: 'Ağır Duman · Orman Kampı',
      trackParagraphs: [
        "Terk edilmiş orman kampında közü sönmüş ateşin çevresi parçalanmış erzak sandıklarıyla dolu. Çürükçül devrilmiş bir araba kasasının altında leş kokusuna sinmiş.",
        "Kamp ateşinin sönmemiş birkaç közü hâlâ rüzgârda kızarıyor; doğru bir hamleyle yaratığın gazını kendi başına çevirebilirsin."
      ],
      hotspots: [
        {
          id: 'hs_ctr_crot_embers',
          label: 'Kızaran Kamp Közleri',
          x: 48,
          y: 74,
          observation: "Közlerin üstünde hâlâ kıvılcım var; Çürükçül'ü buraya çekip Igni ile desteklersen gövdesindeki gaz tutuşur."
        }
      ],
      trackChoices: [
        {
          id: 'tc_crot_lure_igni',
          label: 'Yaratığı köz çukuruna çekip Igni ile gazını tutuştur',
          tag: 'Taktik · Alevli Pusu',
          outcome: {
            weakened: true,
            hpScale: 0.78,
            dmgScale: 0.85,
            burnTurns: 2,
            startAdrenaline: 15,
            introText: "Taş atıp dikkatini közlere çektin; Çürükçül yaklaştığı anda savurduğun Igni gövdesini sarsan bir parlamayla eti yaktı!",
            advantageSummary: 'Düşman -%22 Can, -%15 Hasar, 2 tur Yanma ve +15 Adrenalin'
          }
        },
        {
          id: 'tc_crot_aard',
          label: 'Aard ile üstüne sandık yıkıp hamlesini kes',
          tag: 'Taktik · Alan Kontrolü',
          outcome: {
            weakened: true,
            hpScale: 0.86,
            dmgScale: 0.86,
            enemyStunned: true,
            introText: "Aard dalgasıyla devrilen ağır sandıklar Çürükçül'ün bacaklarını ezdi; yaratık sersemlemiş hâlde doğruluyor.",
            advantageSummary: 'Düşman -%14 Can, -%14 Hasar ve 1. tur Sersemlemiş'
          }
        },
        {
          id: 'tc_crot_direct',
          label: 'Gümüş kılıçla doğrudan kampın ortasına dal',
          tag: 'Doğrudan Saldırı',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 10,
            introText: "Çürükçül devrilmiş kasadan fırlayıp irinli pençeleriyle üstüne atıldı!",
            advantageSummary: 'Doğrudan çatışma (+10 Adrenalin)'
          }
        }
      ]
    },
    {
      id: 'ctr_rye_nightwraith',
      title: 'Ay Altındaki Soluk Tırpan',
      poster: 'Çiftçi Staszek',
      noticeText: "Doğu çavdar tarlasında ay çıktığında taş duvarın dibinde soğuk bir ışık süzülüyor. Gece bekçisi tırpan izine benzer yarayla döndü. Tarlayı bu ruhtan kurtaran Witcher'a kesem açık.",
      sceneId: 'rye_field',
      enemyId: 'nightwraith',
      factionId: 'villagers',
      baseDanger: 3,
      baseKron: 52,
      baseItems: { monster_essence: 2, alcohest: 1, arenaria: 1 },
      weatherEffect: 'fog',
      weatherLabel: 'Ay Işığı · Çavdar Tarlası',
      trackParagraphs: [
        "Gece çökmüş çavdar tarlasında başaklar rüzgârsız havada eğiliyor. Yıkık taş duvarın dibinde eski, paslı bir tırpan bıçağı ay ışığında buz tutmuş.",
        "Gece Hayaleti soğuk sisin içinden süzülürken feneri mavi-beyaz parlıyor. Yrden çemberini önceden çizmek hayat kurtarır."
      ],
      hotspots: [
        {
          id: 'hs_ctr_rnw_scythe',
          label: 'Kırağılı Paslı Tırpan',
          x: 64,
          y: 68,
          observation: "Ruh bu paslı demire bağlı. Tırpanı tuzlu kül ve ateşle mühürlersen ruhun yaşam emme gücü kırılır."
        }
      ],
      trackChoices: [
        {
          id: 'tc_rnw_seal_yrden',
          label: 'Paslı tırpanı Igni ile dağlayıp etrafına Yrden çemberi çiz',
          tag: 'Taktik · Mühür ve Çember',
          outcome: {
            weakened: true,
            hpScale: 0.79,
            dmgScale: 0.84,
            yrdenTurns: 3,
            startAdrenaline: 15,
            introText: "Alevin değdiği tırpan soğuk bir çığlıkla çatladı; çizdiğin Yrden çemberi parladığında Gece Hayaleti tam biçime bürünmek zorunda kaldı!",
            advantageSummary: 'Düşman -%21 Can, -%16 Hasar, 3 tur Yrden ve +15 Adrenalin'
          }
        },
        {
          id: 'tc_rnw_direct',
          label: 'Gümüş kılıcı çekip hayaletin önüne çık',
          tag: 'Doğrudan Çatışma',
          outcome: {
            weakened: false,
            hpScale: 1.0,
            dmgScale: 1.0,
            startAdrenaline: 15,
            introText: "Çavdarların arasından buz gibi bir rüzgâr koptu; Gece Hayaleti soluk feneriyle üzerine süzüldü!",
            advantageSummary: 'Doğrudan çatışma (+15 Adrenalin)'
          }
        }
      ]
    }
  ];

  var CONTRACT_BY_ID = {};
  CONTRACT_POOL.forEach(function (c) {
    CONTRACT_BY_ID[c.id] = c;
  });

  // =========================================================================
  // 2. YILLIK ÖLÇEKLEME VE ANTİ-EXPLOIT KONTRAT ÜRETİMİ
  // =========================================================================
  var YEAR_SCALING = {
    1: { hpMult: 1.00, dmgMult: 1.00, kronMult: 1.00, extraEssence: 0, extraAlcohest: 0, repMin: 2, repMax: 2 },
    2: { hpMult: 1.22, dmgMult: 1.18, kronMult: 1.45, extraEssence: 1, extraAlcohest: 0, repMin: 2, repMax: 3 },
    3: { hpMult: 1.42, dmgMult: 1.32, kronMult: 1.90, extraEssence: 1, extraAlcohest: 1, repMin: 3, repMax: 3 }
  };

  function getYearScaling(year) {
    var y = year === 3 ? 3 : (year === 2 ? 2 : 1);
    return YEAR_SCALING[y];
  }

  function getDangerMeta(baseDanger, year) {
    var score = clamp((baseDanger || 1) + (year - 1), 1, 4);
    if (score <= 1) return { tier: 1, label: 'Düşük', cls: 'is-low' };
    if (score === 2) return { tier: 2, label: 'Orta', cls: 'is-mid' };
    if (score === 3) return { tier: 3, label: 'Yüksek', cls: 'is-high' };
    return { tier: 4, label: 'Ölümcül', cls: 'is-deadly' };
  }

  function buildBoardEntry(def, year) {
    var world = APP.WORLD;
    var enemy = world.BESTIARY[def.enemyId];
    var sc = getYearScaling(year);
    var danger = getDangerMeta(def.baseDanger, year);

    var scaledHp = Math.round((enemy ? enemy.maxHp : 125) * sc.hpMult);
    var scaledDmg = Math.round((enemy ? enemy.baseDmg : 16) * sc.dmgMult);
    var scaledKron = Math.round((def.baseKron || 40) * sc.kronMult);

    var scaledItems = clone(def.baseItems || { monster_essence: 2 });
    if (sc.extraEssence > 0) {
      scaledItems.monster_essence = (scaledItems.monster_essence || 0) + sc.extraEssence;
    }
    if (sc.extraAlcohest > 0) {
      scaledItems.alcohest = (scaledItems.alcohest || 0) + sc.extraAlcohest;
    }

    var repGain = sc.repMin === sc.repMax
      ? sc.repMin
      : (def.baseDanger >= 2 ? sc.repMax : sc.repMin);

    return {
      contractId: def.id,
      year: year,
      status: 'open', // 'open' | 'completed'
      dangerTier: danger.tier,
      dangerLabel: danger.label,
      dangerCls: danger.cls,
      scaledHp: scaledHp,
      scaledDmg: scaledDmg,
      scaledKron: scaledKron,
      scaledItems: scaledItems,
      factionId: def.factionId || 'villagers',
      repGain: repGain
    };
  }

  function pickThreeForYear(year, completedIds, ownedTrophies, previousBoardIds) {
    var completedSet = {};
    (completedIds || []).forEach(function (id) { completedSet[id] = true; });
    var prevSet = {};
    (previousBoardIds || []).forEach(function (id) { prevSet[id] = true; });
    var trophySet = {};
    (ownedTrophies || []).forEach(function (tid) { trophySet[tid] = true; });

    var world = APP.WORLD;
    function sortUncompleted(list) {
      var shuffled = shuffle(list);
      // Henüz alınmamış kupası olan canavarlara hafif öncelik ver (çeşitlilik)
      shuffled.sort(function (a, b) {
        var ea = world.BESTIARY[a.enemyId];
        var eb = world.BESTIARY[b.enemyId];
        var aNewTrophy = ea && ea.rewards && ea.rewards.trophyId && !trophySet[ea.rewards.trophyId] ? 1 : 0;
        var bNewTrophy = eb && eb.rewards && eb.rewards.trophyId && !trophySet[eb.rewards.trophyId] ? 1 : 0;
        return bNewTrophy - aNewTrophy;
      });
      return shuffled;
    }

    // Öncelik sırası: (1) Yeni & tamamlanmamış (önceki yıl panosunda olmayan),
    // (2) Önceki yıl panosunda kalıp tamamlanmamış, (3) Daha önce tamamlanmışlar
    var freshUncompleted = sortUncompleted(CONTRACT_POOL.filter(function (c) {
      return !completedSet[c.id] && !prevSet[c.id];
    }));
    var carryUncompleted = sortUncompleted(CONTRACT_POOL.filter(function (c) {
      return !completedSet[c.id] && !!prevSet[c.id];
    }));
    var completedFresh = shuffle(CONTRACT_POOL.filter(function (c) {
      return !!completedSet[c.id] && !prevSet[c.id];
    }));
    var completedPrev = shuffle(CONTRACT_POOL.filter(function (c) {
      return !!completedSet[c.id] && !!prevSet[c.id];
    }));

    var candidates = freshUncompleted.concat(carryUncompleted, completedFresh, completedPrev);
    var picked = [];
    var usedEnemy = {};
    var usedScene = {};

    // Önce en az 2 tanesi yeni av sahnelerinden (old_cemetery, ruined_bridge, bandit_camp) ve farklı canavarlardan seçilsin (öncelik sırasını koruyarak)
    var newSceneCandidates = candidates.filter(function (c) { return !!NEW_HUNT_SCENES[c.sceneId]; });
    for (var i = 0; i < newSceneCandidates.length && picked.length < 2; i++) {
      var cand = newSceneCandidates[i];
      if (!usedEnemy[cand.enemyId] && !usedScene[cand.sceneId]) {
        picked.push(cand);
        usedEnemy[cand.enemyId] = true;
        usedScene[cand.sceneId] = true;
      }
    }

    // Kalanı havuzdan farklı canavar & farklı sahne önceliğiyle 3'e tamamla
    for (var j = 0; j < candidates.length && picked.length < 3; j++) {
      var c2 = candidates[j];
      if (picked.indexOf(c2) !== -1) continue;
      if (!usedEnemy[c2.enemyId] && !usedScene[c2.sceneId]) {
        picked.push(c2);
        usedEnemy[c2.enemyId] = true;
        usedScene[c2.sceneId] = true;
      }
    }

    // Hâlâ 3'ten azsa farklı canavar koşuluyla tamamla
    for (var k = 0; k < candidates.length && picked.length < 3; k++) {
      var c3 = candidates[k];
      if (picked.indexOf(c3) !== -1) continue;
      if (!usedEnemy[c3.enemyId]) {
        picked.push(c3);
        usedEnemy[c3.enemyId] = true;
      }
    }

    // Son güvenlik dolgusu
    for (var m = 0; m < candidates.length && picked.length < 3; m++) {
      if (picked.indexOf(candidates[m]) === -1) {
        picked.push(candidates[m]);
      }
    }

    return shuffle(picked).map(function (def) {
      return buildBoardEntry(def, year);
    });
  }

  // =========================================================================
  // 3. CONTRACT_ENGINE
  // =========================================================================
  var CONTRACT_ENGINE = {
    TRACK_NODE_ID: TRACK_NODE_ID,
    POOL: CONTRACT_POOL,

    isContractNode: function (nodeId) {
      return nodeId === TRACK_NODE_ID;
    },

    getContractDef: function (contractId) {
      return CONTRACT_BY_ID[contractId] || null;
    },

    ensureBoard: function (state, skipSave) {
      var st = state || APP.GAME_STATE.get();
      var year = (st && typeof st.year === 'number') ? st.year : 1;
      if (!st.yearlyContracts || typeof st.yearlyContracts !== 'object') {
        st.yearlyContracts = {
          year: year,
          needsRefresh: true,
          completedIds: [],
          board: []
        };
      }
      if (!Array.isArray(st.yearlyContracts.completedIds)) {
        st.yearlyContracts.completedIds = [];
      }
      if (!Array.isArray(st.yearlyContracts.board)) {
        st.yearlyContracts.board = [];
      }

      var validBoard = st.yearlyContracts.board.length === 3 &&
        st.yearlyContracts.board.every(function (b) { return b && CONTRACT_BY_ID[b.contractId]; });

      if (st.yearlyContracts.needsRefresh || st.yearlyContracts.year !== year || !validBoard) {
        var prevIds = st.yearlyContracts.board.map(function (b) { return b && b.contractId; }).filter(Boolean);
        st.yearlyContracts.year = year;
        st.yearlyContracts.board = pickThreeForYear(year, st.yearlyContracts.completedIds, st.trophies, prevIds);
        st.yearlyContracts.needsRefresh = false;
        this._boardUnsaved = true;
        if (!skipSave && APP.SAVE_SYSTEM) {
          APP.SAVE_SYSTEM.saveAuto(st);
          this._boardUnsaved = false;
        }
      } else if (!skipSave && this._boardUnsaved && APP.SAVE_SYSTEM) {
        APP.SAVE_SYSTEM.saveAuto(st);
        this._boardUnsaved = false;
      }

      return st.yearlyContracts.board;
    },

    refreshForYear: function (targetYear, state, previousBoardIds) {
      var st = state || APP.GAME_STATE.get();
      var y = targetYear === 3 ? 3 : (targetYear === 2 ? 2 : 1);
      if (!st.yearlyContracts || typeof st.yearlyContracts !== 'object') {
        st.yearlyContracts = { year: y, needsRefresh: true, completedIds: [], board: [] };
      }
      if (!Array.isArray(st.yearlyContracts.completedIds)) {
        st.yearlyContracts.completedIds = [];
      }
      var prevIds = Array.isArray(previousBoardIds)
        ? previousBoardIds
        : (Array.isArray(st.yearlyContracts.board)
          ? st.yearlyContracts.board.map(function (b) { return b && b.contractId; }).filter(Boolean)
          : []);
      st.yearlyContracts.year = y;
      st.yearlyContracts.board = pickThreeForYear(y, st.yearlyContracts.completedIds, st.trophies, prevIds);
      st.yearlyContracts.needsRefresh = false;
      this._boardUnsaved = false;
      st.activeContract = null;
      return st.yearlyContracts.board;
    },

    getOpenCount: function (state) {
      var st = state || APP.GAME_STATE.get();
      var board = this.ensureBoard(st, true);
      var count = 0;
      board.forEach(function (entry) {
        if (entry.status !== 'completed') count += 1;
      });
      return count;
    },

    _resolveSquareReturnNode: function (st) {
      var curId = st.currentNode;
      if (APP.FREE_ROAM && curId === APP.FREE_ROAM.SQUARE_NODE_ID) {
        return APP.FREE_ROAM.SQUARE_NODE_ID;
      }
      var curNode = APP.STORY && APP.STORY.NODES ? APP.STORY.NODES[curId] : null;
      if (curNode && curNode.sceneId === 'velen_square_y1') {
        return curId;
      }
      return APP.FREE_ROAM ? APP.FREE_ROAM.SQUARE_NODE_ID : APP.WORLD.START_NODE;
    },

    acceptContract: function (contractId, state) {
      var st = state || APP.GAME_STATE.get();
      if (st.phase !== 'story') {
        return { ok: false, msg: 'Şu an yeni bir yan kontrat kabul edilemez.' };
      }
      var board = this.ensureBoard(st);
      var entry = null;
      var boardIndex = -1;
      for (var i = 0; i < board.length; i++) {
        if (board[i].contractId === contractId) {
          entry = board[i];
          boardIndex = i;
          break;
        }
      }
      if (!entry) {
        return { ok: false, msg: 'Bu ilan panoda bulunamadı.' };
      }
      if (entry.status === 'completed') {
        return { ok: false, msg: 'Bu kontrat zaten tamamlandı.' };
      }
      var def = CONTRACT_BY_ID[contractId];
      if (!def) {
        return { ok: false, msg: 'Kontrat verisi geçersiz.' };
      }

      // Ölüm durumunda güvenli dönüş için kontrat başlamadan önce meydanda checkpoint al
      if (APP.SAVE_SYSTEM) {
        APP.SAVE_SYSTEM.saveCheckpoint(st);
      }

      var returnSquare = this._resolveSquareReturnNode(st);
      if (returnSquare === (APP.FREE_ROAM && APP.FREE_ROAM.SQUARE_NODE_ID)) {
        if (!st.freeRoamReturnNode && APP.STORY && APP.STORY.NODES[st.currentNode]) {
          st.freeRoamReturnNode = st.currentNode;
        }
      }

      st.activeContract = {
        contractId: def.id,
        boardIndex: boardIndex,
        year: st.year,
        enemyId: def.enemyId,
        sceneId: def.sceneId,
        title: def.title,
        returnNode: returnSquare,
        scaledHp: entry.scaledHp,
        scaledDmg: entry.scaledDmg,
        scaledKron: entry.scaledKron,
        scaledItems: clone(entry.scaledItems),
        factionId: entry.factionId,
        repGain: entry.repGain,
        dangerLabel: entry.dangerLabel,
        stage: 'tracking',
        trackOutcome: null
      };

      // Her av denemesinde iz sürme hotspotları temiz incelenebilsin
      if (Array.isArray(def.hotspots) && Array.isArray(st.inspectedHotspots)) {
        def.hotspots.forEach(function (hs) {
          var idx = st.inspectedHotspots.indexOf(hs.id);
          if (idx !== -1) st.inspectedHotspots.splice(idx, 1);
        });
      }
      if (st.nodeTranscripts) {
        st.nodeTranscripts[TRACK_NODE_ID] = [];
      }

      st.phase = 'story';
      st.currentNode = TRACK_NODE_ID;
      st.activeInterlude = null;
      st.activeEnding = null;
      st.lastObservation = 'Av alanına ulaştın. İzleri incele ve çatışmaya nasıl gireceğini seç.';

      if (APP.SAVE_SYSTEM) {
        APP.SAVE_SYSTEM.saveAuto(st);
      }
      return { ok: true, activeContract: st.activeContract };
    },

    getTrackingNode: function (state) {
      var st = state || APP.GAME_STATE.get();
      var ac = st && st.activeContract;
      if (!ac) return null;
      var def = CONTRACT_BY_ID[ac.contractId];
      if (!def) return null;
      var world = APP.WORLD;
      var enemy = world.BESTIARY[def.enemyId];
      var scene = world.SCENES[def.sceneId];

      var choices = (def.trackChoices || []).map(function (tc) {
        var obj = {
          id: tc.id,
          label: tc.label,
          tag: tc.tag || 'Taktik',
          contractTrackChoiceId: tc.id
        };
        if (tc.requires) obj.requires = tc.requires;
        return obj;
      });

      choices.push({
        id: 'tc_contract_postpone',
        label: "Avı Ertele ve Vranica Meydanı'na Dön",
        tag: 'Geri Dön',
        contractPostpone: true
      });

      return {
        id: TRACK_NODE_ID,
        isContractTrack: true,
        isFreeRoam: false,
        year: st.year,
        season: st.season,
        sceneId: def.sceneId,
        title: 'Yan Kontrat · ' + def.title,
        weatherEffect: def.weatherEffect || (scene ? scene.defaultWeather : 'fog'),
        weatherLabel: def.weatherLabel || (scene ? scene.region : ''),
        speakerId: 'protagonist',
        objective: (enemy ? enemy.name : 'Canavar') + ' izini sür, taktiksel hazırlığını seç ve çatışmaya gir.',
        paragraphs: def.trackParagraphs.slice(),
        hotspots: clone(def.hotspots || []),
        sceneNpcs: [],
        topics: [],
        choices: choices
      };
    },

    resolveTrackingChoice: function (choiceId, state) {
      var st = state || APP.GAME_STATE.get();
      var ac = st && st.activeContract;
      if (!ac) return { ok: false, msg: 'Aktif yan kontrat bulunamadı.' };
      var def = CONTRACT_BY_ID[ac.contractId];
      if (!def) return { ok: false, msg: 'Kontrat tanımı bulunamadı.' };

      if (choiceId === 'tc_contract_postpone') {
        return this.postponeContract(st);
      }

      var tc = (def.trackChoices || []).find(function (c) { return c.id === choiceId; });
      if (!tc) return { ok: false, msg: 'İz sürme seçimi bulunamadı.' };

      if (tc.requires) {
        var reqCheck = APP.STORY_ENGINE.checkCondition(tc.requires, st);
        if (!reqCheck.ok) return { ok: false, msg: reqCheck.reason };
      }

      var out = tc.outcome || {};
      ac.stage = 'prep';
      ac.trackOutcome = clone(out);

      var prepConfig = {
        enemyId: ac.enemyId,
        isSideContract: true,
        contractId: ac.contractId,
        contractTitle: ac.title,
        returnNode: ac.returnNode,
        weakened: !!out.weakened,
        customMaxHp: ac.scaledHp,
        customBaseDmg: ac.scaledDmg,
        hpScaleOverride: typeof out.hpScale === 'number' ? out.hpScale : (out.weakened ? 0.80 : 1.0),
        dmgScaleOverride: typeof out.dmgScale === 'number' ? out.dmgScale : (out.weakened ? 0.85 : 1.0),
        introText: out.introText || (def.title + ' avı başlıyor!'),
        trackBonus: {
          weakened: !!out.weakened,
          startAdrenaline: out.startAdrenaline || 0,
          startQuen: !!out.startQuen,
          burnTurns: out.burnTurns || 0,
          yrdenTurns: out.yrdenTurns || 0,
          enemyStunned: !!out.enemyStunned,
          summaryText: out.advantageSummary || ''
        },
        contractRewards: {
          kron: ac.scaledKron,
          items: clone(ac.scaledItems),
          factionId: ac.factionId,
          repGain: ac.repGain
        }
      };

      APP.COMBAT_ENGINE.startPrep(prepConfig, st);
      return { ok: true, type: 'combat_prep', outcome: out };
    },

    postponeContract: function (state) {
      var st = state || APP.GAME_STATE.get();
      var ac = st && st.activeContract;
      var targetNode = (ac && ac.returnNode)
        ? ac.returnNode
        : (APP.FREE_ROAM ? APP.FREE_ROAM.SQUARE_NODE_ID : APP.WORLD.START_NODE);
      if (targetNode !== (APP.FREE_ROAM && APP.FREE_ROAM.SQUARE_NODE_ID) &&
          !(APP.STORY && APP.STORY.NODES[targetNode])) {
        targetNode = APP.FREE_ROAM ? APP.FREE_ROAM.SQUARE_NODE_ID : APP.WORLD.START_NODE;
      }

      st.activeContract = null;
      st.pendingCombat = null;
      st.combat = null;
      st.phase = 'story';
      st.currentNode = targetNode;
      st.lastObservation = "Avı erteleyip Vranica Meydanı'na döndün. Kontrat ilan panosunda açık kaldı.";
      if (APP.SAVE_SYSTEM) {
        APP.SAVE_SYSTEM.saveAuto(st);
      }
      return { ok: true, type: 'contract_postpone', nodeId: targetNode };
    },

    retreatFromBattle: function (state) {
      var st = state || APP.GAME_STATE.get();
      if (st.phase !== 'combat' || !st.combat || !st.combat.isSideContract) {
        return { ok: false, msg: 'Yalnızca yan kontrat savaşlarından geri çekilebilirsin.' };
      }

      var c = st.combat;
      var halfMax = Math.floor(st.maxHp / 2);
      var newHp = Math.max(1, Math.min(st.hp, halfMax));
      var returnSquare = c.returnNode || (st.activeContract && st.activeContract.returnNode) ||
        (APP.FREE_ROAM ? APP.FREE_ROAM.SQUARE_NODE_ID : APP.WORLD.START_NODE);
      if (returnSquare !== (APP.FREE_ROAM && APP.FREE_ROAM.SQUARE_NODE_ID) &&
          !(APP.STORY && APP.STORY.NODES[returnSquare])) {
        returnSquare = APP.FREE_ROAM ? APP.FREE_ROAM.SQUARE_NODE_ID : APP.WORLD.START_NODE;
      }

      st.hp = newHp;
      st.combat = null;
      st.pendingCombat = null;
      st.activeContract = null;
      st.phase = 'story';
      st.currentNode = returnSquare;
      st.lastObservation = "Avdan geri çekilip Vranica Meydanı'na döndün (Can: " + st.hp + '/' + st.maxHp + "). Kontrat ilan panosunda hâlâ açık.";

      if (APP.SAVE_SYSTEM) {
        APP.SAVE_SYSTEM.saveAuto(st);
      }
      return {
        ok: true,
        hp: st.hp,
        maxHp: st.maxHp,
        returnNode: returnSquare,
        msg: "Geri çekildin ve Vranica Meydanı'na döndün (Can: " + st.hp + '/' + st.maxHp + "). Kontrat panoda açık kaldı."
      };
    },

    completeContractVictory: function (combatObj, state, fxEvents, sfx) {
      var st = state || APP.GAME_STATE.get();
      var world = APP.WORLD;
      var enemy = world.BESTIARY[combatObj.enemyId];
      var def = CONTRACT_BY_ID[combatObj.contractId] || null;
      var rewards = combatObj.contractRewards || {};

      // 1. Pano kaydını tamamlandı olarak işaretle
      var board = this.ensureBoard(st, true);
      board.forEach(function (entry) {
        if (entry.contractId === combatObj.contractId) {
          entry.status = 'completed';
        }
      });
      if (combatObj.contractId && st.yearlyContracts.completedIds.indexOf(combatObj.contractId) === -1) {
        st.yearlyContracts.completedIds.push(combatObj.contractId);
      }

      // 2. Ödülleri ver: Kron, simya malzemesi, küçük itibar (+2/+3), Kupa (yoksa)
      var notes = [];
      var baseKron = typeof rewards.kron === 'number' ? rewards.kron : (enemy && enemy.rewards ? enemy.rewards.kron : 35);
      var beforeKron = st.kron;
      APP.INVENTORY_ENGINE.addKron(baseKron, st);
      var gainedKron = st.kron - beforeKron;
      if (gainedKron > 0) notes.push('+' + gainedKron + ' Kron');

      var gainedItems = [];
      var itemMap = rewards.items || (enemy && enemy.rewards && enemy.rewards.items) || { monster_essence: 2 };
      Object.keys(itemMap).forEach(function (iid) {
        var qty = itemMap[iid];
        if (qty > 0 && world.ITEMS[iid]) {
          APP.INVENTORY_ENGINE.addItem(iid, qty, st);
          gainedItems.push({ id: iid, name: world.ITEMS[iid].name, glyph: world.ITEMS[iid].glyph, qty: qty });
          notes.push('+' + qty + ' ' + world.ITEMS[iid].name);
        }
      });

      var factionId = rewards.factionId || (def ? def.factionId : 'villagers') || 'villagers';
      var repGain = typeof rewards.repGain === 'number' ? rewards.repGain : 2;
      if (!st.reputation) st.reputation = { villagers: 50, garrison: 45, church: 40 };
      st.reputation[factionId] = clamp((st.reputation[factionId] || 0) + repGain, 0, 100);
      var factionName = world.FACTIONS[factionId] ? world.FACTIONS[factionId].name : factionId;
      notes.push(factionName + ' +' + repGain);

      var trophyId = enemy && enemy.rewards ? enemy.rewards.trophyId : null;
      var newTrophy = null;
      var alreadyOwnedTrophy = false;
      if (trophyId && world.TROPHIES && world.TROPHIES[trophyId]) {
        if (APP.INVENTORY_ENGINE.addTrophy(trophyId, st)) {
          newTrophy = world.TROPHIES[trophyId];
          notes.push('Kupa: ' + newTrophy.name);
        } else {
          alreadyOwnedTrophy = true;
        }
      }

      // 3. Bestiary kaydını aç
      var newBestiary = false;
      if (enemy && st.bestiary.indexOf(enemy.id) === -1) {
        st.bestiary.push(enemy.id);
        if (!st.unread) st.unread = { clues: false, characters: false, bestiary: false };
        st.unread.bestiary = true;
        newBestiary = true;
        notes.push('Bestiary: ' + enemy.name);
      }

      // 4. Otomatik olarak Vranica Meydanı'na dön
      var returnSquare = combatObj.returnNode || (st.activeContract && st.activeContract.returnNode) ||
        (APP.FREE_ROAM ? APP.FREE_ROAM.SQUARE_NODE_ID : APP.WORLD.START_NODE);
      if (returnSquare !== (APP.FREE_ROAM && APP.FREE_ROAM.SQUARE_NODE_ID) &&
          !(APP.STORY && APP.STORY.NODES[returnSquare])) {
        returnSquare = APP.FREE_ROAM ? APP.FREE_ROAM.SQUARE_NODE_ID : APP.WORLD.START_NODE;
      }

      var summary = {
        contractId: combatObj.contractId,
        title: combatObj.contractTitle || (def ? def.title : 'Yan Kontrat'),
        enemyId: combatObj.enemyId,
        enemyName: enemy ? enemy.name : combatObj.enemyName,
        enemyCategory: enemy ? enemy.category : combatObj.category,
        sceneTitle: def && world.SCENES[def.sceneId] ? world.SCENES[def.sceneId].title : 'Av Alanı',
        year: st.year,
        baseKron: baseKron,
        gainedKron: gainedKron,
        gainedItems: gainedItems,
        factionName: factionName,
        repGain: repGain,
        newTrophy: newTrophy,
        alreadyOwnedTrophy: alreadyOwnedTrophy,
        newBestiary: newBestiary
      };

      st.combat = null;
      st.pendingCombat = null;
      st.activeContract = null;
      st.phase = 'story';
      st.currentNode = returnSquare;
      st.lastObservation = summary.title + " tamamlandı! Vranica Meydanı'na döndün (" + notes.join(' · ') + ').';

      if (APP.SAVE_SYSTEM) {
        APP.SAVE_SYSTEM.saveCheckpoint(st);
        APP.SAVE_SYSTEM.saveAuto(st);
      }

      return {
        ok: true,
        outcome: 'victory',
        isSideContract: true,
        contractSummary: summary,
        notes: notes,
        fxEvents: fxEvents || [],
        sfx: sfx || 'sword_heavy'
      };
    },

    // =========================================================================
    // 4. İLAN PANOSU PARŞÖMEN MODALI & ZAFER ÖDÜL KARTI MODALI
    // =========================================================================
    openBoard: function () {
      var ui = APP.UI_CONTROLLER;
      if (!ui) return;
      var st = APP.GAME_STATE.get();
      var world = APP.WORLD;
      var board = this.ensureBoard(st);
      if (APP.SAVE_SYSTEM) {
        APP.SAVE_SYSTEM.saveAuto(st);
        this._boardUnsaved = false;
      }
      var yrRoman = st.year === 1 ? 'Yıl I' : (st.year === 2 ? 'Yıl II' : 'Yıl III');
      var openCount = board.filter(function (b) { return b.status !== 'completed'; }).length;

      ui.playSfx('parchment');

      var cardsHtml = board.map(function (entry) {
        var def = CONTRACT_BY_ID[entry.contractId];
        if (!def) return '';
        var enemy = world.BESTIARY[def.enemyId];
        var scene = world.SCENES[def.sceneId];
        var faction = world.FACTIONS[entry.factionId];
        var isDone = entry.status === 'completed';

        var trophyId = enemy && enemy.rewards ? enemy.rewards.trophyId : null;
        var trophyDef = trophyId && world.TROPHIES ? world.TROPHIES[trophyId] : null;
        var hasTrophy = trophyId ? APP.INVENTORY_ENGINE.hasTrophy(trophyId, st) : false;

        var estKron = APP.INVENTORY_ENGINE.calcKronReward(entry.scaledKron, st);
        var itemsText = Object.keys(entry.scaledItems || {}).map(function (iid) {
          var it = world.ITEMS[iid];
          return (entry.scaledItems[iid] + '× ' + (it ? it.name : iid));
        }).join(', ');

        var trophyHtml = trophyDef
          ? (hasTrophy
            ? '<span class="contract-reward-chip is-owned">🏆 ' + escapeHtml(trophyDef.name) + ' (Çantada)</span>'
            : '<span class="contract-reward-chip is-trophy">🏆 Kupa: ' + escapeHtml(trophyDef.name) + '</span>')
          : '';

        return '<article class="notice-sheet contract-sheet' + (isDone ? ' is-completed' : '') + '">' +
          '<div class="contract-sheet-top">' +
          '<span class="notice-sheet-tag">' + escapeHtml(scene ? scene.title : def.sceneId) + ' · ' + escapeHtml(enemy ? enemy.category : '') + '</span>' +
          '<div class="contract-badges">' +
          '<span class="contract-danger-pill ' + escapeHtml(entry.dangerCls || 'is-mid') + '">Tehlike: ' + escapeHtml(entry.dangerLabel) + '</span>' +
          '<span class="contract-status-pill ' + (isDone ? 'is-done' : 'is-open') + '">' + (isDone ? '✓ Tamamlandı' : 'Açık') + '</span>' +
          '</div>' +
          '</div>' +
          '<h4>' + escapeHtml(def.title) + '</h4>' +
          '<p class="contract-notice-quote">“' + escapeHtml(def.noticeText) + '”</p>' +
          '<p class="contract-poster-sig">— ' + escapeHtml(def.poster) + '</p>' +
          '<div class="contract-reward-row">' +
          '<span class="contract-reward-chip is-kron">◉ ' + estKron + ' Kr' + (estKron > entry.scaledKron ? ' (Kupa Bonusu)' : '') + '</span>' +
          '<span class="contract-reward-chip">⚗ ' + escapeHtml(itemsText) + '</span>' +
          '<span class="contract-reward-chip">★ +' + entry.repGain + ' ' + escapeHtml(faction ? faction.name : '') + '</span>' +
          trophyHtml +
          '</div>' +
          '<div class="contract-sheet-foot">' +
          (isDone
            ? '<span class="contract-done-stamp">Kontrat Tamamlandı · Ödül Alındı</span>'
            : '<button type="button" class="btn btn-small btn-primary" data-accept-contract="' + escapeHtml(def.id) + '">⚔ Kontratı Kabul Et</button>') +
          '</div>' +
          '</article>';
      }).join('');

      ui.openModal(
        '<p class="modal-subtitle">Vranica Meydanı · ' + yrRoman + ' · ' + escapeHtml(st.season || '') + ' · ' + openCount + '/3 İlan Açık</p>' +
        '<h3 class="modal-title">Vranica İlan Panosu</h3>' +
        '<p class="contract-board-lead">Her yıl köylüler ve garnizon panoya 3 yeni av ilanı asar. Yıl değiştiğinde tamamlanmamış ilanlar düşer ve pano yenilenir.</p>' +
        '<div class="notice-board-body contract-board-list">' + cardsHtml + '</div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-secondary" id="notice-board-close">Panodan Ayrıl</button>' +
        '</div>',
        true,
        'is-notice-board is-contract-board'
      );

      var closeBtn = document.getElementById('notice-board-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          ui.closeModal();
        });
      }

      document.querySelectorAll('[data-accept-contract]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cid = btn.getAttribute('data-accept-contract');
          var r = CONTRACT_ENGINE.acceptContract(cid);
          if (!r.ok) {
            ui.toast(r.msg, 'warn');
            return;
          }
          ui.playSfx('sword_draw');
          ui.closeModal();
          if (ui.dialogue && ui.dialogue.active) ui.closeDialogue(true);
          var sc = document.getElementById('narrative-scroll');
          if (sc) sc.scrollTop = 0;
          ui.toast('Kontrat alındı: ' + r.activeContract.title);
          ui.renderAll();
        });
      });
    },

    openVictorySummaryModal: function (summary) {
      var ui = APP.UI_CONTROLLER;
      if (!ui || !summary) return;
      var st = APP.GAME_STATE.get();

      ui.playSfx('coin');

      var itemsHtml = (summary.gainedItems || []).map(function (it) {
        return '<span class="contract-reward-chip">' + escapeHtml(it.glyph + ' +' + it.qty + ' ' + it.name) + '</span>';
      }).join('');

      var trophySection = '';
      if (summary.newTrophy) {
        var tr = summary.newTrophy;
        trophySection =
          '<div class="contract-trophy-unlock">' +
          '<div class="contract-trophy-meta">' +
          '<span class="contract-trophy-kicker">🏆 Yeni Canavar Kupası Kazanıldı</span>' +
          '<strong>' + escapeHtml(tr.glyph + ' ' + tr.name) + '</strong>' +
          '<p>' + escapeHtml(tr.bonusLabel) + ' — ' + escapeHtml(tr.desc) + '</p>' +
          '</div>' +
          '<button type="button" class="btn btn-small btn-primary" id="btn-victory-equip-trophy">Hemen Kuşan</button>' +
          '</div>';
      } else if (summary.alreadyOwnedTrophy) {
        trophySection = '<p class="contract-summary-note">Bu canavarın kupası zaten koleksiyonunda bulunuyor.</p>';
      }

      var bestiaryHtml = summary.newBestiary
        ? '<div class="contract-bestiary-unlock">📖 <strong>Bestiary Kaydı Açıldı:</strong> ' + escapeHtml(summary.enemyName) + ' (' + escapeHtml(summary.enemyCategory) + ')</div>'
        : '';

      ui.openModal(
        '<p class="modal-subtitle">Yan Kontrat Tamamlandı · ' + escapeHtml(summary.sceneTitle) + '</p>' +
        '<h3 class="modal-title">' + escapeHtml(summary.title) + '</h3>' +
        '<p class="contract-victory-lead"><strong>' + escapeHtml(summary.enemyName) + '</strong> alt edildi. Vranica Meydanı\'na döndün ve ödülün teslim edildi.</p>' +
        '<div class="contract-summary-box">' +
        '<div class="contract-summary-row"><span>Kron Ödülü</span><strong>+' + summary.gainedKron + ' Kr</strong>' +
        (summary.gainedKron > summary.baseKron ? ' <small>(Kupa bonusu dâhil)</small>' : '') + '</div>' +
        '<div class="contract-summary-row"><span>İtibar</span><strong>+' + summary.repGain + ' ' + escapeHtml(summary.factionName) + '</strong></div>' +
        '<div class="contract-summary-items">' + itemsHtml + '</div>' +
        '</div>' +
        trophySection +
        bestiaryHtml +
        '<div class="modal-footer">' +
        '<button type="button" class="btn btn-primary" id="btn-victory-close">Vranica Meydanı\'na Dön</button>' +
        '</div>',
        true,
        'is-contract-victory'
      );

      var equipBtn = document.getElementById('btn-victory-equip-trophy');
      if (equipBtn && summary.newTrophy) {
        equipBtn.addEventListener('click', function () {
          var r = APP.INVENTORY_ENGINE.equipTrophy(summary.newTrophy.id, st);
          if (r.ok) {
            ui.playSfx('parchment');
            ui.toast(r.msg);
            equipBtn.disabled = true;
            equipBtn.textContent = '✓ Kuşanıldı';
            ui.renderAll();
          }
        });
      }

      var closeBtn = document.getElementById('btn-victory-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          ui.closeModal();
          ui.renderAll();
        });
      }
    }
  };

  APP.CONTRACT_ENGINE = CONTRACT_ENGINE;
  APP.CONTRACT_BOARD = {
    open: function () {
      return CONTRACT_ENGINE.openBoard();
    }
  };
})();
