window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var STORY = window.WITCHER_APP.STORY;

  STORY.registerNodes({
    // =================================================================
    // SAHNE 13 — ESKİ YEMİNLERİN GÖLGESİNDE
    // =================================================================
    y3_n01_square: {
      id: 'y3_n01_square',
      year: 3,
      season: 'Sonbahar',
      weatherLabel: 'Alçak Bulutlar · Yağmurlu Meydan',
      sceneId: 'velen_square_y1',
      weatherEffect: 'rain',
      speakerId: 'npc_hlavac',
      discoverNpcs: ['npc_hlavac', 'npc_ignacy'],
      sceneNpcs: [
        { npcId: 'npc_dorota', label: 'Dorota', x: 11, y: 90, scale: 0.35, flip: false },
        { npcId: 'npc_hlavac', label: 'Çavuş Hlavac', x: 35, y: 82, scale: 0.34, flip: false },
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 52, y: 81, scale: 0.34, flip: false, requires: { flags: { vranica_authority: 'dariusz' } } },
        { npcId: 'npc_ignacy', label: 'Rahip Ignacy', x: 69, y: 69, scale: 0.27, flip: true },
        { npcId: 'npc_hunter', label: 'Cadı Avcısı', x: 88, y: 88, scale: 0.36, flip: true }
      ],
      title: 'Eski Yeminlerin Gölgesinde',
      objective: "Üçüncü yılda Vranica meydanındaki son durumu gör; Hlavac, Ignacy, Dorota ve Cadı Avcısı ile konuşup Kırık Testi'ne geç.",
      merchant: {
        name: 'Tuzcunun Sonbahar İkmal Arabası',
        greeting: "Üç yıldır bu köyde kimsenin yüzü gülmüyor, Witcher. Son ikmalini yap; yukarıda gece uzun olacak.",
        items: [
          { itemId: 'dwarven_spirit', price: 18, stock: 3 },
          { itemId: 'alcohest', price: 28, stock: 2 },
          { itemId: 'celandine', price: 12, stock: 3 },
          { itemId: 'arenaria', price: 14, stock: 2 },
          { itemId: 'crow_eye', price: 15, stock: 2 },
          { itemId: 'wolfsbane', price: 22, stock: 2 },
          { itemId: 'potion_swallow', price: 32, stock: 2 },
          { itemId: 'potion_thunderbolt', price: 38, stock: 1 },
          { itemId: 'potion_white_honey', price: 42, stock: 1 },
          { itemId: 'oil_relict', price: 50, stock: 1 },
          { itemId: 'oil_hanged', price: 44, stock: 1 }
        ]
      },
      paragraphs: [
        "Vranica'ya döndüğünde sonbahar yeniden gelmişti. Üç yıl önce atını durdurduğu meydan, ilk karşılaşmasından daha bakımsız görünüyordu. Çamurun içinde biriken yağmur suları, taşların arasındaki otları kaplamıştı. Köyün evlerinden yükselen duman, alçak bulutların altında kayboluyordu.",
        "Çitin üzerindeki üç kurt postu hâlâ asılıydı. Ön tarafta, sökülmüş bir tahta kapı kanadına iplerle sarılmış yeni bir ceset bırakılmıştı. Sağdaki Ebedi Ateş sunağının alevleri yağmur altında yanmaya devam ediyordu.",
        "Hlavac sunağın yakınında iki köylüyle konuşuyordu; eskisinden daha yorgun görünüyordu, yüzündeki çizgiler derinleşmişti. Rahip Ignacy sunağın önünde bekliyordu, yanında kızıl alev armalı bir Cadı Avcısı duruyordu. Dorota ise kalabalıktan uzakta Varek'e baktı; şaşırmadı, sanki onun bir gün geri döneceğini biliyordu."
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { vranica_authority: 'dariusz' } },
          text: "Meydanın ortasında Dariusz Morvan, yakası açık Temerya mavisi ceketiyle bekliyordu. Mülk üzerindeki otoritesini köye kabul ettirmişti ama gözleri hâlâ Ardıç Tepesi'ndeydi."
        },
        {
          cond: { flags: { vranica_authority: 'hlavac' } },
          text: "Dariusz meydanda görünmüyordu; Hlavac'ın muhafızları sokak başlarını tutmuş, köydeki gerginliği sessiz bir baskıyla bastırmaya çalışıyordu."
        },
        {
          cond: { flags: { vranica_authority: 'independent' } },
          text: "Dariusz meydanda değildi; ne konak ne de muhafızlar köyde kesin üstünlük kurabilmişti. Boşluğu dolduran şey yalnızca Ebedi Ateş'in gölgesiydi."
        }
      ],
      hotspots: [
        {
          id: 'hs_y3_s13_pelts',
          label: 'Çitteki Üç Kurt Postu',
          x: 21,
          y: 52,
          observation: "Postlara yaklaştın. Üçü de aynı yerde duruyordu; birinin sırtı diğerlerinden daha geniş, tüyleri koyu griye yakındı ve kenarında eski bir kesik vardı. Üç yıl geçti ve hâlâ aynı yerde asılılar — insanlar bazı şeyleri değiştirmektense onlara alışmayı tercih ediyor."
        },
        {
          id: 'hs_y3_s13_corpse',
          label: 'İple Sarılmış Yeni Ceset',
          x: 61,
          y: 77,
          observation: "Cesedin yanına çömeldin; ipler önceki yıllardaki düğüm tekniğiyle ama bu kez daha düzenli sarılmıştı. Çuvaldan çıkan elin bileğinde koyu bir iz vardı, birkaç parmağın eklemi anormal biçimde bükülmüştü. Hlavac yaklaşıp 'Gece yarısından sonra; sabah meydanda bulduk. Dağılmasın diye yine biz sardık' dedi."
        },
        {
          id: 'hs_y3_s13_shrine',
          label: 'Yanan Ebedi Ateş Sunağı',
          x: 82,
          y: 50,
          observation: "Sunağın çevresindeki zemin düzenli ayak izleriyle temizlenmiş, ibadet alanına dönmüştü. Ignacy arkandan gelip 'Üç yıl geçti, Witcher. İnsanlar değişir, inanç kalır' dedi. 'İnanç bazen insanları öldürür' diye yanıtladığında rahip madalyonunu avucuna sıktı: 'İnanç değil, inançsızlık.'"
        }
      ],
      topics: [
        {
          id: 't_y3_s13_hlavac_corpse',
          npcId: 'npc_hlavac',
          label: 'Hlavac ve yeni ceset',
          exchanges: [
            { action: "Varek, Hlavac'ın yanına gider. Çavuş, cesedin bulunduğu yöne bakmaktadır." },
            { speaker: 'Varek', text: "Son üç yılda kaç kişi öldü?" },
            { speaker: 'Hlavac', text: "Saymayı bıraktım." },
            { speaker: 'Varek', text: "Ben bırakmadım. Canavarların hepsi bataklıkta yaşamıyor." },
            { speaker: 'Hlavac', text: "Vranica'da artık kimse kimseye güvenmiyor. İnsanlar geceleri kapılarını kilitliyor. Birileri ortadan kaybolduğunda önce komşusundan şüpheleniyor. Üç yıl önce de yanılıyorduk, şimdi de daha iyi bilmiyoruz." },
            { speaker: 'Varek', text: "Klara hakkında ne biliyorsunuz?" },
            { action: "Hlavac'ın yüzü kapanır." },
            { speaker: 'Hlavac', text: "O gece yaşananları yıllardır geride bırakmaya çalışıyorum. İnsan bazen başka türlü yaşayamaz." },
            { speaker: 'Varek', text: "Geride bırakmak, saklamakla aynı şey değil. Bazıları yaşayamaz diye bazıları ölü kalır." }
          ]
        },
        {
          id: 't_y3_s13_ignacy_move',
          npcId: 'npc_ignacy',
          label: "Ignacy ve Ebedi Ateş'in son hamlesi",
          exchanges: [
            { action: "Ignacy sunağın önünde durur. Cadı Avcısı birkaç adım gerisindedir." },
            { speaker: 'Ignacy', text: "Vranica'nın halkı huzur istiyor. Ama her seferinde eski karanlık yeniden ortaya çıkıyor: cadılık, ölülerle uğraşmak, yasak yeminler." },
            { speaker: 'Varek', text: "Kül Yemini'ni biliyor musunuz? Bir insanın kanı, ocağın külü ve toprağın eşiği." },
            { action: "Ignacy'nin yüzü bir an gerilir." },
            { speaker: 'Ignacy', text: "Eski bir halk inancı. Böyle anlaşmaların hiçbirinin kutsal sayılması mümkün değildir. Bir günahın bedeli, onu işleyen kişiye aittir." },
            { speaker: 'Varek', text: "O zaman neden başka insanları yakıyorsunuz?" },
            { action: "Cadı Avcısı öne çıkar: 'Dinin hükmünü sorgulamak senin işin değil.' Varek karşılık verir: 'Ben ölülerin hükmünü sorguluyorum; onlar daha dürüst.'" },
            { speaker: 'Ignacy', text: "Bu köyde huzur istiyorsanız, Nine Wrona'nın adını bir daha anmayın." },
            { speaker: 'Varek', text: "Nine'nin adını siz söylediniz." }
          ]
        },
        {
          id: 't_y3_s13_dorota_final',
          npcId: 'npc_dorota',
          label: "Dorota'nın son tanıklığı",
          exchanges: [
            { action: "Dorota, kalabalıktan ayrılarak Varek'in yanına gelir." },
            { speaker: 'Dorota', text: "Geri döndünüz. İnsan bazen gitmesi gereken yere geç kalır." },
            { speaker: 'Varek', text: "Klara'yı hatırlıyor musun?" },
            { speaker: 'Dorota', text: "Her gün. Onu serbest bıraktıysanız artık buraya gelmiyordur. Bağlı tuttuysanız hâlâ acı çekiyordur. Ölüleri tanık yapmak da yaşayanları kullanmak gibidir, Witcher." },
            { speaker: 'Varek', text: "Klara'yı son gördüğünde ne söyledi?" },
            { speaker: 'Dorota', text: "'Kapı açık kalacak,' dedi. Ambarın kapısı. İnsanlar çıkabilsin diye. Bana dönüp bakmadı bile; içeridekileri düşünüyordu." },
            { speaker: 'Varek', text: "Hâlâ kendini suçluyor musun?" },
            { action: "Dorota başını eğer." },
            { speaker: 'Dorota', text: "İnsan bazı suçları başkasının üzerine atamıyor." }
          ]
        },
        {
          id: 't_y3_s13_dariusz_estate',
          npcId: 'npc_dariusz',
          label: 'Dariusz ve Morvan mülkü',
          requires: { flags: { vranica_authority: 'dariusz' } },
          exchanges: [
            { action: "Dariusz, meydandaki kalabalığın önünde durur. Temerya mavisi ceketinin yakası açıktır." },
            { speaker: 'Dariusz', text: "Varek. Sizi bekliyordum. Sonunda ailemizin meselesi köyün meselesi hâline geldi. Artık bunu saklamak mümkün değil." },
            { speaker: 'Varek', text: "Mülk sizin elinizde mi?" },
            { speaker: 'Dariusz', text: "Büyük kısmı. Teyzem hâlâ konağı bırakmıyor. Onu henüz zorlamayacağım; çünkü onun da anlatacakları var ama konuşmuyor." },
            { speaker: 'Varek', text: "Konuşması için ne gerekiyor?" },
            { speaker: 'Dariusz', text: "Belki de artık susmanın mümkün olmadığını görmesi." },
            { speaker: 'Varek', text: "Bunu göstereceğiz." },
            { speaker: 'Dariusz', text: "Birlikte." }
          ]
        },
        {
          id: 't_y3_s13_hunter_warning',
          npcId: 'npc_hunter',
          label: "Cadı Avcısı'nın son uyarısı",
          exchanges: [
            { action: "Cadı Avcısı, Varek'in yanına yaklaşır. Elini silahının kabzasından çekmez." },
            { speaker: 'Cadı Avcısı', text: "Üç yıldır bu köyün işlerine karışıyorsun. Ebedi Ateş'in sabrını zorladın. Bir daha bu köyde cadılığı savunursan, seni de onların yanına koyarım." },
            { speaker: 'Varek', text: "Önce kimin cadı olduğuna karar ver. Üç yıl önce bırakabilirdim; o zaman bazı insanlar hâlâ yaşıyor olur muydu?" },
            { action: "Cadı Avcısı cevap vermez, Ignacy'ye bakar. Rahip araya girer: 'Yeter. Bu meydanda başka kan dökülmeyecek.'" },
            { speaker: 'Varek', text: "Bir gün aynı şeyi bir mezarın başında söylemek zorunda kalmayın." }
          ]
        },
        {
          id: 't_y3_s13_hunter_axii',
          npcId: 'npc_hunter',
          label: '[Axii] Bu gece konak için ne emir aldınız?',
          isAxii: true,
          exchanges: [
            { action: "Varek yağmurun altında kısa bir işaret çizer. Cadı Avcısı'nın silah kabzasındaki eli gevşer." },
            { speaker: 'Varek', text: "Bu gece nereye yürüyorsunuz?" },
            { speaker: 'Cadı Avcısı', text: "Ay yükselince... Ardıç Tepesi'ne... kapıyı kırıp konağı arayacağız..." },
            { action: "Adam irkilerek kendine gelir, gözleri büyür; Ignacy hemen elini kaldırıp kavgayı önler ama düşmanlık artık açıktır." }
          ],
          effects: {
            reputation: { church: -10 },
            flags: { y3_hunter_axii: true, y3_knows_raid: true }
          }
        },
        {
          id: 't_y3_s13_hlavac_confess',
          npcId: 'npc_hlavac',
          label: "Hlavac'ın son itirafı",
          isConfront: true,
          exchanges: [
            { action: "Varek, Hlavac'la kalabalıktan biraz uzakta konuşur." },
            { speaker: 'Varek', text: "Bodrumdaki kapıyı biliyorum. Konağın altında iki pranga var. Bir de kapalı bir aile mezarlığı." },
            { action: "Hlavac'ın yüzündeki kaslar gerilir." },
            { speaker: 'Hlavac', text: "O evin içinde ne olduğunu bilmiyorsunuz. Bilmek istemediğim şeyler var." },
            { speaker: 'Varek', text: "Klara'nın cesedini kim taşıdı?" },
            { action: "Hlavac cevap vermeden önce uzun bir süre bekler." },
            { speaker: 'Hlavac', text: "Ben. Aileye ait bir yere. Bodrumdaki mezarlığa. Başka bir yer yoktu. Savaş bitmemişti, köy ayakta kalmalıydı." },
            { speaker: 'Varek', text: "Klara'nınki neden özel?" },
            { action: "Hlavac'ın bakışları yere iner." },
            { speaker: 'Hlavac', text: "Çünkü o, Leydi'nin kardeşiydi." },
            { speaker: 'Varek', text: "Onu öldüreni biliyor musunuz?" },
            { action: "Hlavac başını kaldırır; yüzü bitkindir." },
            { speaker: 'Hlavac', text: "Bunu sormayın. Çünkü cevabını bildiğinizde geri dönemeyeceksiniz." },
            { thought: "Üç yıldır sakladığı şeyin artık ağırlığını taşıyamıyor. Ama yine de son sözü söylemiyor." }
          ],
          effects: {
            clueId: 'clue_hlavac_burial',
            flags: { y3_hlavac_confessed: true },
            addNpcNote: { npc_hlavac: "Klara'nın cesedini kendi elleriyle Morvan Konağı'nın altındaki aile mezarlığına taşıdığını itiraf etti." }
          }
        }
      ],
      choices: [
        {
          id: 'c_y3_s13_cellar_trail',
          label: "Hlavac'ın itirafını esas al ve Zbyszek'le konuşmak için Kırık Testi'ne git",
          nextNode: 'y3_n02_tavern',
          effects: {
            flags: { y3_square_focus: 'cellar' },
            decision: "Hlavac'ın itirafının ardından Zbyszek'in yanına, Kırık Testi'ne yürüdü."
          }
        },
        {
          id: 'c_y3_s13_defy_hunters',
          label: "Ebedi Ateş'in baskısına açıkça karşı çıkıp Kırık Testi'ne git",
          nextNode: 'y3_n02_tavern',
          effects: {
            reputation: { church: -10 },
            flags: { y3_square_focus: 'defy_church', y3_challenged_hunters: true },
            decision: "Meydanda Ebedi Ateş'in tehdidine açıkça meydan okudu."
          }
        },
        {
          id: 'c_y3_s13_dorota_trail',
          label: "Dorota'nın tanıklığını aklına kazıyıp Kırık Testi'ne geç",
          nextNode: 'y3_n02_tavern',
          effects: {
            reputation: { villagers: 4 },
            flags: { y3_square_focus: 'dorota' },
            decision: "Dorota'nın ambar gecesi sözlerini merkeze alarak Kırık Testi'ne geçti."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 14 — CERRAHIN SON İTİRAFI
    // =================================================================
    y3_n02_tavern: {
      id: 'y3_n02_tavern',
      year: 3,
      season: 'Sonbahar',
      weatherLabel: 'Ağır Ocak Dumanı · Akşam',
      sceneId: 'broken_jug_tavern',
      weatherEffect: 'candle',
      speakerId: 'npc_zbyszek',
      sceneNpcs: [
        { npcId: 'npc_hlavac', label: 'Çavuş Hlavac', x: 16, y: 87, scale: 0.36, flip: false },
        { npcId: 'npc_zbyszek', label: 'Zbyszek Kamień', x: 30, y: 85, scale: 0.37, flip: false },
        { npcId: 'npc_stach', label: 'Stach', x: 44, y: 82, scale: 0.35, flip: true },
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 58, y: 86, scale: 0.38, flip: false, requires: { flags: { vranica_authority: 'dariusz' } } },
        { npcId: 'npc_lenka', label: 'Lenka', x: 72, y: 88, scale: 0.39, flip: true }
      ],
      title: 'Cerrahın Son İtirafı',
      objective: "Zbyszek'ten ambar gecesinde kimi tedavi ettiğini, Lenka ve Hlavac'tan son parçaları öğren; Morvan Konağı'na çıkmaya hazırlan.",
      merchant: {
        npcId: 'npc_lenka',
        name: 'Kırık Testi · Son Hazırlık Tezgâhı',
        greeting: "Son gecen gibi hazırlan, Witcher. Yukarıda neyle karşılaşacağını kimse bilmiyor.",
        items: [
          { itemId: 'dwarven_spirit', price: 18, stock: 3 },
          { itemId: 'alcohest', price: 28, stock: 2 },
          { itemId: 'wolfsbane', price: 22, stock: 2 },
          { itemId: 'celandine', price: 12, stock: 3 },
          { itemId: 'arenaria', price: 14, stock: 2 },
          { itemId: 'potion_swallow', price: 32, stock: 2 },
          { itemId: 'potion_thunderbolt', price: 38, stock: 1 },
          { itemId: 'oil_relict', price: 50, stock: 1 }
        ]
      },
      paragraphs: [
        "Kırık Testi Meyhanesi'nin kapısından içeri giren Varek, ocağın sıcaklığına rağmen içerideki ağır havayı hemen fark etti. Taş zemin, çamurlu ayak izleriyle kaplanmıştı. Kirişlerin üzerinde asılı dört ardıç demeti, ocaktan yükselen dumanla birlikte kokularını salıyordu.",
        "Zbyszek, sol taraftaki taburede oturuyordu. Açık deri çantası dizlerinin üzerindeydi; içindeki aletlerden biri elinde duruyordu ama adam onu kullanmıyor, yalnızca metal yüzeyine bakıyordu.",
        "Ortadaki kirişe çivilenmiş sararmış ilan üç yıldır aynı yerde asılıydı. Arka kapının eşiğinde kırmızı çamurlu kadın takunyaları duruyordu. Lenka tezgâhın arkasında çalışıyordu; saç örgüsündeki koyu kızıl kurdele artık biraz solmuştu.",
        {
          speaker: 'Zbyszek',
          text: "Yıllardır kaçtığımı söylüyorsun. Bugün kaçacak hâlim yok."
        }
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { vranica_authority: 'dariusz' } },
          text: "Dariusz Morvan köşe masada sessizce oturmuş, Zbyszek'in çantasını kapatışını izliyordu."
        }
      ],
      hotspots: [
        {
          id: 'hs_y3_s14_bag',
          label: 'Deri Çanta ve Cerrahi Aletler',
          x: 22,
          y: 76,
          observation: "Çantanın içindeki metal iğne, küçük bıçaklar ve deri kayışlar uzun kullanımın izini taşıyordu; bir aletin ucunda koyu bir leke kalmıştı. 'Ambar gecesinde gördüğün yaraları bunlarla mı tedavi ettin?' dediğinde Zbyszek çantanın kapağını kapatıp alçak sesle yanıtladı: 'O gece çok kişi yaralandı. Ama herkesin yarası aynı değildi.'"
        },
        {
          id: 'hs_y3_s14_juniper',
          label: 'Ocağın Üstündeki Dört Ardıç ve Ot Demeti',
          x: 44,
          y: 23,
          observation: "Ardıç dalları eskisinden daha kuru, kokusu daha keskin ve acıydı. Lenka bakışını fark edince 'İnsanlar kötü kokuları bastırmayı sever. Genelde kendi yaptıklarının kokusunu' dedi."
        },
        {
          id: 'hs_y3_s14_notice',
          label: 'Kirişteki Sararmış Kâğıt İlan',
          x: 52,
          y: 26,
          observation: "Üç yıllık ilanda ailelerin üstünü çizdiği birçok kayıp adı vardı ama Klara'nın adı hiç yazılmamıştı. Lenka 'Çünkü onun kaybolduğu söylenmedi; ona dair hiçbir şey söylememeleri istendi' diye fısıldadı.",
          clueId: 'clue_silent_notice'
        }
      ],
      topics: [
        {
          id: 't_y3_s14_zbyszek_patient',
          npcId: 'npc_zbyszek',
          label: "Zbyszek'in ambar gecesi tedavi ettiği kişi",
          exchanges: [
            { action: "Varek, Zbyszek'in karşısında oturur. Yaşlı cerrah bir süre konuşmaz." },
            { speaker: 'Varek', text: "Ambar gecesi kimi tedavi ettin?" },
            { speaker: 'Zbyszek', text: "Leydi Halszka'yı." },
            { action: "Lenka elindeki bardağı tezgâha bırakır." },
            { speaker: 'Varek', text: "Ne zaman ve nerede?" },
            { speaker: 'Zbyszek', text: "Yangından sonra, sabah olmadan. Konağın hizmet odalarından birinde. Hlavac getirdi." },
            { speaker: 'Varek', text: "Yaraları neye benziyordu?" },
            { action: "Zbyszek ellerine bakar." },
            { speaker: 'Zbyszek', text: "Derin yırtıklar. Omzunda, sırtında, kollarında. Bazıları derine inmişti. İnsan eli açmamıştı. Düştüğünü, bir kirişin devrildiğini söyledi ama kirişten olmadığını biliyordum. Bir insan önümde kan kaybediyordu; cerrah olarak görevimi yaptım. Ama sonra başka şeyler de yaptım." }
          ],
          effects: {
            flags: { y3_zbyszek_named_halszka: true }
          }
        },
        {
          id: 't_y3_s14_white_hair',
          npcId: 'npc_zbyszek',
          label: 'Beyaz saçların gecesi ve eldivenlerin altı',
          requires: { askedTopic: 't_y3_s14_zbyszek_patient' },
          isConfront: true,
          exchanges: [
            { speaker: 'Varek', text: "Halszka'nın saçları o gece beyaz mıydı?" },
            { action: "Zbyszek gözlerini kapatır." },
            { speaker: 'Zbyszek', text: "Hayır. Koyu, kahverengiye yakındı. Onu tedavi ettiğimde saçlarının arasında beyaz teller vardı; ilk önce kül sandım. O gece, birkaç saat içinde ağardı." },
            { speaker: 'Varek', text: "Sana sormam gereken başka ne var?" },
            { speaker: 'Zbyszek', text: "Halszka'nın eldivenlerini hiç çıkardığını gördün mü? Ben gördüm." },
            { action: "Zbyszek ellerini masanın üzerine koyar." },
            { speaker: 'Zbyszek', text: "Avuçlarında derin yaralar vardı. Parmaklarının bazı yerleri parçalanmıştı. Deri, tırnakların çevresinden açılmıştı. Bir şeyin pençesine benziyordu ama insanın kendi elinde oluşmuş bir yaraya da benzemiyordu." },
            { thought: "Karanlıkta bir şey olmuş. Sonra saçlar beyazlamış, eller parçalanmış. Yıllardır eldivenlerin altında saklanan şey yalnızca soğuk değil." },
            { speaker: 'Varek', text: "O zaman ona ne söyledin?" },
            { speaker: 'Zbyszek', text: "Dinlenmesini. O bana yalnızca ertesi sabah ne hatırladığımı sordu. Hiçbir şey dedim." }
          ],
          effects: {
            clueId: 'clue_white_hair_night',
            flags: { y3_knows_white_hair: true, y3_wolf_weakened: true },
            addNpcNote: { npc_halszka: "Ambar gecesinde koyu saçları saatler içinde ağarmış, avuçları ve tırnak dipleri dönüşüm yaraları gibi parçalanmıştı." }
          }
        },
        {
          id: 't_y3_s14_hlavac_role',
          npcId: 'npc_hlavac',
          label: "Hlavac'ın rolü",
          exchanges: [
            { action: "Varek, meyhanenin diğer köşesinde duran Hlavac'a döner. Çavuş konuşmayı başından beri dinlemektedir." },
            { speaker: 'Varek', text: "Halszka'yı Zbyszek'e sen getirdin. Klara'nın cesedini de aile mezarlığına sen taşıdın. Kim emretti?" },
            { speaker: 'Hlavac', text: "Kimse. Birinin karar vermesi gerekiyordu. O gece bir sürü insan ölüyordu. Ben bir cesedi taşıdım, sonra bir başkasını tedavi ettirdim. Köyün ayakta kalmasını sağlamaya çalıştım." },
            { speaker: 'Varek', text: "Ama bir kadının ölümünü sakladın." },
            { speaker: 'Hlavac', text: "Evet. Çünkü onu saklamasaydım başka insanlar da ölecekti." },
            { speaker: 'Varek', text: "Kendine hâlâ inanıyor musun?" },
            { action: "Hlavac cevap vermez." }
          ]
        },
        {
          id: 't_y3_s14_lenka_night',
          npcId: 'npc_lenka',
          label: "Lenka'nın son tanıklığı",
          exchanges: [
            { action: "Lenka, tezgâhın arkasından çıkar. Varek'in yanına gelir." },
            { speaker: 'Lenka', text: "Klara için haber taşıdım. Ambarın kapısını açmadan önce insanları hazırladık. Halszka'nın bunu bilmemesi mümkün değildi; o gece konağa gidip gelenleri gördüm: Hlavac, Zbyszek, Witek." },
            { speaker: 'Varek', text: "Halszka?" },
            { speaker: 'Lenka', text: "Onu görmedim. Ama kapılar açılmadan önce konağın içinden bir ses geldi: ahşap kırıldı, ardından ağır bir şey yere düştü. Sabah olduğunda Witek'in yüzü bembeyazdı, Hlavac konuşmuyordu, Zbyszek ellerini yıkıyordu. Halszka'nın saçlarıysa... beyazdı." },
            { speaker: 'Varek', text: "Demek ki sen de gördün." },
            { speaker: 'Lenka', text: "O zaman bunun ne anlama geldiğini bilmiyordum. Ama o geceden sonra Klara bir daha görünmedi." }
          ]
        },
        {
          id: 't_y3_s14_dariusz_legacy',
          npcId: 'npc_dariusz',
          label: "Dariusz'un aile mirası",
          requires: { flags: { vranica_authority: 'dariusz' } },
          exchanges: [
            { action: "Dariusz, masadaki konuşmaları sessizce dinlemiştir. Varek'e yaklaşır." },
            { speaker: 'Dariusz', text: "Teyzemin yaralandığını biliyordum. Ama bunun Klara'yla bağlantılı olduğunu bilmiyordum. Yıllardır ona güvenmek istedim." },
            { action: "Dariusz'un eli göğsündeki gümüş zambak broşa gider." },
            { speaker: 'Dariusz', text: "Ailemi korumakla ailemin suçlarını saklamak aynı şey değil. Mülkü devralmak istiyorum — belki de yıllardır miras aldığım şey bu suçtu." },
            { speaker: 'Dariusz', text: "Bodrumu açacağız." },
            { speaker: 'Varek', text: "Halszka izin vermeyecek." },
            { speaker: 'Dariusz', text: "O zaman izin istemeyeceğiz." }
          ]
        },
        {
          id: 't_y3_s14_zbyszek_klara',
          npcId: 'npc_zbyszek',
          label: "Zbyszek'in son itirafı: Klara'nın cesedi",
          requires: { askedTopic: 't_y3_s14_white_hair' },
          isConfront: true,
          exchanges: [
            { action: "Zbyszek ayağa kalkar. Bir süre deri çantasını kapatmakla uğraşır." },
            { speaker: 'Zbyszek', text: "Size bir şey daha söyleyeceğim. O gece Halszka'nın yaralarını sardıktan sonra Hlavac beni bir daha çağırdı. Klara'nın cesedi vardı." },
            { action: "Lenka gözlerini kapatır. Hlavac başını eğmiştir." },
            { speaker: 'Zbyszek', text: "Onu gördüm. Yüzünü tanıdım. Klara'ydı. Bedeninde derin yırtıklar vardı; en ağır yaralar göğsündeydi. Daha önce böyle bir şey görmedim." },
            { speaker: 'Varek', text: "Cesedi nereye götürdünüz?" },
            { speaker: 'Zbyszek', text: "Hlavac götürdü, ben de yardım ettim. Konağın altındaki aile mezarlığına. Halszka öyle istedi." },
            { action: "Zbyszek Varek'e bakar." },
            { speaker: 'Zbyszek', text: "Bana o gece bir şey söyledi. Hiç unutmadım: 'Bir daha kimseye söylemeyeceksiniz.'" },
            { thought: "Üç yıl. Birkaç ölü, bir kapalı mezar, bir kadın ve bir yemin. Artık kaçacak yer kalmadı." }
          ],
          effects: {
            clueId: 'clue_white_hair_night',
            flags: { y3_knows_full_confession: true },
            addNpcNote: { npc_zbyszek: "Göğsü parçalanmış Klara'nın cesedini Hlavac'la birlikte konak altındaki aile mezarlığına taşıdığını itiraf etti." }
          }
        }
      ],
      choices: [
        {
          id: 'c_y3_s14_confront_halszka',
          label: "Zbyszek'in itirafını al ve doğrudan Halszka ile yüzleşmek için Morvan Konağı'na çık",
          nextNode: 'y3_n03_manor',
          effects: {
            flags: { y3_manor_approach: 'evidence' },
            decision: "Zbyszek'in itirafı ve kesin kanıtlarla Morvan Konağı'na çıktı."
          }
        },
        {
          id: 'c_y3_s14_press_hlavac',
          label: "Önce Hlavac'tan konak nöbetinin anahtar düzenini öğrenip Morvan Konağı'na çık",
          nextNode: 'y3_n03_manor',
          effects: {
            flags: { y3_manor_approach: 'hlavac', y3_garrison_ready: true },
            attitude: { npc_hlavac: 4 },
            decision: "Hlavac'ın son desteğini alıp Ardıç Tepesi'ne çıktı."
          }
        },
        {
          id: 'c_y3_s14_force_crypt',
          label: "Dariusz'la birlikte aile mezarlığına erişimi zorlamak üzere Morvan Konağı'na yürü",
          requires: { flags: { vranica_authority: 'dariusz' } },
          nextNode: 'y3_n03_manor',
          effects: {
            flags: { y3_manor_approach: 'force_crypt', y3_dariusz_ally: true },
            attitude: { npc_halszka: -12, npc_dariusz: 8 },
            decision: "Dariusz'un miras hakkıyla bodrum kapısını açtırmak üzere konağa yürüdü."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 15 — MÜHÜRLÜ EŞİK (MORVAN KONAĞI YÜZLEŞMESİ & KUŞATMA)
    // =================================================================
    y3_n03_manor: {
      id: 'y3_n03_manor',
      year: 3,
      season: 'Sonbahar',
      weatherLabel: 'Yükselen Dolunay · Kuşatılmış Salon',
      sceneId: 'morvan_manor',
      weatherEffect: 'embers',
      speakerId: 'npc_halszka',
      discoverNpcs: ['npc_dariusz', 'npc_halszka'],
      sceneNpcs: [
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 20, y: 90, scale: 0.39, flip: false },
        { npcId: 'npc_halszka', label: 'Leydi Halszka', x: 40, y: 89, scale: 0.40, flip: false },
        { npcId: 'npc_hunter', label: 'Cadı Avcısı', x: 60, y: 87, scale: 0.37, flip: true },
        { npcId: 'npc_witek', label: 'Muhafız Witek', x: 78, y: 88, scale: 0.36, flip: true }
      ],
      title: 'Mühürlü Eşik',
      objective: "Leydi Halszka ile eldivenlerin ve Kül Yemini'nin gerçeği üzerine yüzleş; Cadı Avcıları kapıya dayanırken bodruma in.",
      paragraphs: [
        "Ardıç Tepesi'ne çıkan yol, üçüncü sonbaharın dolunayı altında kızıl bir şerit gibi uzanıyordu. Varek ve Dariusz konağın salonuna girdiklerinde pencerelerdeki tahtaların arasından avludan yükselen meşale ışığı sızıyordu. Ebedi Ateş'in Cadı Avcıları tepeye dayanmıştı.",
        "Salonun ortasında şöminenin önündeki mumların çoğu sonuna kadar erimiş, fitilleri is bırakarak titriyordu. Klara'nın portresindeki siyah tül bu kez bir kenarından aralanmıştı. Kiler kapısının önünde taş havan devrilmiş, kurutulmuş mor kurtboğan yaprakları taş zemine saçılmıştı.",
        "Leydi Halszka Morvan, merdiven altındaki ağır meşe bodrum kapısının yanında ayakta duruyordu. Beyaz saçları omuzlarından düşmüştü; soluk alıp verişi ilk kez ölçülü değildi. Varek'i ve Dariusz'u görünce kaçmaya çalışmadı.",
        {
          speaker: 'Halszka',
          text: "Zbyszek konuştu demek. Hlavac da susmadı. Öyleyse bu evde artık nezakete yer kalmadı."
        }
      ],
      conditionalParagraphs: [
        {
          cond: { notFlags: { vranica_authority: 'dariusz' } },
          text: "Dariusz arka bahçe kapısından gizlice tırmanıp salona Varek'le aynı anda ulaşmıştı; nefesi kesik ama yüzü kararlıydı."
        },
        {
          cond: { flags: { y3_challenged_hunters: true } },
          text: "Avlu kapısına inen balta darbeleri salonun taş zeminini sarsıyordu; meydanda karşı çıktığın Cadı Avcıları içeri girmek için dakikalar sayıyordu."
        }
      ],
      hotspots: [
        {
          id: 'hs_y3_s15_portrait',
          label: 'Tülü Aralanmış Klara Portresi',
          x: 24,
          y: 25,
          observation: "Siyah tülün köşesi kenara çekilmiş, Klara Morvan'ın solgun yüzü ilk kez yarım da olsa açığa çıkmıştı. Altındaki yas mumlarından geriye yalnızca katman katman donmuş balmumu ve sönmek üzere olan iki kısa fitil kalmıştı."
        },
        {
          id: 'hs_y3_s15_herbs',
          label: 'Devrilmiş Taş Havan ve Mor Kurtboğan Kalıntıları',
          x: 56,
          y: 44,
          observation: "Kiler eşiğinde taş havan yan yatmış, içi koyu mor kurtboğan ezmesiyle sıvanmıştı. Halszka bu akşam dozu yetiştirememiş — ya da artık zehir kanındaki yemini bastırmaya yetmiyor. Rafta kalmış taze bir demet kurtboğan ile yoğunlaştırılmış bir şişe Lanetli Yağı alıp kemerine taktın.",
          effects: {
            addItems: { wolfsbane: 1, oil_relict: 1 },
            flags: { y3_wolf_weakened: true }
          }
        },
        {
          id: 'hs_y3_s15_door',
          label: 'Kilidi Açık Meşe Bodrum Kapısı',
          x: 86,
          y: 70,
          observation: "Ağır meşe kapının demir sürgüsü bu kez açık bırakılmıştı. İç yüzeyde, ahşabın derinliğine işlemiş uzun tırnak çizikleri fener ışığında net biçimde seçiliyordu; aşağıdan soğuk taş ve pas kokusu vuruyordu."
        }
      ],
      topics: [
        {
          id: 't_y3_s15_gloves_off',
          npcId: 'npc_halszka',
          label: "Eldivenleri ve Kül Yemini'ni Halszka'nın yüzüne koy",
          isConfront: true,
          exchanges: [
            { speaker: 'Varek', text: "Zbyszek ambar gecesi seni sardığını anlattı. O gece koyu saçların saatler içinde ağarmış. Avuçların ve tırnak diplerin parçalanmış. Eldivenlerini çıkar, Halszka." },
            { action: "Halszka bir an durur. Ardından yavaşça siyah deri eldivenlerini sıyırıp şömine rafına bırakır. Avuç içleri derin beyaz yara izleriyle bölünmüş, tırnak dipleri kararmıştır." },
            { speaker: 'Halszka', text: "Nilfgaard öncüleri tepeye dayanmıştı, Witcher. Klara ambarı açıp herkesi karanlığa sürmek istedi. Bu toprak, bu ev, yüz yıllık eşik bir gecede yanacaktı. Nine Wrona'dan eski sözü aldım: kan, kül ve eşik." },
            { speaker: 'Dariusz', text: "Yemini sen ettin. Klara değil... sen." },
            { speaker: 'Halszka', text: "Toprağı korumak için kendi kanımı koydum. Eşiği geçenleri durduracak bir pençe istedim. O gece ilk kez dönüştüğümde karanlıkta ne insan seçtim ne kardeş. Klara ambara geri döndüğünde... sabah onu taşların üstünde bulana kadar kimi parçaladığımı bilmiyordum." },
            { action: "Dariusz bir adım geri sendeler. Halszka'nın omuzları ilk kez öne çöker; kolundaki damarlar koyulaşarak gerilir." },
            { speaker: 'Halszka', text: "Üç yıldır her dolunayda kendimi aşağıya zincirledim. Kurtboğan ezdim. Zincir tutmadığında Hlavac izleri sildi. Şimdi ay yeniden yükseliyor ve avlu kapısını kırıyorlar. Aşağı iniyorum — peşimden gelirsen gümüşünü hazır tut, Witcher." }
          ],
          effects: {
            unlockBestiary: ['werewolf'],
            flags: { y3_halszka_confessed: true, y3_wolf_weakened: true },
            addNpcNote: { npc_halszka: "Eldivenlerini çıkardı ve Kül Yemini'ni bizzat kendisinin ettiğini, ilk dönüşüm gecesi karanlıkta kardeşi Klara'yı öldürdüğünü itiraf etti." }
          }
        },
        {
          id: 't_y3_s15_dariusz_shock',
          npcId: 'npc_dariusz',
          label: "Dariusz'la yüzleş: Ailenin gerçek mirası",
          exchanges: [
            { speaker: 'Dariusz', text: "Klara'nın mezarı yıllardır ayaklarımın altındaymış. Ve onu öldüren şey, her akşam mumlarını yakan kadınmış." },
            { speaker: 'Varek', text: "Ay yükseldiğinde aşağıda teyzen değil, bir Kurtadam olacak." },
            { speaker: 'Dariusz', text: "Biliyorum. Yine de aşağıya seninle ineceğim. Bu aile bu karanlığı yalnız kendi başına gömebilir." }
          ]
        },
        {
          id: 't_y3_s15_witek_loyalty',
          npcId: 'npc_witek',
          label: "Witek'e kapıyı ve bodrumu sor",
          exchanges: [
            { speaker: 'Witek', text: "Her dolunayda merdiven kapısını dışarıdan ben sürgüledim, Witcher. İçeriden gelen sesi duydum ama hiç açmadım. Şimdi Cadı Avcıları avluda." },
            { speaker: 'Varek', text: "Yolumdan çekil, Witek. Bu senin kavgandan büyük." },
            { speaker: 'Witek', text: "Leydi aşağı indi. Kapıyı mümkün olduğunca tutacağım, ama uzun dayanmaz." }
          ]
        },
        {
          id: 't_y3_s15_hunter_breach',
          npcId: 'npc_hunter',
          label: 'Kapıyı zorlayan Cadı Avcısına karşılık ver',
          exchanges: [
            { action: "Giriş kapısının menteşesi çatırdar; aralıktan kızıl alevli Cadı Avcısı'nın yüzü ve meşale dumanı görünür." },
            { speaker: 'Cadı Avcısı', text: "Yoldan çekil, Witcher! Bu konaktaki cadılık bu gece ateşle temizlenecek. Leydi'yi bize ver!" },
            { speaker: 'Varek', text: "Aşağıdaki şeyle ateşle değil, gümüşle konuşulur. İçeri girerseniz hiçbiriniz sağ çıkamazsınız." },
            { speaker: 'Cadı Avcısı', text: "Öyleyse önce seni geçeriz!" }
          ],
          effects: { unlockBestiary: ['witch_hunters'] }
        }
      ],
      choices: [
        {
          id: 'c_y3_s15_fight_hunters',
          label: "Çeliği çek; salona dalan Ebedi Ateş Cadı Avcılarını durdur ve bodruma in",
          tag: 'Savaş',
          effects: { unlockBestiary: ['witch_hunters'] },
          combat: {
            enemyId: 'witch_hunters',
            weakenedFlag: 'y3_garrison_ready',
            introText: "Konağın ağır giriş kapısı gürültüyle devrildi. Kızıl alevli Cadı Avcıları kalkan ve baltalarla salona dolarken Varek bodrum merdiveninin önüne geçip çeliğini çekti.",
            victoryNode: 'y3_n04_cellar',
            victoryEffects: {
              flags: { y3_siege_way: 'steel', y3_hunters_beaten: true },
              reputation: { church: -15 },
              decision: "Morvan Konağı'nı basan Ebedi Ateş Cadı Avcılarını salonda durdurup bodruma indi."
            }
          }
        },
        {
          id: 'c_y3_s15_bar_doors',
          label: "Hlavac ve Dariusz'un adamlarına salon kapısını sürgület; çarpışmadan bodruma in",
          requires: { anyFlag: ['y3_hlavac_ally', 'y3_dariusz_ally', 'y3_garrison_ready'] },
          nextNode: 'y3_n04_cellar',
          effects: {
            flags: { y3_siege_way: 'barred' },
            decision: "Müttefikleriyle salon kapısını tutup kan dökmeden konak bodrumuna indi."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 16A — TAŞIN ALTINDAKİ YEMİN (KONAK BODRUMU & KURTADAM)
    // =================================================================
    y3_n04_cellar: {
      id: 'y3_n04_cellar',
      year: 3,
      season: 'Sonbahar',
      weatherLabel: 'Dolunay Zirvesi · Taş Tonozlar',
      sceneId: 'manor_cellar',
      weatherEffect: 'candle',
      speakerId: 'npc_halszka',
      sceneNpcs: [
        { npcId: 'npc_wrona', label: 'Nine Wrona', x: 15, y: 90, scale: 0.37, flip: false, requires: { flags: { y1_nine_fate: 'hidden' } } },
        { npcId: 'npc_halszka', label: 'Leydi Halszka', x: 38, y: 86, scale: 0.38, flip: false },
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 66, y: 88, scale: 0.38, flip: true },
        { npcId: 'npc_witek', label: 'Muhafız Witek', x: 86, y: 89, scale: 0.36, flip: true }
      ],
      title: 'Taşın Altındaki Yemin',
      objective: "Konak bodrumundaki prangaları, zemin ızgarasını ve kilitli aile mezarlığını gör; dönüşen Leydi Halszka'yı durdur.",
      paragraphs: [
        "Taş merdivenlerden inildiğinde rutubetli, soğuk tonozların kokusu Varek'in yüzüne vurdu. Duvardaki tek yağ feneri nemli taşlara uzun gölgeler düşürüyordu. Sol duvarda ağır iki demir pranga, ortada parmaklıklı hücre ve yere gömülü kalın bir demir ızgara, sağ dipte ise zincirle kilitlenmiş kemerli aile mezarlığı kapısı duruyordu.",
        "Halszka sol duvarın önünde diz çökmüş, çıplak ve yaralı bileğini demir prangaya geçirmeye uğraşıyordu. Siyah elbisesinin omuz dikişleri gerilerek çatlamış, çenesi kasılmıştı. Göz bebekleri sarı bir çizgiye daralıyordu.",
        {
          speaker: 'Halszka',
          text: "Yaklaşma, Dariusz... Halka tutmuyor. Bu gece kurtboğan yetmedi."
        }
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y1_nine_fate: 'hidden' } },
          text: "Merdiven gölgesinden tanıdık bir baston sesi geldi. Nine Wrona tonozun eşiğinde durmuş, taş duvara çakılı prangalara bakıyordu: 'Üçüncü güz dolunayı, Leydi. Demir artık sözünü tutmaz.'"
        },
        {
          cond: { flags: { klara_spirit: 'bound' } },
          text: "Zemin soğuğu keskinleşti; doğu tarlasında bağı çözülmemiş ruhun ağırlığı mezarlık kemerinin ardında bile hissediliyordu."
        }
      ],
      hotspots: [
        {
          id: 'hs_y3_s16_shackles',
          label: 'Sol Duvardaki İki Ağır Demir Pranga',
          x: 18,
          y: 62,
          observation: "Demir halkaların içi yıllar boyu sürtünmekten parlamış, kenarlarına kurumuş kan ve koyu mor kurtboğan merhemi sinmişti. Bu prangalar bir tutsak için değil, Leydi Halszka'nın her dolunayda kendini kilitlemesi için dövülmüştü. Duvar pimlerinden biri çatlamış; birkaç saniye içinde taştan kurtulacak.",
          effects: { flags: { y3_wolf_weakened: true } }
        },
        {
          id: 'hs_y3_s16_grate',
          label: 'Parmaklıklı Hücre ve Demir Zemin Izgarası',
          x: 54,
          y: 72,
          observation: "Ağır demir ızgaranın kenarlarında soluk beyaz kireç tozu ve eski kenevir lifleri kalmıştı. Altındaki taş kanal doğrudan Kara Sazlık deresine açılıyordu — zincirin koptuğu karanlık gecelerin izi buradan bataklığa taşınmıştı."
        },
        {
          id: 'hs_y3_s16_crypt',
          label: 'Asma Kilitli Aile Mezarı Kemeri ve Taş Lahitler',
          x: 82,
          y: 56,
          observation: "Demir parmaklıkların ardında, Morvan lahitlerinin en yenisi isimsiz taş bir kapakla örtülmüştü. Taşın kenarına eski dokuma bir mezar örtüsünün yırtık ucu sıkışmıştı — bataklıktaki Mezar Cadısı'ndan çıkan kumaşla birebir aynı dokuma. Klara Morvan üç yıldır burada yatıyordu.",
          clueId: 'clue_cellar_truth',
          effects: { flags: { y3_saw_klara_tomb: true } }
        }
      ],
      topics: [
        {
          id: 't_y3_s16_halszka_last',
          npcId: 'npc_halszka',
          label: "Dönüşmeden önce Halszka'yla son kez konuş",
          exchanges: [
            { speaker: 'Varek', text: "Bunun burada biteceğini biliyordun." },
            { speaker: 'Halszka', text: "Üç yıldır her ay bekledim... Ya ben duracaktım ya da biri beni durduracaktı. Ama toprağı bırakmadım, Witcher. Vranica hâlâ ayakta." },
            { speaker: 'Varek', text: "Buna ayakta kalmak diyorsan." },
            { action: "Halszka'nın bileğindeki demir halka taştan keskin bir çatırtıyla kopar; omuz kemikleri bükülürken boğuk, insan sesinden uzaklaşan bir hırıltı tonozları doldurur." }
          ]
        },
        {
          id: 't_y3_s16_dariusz_oath',
          npcId: 'npc_dariusz',
          label: "Dariusz'la Kül Yemini'nin bedelini konuş",
          exchanges: [
            { speaker: 'Dariusz', text: "Yemin hanenin kanıyla bağlandı. Eğer o ölürse yemin biter... ya da başka bir Morvan kanı yükü devralırsa." },
            { speaker: 'Varek', text: "Aklından bile geçirme, Dariusz. Önce bu geceden sağ çıkmamız gerekiyor." },
            { speaker: 'Dariusz', text: "Gümüşünü hazırla, Witcher. Sonrasında kararı birlikte göreceğiz." }
          ]
        },
        {
          id: 't_y3_s16_wrona_threshold',
          npcId: 'npc_wrona',
          label: "Eşikte duran Nine Wrona'ya sor",
          requires: { flags: { y1_nine_fate: 'hidden' } },
          exchanges: [
            { speaker: 'Varek', text: "Yemini sen öğrettin, Nine. Şimdi nasıl duracak?" },
            { speaker: 'Nine', text: "Ya gümüşle kesilir, kan soğur ve söz biter. Ya da aynı soyun başka bir kanı gönüllü öne çıkar. Üçüncüsü de senin yolun, Witcher: arkanı dönüp gitmek." },
            { speaker: 'Varek', text: "Hiçbiri temiz değil." },
            { speaker: 'Nine', text: "Bu köyde temiz olan son kişi üç kış önce toprağa girdi." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y3_s16_boss_prepared',
          label: "Kurtboğan tozunu fener alevine savurup yaratığın yenilenmesini boz ve gümüş kılıcı çek",
          tag: 'Savaş',
          requires: { items: ['wolfsbane'] },
          effects: {
            removeItems: { wolfsbane: 1 },
            flags: { y3_wolf_weakened: true },
            unlockBestiary: ['werewolf']
          },
          combat: {
            enemyId: 'werewolf',
            weakenedFlag: 'y3_wolf_weakened',
            introText: "Acı mor kurtboğan dumanı taş tonozlara yayıldı. Duvar prangasından kopan iri, koyu gri postlu Kurtadam dumanın içinde tökezleyip boğuk bir ulumayla üzerine atıldı.",
            victoryNode: 'y3_n04b_judgment',
            victoryEffects: {
              flags: { y3_werewolf_beaten: true },
              decision: "Konak bodrumunda kurtboğan dumanı ve gümüş kılıçla Kurtadam'ı alt etti."
            }
          }
        },
        {
          id: 'c_y3_s16_boss_silver',
          label: "Gümüş kılıcı çek; prangalarını kıran Kurtadam'ı taş tonozların altında durdur",
          tag: 'Savaş',
          effects: { unlockBestiary: ['werewolf'] },
          combat: {
            enemyId: 'werewolf',
            weakenedFlag: 'y3_wolf_weakened',
            introText: "Taş duvardaki son demir halka koptu. Leydi Halszka'nın yerinde artık arka ayakları üstünde yükselen, sarı gözlü iri bir Kurtadam duruyordu. Varek gümüş kılıcını kaldırıp taş zemine yerleşti.",
            victoryNode: 'y3_n04b_judgment',
            victoryEffects: {
              flags: { y3_werewolf_beaten: true },
              decision: "Konak bodrumunda dönüşen Leydi Halszka'yı gümüş kılıçla yere serdi."
            }
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 16B — SON HÜKÜM (ÜÇ FİNAL SEÇİMİ)
    // =================================================================
    y3_n04b_judgment: {
      id: 'y3_n04b_judgment',
      year: 3,
      season: 'Sonbahar',
      weatherLabel: 'Sessiz Tonoz · Son Karar',
      sceneId: 'manor_cellar',
      weatherEffect: 'candle',
      speakerId: 'npc_halszka',
      sceneNpcs: [
        { npcId: 'npc_wrona', label: 'Nine Wrona', x: 15, y: 90, scale: 0.37, flip: false, requires: { flags: { y1_nine_fate: 'hidden' } } },
        { npcId: 'npc_halszka', label: 'Leydi Halszka', x: 38, y: 86, scale: 0.38, flip: false },
        { npcId: 'npc_dariusz', label: 'Dariusz Morvan', x: 68, y: 88, scale: 0.38, flip: true }
      ],
      title: 'Son Hüküm',
      objective: "Taşların üzerinde güçlükle nefes alan Halszka'nın ve Kül Yemini'nin akıbetine son kez karar ver.",
      paragraphs: [
        "Gümüş namlu yaratığın direncini kırdığında tonozları dolduran hırıltı yavaş yavaş kesildi. Koyu gri post çekildi, çene daraldı; taşların üzerinde yaralı, insan hâline dönmüş Leydi Halszka Morvan kaldı. Varek'in gümüş kılıcı hâlâ elindeydi.",
        {
          speaker: 'Halszka',
          text: "Bunca yıldır bunu bekliyordum. Birinin sonunda dur demesini."
        },
        {
          speaker: 'Dariusz',
          text: "Teyze..."
        },
        {
          speaker: 'Halszka',
          text: "Dariusz, beni affetmeni istemiyorum. Yalnızca Klara'yı unutma."
        }
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y1_nine_fate: 'hidden' } },
          text: "Nine Wrona eşikte hareketsiz duruyor, gümüş kılıcın ucuna değil Varek'in gözlerine bakıyordu."
        }
      ],
      hotspots: [],
      topics: [
        {
          id: 't_y3_s16b_dariusz_offer',
          npcId: 'npc_dariusz',
          label: "Dariusz'un kan bedeli teklifini dinle",
          exchanges: [
            { action: "Dariusz öne çıkıp Halszka'nın yanına diz çöker." },
            { speaker: 'Dariusz', text: "Ben kabul ediyorum. Yıllarca ailemin ne olduğunu bilmeden yaşadım, artık biliyorum." },
            { speaker: 'Halszka', text: "Hayır. Bunu yapmayacaksın. Bunun ne demek olduğunu anlamıyorsun." },
            { speaker: 'Dariusz', text: "Sen anladığını sanıyordun. Sonunda ne oldu? Klara için — bana zaten bunu bıraktın." },
            { speaker: 'Varek', text: "Bunu yaparsan geri dönüşü olmayacak. Klara senin de kendini mahvetmeni istemezdi." },
            { speaker: 'Dariusz', text: "Bunu hiçbir zaman öğrenemeyeceğiz." }
          ]
        },
        {
          id: 't_y3_s16b_walk_talk',
          npcId: 'npc_halszka',
          label: "Halszka'ya bu köyün yükünü sor",
          exchanges: [
            { speaker: 'Halszka', text: "Eğer kılıcı indirmezseniz... çekip gidecek misiniz?" },
            { speaker: 'Varek', text: "Burada kalan herkes bir seçim yaptı. Belki de artık sonuçlarıyla kendi başınıza yaşamanız gerekiyor." },
            { speaker: 'Dariusz', text: "Yaşayan insanlar var." },
            { speaker: 'Varek', text: "Üç yıldır onlara bunu anlatmaya çalışıyorum." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y3_final_silver',
          label: "Gümüş kılıcı indir; Halszka'yı öldür ve Kül Yemini'ni sona erdir",
          ending: 'auto',
          effects: {
            flags: { y3_final_choice: 'silver' },
            decision: "Gümüş kılıçla Halszka'nın hayatını ve Kül Yemini'ni sona erdirdi."
          }
        },
        {
          id: 'c_y3_final_blood',
          label: "Geri çekil; Dariusz'un kendi kanıyla Kül Yemini'ni devralmasına izin ver",
          ending: 'auto',
          effects: {
            flags: { y3_final_choice: 'blood' },
            decision: "Dariusz'un kendi kanıyla Kül Yemini'ni Halszka'dan devralmasına izin verdi."
          }
        },
        {
          id: 'c_y3_final_ash',
          label: "Kılıcını kınına yerleştir; müdahale etmeden Vranica'dan ayrıl",
          ending: 'auto',
          effects: {
            flags: { y3_final_choice: 'ash' },
            decision: "Kılıcını kınına soktu ve Vranica'yı kendi kararlarıyla baş başa bırakıp ayrıldı."
          }
        }
      ]
    }
  });

  // ===================================================================
  // ÜÇ ANA SON
  // ===================================================================
  STORY.registerEndings({
    ending_silver: {
      id: 'ending_silver',
      title: 'Gümüş Hakkı',
      subtitle: 'Final I · Bir canavarın ölümü, bir ailenin sonu',
      paragraphs: [
        "Varek bir an tereddüt etti. Ardından gümüş kılıcını kaldırdı: 'Bu, Klara için.' Kılıç indiğinde Halszka'nın bedeni taşların üzerinde hareketsiz kaldı.",
        "Kül Yemini sona erdi. Konağın üzerinde yıllardır hissedilen doğaüstü baskı bir anda kayboldu.",
        "Son görüntü, Morvan Konağı'nın salonuydu. Siyah tül portreden kaldırılmıştı; Klara'nın yüzü artık açıkça görülüyor, altındaki mumların çoğu sönmüş duruyordu. Dariusz bir süre portrenin önünde durdu, ardından pencere tahtalarından birini söktürmek için Witek'i çağırdı. İçeri ilk kez gün ışığı girdi.",
        "Üç yolun da ortak noktası, Klara'nın geçmişte verdiği kararın artık değiştirilemeyecek olmasıydı. Hiçbir karar, savaşın son kışındaki o geceyi geri getiremezdi."
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { klara_spirit: 'bound' } },
          text: "Klara'nın ruhu hâlâ çavdar tarlasına bağlı olduğu için yeminle birlikte bağı çözüldü. Öğle güneşinin altında son kez göründü; bu defa konuşmadı, bir süre tarlaya baktı ve ardından kayboldu."
        }
      ]
    },
    ending_blood: {
      id: 'ending_blood',
      title: 'Kan Bedeli',
      subtitle: 'Final II · Bir canavar ölmez, yalnızca başka bir bedende yaşar',
      paragraphs: [
        "Dariusz, Halszka'nın yanına diz çöküp kendi kanını Halszka'nınkiyle birleştirdi. Kül Yemini'nin eski bağı yeniden kuruldu; Morvan soyundan gelen yeni taşıyıcı yemin yükünü kabul etti.",
        "Kül Yemini Halszka'dan ayrılıp Dariusz'a geçti. Halszka'nın beyaz saçları eski rengine dönmese de gözlerindeki vahşi ifade söndü. Dariusz birkaç saniye hareketsiz kaldı, ardından başını kaldırıp sordu: 'Bitti mi?'",
        "Son görüntü, Morvan Konağı'nın bodrumuydu. Dariusz, duvara çakılı iki ağır prangaya baktı, ardından bileklerini zincirlere geçirdi: 'Bu kez kapıyı kendim kilitleyeceğim.' Witek kapıyı kapattı. Varek merdivenlerden çıkarken arkadan metalin taşa sürtünme sesini duydu.",
        "Üç yolun da ortak noktası, Klara'nın geçmişte verdiği kararın artık değiştirilemeyecek olmasıydı. Varek bir insanı kurtarmış, ama bedeli yalnızca başka bir bedene taşımıştı."
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y1_nine_fate: 'hidden' } },
          text: "Eşikte duran Nine Wrona tek bir cümleyle yanıt verdi: 'Hayır, çocuk. Şimdi başlıyor.'"
        }
      ]
    },
    ending_ash: {
      id: 'ending_ash',
      title: 'Kül',
      subtitle: 'Final III · İnsanların kendi kararlarının içinde kaybolması',
      paragraphs: [
        "Varek kılıcını kaldırmak yerine kınına yerleştirdi. Halszka 'Beni öldürmeyecek misiniz?' diye sorduğunda yanıtı kısaydı: 'Hayır. Çünkü neye karar vermem gerektiğini artık sizin kadar iyi bilmiyorum. Burada kalan herkes bir seçim yaptı; artık sonuçlarıyla yaşamaları gerekiyor.'",
        "Kül Yemini bozulmadı. Halszka iyileştikten sonra yeniden konağa döndü ve dolunay gecelerinde dönüşümler devam etti.",
        "Varek, Kara Sazlık'ın gerisindeki patikada ilerlerken atının nalları çamura gömüldü; arkasında köyün evlerinden yükselen dumanı gördü. Uzakta bir kuzgun öttü. Varek arkasına bakmadı.",
        "O gece Vranica'da bir ışık yanmaya devam etti. Morvan Konağı'nın penceresinde, siyah tülle örtülü olmayan genç bir kadının portresi vardı. Altında bir mum yanıyordu. Bir süre sonra ışık söndü."
      ],
      conditionalParagraphs: []
    }
  });

  // ===================================================================
  // DİNAMİK SON ÇÖZÜMLEYİCİ
  // ===================================================================
  STORY.resolveEnding = function (state, finalChoiceId) {
    var st = state || {};
    var flags = st.flags || {};

    if (finalChoiceId === 'c_y3_final_silver' || flags.y3_final_choice === 'silver') {
      return 'ending_silver';
    }
    if (finalChoiceId === 'c_y3_final_blood' || flags.y3_final_choice === 'blood') {
      return 'ending_blood';
    }
    if (finalChoiceId === 'c_y3_final_ash' || flags.y3_final_choice === 'ash') {
      return 'ending_ash';
    }
    return 'ending_ash';
  };

  // ===================================================================
  // DİNAMİK KADER SATIRLARI (12 KARAKTER)
  // ===================================================================
  STORY.buildEndingFates = function (state) {
    var st = state || {};
    var flags = st.flags || {};
    var rep = st.reputation || {};
    var ending = st.activeEnding || STORY.resolveEnding(st, null);
    var lines = [];

    // 1. Varek
    if (ending === 'ending_silver') {
      lines.push("Varek: Kontratı tamamladı; ancak bu kez bir canavarın ödülüyle değil, verdiği hükmün ağırlığıyla Vranica'dan ayrıldı.");
    } else if (ending === 'ending_blood') {
      lines.push("Varek: Bir insanı kurtarmak için başka bir insanı lanetin taşıyıcısı hâline getirdi; kontratı bitirmedi, yalnızca bedelini değiştirdi.");
    } else {
      lines.push("Varek: Kontratın asıl sorununu çözmeden Vranica'dan ayrıldı; arkasına bakmadı ama bu köyü hiç unutmadı.");
    }

    // 2. Leydi Halszka Morvan
    if (ending === 'ending_silver') {
      lines.push("Leydi Halszka Morvan: Taş tonozların altında gümüşle öldü; Kül Yemini onunla birlikte sona erdi.");
    } else if (ending === 'ending_blood') {
      lines.push("Leydi Halszka Morvan: Lanetten kurtulup hayatta kaldı; ancak Klara'nın ölümünün ve Dariusz'un yeni kaderinin suçluluğuyla yaşamaya devam etti.");
    } else {
      lines.push("Leydi Halszka Morvan: Hayatta kaldı; Kurtadam olarak yaşamaya ve her dolunayda dönüşümlerini bastırmaya çalışmayı sürdürdü.");
    }

    // 3. Dariusz Morvan
    if (ending === 'ending_silver') {
      lines.push("Dariusz Morvan: Morvan mirasının sorumluluğunu devraldı; portrenin tülünü kaldırdı ve konağı yeniden açmakla terk etmek arasında kendi yolunu çizdi.");
    } else if (ending === 'ending_blood') {
      lines.push("Dariusz Morvan: Kül Yemini'nin yeni Kurtadam taşıyıcısı oldu; ilk dönüşümünü bekleyerek bodrumdaki prangaları kendi bileğine geçirdi.");
    } else {
      lines.push("Dariusz Morvan: Halasının sırrını öğrendikten sonra mülk mücadelesini sürdürdü; sonunda onu korumakla durdurmak arasında kendi kararını vermek zorunda kaldı.");
    }

    // 4. Çavuş Bogdan Hlavac
    if (ending === 'ending_silver') {
      lines.push("Çavuş Hlavac: Örtbası ve Klara'nın cesedini taşıdığını kabul etti; artık uğruna susacağı bir Leydi kalmamıştı.");
    } else if (ending === 'ending_blood') {
      lines.push("Çavuş Hlavac: Dariusz'un korunmasında görev aldı; savaş kışındaki hatasını bir kez daha tekrarlamak istemedi.");
    } else {
      lines.push("Çavuş Hlavac: Eski düzeni ayakta tutmaya çalıştı; ancak ortaya dökülen itiraflar yüzünden halkın güvenini kaybetti.");
    }

    // 5. Zbyszek Kamień
    if (ending === 'ending_silver') {
      lines.push("Zbyszek Kamień: İtirafını sürdürdü; eski bir ordu cerrahı olarak savaş dönemi kararlarıyla yüzleşti.");
    } else if (ending === 'ending_blood') {
      lines.push("Zbyszek Kamień: Yeni taşıyıcının fiziksel durumunu izlemeyi üstlendi; yaşlı bir cerrah olarak yeniden ağır bir sorumluluk aldı.");
    } else {
      lines.push("Zbyszek Kamień: Daha fazla örtbasın parçası olmak istemediği için alet çantasını toplayıp köyden uzaklaştı.");
    }

    // 6. Nine Wrona
    if (flags.y1_nine_fate === 'handed_over') {
      lines.push("Nine Wrona: İlk yıl Ebedi Ateş muhafızlarına teslim edildi ve kışı göremedi; Kül Yemini'ne dair son uyarıları tahta atın içindeki notta kaldı.");
    } else if (ending === 'ending_silver') {
      lines.push("Nine Wrona: Yemin sona erdiğinde Vranica'dan ayrıldı; Kuzgun Kulübesi sessizliğe büründü.");
    } else if (ending === 'ending_blood') {
      lines.push("Nine Wrona: Yeminin Dariusz'a geçmesini kabul etmedi; ama yeni bağ kurulmuştu ve ormana çekilip uzaklaştı.");
    } else {
      lines.push("Nine Wrona: Bir süre daha orman kenarında kaldı, ardından Vranica'nın külünü geride bırakmaya karar verdi.");
    }

    // 7. Lenka
    if (ending === 'ending_silver') {
      lines.push("Lenka: Kırık Testi'nde çalışmayı sürdürdü; ama Klara'nın hikâyesini ve ambar gecesini artık saklamadı.");
    } else if (ending === 'ending_blood') {
      lines.push("Lenka: Dariusz'un sırrını bilen az sayıdaki kişiden biri oldu; tezgâhının arkasında sessizce kalmayı sürdürdü.");
    } else {
      lines.push("Lenka: Geçmişe dair bildiklerini saklamayı bıraktı ve Vranica'dan ayrılma planları yapmaya başladı.");
    }

    // 8. Dorota
    if (ending === 'ending_silver') {
      lines.push("Dorota: Klara'nın mezarını ziyaret etti; savaş kışından beri taşıdığı suçluluk ilk kez hafifledi.");
    } else if (ending === 'ending_blood') {
      lines.push("Dorota: Klara'nın huzur bulmasını diledi; Dariusz'un üstlendiği yeni kaderi ağır bir haksızlık olarak gördü.");
    } else {
      lines.push("Dorota: Köyden uzaklaştı; ama Klara'nın ambar kapısını açtığı o geceyi hiç unutmadı.");
    }

    // 9. Witek
    if (ending === 'ending_silver') {
      lines.push("Witek: Konağı terk etmedi ve Dariusz'un hizmetine girdi; eski suskun sadakatinin yerini yeni bir sorumluluk aldı.");
    } else if (ending === 'ending_blood') {
      lines.push("Witek: Dariusz'un hizmetine girdi; konağın bodrumundaki demir zincirler ve ağır kapı onun eliyle yeniden kilitlenmeye başladı.");
    } else {
      lines.push("Witek: Leydi Halszka'ya sadık kaldı ve Morvan Konağı'nın sırrını korumaya devam etti.");
    }

    // 10. Jurek
    if (ending === 'ending_silver') {
      lines.push("Jurek: Kireç çuvallarını tahıl karşılığı taşıdığını itiraf etti ve ailesinin o kış elde ettiği çıkarı kabul etti.");
    } else if (ending === 'ending_blood') {
      lines.push("Jurek: Morvan ailesine malzeme taşımaya devam etti; fakat artık neye yardım ettiğini biliyordu.");
    } else {
      lines.push("Jurek: Ailesini ve değirmeni korumak için sessiz kalmayı sürdürdü.");
    }

    // 11. Rahip Ignacy
    if (ending === 'ending_silver') {
      if ((rep.church || 0) >= 45 || flags.y1_nine_fate === 'handed_over') {
        lines.push("Rahip Ignacy: Köydeki taş sunağın başında etkisini korudu ve yaşananları Ebedi Ateş'in uyarısı olarak anlattı.");
      } else {
        lines.push("Rahip Ignacy: Konaktaki gerçekler ortaya çıkınca cadı avı vaazları karşılığını yitirdi; köydeki etkisini kaybetti.");
      }
    } else if (ending === 'ending_blood') {
      lines.push("Rahip Ignacy: Yeni bir doğaüstü tehdidin sürdüğünden kuşkulanarak Ebedi Ateş'in Vranica üzerindeki baskısını artırdı.");
    } else {
      lines.push("Rahip Ignacy: Köydeki belirsizlikten güç alarak Ebedi Ateş'in meydandaki otoritesini daha da sertleştirdi.");
    }

    // 12. Cadı Avcısı
    if (ending === 'ending_silver') {
      if (flags.y3_hunters_beaten || flags.y1_hunters_fought) {
        lines.push("Cadı Avcısı: Varek'le yaşadığı çatışmalardan sonra Vranica'daki etkisini yitirip köyden ayrıldı.");
      } else {
        lines.push("Cadı Avcısı: Ebedi Ateş'in gözü olarak Vranica çevresindeki devriyelerine devam etti.");
      }
    } else if (ending === 'ending_blood') {
      lines.push("Cadı Avcısı: Konaktaki sırrın bitmediğini sezerek yeni taşıyıcının peşine düştü.");
    } else {
      lines.push("Cadı Avcısı: Vranica'da ve çevre yollarda Ebedi Ateş baskısını sürdürdü.");
    }

    return lines;
  };
})();
