window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var STORY = window.WITCHER_APP.STORY;

  // ===================================================================
  // ARA BÖLÜM: YIL II → YIL III
  // ===================================================================
  STORY.registerInterlude('interlude_y2_y3', {
    id: 'interlude_y2_y3',
    title: 'Üçüncü Sonbahar',
    subtitle: 'Yıl II → Yıl III · Vranica Yazı ve Güzü',
    nextNode: 'y3_n01_square',
    targetYear: 3,
    targetSeason: 'Sonbahar',
    paragraphs: [
      "Varek yazı Pontar boyunca dolaşarak geçirdi ama Vranica'nın hesabı hiç kapanmadı. Bir gümüş zambak broş, üç kelimelik eski bir yemin — Kan, Kül, Eşik — ve örtünün ardında bekleyen bir yüz, bütün kontratların önüne geçmişti.",
      "Sonbahar yağmurları erken indiğinde güney yolundan gelenler Vranica'da yeni bir ceset bulunduğunu, çitteki üç kurt postunun hâlâ yerinde asılı olduğunu ve köyde kimsenin artık komşusuna güvenmediğini anlattı.",
      "Varek atını üçüncü kez Vranica meydanına sürdü. Bu sonbahar ne bataklık ne de kapalı kapılar gerçeği daha fazla tutabilecekti."
    ],
    conditionalParagraphs: [
      {
        cond: { flags: { klara_spirit: 'freed' } },
        text: "Doğu çavdar tarlası öğle güneşinde artık sessizdi. Klara'nın ruhu huzura kavuşmuştu; ama geride kalan yaşayanlar, gerçeği artık yalnızca kendi ağızlarından ve taşların altından çıkarmak zorundaydı."
      },
      {
        cond: { flags: { klara_spirit: 'bound' } },
        text: "Doğu çavdar tarlasında öğle vakti beyaz siluet hâlâ görünüyordu. Köylüler o yöne bakmaktan kaçınıyor, Rahip Ignacy ise tarladaki huzursuzluğu Ebedi Ateş'in müdahalesi için yeni bir gerekçeye çeviriyordu."
      },
      {
        cond: { flags: { vranica_authority: 'dariusz' } },
        text: "Dariusz Morvan köyde aile mülkü üzerindeki ağırlığını artırmıştı; ancak Ardıç Tepesi'ndeki konağın kapısı ve bodrumun kilidi hâlâ Leydi Halszka'nın elindeydi."
      },
      {
        cond: { flags: { vranica_authority: 'hlavac' } },
        text: "Çavuş Hlavac'ın muhafızları köy meydanında düzeni sert biçimde tutuyordu; açık çatışmalar dinmişti ama eski savaş kışının üstündeki suskunluk daha da kalınlaşmıştı."
      },
      {
        cond: { flags: { vranica_authority: 'independent' } },
        text: "Ne Dariusz ne de Hlavac köyde tam üstünlük kurabilmişti. Herkes kendi köşesinde beklerken Ebedi Ateş'in gölgesi meydanın ortasına doğru büyümeye devam ediyordu."
      }
    ],
    meditationNote: 'Sonbahar yolunda kamp ve simya hazırlığı. (Can yenilendi, toksisite sıfırlandı, +1 Alkohest, +1 Arenarya)'
  });

  STORY.registerNodes({
    // =================================================================
    // SAHNE 7A — ÇAVDARIN İÇİNDEKİ GELİN (ÖĞLE HAYALETİ)
    // =================================================================
    y2_n01_rye: {
      id: 'y2_n01_rye',
      year: 2,
      season: 'Yaz Başı',
      weatherLabel: 'Hareketsiz Öğle Güneşi · Çavdar Tarlası',
      sceneId: 'rye_field',
      weatherEffect: 'none',
      speakerId: 'npc_dorota',
      sceneNpcs: [
        { npcId: 'npc_dorota', label: 'Dorota', x: 26, y: 92, scale: 0.36, flip: false }
      ],
      title: 'Çavdarın İçindeki Gelin',
      objective: "Çavdar tarlasındaki patikayı, korkuluğu ve taş duvarı incele; Dorota ve Öğle Hayaleti ile konuşup yaklaşımını seç.",
      paragraphs: [
        "Varek, Vranica'ya döndüğünde bahar çoktan geride kalmıştı. Kış boyunca yağan kar çekilmiş, bataklığın kıyılarındaki toprak yeniden yumuşamıştı. Köyün doğusundaki çavdar tarlaları sararmaya başlamıştı. Öğle güneşi tepede asılı duruyor, rüzgârın kesildiği anlarda başaklar neredeyse hareketsiz kalıyordu.",
        "Varek, doğu tarlasında görülen hayalet haberlerini araştırmak için köyden ayrılmıştı. Dorota, yaratığı birkaç kez gördüğünü söylemişti. Tarlanın içinden geçen ezilmiş toprak patika eski taş duvara kadar uzanıyor, ortasında eğri bir ahşap korkuluk duruyordu; çevresindeki başaklar daire biçiminde dışarıya yatmıştı.",
        "Dorota birkaç adım geride durup 'Güneş tepedeyken gelir, hep aynı saatte' dedi. Birden patikanın ilerisinde beyaz bir siluet belirdi: yırtık gelinlikli genç bir kadın, başında yanmış yapraklardan örülmüş bir çelenkle korkuluğun yanında duruyordu. Başaklar onun ayaklarının altında ezilmiyor, yalnızca yere doğru eğiliyordu.",
        {
          speaker: 'Öğle Hayaleti',
          text: "Kapıyı... açmıştım. Geri dönmemeliydim."
        }
      ],
      conditionalParagraphs: [],
      hotspots: [
        {
          id: 'hs_y2_s7_path',
          label: 'Ekinlerin Arasındaki Ezilmiş Toprak Patika',
          x: 19,
          y: 64,
          observation: "Patikaya çömeldin. Toprak, çevresindeki çavdar köklerinden daha koyu ve sertti. Üzerinde eski ayak izleri vardı; bazıları insan ayağına, bazılarıysa daha küçük ve hafif bir adımla yürüyen birine aitti. Patika korkuluğa doğru uzanıyor ve orada kesiliyordu. Birisi buraya yalnızca hayalet görmek için gelmemiş; bu yolu bilen biri var.",
          effects: { flags: { y2_inspected_rye_path: true } }
        },
        {
          id: 'hs_y2_s7_scarecrow',
          label: 'Eğri Ahşap Korkuluk ve Yatmış Başaklar',
          x: 63,
          y: 39,
          observation: "Korkuluğun yanına yaklaştın. Etrafındaki başaklar dairesel biçimde dışarıya doğru devrilmişti; bu şekil rüzgârın oluşturduğu sıradan bir yatışa benzemiyordu. Daire birkaç kez aynı yerden ezilmiş gibiydi ve korkuluğun ahşabında derin çizikler bulunuyordu. Bir şey burada dönüp durmuş ya da biri aynı yerde tekrar tekrar düşmüş.",
          clueId: 'clue_rye_circle',
          effects: { unlockBestiary: ['noonwraith'] }
        },
        {
          id: 'hs_y2_s7_wall',
          label: 'Deve Dikenli Yıkık Taş Duvar',
          x: 80,
          y: 78,
          observation: "Duvarın önüne geldin. Taşların arasından deve dikenleri çıkmıştı; üst kısmında eski bir aile mülkünü gösteren silinmiş bir taş oyuk vardı. Duvarın diğer tarafındaki alçak arazi doğrudan bataklık yönüne açılıyordu. Yosunlu taşların dibinden taze kırlangıçotu ve arenarya sapları topladın.",
          effects: {
            addItems: { celandine: 1, arenaria: 1 },
            flags: { y2_inspected_rye_wall: true }
          }
        }
      ],
      topics: [
        {
          id: 't_y2_s7_dorota_ghost',
          npcId: 'npc_dorota',
          label: "Dorota'nın gördüğü hayalet",
          exchanges: [
            { action: "Varek, hayaletin ortadan kaybolduğu noktaya bakarken Dorota'ya döner." },
            { speaker: 'Varek', text: "Kaç kez gördün?" },
            { speaker: 'Dorota', text: "Üç. Belki dört." },
            { speaker: 'Varek', text: "Her seferinde aynı yerde mi?" },
            { speaker: 'Dorota', text: "Evet." },
            { speaker: 'Varek', text: "Sana saldırdı mı?" },
            { speaker: 'Dorota', text: "Hayır." },
            { speaker: 'Varek', text: "Konuştu mu?" },
            { speaker: 'Dorota', text: "İlkinde hiçbir şey söylemedi. İkincisinde bir kapıdan bahsetti." },
            { speaker: 'Varek', text: "Hangi kapı?" },
            { speaker: 'Dorota', text: "Bilmiyorum." },
            { speaker: 'Varek', text: "Peki neden buraya geldin?" },
            { speaker: 'Dorota', text: "Çünkü onu tanıyorum." },
            { speaker: 'Varek', text: "Kim olduğunu biliyor musun?" },
            { action: "Dorota gözlerini kapatır. Birkaç saniye sonra başını sallar." },
            { speaker: 'Dorota', text: "Hayır. Yüzünü seçemiyorum. Ama sesini... Sesini hatırlıyorum." },
            { speaker: 'Varek', text: "Nereden?" },
            { speaker: 'Dorota', text: "Çok eskiden." },
            { speaker: 'Varek', text: "Klara mı?" },
            { action: "Dorota cevap vermeden önce patikaya bakar." },
            { speaker: 'Dorota', text: "Ben o adı söylemedim." },
            { speaker: 'Varek', text: "Söylemene gerek kalmadı." }
          ]
        },
        {
          id: 't_y2_s7_noonwraith',
          npcId: 'npc_dorota',
          label: 'Öğle Hayaleti ve gelinlik',
          exchanges: [
            { action: "Varek, tarlanın ortasına yeniden bakar. Hayalet artık görünmüyordur." },
            { speaker: 'Varek', text: "Şimdi buradaydı." },
            { speaker: 'Dorota', text: "Evet." },
            { speaker: 'Varek', text: "Nasıl ortaya çıkıyor?" },
            { speaker: 'Dorota', text: "Önce başaklar hareket etmeyi bırakıyor. Sonra uzakta beyaz bir şey görüyorsunuz. Yaklaştıkça yüzü beliriyor." },
            { speaker: 'Varek', text: "Her seferinde aynı elbiseyle mi?" },
            { speaker: 'Dorota', text: "Evet." },
            { speaker: 'Varek', text: "Gelinlik mi?" },
            { speaker: 'Dorota', text: "Öyle görünüyor." },
            { speaker: 'Varek', text: "Neden gelinlik giyiyor?" },
            { speaker: 'Dorota', text: "Bilmiyorum. Belki de o gün ne giyiyorsa öyle kalmıştır." },
            { speaker: 'Varek', text: "Başındaki yanık çelenk?" },
            { speaker: 'Dorota', text: "İlk gördüğümde yoktu. Sonra vardı." },
            { speaker: 'Varek', text: "Her seferinde bir şey değişiyor mu?" },
            { speaker: 'Dorota', text: "Bazen yüzü daha açık oluyor. Bazen hiç konuşmuyor." },
            { speaker: 'Varek', text: "Ölüler genelde konuşmaz." },
            { speaker: 'Dorota', text: "Bu konuşuyor." },
            { speaker: 'Varek', text: "Öyleyse onu dinleyelim." }
          ]
        },
        {
          id: 't_y2_s7_klara_night',
          npcId: 'npc_dorota',
          label: "Klara'nın son gecesi ve kız kardeşlerin kavgası",
          exchanges: [
            { action: "Varek, Dorota'nın karşısında durur." },
            { speaker: 'Varek', text: "Geçen kış bana Klara'nın ambar kapısını açtığını anlatmıştın." },
            { speaker: 'Dorota', text: "Evet." },
            { speaker: 'Varek', text: "Onu burada gördün mü?" },
            { speaker: 'Dorota', text: "Hayır." },
            { speaker: 'Varek', text: "Ambar yangınından sonra?" },
            { speaker: 'Dorota', text: "Hayır." },
            { speaker: 'Varek', text: "Peki neden bu tarlaya geliyordu?" },
            { speaker: 'Dorota', text: "Bana burada buluşmamızı söylemişti." },
            { speaker: 'Varek', text: "Kiminle?" },
            { speaker: 'Dorota', text: "Diğerleriyle. Kaçmak isteyenlerle." },
            { speaker: 'Varek', text: "Ambar gecesinden önce mi?" },
            { speaker: 'Dorota', text: "Evet." },
            { speaker: 'Varek', text: "Halszka bundan haberdar mıydı?" },
            { action: "Dorota'nın yüzü gerilir." },
            { speaker: 'Dorota', text: "O gece herkes bir şey biliyordu. Ama kimse bildiğini söylemiyordu." },
            { speaker: 'Varek', text: "Klara'nın Halszka'yla arası nasıldı?" },
            { speaker: 'Dorota', text: "Kardeştiler. Bazen kavga ederlerdi. Bazen birbirlerine hiç konuşmazlardı." },
            { speaker: 'Varek', text: "Neden kavga ederlerdi?" },
            { speaker: 'Dorota', text: "Ambar yüzünden. Klara oradaki tahılı dağıtmak istiyordu. Halszka izin vermiyordu." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Dorota', text: "Savaşın biteceğini bekliyordu. Bütün köyü kurtaracağını söylüyordu." },
            { speaker: 'Varek', text: "Kurtarabildi mi?" },
            { speaker: 'Dorota', text: "Bazılarını." },
            { action: "Dorota başını yere eğer." },
            { speaker: 'Dorota', text: "Klara'yı değil." }
          ],
          effects: {
            addNpcNote: { npc_halszka: "Dorota'ya göre ambar gecesinde Klara tahılı dağıtmak istemiş, Halszka ise buna karşı çıkmış." }
          }
        },
        {
          id: 't_y2_s7_ghost_talk',
          isSceneAction: true,
          label: 'Patikanın ortasında beliren Öğle Hayaleti ile konuş',
          exchanges: [
            { action: "Patikanın ortasında yeniden bir hareket belirir. Öğle Hayaleti bu kez daha yakındadır." },
            { speaker: 'Öğle Hayaleti', text: "Kapıyı açtım..." },
            { speaker: 'Varek', text: "Hangi kapıyı?" },
            { speaker: 'Öğle Hayaleti', text: "Ambarın kapısını." },
            { speaker: 'Varek', text: "Sonra ne oldu?" },
            { speaker: 'Öğle Hayaleti', text: "İnsanlar dışarı çıktı." },
            { speaker: 'Varek', text: "Sen de çıktın mı?" },
            { action: "Hayalet başını iki yana sallar." },
            { speaker: 'Öğle Hayaleti', text: "Geri döndüm." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Öğle Hayaleti', text: "İçeridekiler vardı." },
            { speaker: 'Varek', text: "Seni kim durdurdu?" },
            { action: "Hayaletin başındaki yanık çelenk hafifçe hareket eder. Yüzündeki ifade bir an bozulur." },
            { speaker: 'Öğle Hayaleti', text: "Bir şey... Beni çağırdı." },
            { speaker: 'Varek', text: "Kim?" },
            { speaker: 'Öğle Hayaleti', text: "Bilmiyorum." },
            { speaker: 'Varek', text: "Sana saldıran şey miydi?" },
            { speaker: 'Öğle Hayaleti', text: "Hayır..." },
            { action: "Hayalet bir adım geri çekilir." },
            { speaker: 'Öğle Hayaleti', text: "Onu tanıyordum." },
            { thought: "Birini tanıyordu. Ama kim olduğunu söylemiyor. Belki de kendisi de hatırlayamıyor." },
            { speaker: 'Varek', text: "Adın ne?" },
            { action: "Kadın gözlerini Varek'e çevirir." },
            { speaker: 'Öğle Hayaleti', text: "Klara." },
            { action: "Dorota'nın nefesi kesilir. Hayaletin çevresinde soğuk hava birikir; başındaki yanık çelenk kıvılcımlar saçarak Varek'e doğru ilerler." }
          ],
          effects: {
            clueId: 'clue_noonwraith_klara',
            unlockBestiary: ['noonwraith'],
            flags: { y2_spoke_klara_ghost: true }
          }
        }
      ],
      choices: [
        {
          id: 'c_y2_s7_yrden',
          label: "Yrden işaretiyle çember kur; Klara'nın ruhunu yavaşlatıp dinle",
          tag: 'Yrden',
          nextNode: 'y2_n01b_rye_after',
          effects: {
            clueId: 'clue_noonwraith_klara',
            unlockBestiary: ['noonwraith'],
            flags: { y2_klara_approach: 'yrden' },
            decision: "Çavdar tarlasında Yrden çemberiyle Klara'nın ruhuyla iletişim kurdu."
          }
        },
        {
          id: 'c_y2_s7_fight',
          label: "Gümüş kılıcı çek; üzerine gelen Öğle Hayaleti'nin saldırısını karşıla",
          tag: 'Savaş',
          effects: { unlockBestiary: ['noonwraith'] },
          combat: {
            enemyId: 'noonwraith',
            weakenedFlag: 'y2_spoke_klara_ghost',
            introText: "Hayaletin çevresinde kavurucu bir soğuk toplandı. Başındaki yanık çelenk kıvılcımlar saçarken Varek gümüş kılıcını kaldırdı: 'Güzel. Konuşmayı denedik.'",
            victoryNode: 'y2_n01b_rye_after',
            victoryEffects: {
              clueId: 'clue_noonwraith_klara',
              flags: { y2_klara_approach: 'sword' },
              decision: "Çavdar tarlasında Öğle Hayaleti'yle çarpışıp onu geçici olarak dağıttı."
            }
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 7B — DAĞILAN BAŞAKLAR (YAKLAŞIM SONRASI)
    // =================================================================
    y2_n01b_rye_after: {
      id: 'y2_n01b_rye_after',
      year: 2,
      season: 'Yaz Başı',
      weatherLabel: 'Durulan Öğle · Çavdar Tarlası',
      sceneId: 'rye_field',
      weatherEffect: 'none',
      speakerId: 'protagonist',
      sceneNpcs: [
        { npcId: 'npc_dorota', label: 'Dorota', x: 26, y: 92, scale: 0.36, flip: false }
      ],
      title: 'Dağılan Başaklar',
      objective: "Öğle Hayaleti'nin bıraktığı izi değerlendir ve Kara Sazlık'a inmeden önce son kararını ver.",
      paragraphs: [
        "Çavdar başaklarının üstündeki boğucu baskı çekildiğinde rüzgâr yeniden esmeye başladı. Tarlanın ortasındaki eğri korkuluk, öğle güneşinin altında yine hareketsiz bir tahta yığınıydı."
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y2_klara_approach: 'yrden' } },
          text: "Varek hayaletin ayaklarının altına Yrden çemberini kurduğunda mor ışık çevreyi sarmış, hayalet yavaşlayarak fısıldamıştı: 'Onu bul... Evde... Kız kardeşimi...' Yüzünde kısa bir an korku belirmiş, ardından çemberle birlikte dağılmıştı. Bir kız kardeş, bir ev ve savaşın son kışı: Morvan Konağı'nda hâlâ cevap bekleyen biri vardı."
        },
        {
          cond: { flags: { y2_klara_approach: 'sword' } },
          text: "Gümüş namlu hayaletin saldırısını savuşturup onu dağıttığında son fısıltısı başakların arasında yankılandı: 'Beni... unutma...' Varek kılıcını kınına yerleştirirken söz verdi: 'Ruhun buraya bağlıysa bunu kimin yaptığını bulacağım.'"
        }
      ],
      hotspots: [],
      topics: [
        {
          id: 't_y2_s7b_dorota_after',
          npcId: 'npc_dorota',
          label: "Dorota'yla kaçış hazırlıklarını son kez konuş",
          exchanges: [
            { speaker: 'Dorota', text: "Gitti mi?" },
            { speaker: 'Varek', text: "Şimdilik. Bağı çözülmedikçe geri dönecektir." },
            { speaker: 'Dorota', text: "O gece insanlar sazlıktan geçip kaçacaktı. Klara hepimize burada toplanmamızı söylemişti. Ama bir şey bizi ambarın önünde yakaladı." },
            { speaker: 'Varek', text: "O hâlde bataklığa yeniden inmenin vakti geldi." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y2_s7_keep_trace',
          label: "Klara'nın izini koru ve bataklığa inip geçmişin delillerini ara",
          nextNode: 'y2_n02_marsh',
          effects: {
            flags: { y2_rye_stance: 'preserve_trace' },
            decision: "Klara'nın izini koruyarak Kara Sazlık'a yöneldi."
          }
        },
        {
          id: 'c_y2_s7_suppress',
          label: "Hayaleti bastırmış olarak hızla Kara Sazlık'a geç",
          nextNode: 'y2_n02_marsh',
          effects: {
            flags: { y2_rye_stance: 'suppressed' },
            decision: "Tarladaki ruhu geride bırakıp doğrudan Kara Sazlık'a indi."
          }
        },
        {
          id: 'c_y2_s7_question_dorota',
          label: "Dorota'dan kaçış yolunu ayrıntısıyla öğrenip ardından Kara Sazlık'a git",
          nextNode: 'y2_n02_marsh',
          effects: {
            reputation: { villagers: 3 },
            flags: { y2_rye_stance: 'dorota_route', y2_hag_scouted: true },
            decision: "Dorota'dan savaş kışındaki kaçış yolunu öğrenip bataklığa indi."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 8A — MEZAR CADISI'NIN HAZİNESİ (İNCELEME & SAVAŞ)
    // =================================================================
    y2_n02_marsh: {
      id: 'y2_n02_marsh',
      year: 2,
      season: 'Yaz Başı',
      weatherLabel: 'Alçalan Güneş · Bataklık Sisi',
      sceneId: 'marsh_causeway',
      weatherEffect: 'fog',
      speakerId: 'protagonist',
      sceneNpcs: [],
      title: "Mezar Cadısı'nın Hazinesi",
      objective: "Yeniden karıştırılmış çuvalları, kara suyu ve mersin çelengini incele; sudan yükselen Mezar Cadısı'nı öldür.",
      paragraphs: [
        "Varek, çavdar tarlasından ayrıldıktan sonra bataklığa yeniden döndü. Öğle Hayaleti'nin sözleri aklındaydı: bir ev, bir kız kardeş ve geçmişte yaşanmış bir gece. Bataklığın kıyısına ulaştığında güneş alçalmaya başlamıştı ama suyun üzerindeki sis dağılmamıştı.",
        "Kırık taş geçidin çevresi daha önce gördüğü gibiydi. Kireç çuvalları hâlâ saz köklerinde asılıydı; söğüt dalındaki mersin çelengi yerinden oynamamıştı. Ancak taş geçidin ötesinden gelen boğuk hırıltılar başka bir şeyin varlığına işaret ediyordu.",
        "Suyun yüzeyinde insan kafatasına benzeyen beyaz bir şekil birkaç saniye görünüp battı. Varek gümüş kılıcını çekti. Suyun içinden uzun, kambur bir yaratık yükseldi; bedeni çürümüş giysilerle, boynu eski madalyonlarla, parmakları gümüş yüzüklerle doluydu. Mezar Cadısı boğuk bir hırıltıyla taş zemine doğru süründü."
      ],
      conditionalParagraphs: [],
      hotspots: [
        {
          id: 'hs_y2_s8_sacks',
          label: 'Kireç Dökülen Kenevir Çuvalları',
          x: 12,
          y: 79,
          observation: "Çuvalların yanına tekrar geldin. Önceki ziyaretinden farklı olarak birinin ağzı daha fazla açılmış, içindeki kireç suya karışmıştı. Çuvalın kenarında yeni sürtünme izleri vardı; bunlar hayvan dişlerine benzemiyordu. Bu çuvallara önce insan eli değmişti, şimdi başka bir şey de onları karıştırıyor.",
          effects: { flags: { y2_inspected_marsh_sacks: true } }
        },
        {
          id: 'hs_y2_s8_water',
          label: 'Derin Kara Su',
          x: 59,
          y: 79,
          observation: "Taş geçidin önünde durdun. Suyun altından ince bir el yükselip yeniden kayboldu; suyun dibinde metal, cam ve taş nesneler parlıyordu. Burası bir mezarlık değildi ama mezarlıklarda ve bataklığa atılan cesetlerde kaybolan her şey burada birikmişti.",
          effects: { unlockBestiary: ['grave_hag'] }
        },
        {
          id: 'hs_y2_s8_wreath',
          label: 'Söğüt Dalındaki Mersin Çelengi',
          x: 79,
          y: 55,
          observation: "Çelengin yanına yaklaştın. Yaprakların çoğu kararmıştı ama dalın üzerine bağlandığı ip yeni görünüyordu; bir önceki gelişinden daha sıkı bağlanmıştı. Biri buraya geri geliyor — ölülerin ardından yas tutmak için mi, yoksa bir şeyleri kontrol etmek için mi?",
          effects: { flags: { y2_hag_scouted: true } }
        }
      ],
      topics: [],
      choices: [
        {
          id: 'c_y2_s8_fight_hag',
          label: "Gümüş kılıcı çek; taş geçide sürünen Mezar Cadısı'nı öldür",
          tag: 'Savaş',
          effects: { unlockBestiary: ['grave_hag'] },
          combat: {
            enemyId: 'grave_hag',
            weakenedFlag: 'y2_hag_scouted',
            introText: "Mezar Cadısı derin suyun içinden taş geçide doğru ilerledi; sırtındaki kemikler ve metal nesneler birbirine sürtünerek şıkırdıyordu. 'Seninle de tanıştık. Biraz daha sabır, sonra seni gömerler.'",
            victoryNode: 'y2_n02b_marsh_loot',
            victoryEffects: {
              addItems: { morvan_brooch: 1, burned_clasp: 1, shroud_cloth: 1 },
              clueId: 'clue_morvan_brooch',
              flags: { y2_hag_slain: true },
              reputation: { villagers: 4 },
              decision: "Kara Sazlık'ta Mezar Cadısı'nı öldürdü; K. M. işlemeli Morvan broşunu, yanmış kopçayı ve eski mezar örtüsü parçasını aldı."
            }
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 8B — BATAKLIĞIN SAKLADIKLARI (GANİMET VE KARAR)
    // =================================================================
    y2_n02b_marsh_loot: {
      id: 'y2_n02b_marsh_loot',
      year: 2,
      season: 'Yaz Başı',
      weatherLabel: 'Alacakaranlık · Kara Sazlık',
      sceneId: 'marsh_causeway',
      weatherEffect: 'fog',
      speakerId: 'protagonist',
      sceneNpcs: [],
      title: 'Bataklığın Sakladıkları',
      objective: "Mezar Cadısı'nın üzerinden düşen eşyaları incele; bu kanıtları kime göstereceğine karar ver.",
      paragraphs: [
        "Mezar Cadısı birkaç kez kasılıp suyun kenarında hareketsiz kaldı. Bataklık yeniden sessizleşti.",
        "Varek kılıcını temizledi. Yaratığın sırtındaki çürümüş giysilerden birkaç eşya taş geçide dökülmüştü: Morvan ailesinin gümüş zambak armasını taşıyan bir broş, kenarı ateşten kararmış eski bir giysi kopçası ve eski bir mezar örtüsünden kopmuş dokuma bir kumaş parçası."
      ],
      conditionalParagraphs: [],
      hotspots: [],
      topics: [
        {
          id: 't_y2_s8b_items',
          isSceneAction: true,
          label: "Mezar Cadısı'nın topladığı eşyaları ayır",
          exchanges: [
            { action: "Varek yaratığın cesedini inceler. Çürümüş giysilerin arasından birkaç nesne çıkarır." },
            { thought: "Bu şeyler kendiliğinden burada birikmemiş. Yaratık, bulduğu her şeyi yanına toplamış." },
            { speaker: 'Varek', text: "Biriktirmeyi seviyorsun demek." },
            { action: "Varek gümüş broşu eline alır." },
            { speaker: 'Varek', text: "Morvan arması." },
            { thought: "Savaşın son kışında kaybolan bir kadının ailesine ait eşya. Burada ne işi var?" }
          ]
        },
        {
          id: 't_y2_s8b_brooch',
          isSceneAction: true,
          label: 'Gümüş zambak broşun arkasını incele',
          exchanges: [
            { action: "Varek broşun üzerindeki işlemeleri inceler." },
            { speaker: 'Varek', text: "Gümüş zambak. Aile nişanı." },
            { action: "Broşun arkasını çevirir. Metalin arka yüzünde küçük bir çizik ve işlenmiş harfler vardır." },
            { speaker: 'Varek', text: "K. M." },
            { thought: "Klara Morvan." },
            { speaker: 'Varek', text: "Bu eşya onun olmalı." },
            { action: "Broşu temizleyip torbasına koyar." },
            { thought: "Öğle Hayaleti'nin söylediği isimle burada bulduğum eşya aynı yere çıkıyor. Bu kadın gerçekten ölmüş. Ama ölümünün ardından eşyaları bataklığa kadar gelmiş." }
          ]
        },
        {
          id: 't_y2_s8b_clasp',
          isSceneAction: true,
          label: 'Yanmış giysi kopçasına bak',
          exchanges: [
            { action: "Varek, yaratığın üzerinden çıkan diğer metal parçayı eline alır." },
            { speaker: 'Varek', text: "Bu da eski bir kopça." },
            { action: "Kopçanın kenarındaki yanık izlerini inceler." },
            { thought: "Metal uzun süre ateşe maruz kalmış. Üzerindeki kurum, ambar yangınından kalmış olabilir." },
            { speaker: 'Varek', text: "Bu eşya da aynı geceden." },
            { action: "Varek kopçayı broşun yanına yerleştirir." },
            { thought: "Biri bu eşyaları bataklığa taşımış. Ya da bataklık onları yavaş yavaş toplamış." }
          ]
        },
        {
          id: 't_y2_s8b_wreath',
          isSceneAction: true,
          label: 'Söğüt dalındaki çelenkle eşyaları karşılaştır',
          exchanges: [
            { action: "Varek, söğüt dalındaki çelengi yeniden inceler." },
            { speaker: 'Varek', text: "Bir çelenk, bir broş, yanmış bir kopça." },
            { thought: "Biri ölülerini burada anmış. Ama diğer eşyalar Mezar Cadısı'nın eline geçmiş." },
            { speaker: 'Varek', text: "Klara'nın eşyaları bu kadar uzağa nasıl geldi?" },
            { action: "Varek çelengi yerinden çıkarmaz." },
            { speaker: 'Varek', text: "Bunu öğrenmeden gitmeyeceğim." }
          ]
        },
        {
          id: 't_y2_s8b_marsh',
          isSceneAction: true,
          label: 'Bataklığın düzenini son kez değerlendir',
          exchanges: [
            { action: "Varek Mezar Cadısı'nın cesedine son kez bakar." },
            { speaker: 'Varek', text: "Boğucular burada besleniyor. Mezar Cadısı da onların bulduklarını topluyor." },
            { thought: "Bataklık, köyün attığı her şeyi geri vermiyor. Bazı şeyleri yalnızca daha derine gömüyor." },
            { speaker: 'Varek', text: "Birileri burada cesetleri ve eşyaları saklamış. Bu yaratık da onlardan geriye kalanlarla beslenmiş." },
            { action: "Varek gümüş kılıcını kınına yerleştirir." },
            { speaker: 'Varek', text: "Şimdi bunları doğru kişiye göstermenin zamanı." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y2_s8_show_dariusz',
          label: "Broşu ve diğer eşyaları Kırık Testi'nde Dariusz'a göstermeye karar ver",
          nextNode: 'y2_n03_tavern',
          effects: {
            flags: { y2_loot_plan: 'show_dariusz' },
            decision: "Mezar Cadısı'ndan çıkan Morvan broşunu doğrudan Dariusz'a göstermeye karar verdi."
          }
        },
        {
          id: 'c_y2_s8_show_zbyszek',
          label: "Broşu sakla, yalnızca yanmış kopçayı Zbyszek'e göstermek üzere meyhaneye dön",
          nextNode: 'y2_n03_tavern',
          effects: {
            flags: { y2_loot_plan: 'show_zbyszek' },
            decision: "Gümüş broşu gizli tutup önce Zbyszek'i yoklamayı seçti."
          }
        },
        {
          id: 'c_y2_s8_keep_secret',
          label: "Bütün eşyaları yanında tut, kimseye göstermeden Kırık Testi'ne dön",
          nextNode: 'y2_n03_tavern',
          effects: {
            flags: { y2_loot_plan: 'keep_secret' },
            decision: "Tüm kanıtları yalnızca kendi kontrolünde tutmaya karar verdi."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 9 — ESKİ BİR SUBAYIN DÖNÜŞÜ
    // =================================================================
    y2_n03_tavern: {
      id: 'y2_n03_tavern',
      year: 2,
      season: 'Yaz Başı',
      weatherLabel: 'Yanan Ocak · Yağmurlu Akşam',
      sceneId: 'broken_jug_tavern',
      weatherEffect: 'candle',
      speakerId: 'npc_dariusz',
      discoverNpcs: ['npc_dariusz'],
      sceneNpcs: [
        { npcId: 'npc_hlavac', label: 'Çavuş Hlavac', x: 16, y: 87, scale: 0.36, flip: false },
        { npcId: 'npc_zbyszek', label: 'Zbyszek Kamień', x: 30, y: 85, scale: 0.37, flip: false },
        { npcId: 'npc_stach', label: 'Stach', x: 44, y: 82, scale: 0.35, flip: true },
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 58, y: 86, scale: 0.38, flip: false },
        { npcId: 'npc_lenka', label: 'Lenka', x: 72, y: 88, scale: 0.39, flip: true }
      ],
      title: 'Eski Bir Subayın Dönüşü',
      objective: "Vranica'ya dönen Dariusz Morvan ile tanış; Zbyszek, Lenka ve Hlavac'la konuşup sonraki adımı seç.",
      merchant: {
        npcId: 'npc_lenka',
        name: 'Kırık Testi · İkmal Tezgâhı',
        greeting: "Alacağını al, kronunu bırak. Bu akşam içerisi yeterince gergin.",
        items: [
          { itemId: 'dwarven_spirit', price: 18, stock: 3 },
          { itemId: 'alcohest', price: 28, stock: 2 },
          { itemId: 'celandine', price: 12, stock: 3 },
          { itemId: 'arenaria', price: 14, stock: 2 },
          { itemId: 'crow_eye', price: 15, stock: 2 },
          { itemId: 'wolfsbane', price: 24, stock: 2 },
          { itemId: 'potion_swallow', price: 32, stock: 1 },
          { itemId: 'potion_thunderbolt', price: 38, stock: 1 },
          { itemId: 'oil_relict', price: 52, stock: 1 }
        ]
      },
      paragraphs: [
        "Kırık Testi'nin kapısı açıldığında içerideki konuşmalar bir anlığına kesildi. Varek, yağmurdan ıslanmış pelerinini çıkarıp duvara astı. Ocağın ateşi hâlâ güçlüydü. Ardıç demetlerinden yayılan keskin koku, meyhanenin eski tahta ve bira kokusuna karışıyordu.",
        "Köşedeki masada Zbyszek Kamień oturuyordu. Deri çantası yine yanındaydı. Lenka, tezgâhın arkasında bardakları topluyordu. Arka kapının eşiğinde kırmızı çamura bulanmış kadın takunyaları duruyordu.",
        "Varek'in gelişinden kısa süre sonra kapı yeniden açıldı. İçeri giren genç adam, diğer müşterilerden farklı olarak üzerinde Temerya mavisi bir subay ceketi taşıyordu. Solgun yüzüne rağmen duruşu düzgündü; açık renk saçları taranmış, ceketin göğsüne gümüş zambak biçimli bir broş iliştirilmişti.",
        {
          speaker: 'Dariusz',
          text: "Varek? Dariusz Morvan. Konağın ailesindenim. Sizi arıyordum."
        }
      ],
      conditionalParagraphs: [],
      hotspots: [
        {
          id: 'hs_y2_s9_bag',
          label: 'Taburedeki Deri Çanta ve Cerrahi Aletler',
          x: 22,
          y: 76,
          observation: "Çantanın yanına yaklaştın. Eski aletlerin çoğu aynı yerindeydi; birkaç metal uç parlatılmış, deri kayışlardan biri değiştirilmişti ve çantanın ağzında küçük bir kan lekesi duruyordu. 'Hâlâ kullanıyorsun' dediğinde Zbyszek çantasını kapatıp 'İnsanlar hâlâ yaralanıyor. Savaşın bittiğine kim karar verdi?' diye karşılık verdi.",
          effects: { flags: { y2_checked_bag: true } }
        },
        {
          id: 'hs_y2_s9_notice',
          label: 'Kirişteki Sararmış Kâğıt İlan',
          x: 44,
          y: 23,
          observation: "İlanın üzerindeki yazılar iyice solmuştu. Dikkatlice baktığında eski kayıp duyurularının ve köydeki bazı malzeme sevkiyatlarının aynı kâğıt üzerinde toplandığını ve bir ismin öne çıktığını fark ettin: Morvan. Dariusz arkandan yaklaşıp 'Bu kayıtların bir kısmı aile arşivinde de bulunmalıydı; bazıları kaybolmuş, bazılarının da özellikle kaldırıldığını düşünüyorum' dedi.",
          clueId: 'clue_missing_records',
          effects: { flags: { y2_checked_notice: true } }
        },
        {
          id: 'hs_y2_s9_clogs',
          label: 'Arka Kapı Eşiğindeki Kırmızı Çamurlu Takunyalar',
          x: 91,
          y: 90,
          observation: "Takunyaları yeniden inceledin; ahşap tabanların kenarlarında kurumuş kırmızı kil ve yer yer yeni çamur vardı. Lenka bakışını fark edince 'Benimkiler, kırılmadılarsa yerinde kalsınlar' dedi. 'Sadece meyhanede mi çalışıyorsun?' diye sorduğunda kısa bir an duraksayıp yalnızca 'Şimdi evet' yanıtını verdi.",
          effects: { flags: { y2_checked_clogs: true } }
        }
      ],
      topics: [
        {
          id: 't_y2_s9_dariusz_intro',
          npcId: 'npc_dariusz',
          label: 'Dariusz Morvan ile tanışma',
          exchanges: [
            { action: "Dariusz, Varek'in karşısındaki sandalyeyi gösterir. Varek oturmayınca kendisi oturur." },
            { speaker: 'Dariusz', text: "Teyzem Halszka'dan bahsetmiştir." },
            { speaker: 'Varek', text: "Bahsetti." },
            { speaker: 'Dariusz', text: "Kontratı o mu verdi?" },
            { speaker: 'Varek', text: "Çavuş Hlavac." },
            { speaker: 'Dariusz', text: "Elbette. Çavuş her zaman aile adına konuşmayı sever." },
            { speaker: 'Varek', text: "Sizin burada ne işiniz var?" },
            { speaker: 'Dariusz', text: "Resmî olarak aile mülkünün ve hesaplarının durumunu incelemek için döndüm. Bir süredir konaktan uzak yaşıyorum." },
            { speaker: 'Varek', text: "Gayriresmî?" },
            { speaker: 'Dariusz', text: "Klara'yı bulmak için." },
            { speaker: 'Varek', text: "Kız kardeşiniz mi?" },
            { speaker: 'Dariusz', text: "Halam." },
            { action: "Dariusz, masanın üzerindeki testiyi kendine doğru çeker ama içmez." },
            { speaker: 'Dariusz', text: "Bana savaş sırasında kaybolduğu söylendi. Uzun süre bunu sorgulamadım. Sonra bazı kayıtların eksik olduğunu fark ettim." },
            { speaker: 'Varek', text: "Ne eksik?" },
            { speaker: 'Dariusz', text: "Ölüm kaydı yok. Ceset yok. Tanıkların ifadeleri birbirini tutmuyor. Aile arşivinde, onun kaybolduğu döneme ait bazı belgeler de bulunmuyor." },
            { speaker: 'Varek', text: "Savaşa dair kayıtlar sık sık kaybolur." },
            { speaker: 'Dariusz', text: "Doğru. Ama aynı sayfadan yalnızca bir kişinin kaydı eksikse insan merak ediyor." },
            { speaker: 'Varek', text: "Halszka'ya sordunuz mu?" },
            { speaker: 'Dariusz', text: "Yıllarca sordum. Aldığım cevap hep aynıydı: savaşta kaybolduğu." },
            { action: "Dariusz gözlerini Varek'e çevirir." },
            { speaker: 'Dariusz', text: "Sizce bir insan, kardeşinin öldüğünü biliyorsa neden yıllarca kaybolduğunu söyler?" },
            { speaker: 'Varek', text: "Bazen ölümünü kabul edemez. Bazen de ölümünü başkalarına anlatamaz." }
          ],
          effects: {
            clueId: 'clue_missing_records',
            addNpcNote: { npc_dariusz: "Aile arşivinde yalnızca Klara'nın kaybolduğu döneme ait kayıtların eksik olduğunu fark etmiş; gerçeği bulmak için dönmüş." }
          }
        },
        {
          id: 't_y2_s9_brooch_reveal',
          npcId: 'npc_dariusz',
          label: 'Morvan broşunu Dariusz ile paylaş',
          requires: { flags: { y2_loot_plan: 'show_dariusz' } },
          isConfront: true,
          exchanges: [
            { action: "Varek, çantasına doğru bakar. Dariusz'un göğsündeki gümüş zambak aynı aile armasını taşımaktadır." },
            { speaker: 'Varek', text: "Aile armanız." },
            { speaker: 'Dariusz', text: "Gümüş zambak. Morvanların eski nişanı." },
            { speaker: 'Varek', text: "Klara'nın da böyle bir broşu var mıydı?" },
            { speaker: 'Dariusz', text: "Vardı. Küçük, gümüş bir zambak. Uzun zamandır görmedim. Çocukken bazı aile toplantılarında takardı." },
            { speaker: 'Varek', text: "Bataklıkta bir broş buldum. Gümüş zambak. Arkasında K. M. harfleri var." },
            { action: "Dariusz'un yüzü değişir. Varek broşu çıkarıp masanın üzerine bırakır." },
            { speaker: 'Dariusz', text: "Bu onun. Eminim. Bunu nerede buldunuz?" },
            { speaker: 'Varek', text: "Bir Mezar Cadısı'nın üzerinde. Bataklıkta ölülerin eşyalarını toplayan bir leşçi. Artık toplamıyor." },
            { action: "Dariusz broşu eline alır. Uzun süre incelemeden konuşmaz." },
            { speaker: 'Dariusz', text: "Halamın eşyaları bataklığa nasıl gitti? Bu eşya oraya kendiliğinden gitmedi." },
            { speaker: 'Varek', text: "Ben de öyle düşünüyorum." },
            { speaker: 'Dariusz', text: "O hâlde birlikte çalışmamız gerekiyor." }
          ],
          effects: {
            attitude: { npc_dariusz: 10 },
            flags: { y2_dariusz_saw_brooch: true }
          }
        },
        {
          id: 't_y2_s9_brooch_withheld',
          npcId: 'npc_dariusz',
          label: "Morvan aile armasını ve Klara'nın eşyalarını sor (broşu sakla)",
          hideIf: { flags: { y2_loot_plan: 'show_dariusz' } },
          exchanges: [
            { action: "Varek çantasındaki broşa dokunmadan Dariusz'un yakasındaki gümüş zambağı süzer." },
            { speaker: 'Varek', text: "Aile armanız. Klara'nın da böyle bir broşu var mıydı?" },
            { speaker: 'Dariusz', text: "Vardı. Küçük, gümüş bir zambak; arka yüzünde harfleri işliydi. Çocukken bazı aile toplantılarında takardı. Neden sordunuz?" },
            { speaker: 'Varek', text: "Savaşta kaybolanların izi genelde eşyalarından çıkar. Şimdilik yalnızca soruyorum." },
            { action: "Dariusz Varek'i dikkatle süzer; bir şeylerin gizlendiğini hisseder ama üstelemez." },
            { speaker: 'Dariusz', text: "Elinize ona ait bir şey geçerse bunu benden saklamamanızı umarım, Witcher." }
          ],
          effects: {
            attitude: { npc_dariusz: -4 }
          }
        },
        {
          id: 't_y2_s9_zbyszek_war',
          npcId: 'npc_zbyszek',
          label: "Zbyszek'in savaş dönemi çalışmaları",
          exchanges: [
            { action: "Varek, Zbyszek'in yanına gider. Yaşlı cerrah gözlerini kısarak ona bakar." },
            { speaker: 'Varek', text: "Ambar yangını hakkında konuşmamız gerekiyor." },
            { speaker: 'Zbyszek', text: "Yine mi?" },
            { speaker: 'Varek', text: "Bu kez Klara'nın eşyaları da var." },
            { speaker: 'Zbyszek', text: "O kızın adı yıllardır burada konuşulmaz." },
            { speaker: 'Varek', text: "Biri konuşmaya başlamalı." },
            { speaker: 'Zbyszek', text: "Ben konuştukça daha az hatırlıyorum. İnsan bazen unutmanın bir tür tedavi olduğunu sanıyor." },
            { speaker: 'Varek', text: "Yangın gecesi burada mıydın?" },
            { speaker: 'Zbyszek', text: "Evet." },
            { speaker: 'Varek', text: "Yaralılarla ilgilendin mi?" },
            { speaker: 'Zbyszek', text: "Başka ne yapacaktım? Meyhanede içki mi dağıtacaktım?" },
            { speaker: 'Varek', text: "Kimleri tedavi ettin?" },
            { speaker: 'Zbyszek', text: "İnsanları." },
            { speaker: 'Varek', text: "Halszka Morvan'ı da mı?" },
            { action: "Zbyszek'in eli çantasının üzerinde durur." },
            { speaker: 'Zbyszek', text: "Neden onun adını soruyorsun?" },
            { speaker: 'Varek', text: "Çünkü o gece burada bulunan insanlar onu anlatmak istemiyor." },
            { speaker: 'Zbyszek', text: "Bir soylunun yaralarını sarmak, insanın başına pek çok iş açar. Özellikle de savaşın ortasında." },
            { speaker: 'Varek', text: "Yaraları neye benziyordu?" },
            { speaker: 'Zbyszek', text: "Bunu şimdi konuşmak istemiyorum." },
            { speaker: 'Varek', text: "İnsan yaraları mıydı?" },
            { action: "Zbyszek başını kaldırır. Bakışları sertleşir." },
            { speaker: 'Zbyszek', text: "Varek, bir adamın mesleği ne olursa olsun bazı şeyleri görmemesi gerekir." },
            { speaker: 'Varek', text: "Senin mesleğin insanları tedavi etmekti." },
            { speaker: 'Zbyszek', text: "O yüzden gördüğüm şeyleri unutmam daha zor." },
            { thought: "Cevap vermedi. Ama soruyu doğru yere koyduğumu anladı." }
          ],
          effects: {
            flags: { y2_pressed_zbyszek: true },
            addNpcNote: { npc_zbyszek: "Ambar gecesi Halszka Morvan'ı tedavi edip etmediği sorulunca sustu; 'bazı şeyleri görmemek gerekir' dedi." }
          }
        },
        {
          id: 't_y2_s9_zbyszek_axii',
          npcId: 'npc_zbyszek',
          label: '[Axii] Zbyszek, o gece Leydi Halszka’nın neresini sardın?',
          isAxii: true,
          requires: { askedTopic: 't_y2_s9_zbyszek_war' },
          exchanges: [
            { action: "Varek masanın üzerinden sessizce işareti çizer. Zbyszek'in elindeki testi masada sabitlenir." },
            { speaker: 'Varek', text: "Ambar gecesi onun neresinde yara vardı?" },
            { speaker: 'Zbyszek', text: "Omuzları... avuç içleri... tırnak dipleri açılmıştı... saçları sabaha kadar ağardı..." },
            { action: "Zbyszek irkilerek sandalyesini geri iter, testiyi sertçe bırakıp öfkeyle nefes verir." },
            { speaker: 'Zbyszek', text: "Aklıma girmeye hakkın yok, Witcher. Bir daha dene de o kapıdan içeri adım atma." }
          ],
          effects: {
            reputation: { villagers: -6 },
            attitude: { npc_zbyszek: -18 },
            flags: { y2_zbyszek_axii: true },
            addNpcNote: { npc_zbyszek: "Axii altında ambar gecesinde Halszka'nın avuçlarının parçalandığını ve saçlarının sabaha kadar ağardığını ağzından kaçırdı." }
          }
        },
        {
          id: 't_y2_s9_lenka_old',
          npcId: 'npc_lenka',
          label: "Lenka'nın eski işleri",
          exchanges: [
            { action: "Varek, tezgâhın arkasındaki Lenka'ya yaklaşır." },
            { speaker: 'Varek', text: "Klara'yı tanıyor muydun?" },
            { speaker: 'Lenka', text: "Tanırdım." },
            { speaker: 'Varek', text: "Nereden?" },
            { speaker: 'Lenka', text: "Bu köyde insanın tanımadığı kimse kalmıyor." },
            { speaker: 'Varek', text: "Sizin aranızda daha fazlası varmış gibi görünüyor." },
            { speaker: 'Lenka', text: "Görünüş her zaman doğru değildir." },
            { speaker: 'Varek', text: "Savaşın son kışında ona yardım ettin mi?" },
            { action: "Lenka, elindeki bardağı bırakır." },
            { speaker: 'Lenka', text: "Bazı haberlerini taşıdım. Kimin nereden geçeceği, ne zaman çıkacağı, kime ulaşılacağı gibi şeyler. İnsanların açlıktan ölmemesi için." },
            { speaker: 'Varek', text: "Ambarı açmak isteyen o muydu?" },
            { speaker: 'Lenka', text: "Evet." },
            { speaker: 'Varek', text: "Halszka bunu biliyor muydu?" },
            { speaker: 'Lenka', text: "Bu soruyu herkes soruyor. Henüz cevap veren yok." },
            { speaker: 'Varek', text: "O gece sen neredeydin?" },
            { action: "Lenka'nın bakışları arka kapıdaki takunyalara kayar." },
            { speaker: 'Lenka', text: "Buradaydım. Bütün gece değil." },
            { speaker: 'Varek', text: "Nereye gittin?" },
            { speaker: 'Lenka', text: "Bunun size ne faydası olacak? Önce kimin doğru söylediğini bulmanız gerek." }
          ],
          effects: {
            addNpcNote: { npc_lenka: "Savaşın son kışında Klara'nın kaçış haberlerini taşıdığını kabul etti." }
          }
        },
        {
          id: 't_y2_s9_hlavac_dariusz',
          npcId: 'npc_hlavac',
          label: "Hlavac ve Dariusz'un aile meselesi",
          exchanges: [
            { action: "Hlavac içeri girer. Dariusz'u gördüğünde adımları yavaşlar." },
            { speaker: 'Hlavac', text: "Efendim. Dönüşünüzü duymuştum." },
            { speaker: 'Dariusz', text: "Ben de sizin hâlâ burada olduğunuzu duydum, çavuş." },
            { speaker: 'Hlavac', text: "Birinin köyü koruması gerekiyor." },
            { speaker: 'Dariusz', text: "Ailem adına da mı? Benden önce kimlerin koruduğunu araştırıyorum zaten." },
            { action: "Hlavac'ın yüzü gerilir." },
            { speaker: 'Hlavac', text: "Eski meseleleri açmanın zamanı değil." },
            { speaker: 'Dariusz', text: "Bu köyde herkes aynı şeyi söylüyor. Eski meseleleri açmayalım. Savaş bitti. İnsanlar unutmalı." },
            { speaker: 'Varek', text: "Unutan birini gördünüz mü?" },
            { speaker: 'Hlavac', text: "Bu konuşmaya sizin karışmanız gerekmiyor, Witcher." },
            { speaker: 'Dariusz', text: "Karışmasına gerek yok. Kontratı alan kişi zaten gerçeği araştırıyor." },
            { speaker: 'Hlavac', text: "Gerçek dediğiniz şey, bazen köyün ayakta kalması için saklanır." },
            { speaker: 'Dariusz', text: "Öyleyse saklanan şeyin ne olduğunu öğrenmek istiyorum." },
            { speaker: 'Hlavac', text: "Konağa dönün, efendim. Leydi Halszka sizinle konuşmak isteyecektir." },
            { speaker: 'Dariusz', text: "Ben de onunla konuşacağım." },
            { action: "Hlavac bir an Dariusz'a bakar, ardından Varek'e döner." },
            { speaker: 'Hlavac', text: "Dikkatli olun. Bu ailenin meseleleri, bir Witcher'ın kılıcından daha keskindir." },
            { speaker: 'Varek', text: "Kılıçlarımla ilgilenirim. İnsanların söyledikleriyle değil." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y2_s9_join_dariusz',
          label: "Dariusz'un soruşturmasına katıl ve onunla birlikte Kuzgun Kulübesi'ne git",
          nextNode: 'y2_n04_crowhut',
          effects: {
            attitude: { npc_dariusz: 8 },
            flags: { y2_tavern_ally: 'dariusz' },
            decision: "Dariusz Morvan ile birlikte Kuzgun Kulübesi'ne gitti."
          }
        },
        {
          id: 'c_y2_s9_zbyszek_first',
          label: "Önce Zbyszek'in anlattıklarını not et, ardından Kuzgun Kulübesi'ne geç",
          nextNode: 'y2_n04_crowhut',
          effects: {
            attitude: { npc_zbyszek: 6, npc_dariusz: -2 },
            flags: { y2_tavern_ally: 'zbyszek' },
            decision: "Zbyszek'in savaş gecesi ipuçlarını merkeze alarak Kuzgun Kulübesi'ne yöneldi."
          }
        },
        {
          id: 'c_y2_s9_lenka_messages',
          label: "Lenka'nın taşıdığı haberlerin izini kafana yazıp Kuzgun Kulübesi'ne git",
          nextNode: 'y2_n04_crowhut',
          effects: {
            attitude: { npc_lenka: 4 },
            flags: { y2_tavern_ally: 'lenka' },
            decision: "Klara'nın kaçış haberlerinin izini sürerek Kuzgun Kulübesi'ne yürüdü."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 10 — BEŞ KEMİK, BİR YEMİN
    // =================================================================
    y2_n04_crowhut: {
      id: 'y2_n04_crowhut',
      year: 2,
      season: 'Yaz Başı',
      weatherLabel: 'Sisli Orman · Yaz Öğlesi',
      sceneId: 'crow_hut',
      weatherEffect: 'fog',
      speakerId: 'npc_dariusz',
      sceneNpcs: [
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 26, y: 90, scale: 0.39, flip: false },
        { npcId: 'npc_wrona', label: 'Nine Wrona', x: 47, y: 91, scale: 0.40, flip: false, requires: { flags: { y1_nine_fate: 'hidden' } } },
        { npcId: 'npc_witek', label: 'Muhafız Witek', x: 78, y: 88, scale: 0.37, flip: true }
      ],
      title: 'Beş Kemik, Bir Yemin',
      objective: "Kuzgun Kulübesi'ndeki beş kemiği, tahta atı ve Kül Yemini'nin sırrını çöz; Witek'in getirdiği haberi dinle.",
      paragraphs: [
        "Kuzgun Kulübesi'nin çevresinde sis yeniden yoğunlaşmıştı. Yaz güneşi ağaçların arasından geçiyor, sundurmanın tahtalarına soluk ışık düşürüyordu. Kapının önündeki üç kuzgun, Varek ile Dariusz yaklaştığında başlarını aynı anda çevirdi.",
        "Dariusz'un bakışları sundurmanın ötesindeki yanmış ambar iskeletine takıldı: 'Çocukken buraya gelirdim. O bina hâlâ ayaktaydı. İnsan bazı şeyleri hatırlamak için yıllarca bekliyor, sonra hatırladığı şeyin yerinde olmadığını görüyor.'",
        "Varek kapıyı açtı. Tavandan sarkan otlar, duvar rafındaki kavanozlar, taş raftaki kızıl ipe dizilmiş beş beyaz kemik ve kavanozların arasındaki küçük oyma tahta at yerli yerindeydi.",
        {
          speaker: 'Dariusz',
          text: "Bunu nereden buldun? Ben çocukken bununla oynardım."
        }
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y1_nine_fate: 'hidden' } },
          text: "Ocağın yanındaki gölgeden Nine Wrona'nın tanıdık, kısık sesi yükseldi: 'İnsanların unuttuğunu sandığı şeyler, bazen en pahalı yerlerde saklanır.'"
        },
        {
          cond: { flags: { y1_nine_fate: 'handed_over' } },
          text: "Ocak soğuktu. Ebedi Ateş muhafızlarının geçen güz alıp götürdüğü Nine Wrona'dan geriye yalnızca toz tutmuş kavanozlar, taş raftaki beş kemik ve duvar rafında göz hizasında duran o küçük oyma tahta at kalmıştı."
        }
      ],
      hotspots: [
        {
          id: 'hs_y2_s10_bones',
          label: 'Kızıl İpe Dizilmiş Beş Küçük Beyaz Kemik',
          x: 11,
          y: 74,
          observation: "Taş rafın önüne yaklaştın. Kemikler birbirine benziyordu ama hepsi aynı hayvandan alınmış değildi; üzerlerindeki küçük işaretler farklıydı ve ipin düğümünde kurumuş kırmızı bir leke vardı. Eski bir ritüel düzenine ait oldukları belliydi.",
          clueId: 'clue_five_bones'
        },
        {
          id: 'hs_y2_s10_horse',
          label: 'Kavanozların Arasındaki Oyma Tahta At',
          x: 51,
          y: 38,
          observation: "Tahta atı eline aldın. Ahşap yüzeyi yıllar içinde parlamıştı; bir ayağı diğerlerinden kısa oyulmuş, sırtında ince bir çizgi bırakılmıştı. Dariusz oyuncağı görünce başını eğdi: 'Klara'nın odasında da böyle bir at vardı. Sırtındaki çizik aynı. Bunu bana o vermişti, çocukken. Sonra kaybolduğunu sanmıştım.'",
          clueId: 'clue_wooden_horse',
          effects: { flags: { y2_dariusz_saw_horse: true } }
        },
        {
          id: 'hs_y2_s10_crows',
          label: 'Sundurmadaki Üç Kuzgun ve Uzaktaki Yanık Ambar',
          x: 81,
          y: 56,
          observation: "Sundurmanın önüne çıktın. Üç kuzgun korkuluğun üzerinde yan yana duruyordu; birinin gagasında küçük bir dal parçası vardı. Sisin ötesindeki yanık ambarın kömürleşmiş kirişlerinden biri artık yere düşmüştü. Dariusz dışarı bakıp 'Oraya neden hâlâ kimse dokunmuyor?' diye mırıldandı.",
          effects: { flags: { y2_inspected_barn_view: true } }
        }
      ],
      topics: [
        {
          id: 't_y2_s10_horse_owner',
          npcId: 'npc_wrona',
          label: 'Tahta atın sahibi ve emanet',
          requires: { flags: { y1_nine_fate: 'hidden' } },
          exchanges: [
            { action: "Dariusz oyuncağı elinde tutar. Nine ona bakar." },
            { speaker: 'Dariusz', text: "Bunu Klara bana vermişti. Neden sende?" },
            { speaker: 'Nine', text: "Bana emanet etti. Savaşın son kışından önce." },
            { speaker: 'Dariusz', text: "O zaman neden bana geri göndermedi?" },
            { speaker: 'Nine', text: "Çünkü her şeyin geri döneceği bir yer yoktur." },
            { speaker: 'Varek', text: "Klara sana başka bir şey de emanet etti mi?" },
            { speaker: 'Nine', text: "Evet. Bir söz. Bir gün bu eşyayı soran olursa, önce neyi aradığını anlamam gerektiğini söyledi." },
            { speaker: 'Varek', text: "Klara sana neden bu oyuncağı bıraktı?" },
            { speaker: 'Nine', text: "Bir gün birinin bunu arayacağını söyledi. Belki Kül Yemini'ni soracak birini bekliyordu, belki de yalnızca unutulmak istemiyordu." },
            { speaker: 'Dariusz', text: "Ben onu unutmadım." },
            { speaker: 'Nine', text: "Unutmadın. Ama hatırlamakla bilmek aynı şey değil, genç adam." }
          ]
        },
        {
          id: 't_y2_s10_ash_oath',
          npcId: 'npc_wrona',
          label: 'Kül Yemini',
          requires: { flags: { y1_nine_fate: 'hidden' } },
          isConfront: true,
          exchanges: [
            { action: "Varek beş kemiğin bulunduğu rafa döner." },
            { speaker: 'Varek', text: "Bana Kül Yemini'nden bahset." },
            { action: "Nine'nin yüzündeki alaycı ifade kaybolur." },
            { speaker: 'Nine', text: "Kim söyledi sana bu adı?" },
            { speaker: 'Varek', text: "Klara'nın ölümünü araştırıyorum. Bataklıkta kireç, yanık ambarın çevresinde gri kıllar buldum. Konağın bodrumuna da kimseyi yaklaştırmıyorlar." },
            { speaker: 'Nine', text: "Birbirine bağladığın şeyler var. Fakat hepsinin aynı yere çıktığından emin misin?" },
            { speaker: 'Varek', text: "Sen biliyorsun." },
            { speaker: 'Nine', text: "Bildiğim şeyler bana huzur vermiyor." },
            { speaker: 'Dariusz', text: "Teyzemin başına ne geldi?" },
            { speaker: 'Nine', text: "Bir insanın toprağını korumak istemesi, bazen toprağın onu yutmasına neden olur." },
            { speaker: 'Varek', text: "Kül Yemini nasıl yapılır?" },
            { speaker: 'Nine', text: "Eski bir yemindir. Bir hanenin kanı, ocağının külü ve korunması istenen eşik bir araya getirilir. Yemin kabul edildiğinde kişi artık yalnızca kendisi için yaşamaz; haneyi, toprağı ve sınırını koruması gerekir." },
            { speaker: 'Dariusz', text: "Bunun bedeli ne?" },
            { speaker: 'Nine', text: "İnsan bedelini ne zaman ödeyeceğini bilmez. Ama öder. Bedenine yazılır. Bazı insanlar yara alır, bazıları ömrünü kaybeder, bazıları da kendisinden geriye kalan şeyleri." },
            { speaker: 'Varek', text: "Kontrol edebilir mi?" },
            { speaker: 'Nine', text: "İnsanlar kontrol edebileceklerini sandıkları şeylere yemin ederler. Klara bir şeylerin yanlış olduğunu biliyordu ama yeminin nasıl sonuçlanacağını bilmiyordu." },
            { thought: "Yemin. Kan. Kül. Eşik. Bunlar bir araya geldiyse, Vranica'da birileri toprağı korumak için kendinden fazlasını vermiş." }
          ],
          effects: {
            clueId: 'clue_ash_oath',
            flags: { y2_knows_ash_oath: true }
          }
        },
        {
          id: 't_y2_s10_wrona_warning',
          npcId: 'npc_wrona',
          label: "Nine'nin zincirler ve eşik hakkındaki uyarısı",
          requires: { flags: { y1_nine_fate: 'hidden' }, askedTopic: 't_y2_s10_ash_oath' },
          exchanges: [
            { action: "Nine, Varek'e doğru eğilir." },
            { speaker: 'Nine', text: "Bir şey söyleyeceğim. İyi dinle. Yemin, onu eden kişinin iradesinden daha güçlü olabilir. Ama her zaman değil. Bazen insan, onu taşıyan şeyden daha güçlüdür. Bazen de yalnızca yorulur." },
            { speaker: 'Varek', text: "Sen bunu gördün mü? Kimde?" },
            { action: "Nine ocağa döner. Bir süre ateşi izler." },
            { speaker: 'Nine', text: "Birinin kendini zincirlemesi, her zaman başkasını hapsetmek istediği anlamına gelmez." },
            { speaker: 'Varek', text: "Bunu nereden biliyorsun?" },
            { speaker: 'Nine', text: "Çünkü bazı geceler insanın kendisini dışarıda tutması gerekir." },
            { thought: "Zincirler. Bir hanenin eşiği. Kendini korumak için kendini kilitleyen biri." }
          ],
          effects: {
            flags: { y2_heard_chain_warning: true },
            addNpcNote: { npc_wrona: "'Birinin kendini zincirlemesi her zaman başkasını hapsetmek istediği anlamına gelmez; bazı geceler insan kendini dışarıda tutmalıdır' dedi." }
          }
        },
        {
          id: 't_y2_s10_horse_note',
          npcId: 'npc_dariusz',
          label: 'Tahta atın sırtındaki çizgiyi ve gizli notu aç',
          requires: { flags: { y1_nine_fate: 'handed_over' } },
          isConfront: true,
          exchanges: [
            { action: "Varek tahta atı yeniden inceler. Sırtındaki çizginin aslında ince bir ek yeri olduğunu fark eder." },
            { speaker: 'Dariusz', text: "Bu çizgi eskiden de vardı." },
            { speaker: 'Varek', text: "Ama doğal bir çatlak değil." },
            { action: "Varek bıçağının ucuyla küçük ahşap kapağı dikkatlice kaldırır. Oyuncağın içinden mürekkebi kısmen dağılmış ince bir kâğıt çıkar." },
            { action: "Not: 'Kan. Kül. Eşik. Bir haneyi korumak için kanından biri yemin eder. Ocağın külü, toprağın kabulünü sağlar. Eşik, korunacak sınırı belirler. Bedel yemini edenden alınır. Kişi, verdiği sözü bozamaz. Söz bozulursa bedel yeniden alınır. Bir evin güvenliği, onu koruyan kişinin mahvolması pahasına sağlanıyorsa o ev zaten çoktan yanmıştır.'" },
            { action: "Dariusz notu okur. Son cümlede durur." },
            { speaker: 'Dariusz', text: "Bunu Klara yazmış olabilir mi?" },
            { speaker: 'Varek', text: "El yazısını tanıyor musun?" },
            { speaker: 'Dariusz', text: "Evet. Bu onun yazısı." },
            { thought: "Bu artık bir halk masalı değil. Klara, yeminin ne olduğunu biliyordu. Ve birilerinin onu yapmasını istemiyordu." }
          ],
          effects: {
            addItems: { klara_note: 1 },
            clueId: 'clue_ash_oath',
            flags: { y2_knows_ash_oath: true, y2_found_klara_note: true }
          }
        },
        {
          id: 't_y2_s10_witek',
          npcId: 'npc_witek',
          label: "Witek'in gelişi ve konağın daveti",
          exchanges: [
            { action: "Kapının dışında ayak sesleri duyulur. Witek içeri girer; üzerindeki muhafız kıyafetleri yolculuktan kirlenmiştir." },
            { speaker: 'Witek', text: "Efendim. Sizi arıyordum. Leydi Morvan, konağa dönmenizi istiyor." },
            { speaker: 'Dariusz', text: "Teyzem beni çağırdıysa kendisi gelebilir." },
            { speaker: 'Witek', text: "Konakta sizi bekliyor." },
            { speaker: 'Dariusz', text: "Her zaman bekler." },
            { action: "Witek'in bakışları masadaki tahta ata kayar." },
            { speaker: 'Witek', text: "O eşyayı nereden buldunuz? Leydi onu arıyordu." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Witek', text: "Bilmiyorum. Bana yalnızca bulmamı söyledi. Benim işim bilmek değil, emri yerine getirmek." },
            { speaker: 'Dariusz', text: "O hâlde bir emri daha yerine getir. Teyzeme bu akşam geleceğimi söyle." },
            { speaker: 'Witek', text: "Sizi beklediğini söyledim zaten." },
            { action: "Witek kapıya yönelir. Çıkmadan önce Varek'e döner." },
            { speaker: 'Witek', text: "Witcher. Bir tavsiye. Bu ailede bazı eşyalar, onları taşıyanlardan daha değerlidir. Onları yanınızda götürmeyin." },
            { speaker: 'Varek', text: "Ben de bazı insanların eşyalarından daha değerli olduğunu düşünüyorum." },
            { action: "Witek cevap vermeden çıkar." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y2_s10_with_dariusz',
          label: "Dariusz'la birlikte Morvan Konağı'na çık",
          nextNode: 'y2_n05_manor',
          effects: {
            attitude: { npc_dariusz: 6 },
            flags: { y2_entered_manor_together: true },
            decision: "Dariusz'la omuz omuza Morvan Konağı'na çıktı."
          }
        },
        {
          id: 'c_y2_s10_study_oath',
          label: "Kül Yemini'nin sınırlarını iyice tartıp ardından Morvan Konağı'na git",
          nextNode: 'y2_n05_manor',
          effects: {
            attitude: { npc_wrona: 6 },
            flags: { y2_studied_oath: true },
            decision: "Kül Yemini'nin koşullarını ayrıntıyla tartıp konağa çıktı."
          }
        },
        {
          id: 'c_y2_s10_trail_witek',
          label: "Witek'in peşinden gidip Dariusz'u önden konağa gönder",
          nextNode: 'y2_n05_manor',
          effects: {
            attitude: { npc_dariusz: -5 },
            flags: { y2_trailed_witek: true },
            decision: "Witek'in izini sürmek için Dariusz'u konağa yalnız gönderdi."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 11 — ÖRTÜNÜN ARDINDAKİ KADIN (YIL II KARARI: KLARA'NIN RUHU)
    // =================================================================
    y2_n05_manor: {
      id: 'y2_n05_manor',
      year: 2,
      season: 'Yaz Başı',
      weatherLabel: 'Tahtalı Pencereler · Mum Işığı',
      sceneId: 'morvan_manor',
      weatherEffect: 'candle',
      speakerId: 'npc_halszka',
      sceneNpcs: [
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 21, y: 90, scale: 0.39, flip: false },
        { npcId: 'npc_halszka', label: 'Leydi Halszka', x: 43, y: 89, scale: 0.40, flip: false },
        { npcId: 'npc_witek', label: 'Muhafız Witek', x: 74, y: 88, scale: 0.37, flip: true }
      ],
      title: 'Örtünün Ardındaki Kadın',
      objective: "Leydi Halszka ile Klara'nın eşyaları, eksik kayıtlar ve Kül Yemini üzerine yüzleş; Klara'nın ruhunun kaderine karar ver.",
      paragraphs: [
        "Morvan Konağı'nın pencereleri hâlâ tahtalarla kapalıydı. Yaz güneşi dışarıda tarlaları ısıtırken salonun içine yalnızca dar ışık çizgileri sızıyordu. Şöminenin önündeki mumlar yanıyordu. Balmumu, taş zemindeki eski lekelerin üzerine akmıştı.",
        "Varek ve Dariusz salona girdiklerinde Halszka pencerenin yakınında duruyordu. Siyah elbisesinin yakası boynuna kadar iliklenmişti. Beyaz saçları omuzlarına dökülüyor, siyah deri eldivenleri ellerini bütünüyle örtüyordu.",
        "Dariusz, teyzesini selamlamadan önce şöminenin üzerindeki portreye baktı. Siyah tülün arkasındaki genç kadın, iki yıl öncekiyle aynı yerde duruyordu.",
        {
          speaker: 'Halszka',
          text: "Dariusz. Dönüşünüzün bu kadar gecikmesini beklemiyordum. Bay Varek, yine aile meselelerimizin ortasındasınız. İnsan bazen öğrendiği şeylerden pişman olur."
        },
        {
          speaker: 'Dariusz',
          text: "Ben yıllardır bilmediklerimden pişmanım."
        }
      ],
      conditionalParagraphs: [],
      hotspots: [
        {
          id: 'hs_y2_s11_portrait',
          label: 'Siyah Tülle Örtülmüş Klara Portresi ve Yas Mumları',
          x: 24,
          y: 25,
          observation: "Şöminenin üzerindeki portreye yaklaştın; taş yüzeyde yıllardır biriken balmumu artık kalın bir tabaka oluşturmuştu. Dariusz arkandan konuştu: 'Çocukken burada durup bana masallar anlatırdı. Teyzem hiç sevmezdi. Klara bir gün bu evin duvarlarının da yıkılabileceğini, insanların arkada sakladıklarıyla baş başa kalacağını söylerdi. O zaman bunu bir çocuk hikâyesi sanmıştım.'",
          effects: { flags: { y2_examined_portrait: true } }
        },
        {
          id: 'hs_y2_s11_herbs',
          label: 'Baş Aşağı Asılı Ot Demetleri ve Taş Havan',
          x: 56,
          y: 44,
          observation: "Kiler kapısındaki ot demetlerine yenileri eklenmişti; taş havanın dibinde hâlâ acı kokulu koyu toz tabakası duruyordu. 'Bunları hâlâ kullanıyorsunuz' dediğinde Halszka havana bakarak 'Bazı bitkiler uykuya yardımcı olur, bazıları ağrıyı hafifletir. Herkesin kendine göre bir acısı vardır, Bay Varek' dedi.",
          effects: { flags: { y2_examined_herbs: true } }
        },
        {
          id: 'hs_y2_s11_cellar',
          label: 'Demir Halkalı Meşe Bodrum Kapısı',
          x: 86,
          y: 70,
          observation: "Ağır kapının altından soğuk bir nem kokusu geliyordu. Dariusz 'Aile mezarlığı da orada mı? Klara'nın kalıntıları orada mı?' diye sorunca Halszka'nın eldivenli elleri kenetlendi: 'Aile mezarlığı konağın altındadır ama kapısı uzun zamandır açılmadı. Klara'nın cesedi bulunmadı, Dariusz.'",
          effects: { flags: { y2_knows_crypt_location: true } }
        }
      ],
      topics: [
        {
          id: 't_y2_s11_records',
          npcId: 'npc_halszka',
          label: "Dariusz'un aile kayıtları",
          exchanges: [
            { action: "Dariusz salonun ortasında durur. Halszka'ya dönmeden konuşur." },
            { speaker: 'Dariusz', text: "Aile arşivini inceledim. Klara'nın kaybolduğu döneme ait kayıtlar ve tahıl dağıtım belgeleri eksik. Yangından önceki kayıtlar da yok." },
            { action: "Halszka, şöminenin üzerindeki mumlardan birine yaklaşır." },
            { speaker: 'Halszka', text: "Bir aileyi yönetmek, yalnızca hesap tutmak değildir. İnsanların neyi ne zaman öğrenmesi gerektiğini de düşünmek gerekir." },
            { speaker: 'Dariusz', text: "Ben de Morvan ailesinin varisiyim." },
            { speaker: 'Halszka', text: "Bir varis, mirasın ne olduğunu bilmeden yalnızca adını taşır. Önce onu taşıyabilecek kadar büyümenizi bekledim." },
            { speaker: 'Dariusz', text: "Artık büyüdüm." },
            { action: "Halszka yeğenine bakar. Sesinde küçümseme değil, yorgunluk vardır." },
            { speaker: 'Halszka', text: "Keşke mesele bu kadar basit olsaydı." }
          ]
        },
        {
          id: 't_y2_s11_brooch',
          npcId: 'npc_halszka',
          label: "Klara'nın eşyaları ve Mezar Cadısı",
          isConfront: true,
          exchanges: [
            { action: "Varek, Mezar Cadısı'ndan bulduğu eşyaları masanın üzerine çıkarır: gümüş zambak broş, yanmış kopça ve kumaş parçası." },
            { speaker: 'Varek', text: "Bunlar bataklıkta bulundu. Morvan ailesinin nişanı; arkasında K. M. harfleri var." },
            { speaker: 'Dariusz', text: "Klara'nın broşu. Halamın eşyaları neden oradaydı?" },
            { speaker: 'Varek', text: "Bir Mezar Cadısı'nın üzerinde. Ölülerin eşyalarını topluyordu." },
            { speaker: 'Halszka', text: "Savaşta pek çok şey kayboldu. Klara'nın o gece üzerinde ne taşıdığını hatırlamıyorum." },
            { speaker: 'Dariusz', text: "Ben hatırlıyorum. Bu broşu takardı. Bana onun öldüğünü bile söylemediniz." },
            { action: "Halszka broşu eline alır. Eldivenli parmakları metalin üzerinde bir an durur." },
            { speaker: 'Halszka', text: "Klara'nın öldüğünü söylemedim. Çünkü ölüsünü görmedim." },
            { speaker: 'Varek', text: "Peki ya yanmış kopça? Bir giysiden kopmuş olabilir." },
            { speaker: 'Halszka', text: "Bazı şeyleri saklamak, onları korumanın tek yoludur. Bu eşyaları bulmanız Klara'nın ölümünü kanıtlamaz." },
            { speaker: 'Varek', text: "Ama kaybolmadığını gösterir." },
            { action: "Halszka cevap vermez; broşu masaya bırakır." }
          ],
          effects: {
            attitude: { npc_halszka: -6 }
          }
        },
        {
          id: 't_y2_s11_ash_oath',
          npcId: 'npc_halszka',
          label: 'Kül Yemini',
          requires: { clues: ['clue_ash_oath'] },
          isConfront: true,
          exchanges: [
            { speaker: 'Varek', text: "Eski bir yemin hakkında bilgi edindim. Kül Yemini. Kan, kül ve eşik." },
            { action: "Halszka'nın bakışları bir an keskinleşir. Ardından yüzü yeniden sakinleşir." },
            { speaker: 'Halszka', text: "Eski gelenekler. Halkın kendi korkularına verdiği isimler." },
            { speaker: 'Varek', text: "Bir haneyi korumak için kanından birinin yemin etmesi." },
            { speaker: 'Halszka', text: "Her ailenin kendine ait bir inancı vardır. Morvanların da vardı." },
            { speaker: 'Dariusz', text: "Bizim ailemizin böyle bir yemini yoktu." },
            { speaker: 'Halszka', text: "Çünkü siz ailemizin geçmişini bilmiyorsunuz. Atalarınızın neden bazı şeyleri anlatmadığını da öğrenmelisiniz." },
            { speaker: 'Varek', text: "Bir insan böyle bir yemini yaparsa ne olur?" },
            { speaker: 'Halszka', text: "Bilmiyorum, Witcher." },
            { action: "Halszka elini elbisesinin koluna götürür ve hemen geri çeker." },
            { speaker: 'Dariusz', text: "Teyze, bu yeminle Klara'nın ölümünün bir ilgisi var mı?" },
            { action: "Halszka uzun süre cevap vermez." },
            { speaker: 'Halszka', text: "Klara'nın ölümüyle ilgili sorularınızı savaşın karanlığında arayın. Orada yeterince cevap bulursunuz." },
            { thought: "Yemin adını duyunca yüzü değişti. Bu kez bunu saklayamadı." }
          ],
          effects: {
            attitude: { npc_halszka: -8 },
            flags: { y2_raised_oath_halszka: true }
          }
        },
        {
          id: 't_y2_s11_defense',
          npcId: 'npc_halszka',
          label: "Halszka'nın savunması",
          exchanges: [
            { speaker: 'Varek', text: "Dorota'yla konuştum; Klara onu ambarın dışına çıkarmış, sonra geri dönmüş. Jurek kireç çuvallarını taşıdığını söyledi. Zbyszek de o gece yaralılarla ilgilenmiş. Peki siz ne yaptınız?" },
            { action: "Halszka başını kaldırır. Sesi hâlâ naziktir." },
            { speaker: 'Halszka', text: "Ben o gece konağın ayakta kalmasını sağlamaya çalıştım. Nilfgaard'ın öncü birlikleri kapıya dayanmıştı. Ambarlarımızda köyün kışı geçirmesine yetecek tahıl vardı. İnsanlar kaçmaya kalksaydı askerler tarafından yakalanacaklardı." },
            { speaker: 'Dariusz', text: "Klara onları çıkarmak istedi. Bunun nesi yanlış?" },
            { speaker: 'Halszka', text: "Hiçbir şey. Fakat yalnızca iyi niyetle bir köy korunmaz." },
            { speaker: 'Varek', text: "Ambarın kapısını kapalı tutmak bir karardı. Klara'nın geri dönmesine neden olan da o karar olabilir." },
            { action: "Halszka birkaç adım geri çekilir." },
            { speaker: 'Halszka', text: "Herkes bir şeyleri yanlış yaptı, Bay Varek. Siz de bir gün bir seçim yapmak zorunda kalacaksınız. O zaman kimin yaşaması gerektiğine karar vermenin ne kadar kolay olduğunu görürüz." },
            { speaker: 'Dariusz', text: "Bana savaşın nasıl olduğunu anlatıyorsun. Ben o gece ne yaptığını soruyorum." },
            { action: "Halszka bu kez Dariusz'a doğrudan bakar." },
            { speaker: 'Halszka', text: "O gece elimden geleni yaptım." },
            { thought: "Doğru söylüyor olabilir. Ama bu, yaptıklarının yeterli olduğu anlamına gelmez." }
          ]
        },
        {
          id: 't_y2_s11_cellar_crypt',
          npcId: 'npc_halszka',
          label: 'Bodrum ve aile mezarlığı',
          exchanges: [
            { speaker: 'Varek', text: "Bodrumu görmem gerekiyor." },
            { speaker: 'Halszka', text: "Hayır." },
            { speaker: 'Dariusz', text: "Ben aile mirasçısıyım. Aile mezarlığını görmek istiyorum. Klara'nın kalıntıları orada değilse kapıyı açın." },
            { action: "Witek merdivenin yanından öne çıkar: 'Leydim, isterseniz kapıyı açabilirim.' Halszka sertçe keser: 'Gerek yok.'" },
            { speaker: 'Halszka', text: "Dariusz. Bu evin bazı meseleleri var. Onları çözmek için buraya geldim, sizinle tartışmak için değil." },
            { speaker: 'Dariusz', text: "Ben de artık bu evin dışında kalmayacağım." },
            { speaker: 'Halszka', text: "O hâlde burada kalmayı öğrenin. Bay Varek, Klara'nın başına gelenleri araştırmakta özgürsünüz; fakat bu konağın mahremiyetine müdahale etmeyeceksiniz." },
            { speaker: 'Varek', text: "Bunu düşünmem gerekecek." },
            { speaker: 'Halszka', text: "Düşünün. Bu evin kapısı her zaman açık kalmayacak." }
          ]
        },
        {
          id: 't_y2_s11_witek_axii',
          npcId: 'npc_witek',
          label: '[Axii] Witek, aile mezarlığının anahtarı kimde?',
          isAxii: true,
          exchanges: [
            { action: "Varek merdiven kenarında duran Witek'e doğru sessizce işareti çizer. Genç muhafızın omuzları düşer." },
            { speaker: 'Varek', text: "Mezarlığın asma kilidini en son kim açtı?" },
            { speaker: 'Witek', text: "Anahtar Leydi'nin yanında... savaş kışından beri yalnız Çavuş'la bir kez indiler..." },
            { action: "Witek silkelenip kendine gelir, bir adım geri atar." },
            { speaker: 'Witek', text: "Benden uzak dur, Witcher. Bir daha bunu yaparsan kapıdan çıkamazsın." }
          ],
          effects: {
            reputation: { garrison: -8 },
            attitude: { npc_halszka: -10 },
            flags: { y2_witek_axii: true }
          }
        }
      ],
      choices: [
        {
          id: 'c_y2_s11_free_klara',
          label: "Klara'yı serbest bırak — Yasın sonu (çavdar tarlasına dönüp ruhunun bağını çöz)",
          nextNode: 'y2_n06_authority',
          effects: {
            flags: { klara_spirit: 'freed' },
            reputation: { villagers: 6 },
            attitude: { npc_dariusz: -4, npc_halszka: 4 },
            decision: "Çavdar tarlasına dönerek Klara'nın ruhunu huzura kavuşturdu; doğaüstü tanık gitti."
          }
        },
        {
          id: 'c_y2_s11_bind_klara',
          label: "Klara'yı bağlı tut — Gerçeğin tanığı (ruhu çavdar tarlasında koz olarak koru)",
          nextNode: 'y2_n06_authority',
          effects: {
            flags: { klara_spirit: 'bound' },
            reputation: { church: -4, villagers: -4 },
            attitude: { npc_dariusz: 8, npc_halszka: -8 },
            decision: "Klara'nın ruhunu tanık olarak tarlaya bağlı bıraktı; Ebedi Ateş bu olayı kullandı."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 12 — VRANICA'NIN YENİ SAHİBİ (YAZ-GÜZ ARA BÖLÜMÜ / OTORİTE)
    // =================================================================
    y2_n06_authority: {
      id: 'y2_n06_authority',
      year: 2,
      season: 'Güz Başı',
      weatherLabel: 'Yeniden Başlayan Yağmur · Meydan',
      sceneId: 'velen_square_y1',
      weatherEffect: 'rain',
      speakerId: 'npc_hlavac',
      sceneNpcs: [
        { npcId: 'npc_dorota', label: 'Dorota', x: 11, y: 90, scale: 0.35, flip: false },
        { npcId: 'npc_hlavac', label: 'Çavuş Hlavac', x: 35, y: 82, scale: 0.34, flip: false },
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 52, y: 81, scale: 0.34, flip: false },
        { npcId: 'npc_ignacy', label: 'Rahip Ignacy', x: 69, y: 69, scale: 0.27, flip: true },
        { npcId: 'npc_hunter', label: 'Cadı Avcısı', x: 88, y: 88, scale: 0.36, flip: true }
      ],
      title: "Vranica'nın Yeni Sahibi",
      objective: "Meydandaki yeni güç dengesini gör; Hlavac, Dariusz, Ignacy ve Dorota ile konuşup kimin tarafında duracağını seç.",
      paragraphs: [
        "Varek meydanın girişinde durduğunda yağmur yeniden başlamıştı. Konağın üzerindeki tepe sisin ardında kaybolmuştu. Meydanın solundaki çitte üç kurt postu hâlâ asılıydı; ön tarafta tahta kapı kanadı üzerinde yeni bir ceset yatıyordu. Sağdaki Ebedi Ateş sunağının içindeki alevler yağmura rağmen yanıyordu.",
        "Meydanda küçük bir kalabalık toplanmıştı. Hlavac köylülerin karşısında, Ignacy sunağın yanında, Dariusz ise yağmurdan koyulaşmış Temerya mavisi ceketiyle biraz ileride duruyordu. Dorota kalabalığa katılmıyor, olan biteni uzaktan izliyordu.",
        {
          speaker: 'Hlavac',
          text: "Yine geldiniz. Çok şey değişti."
        },
        {
          speaker: 'Dariusz',
          text: "Yıllardır gizlenen şeylerin artık meydanda konuşulması gerekiyor."
        }
      ],
      conditionalParagraphs: [],
      hotspots: [
        {
          id: 'hs_y2_s12_pelts',
          label: 'Çitte Asılı Üç Kurt Postu',
          x: 21,
          y: 52,
          observation: "Postların kenarları zamanla sertleşmişti; birinin sırtındaki tüyler daha kalın ve koyuydu. Yanından geçen bir köylü durup 'Eskiden bunları kışın asardık, şimdi yazın da duruyorlar. İnsanlar korktuklarını unutmasın diye' dedi ve başını eğerek uzaklaştı."
        },
        {
          id: 'hs_y2_s12_corpse',
          label: 'Tahta Kapı Kanadındaki Yeni Ceset',
          x: 61,
          y: 77,
          observation: "Cesedin yüzü solgundu, elinin bir bölümü çamura gömülmüştü. Hlavac yalnızca 'Köyden biri; geceden beri aranıyordu, bataklıkta değil köyün dışında bulundu' demekle yetindi. Tehdit bataklık dışına taşmaya devam ediyordu."
        },
        {
          id: 'hs_y2_s12_shrine',
          label: 'Yanan Ebedi Ateş Sunağı',
          x: 82,
          y: 50,
          observation: "Alevler bu kez daha yüksekti; taşın çevresinde taze ayak izleri vardı. Ignacy arkandan konuştu: 'Ateş yağmurdan korkmaz. İnsanların korkması kötü değildir; korku onları günahlarından uzak tutar.' 'Bazen de insanları birbirine düşürür' diye karşılık verdin."
        }
      ],
      topics: [
        {
          id: 't_y2_s12_hlavac_nine_alive',
          npcId: 'npc_hlavac',
          label: "Hlavac ve köyün güvenliği (Nine Wrona'nın durumu)",
          requires: { flags: { y1_nine_fate: 'hidden' } },
          exchanges: [
            { action: "Hlavac, Varek'i kalabalığın biraz dışına çağırır." },
            { speaker: 'Hlavac', text: "Son dönemde işler karıştı. Siz gittikten sonra da insanlar kayboldu. İnsanlar artık geceleri dışarı çıkmıyor, birbirlerinden şüpheleniyorlar. Ignacy'nin adamları her yerde dolaşıyor." },
            { speaker: 'Varek', text: "Nine Wrona yaşıyor mu?" },
            { speaker: 'Hlavac', text: "Yaşıyor. Ama burada kalması giderek zorlaşıyor. Evine artık kimse açıkça gitmiyor." },
            { speaker: 'Varek', text: "Koruyor musunuz?" },
            { speaker: 'Hlavac', text: "Elimden geldiğince. Herkesin bir sınırı var, Varek." },
            { speaker: 'Varek', text: "Bazıları o sınırı geçmek için yıllarca bekler." }
          ]
        },
        {
          id: 't_y2_s12_hlavac_nine_dead',
          npcId: 'npc_hlavac',
          label: "Hlavac ve köyün güvenliği (Nine Wrona'nın akıbeti)",
          requires: { flags: { y1_nine_fate: 'handed_over' } },
          exchanges: [
            { action: "Hlavac, Varek'i kalabalığın biraz dışına çağırır." },
            { speaker: 'Hlavac', text: "Son dönemde işler karıştı. Siz gittikten sonra da insanlar kayboldu. Ignacy'nin adamları her yerde dolaşıyor." },
            { speaker: 'Varek', text: "Nine Wrona yaşıyor mu?" },
            { speaker: 'Hlavac', text: "Öldü. Ignacy'nin adamları işlerini bitirdi." },
            { speaker: 'Varek', text: "Onu kim teslim etti?" },
            { speaker: 'Hlavac', text: "Ben değilim." },
            { speaker: 'Varek', text: "Sormadım." },
            { action: "Hlavac gözlerini kaçırır." },
            { speaker: 'Hlavac', text: "Herkesin bir sınırı var, Varek." },
            { speaker: 'Varek', text: "Bazıları o sınırı geçmek için yıllarca bekler." }
          ]
        },
        {
          id: 't_y2_s12_dariusz_claim',
          npcId: 'npc_dariusz',
          label: "Dariusz'un yeni konumu ve mülk iddiası",
          exchanges: [
            { action: "Dariusz kalabalığın önüne çıkar." },
            { speaker: 'Dariusz', text: "Vranica halkı, beni dinleyin. Morvan ailesinin mülkleri ve kayıtları uzun zamandır denetimsiz kalmış durumda. Bu bölgedeki tahıl, konak ve çevre araziler üzerindeki haklar ailemin mirasıdır." },
            { speaker: 'Hlavac', text: "Efendim, buradaki insanların güvenliği her şeyden önce gelir." },
            { speaker: 'Dariusz', text: "Güvenliği kimin sağlayacağına karar verecek olan da benim." },
            { speaker: 'Ignacy', text: "Bir aile mülkü, inancın ve halkın ihtiyaçlarının önüne geçemez. Gençsiniz, toprağın neye ihtiyaç duyduğunu bilmiyorsunuz." },
            { speaker: 'Dariusz', text: "Siz ise onların korkularından faydalanıyorsunuz. Bana konağın kayıtlarını verin, çavuş." },
            { speaker: 'Hlavac', text: "Bu benim karar verebileceğim bir mesele değil." },
            { action: "Dariusz, Varek'e döner." },
            { speaker: 'Dariusz', text: "Witcher, siz burada ne gördünüz?" },
            { speaker: 'Varek', text: "İnsanların birbirine güvenmediğini. Herkes aynı şeyi biliyor ama kimse aynı şeyi söylemiyor." }
          ]
        },
        {
          id: 't_y2_s12_ignacy_hunters',
          npcId: 'npc_ignacy',
          label: 'Ignacy ve Cadı Avcıları',
          exchanges: [
            { action: "Ignacy sunağın yanından ayrılır. Cadı Avcısı onun arkasında durur." },
            { speaker: 'Ignacy', text: "Vranica'daki karışıklığın sebebi yalnızca canavarlar değil. İnsanların kendi elleriyle beslediği karanlık da var." },
            { speaker: 'Varek', text: "İnsanlardan saklanan şeylerin çoğunun büyüyle ilgisi yok." },
            { speaker: 'Cadı Avcısı', text: "Her şeyi bildiğinizi sanmayın, Witcher. Bu topraklarda Ebedi Ateş'in hükmü vardır." },
            { speaker: 'Varek', text: "O zaman neden hâlâ insanlar ölüyor?" },
            { action: "Cadı Avcısı'nın eli silahının kabzasına gider. Ignacy araya girip muhafızı geri çeker." },
            { speaker: 'Ignacy', text: "Sizin mesleğinizde tarafsızlık önemli olabilir. Bizimkinde inanç." },
            { speaker: 'Varek', text: "Benim mesleğimde ölüler taraf tutmaz." }
          ]
        },
        {
          id: 't_y2_s12_dorota_klara',
          npcId: 'npc_dorota',
          label: "Dorota ile Klara'nın ruhu hakkında konuş",
          exchanges: [
            { action: "Dorota, kalabalığın arasından Varek'e yaklaşır." },
            { speaker: 'Dorota', text: "Çavdar tarlasına gittiniz mi? Onu gördünüz mü?" },
            { speaker: 'Varek', text: "Gördüm." },
            { speaker: 'Dorota', text: "Onu serbest bırakın. Yeterince acı çekti; yaşarken de çekti, öldükten sonra da." },
            { speaker: 'Varek', text: "Onu burada tutarsam gerçeği daha fazla öğrenebilirim." },
            { speaker: 'Dorota', text: "Bazen gerçeği öğrenmek için ölüleri bir kez daha öldürmek gerekir. Ailesi çoktan seçimini yaptı." }
          ]
        },
        {
          id: 't_y2_s12_hlavac_balance',
          npcId: 'npc_hlavac',
          label: 'Köyün değişen dengesi',
          exchanges: [
            { speaker: 'Hlavac', text: "Bize yardım etmeniz gerekiyor. Köyde huzur kalmadı; Dariusz kendi işlerini yapmak istiyor, Ignacy'nin adamları her yere giriyor." },
            { speaker: 'Varek', text: "Ben buraya bir kez canavar öldürmek için geldim. Şimdi herkes benden bir şey istiyor." },
            { speaker: 'Hlavac', text: "Bir Witcher'dan başka ne istenir?" },
            { speaker: 'Varek', text: "Bazen hiçbir şey. İnsanlar kendi işlerini kendileri çözmelidir. Ama henüz işim bitmedi." },
            { speaker: 'Hlavac', text: "O zaman dikkatli olun. Bu sefer karşılaşacağınız şey yalnızca bataklıkta yaşamıyor." }
          ]
        },
        {
          id: 't_y2_s12_dariusz_offer',
          npcId: 'npc_dariusz',
          label: "Dariusz'un son teklifi",
          exchanges: [
            { action: "Dariusz, meydanın diğer tarafında Varek'i bekler." },
            { speaker: 'Dariusz', text: "Aile mülkü üzerinde hak iddia edeceğim. Teyzem bunu kabul etmeyecek. Bir sonraki aşamada yanımda olmanızı istiyorum. Eğer bu ailede saklanan bir şey varsa, onun ortaya çıkmasını istiyorum." },
            { speaker: 'Varek', text: "Sonunda ne olacağını düşünüyorsunuz?" },
            { speaker: 'Dariusz', text: "Bilmiyorum." },
            { speaker: 'Varek', text: "Güzel. En azından bir şeyi doğru söylüyorsunuz. Önce bir sonraki geceyi sağ çıkarın, sonra konuşuruz." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y2_s12_auth_dariusz',
          label: "Dariusz'un aile üzerindeki hak iddiasını destekle",
          nextInterlude: 'interlude_y2_y3',
          effects: {
            flags: { vranica_authority: 'dariusz', y3_dariusz_ally: true },
            attitude: { npc_dariusz: 12, npc_halszka: -12, npc_hlavac: -6 },
            reputation: { garrison: -4, villagers: 4 },
            decision: "Vranica'da Dariusz Morvan'ın aile mülkü üzerindeki hak iddiasını destekledi."
          }
        },
        {
          id: 'c_y2_s12_auth_hlavac',
          label: "Hlavac'ın köy düzenini korumasına yardım et",
          nextInterlude: 'interlude_y2_y3',
          effects: {
            flags: { vranica_authority: 'hlavac', y3_hlavac_ally: true, y3_garrison_ready: true },
            attitude: { npc_hlavac: 12, npc_dariusz: -8 },
            reputation: { garrison: 10, villagers: 2 },
            decision: "Köy düzeni için Çavuş Hlavac'ın güvenlik otoritesini destekledi."
          }
        },
        {
          id: 'c_y2_s12_auth_independent',
          label: "İki tarafı da desteklemeyi reddet; bağımsız bir Witcher olarak yoluna devam et",
          nextInterlude: 'interlude_y2_y3',
          effects: {
            flags: { vranica_authority: 'independent' },
            attitude: { npc_dariusz: -4, npc_hlavac: -4 },
            decision: "Vranica'daki iktidar mücadelesinde tarafsız kaldı ve bağımsız soruşturmayı seçti."
          }
        }
      ]
    }
  });
})();
