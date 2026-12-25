window.WITCHER_APP = window.WITCHER_APP || {};

(function () {
  var STORY = window.WITCHER_APP.STORY;

  // ===================================================================
  // ARA BÖLÜM: YIL I → YIL II
  // ===================================================================
  STORY.registerInterlude('interlude_y1_y2', {
    id: 'interlude_y1_y2',
    title: 'Kışın Örttüğü Kül',
    subtitle: 'Yıl I → Yıl II · Vranica Kışı',
    nextNode: 'y2_n01_rye',
    targetYear: 2,
    targetSeason: 'Yaz Başı',
    paragraphs: [
      "Varek o kışı Pontar boyunca, buz tutmuş iskelelerin ve terk edilmiş değirmenlerin arasındaki birkaç küçük kontratla geçirdi. Kılıçlarını temizledi, yaralarını sardı ama Vranica'nın çamuru zırhının ek yerlerinden kolay çıkmadı: kireç kokan bir ceset, örtülü bir kadın portresi ve karın altında hâlâ dumanı tüten bir ambar.",
      "Bahar geç geldi. Kış boyunca yağan kar çekildiğinde güney yolundan geçen tüccarlar Vranica'da kayıpların tamamen durmadığını, ama köyün asıl konuşulan meselesinin artık bataklık değil, doğudaki çavdar tarlası olduğunu anlattı.",
      "Güneş tam tepedeyken sararmış başakların arasında beyaz bir siluet görünüyordu. Varek atını yeniden Kara Dere ağzına çevirdiğinde yarım kalan kontratın henüz başında olduğunu biliyordu."
    ],
    conditionalParagraphs: [
      {
        cond: { flags: { y1_nine_fate: 'hidden', y1_nine_way: 'steel' } },
        text: "Kuzgun Kulübesi önünde çekilen çeliğin haberi kışı aşmıştı. Nine Wrona ormanın derinlerine çekilip saklanmayı başarmış, ama Ebedi Ateş'in Cadı Avcıları o geceden sonra Vranica meydanından hiç ayrılmamıştı."
      },
      {
        cond: { flags: { y1_nine_fate: 'hidden', y1_nine_way: 'authority' } },
        text: "Nine Wrona o akşam ateşten kurtulup gözden uzaklaşmıştı. Çavuş Hlavac'ın gölgesinde nefes almaya devam ediyordu ama kulübesinin kapısına artık köyden kimse açıkça yaklaşmıyordu."
      },
      {
        cond: { flags: { y1_nine_fate: 'handed_over' } },
        text: "Ebedi Ateş muhafızları Nine Wrona'yı o akşam alıp götürmüş, kış ortasında işini bitirmişti. Kuzgun Kulübesi'nin ocağı aylardır soğuktu; ama köydeki korku onunla birlikte sönmemişti."
      },
      {
        cond: { flags: { y1_barn_verdict: 'investigate_zbyszek' } },
        text: "Varek kış boyunca Yanık Çiftlik'teki gri kılları ve kireç çuvallarını düşündü. Savaş gecesinde yaralıları saran cerrahın sustuğu şey, bataklıktaki ölülerden daha ağırdı."
      },
      {
        cond: { flags: { y1_barn_verdict: 'trust_dorota' } },
        text: "Dorota'nın sözü aklında kalmıştı: 'Onu bir kayıp diye bırakmayın.' Doğu çavdar tarlasında öğle vakti görünen gelinlikli siluetin haberi bu yüzden Varek'i şaşırtmadı."
      },
      {
        cond: { flags: { y1_barn_verdict: 'heed_hlavac' } },
        text: "Hlavac'ın uyarısına uyup kış başında köyden çekilmişti; ama ertelenen her soru, bahar geldiğinde daha keskin bir yüzle geri dönerdi."
      }
    ],
    meditationNote: 'Kış boyunca yaralar kapandı, toksisite tamamen temizlendi. (+2 Kırlangıçotu, +1 Cüce Alkolü)'
  });

  STORY.registerNodes({
    // =================================================================
    // SAHNE 1 — ISLAK MEYDAN
    // =================================================================
    y1_n01_square: {
      id: 'y1_n01_square',
      year: 1,
      season: 'Sonbahar',
      weatherLabel: 'Dinmeyen Yağmur · Öğleden Sonra',
      sceneId: 'velen_square_y1',
      weatherEffect: 'rain',
      speakerId: 'npc_hlavac',
      discoverNpcs: ['npc_ignacy'],
      sceneNpcs: [
        { npcId: 'npc_hlavac', label: 'Çavuş Hlavac', x: 38, y: 82, scale: 0.34, flip: false },
        { npcId: 'npc_ignacy', label: 'Rahip Ignacy', x: 68, y: 69, scale: 0.27, flip: true },
        { npcId: 'npc_dorota', label: 'Dorota', x: 11, y: 90, scale: 0.35, flip: false }
      ],
      title: 'Islak Meydan',
      objective: "Meydandaki cesedi, çitteki üç kurt postunu ve taş sunağı incele; Hlavac, Ignacy ve Dorota ile konuş.",
      paragraphs: [
        "Varek atını köy meydanının girişinde durdurdu. Yağmur sabahtan beri dinmemişti. Atının nalları çamura gömülürken köyden yükselen tek ses, taş sunağın içindeki ateşin çıtırtısıydı.",
        "Meydanın solunda üç kurt postu, ahşap çitin üzerine yan yana asılmıştı. Sağdaki taş sunağın alevleri yağmura rağmen yanıyordu. Ön tarafta ise eski bir kapı kanadının üzerine bırakılmış, kalın iple sarılı bir ceset yatıyordu. Üzerindeki çuvallar yağmur suyunu çekmiş, koyulaşmıştı.",
        "Varek attan indi. Cesedin etrafında kimse yoktu. Meydanın kenarında duran birkaç köylü, Witcher'a bakıp hemen gözlerini kaçırdı. Sunağın önündeki sıska rahip ise bakışlarını kaçırmadı. Göğsündeki pirinç madalyon yağmur altında parlıyordu.",
        "Meydanın öbür ucundan kel, iri yapılı bir adam yaklaştı. Mavi-gri pelerininin göğsündeki demir kanca, eski Temerya askerî nişanını andırıyordu. Burnu kırılmış, sol kulağının yarısı kopmuştu."
      ],
      conditionalParagraphs: [],
      hotspots: [
        {
          id: 'hs_y1_s1_corpse',
          label: 'İple Sarılmış Ceset',
          x: 61,
          y: 77,
          observation: "Çömeldin. Çuvalların arasından sızan su, tahta kapı kanadının üzerinde koyu bir çizgi oluşturmuştu. İpin düğümü aceleyle atılmıştı. Cesedin çevresindeki kumaşın bir bölümü yırtılmış, altından solgun bir el görünüyordu. Elin bileğinde morarmış izler vardı; parmakların arasında kurumuş çamur kalmıştı ve tırnakların ikisi kırılmıştı. Ölümün üzerinden çok zaman geçmemişti ama cesedin buraya getirilmeden önce başka bir yerde bekletildiği anlaşılıyordu. Bu adam burada ölmedi; seni kimin neye inandırmaya çalıştığını bulman gerekecek.",
          clueId: 'clue_corpse_moved',
          effects: { flags: { y1_inspected_corpse: true } }
        },
        {
          id: 'hs_y1_s1_pelts',
          label: 'Çitteki Üç Kurt Postu',
          x: 21,
          y: 52,
          observation: "Üç postu tek tek inceledin. Derileri yüzülmüş, etleri büyük ölçüde temizlenmişti. Birinin sırt kısmı diğerlerinden daha genişti. Üçü de yakın zamanda asılmış sayılmazdı. Postların altında dururken meydandaki köylülerden birinin yanındakine bir şey fısıldadığını duydun; konuşma hemen kesildi.",
          clueId: 'clue_wolf_pelts',
          effects: { flags: { y1_inspected_pelts: true } }
        },
        {
          id: 'hs_y1_s1_shrine',
          label: 'Ebedi Ateş Sunağı',
          x: 82,
          y: 50,
          observation: "Taş sunağa yaklaştın. Alevler, rüzgâr ve yağmura rağmen düzenli yanıyordu. Taşın çevresi islenmiş, önündeki zemin ayak izleriyle çamurlanmıştı. Rahip Ignacy'nin bakışları üzerindeydi. Sunağın önüne bırakılmış herhangi bir adak göremedin; burada ateşin kendisine duyulan saygıdan çok, onun temsil ettiği otoriteye dikkat etmek gerekiyordu.",
          clueId: 'clue_eternal_fire_grip',
          effects: { flags: { y1_inspected_shrine: true } }
        }
      ],
      topics: [
        {
          id: 't_y1_s1_contract',
          npcId: 'npc_hlavac',
          label: "Vranica'ya gelişin ve kontrat",
          exchanges: [
            { action: "Hlavac, Varek'in önünde durur. Önce Witcher'ın kılıçlarına, sonra yüzüne bakar." },
            { speaker: 'Hlavac', text: "Varek. Ayı Okulu. Beklediğimden geç geldiniz." },
            { speaker: 'Varek', text: "Yol çamurluydu." },
            { speaker: 'Hlavac', text: "Yol hep çamurludur. İnsanlar da hep ölüyor. Bu yüzden sizi çağırdık." },
            { speaker: 'Varek', text: "Kontratı kim verdi?" },
            { speaker: 'Hlavac', text: "Ben. Vranica'nın güvenliğinden sorumluyum. Son üç haftada bataklık çevresinde dört kişi kayboldu. İkisinin cesedi bulundu. Diğerlerini aramaya kimse yanaşmıyor." },
            { speaker: 'Varek', text: "Bulunanları kim öldürdü?" },
            { speaker: 'Hlavac', text: "İlk başta kurt sandık. Sonra öyle olmadığını anladık." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Hlavac', text: "Çünkü kurtlar bir insanı bu hâle getirmez." },
            { speaker: 'Varek', text: "Kurtlar bazen getirir. Ama anlattığınıza göre daha yakından bakmam gerekecek." },
            { action: "Hlavac çenesiyle yerdeki cesedi işaret eder." },
            { speaker: 'Hlavac', text: "Bu sabah sazlığın kıyısında bulundu. Cesedi köye biz getirdik. Birinizin bakmasını istiyorum." },
            { speaker: 'Varek', text: "Ücret?" },
            { speaker: 'Hlavac', text: "İş bittiğinde. Yarısı peşin." },
            { speaker: 'Varek', text: "Yarısı şimdi." },
            { action: "Hlavac kısa bir süre Witcher'ı süzer. Ardından başıyla onaylar ve kesesinden altmış kron sayar." },
            { speaker: 'Hlavac', text: "Pazarlık etmeyi biliyorsunuz." },
            { speaker: 'Varek', text: "Canavarlar etmiyor." }
          ],
          effects: {
            kron: 60,
            flags: { y1_took_advance: true },
            addNpcNote: { npc_hlavac: "Son üç haftada bataklık çevresinde dört kişinin kaybolduğunu, ikisinin cesedinin bulunduğunu söyledi; kontratın yarısını peşin ödedi." }
          }
        },
        {
          id: 't_y1_s1_corpse',
          npcId: 'npc_hlavac',
          label: 'Cesedin üzerindeki izler',
          exchanges: [
            { action: "Varek yeniden cesede bakar. Hlavac birkaç adım gerisinde bekler." },
            { speaker: 'Varek', text: "Bunu kim bağladı?" },
            { speaker: 'Hlavac', text: "Biz. Köye taşırken dağılmasın diye." },
            { speaker: 'Varek', text: "Öncesinde üzerindeki çuvallar var mıydı?" },
            { speaker: 'Hlavac', text: "Hatırlamıyorum." },
            { speaker: 'Varek', text: "Cesedi bulan kim?" },
            { speaker: 'Hlavac', text: "Jurek. Değirmencinin oğlu. Sabah odun toplamak için sazlığa gitmiş." },
            { speaker: 'Varek', text: "Cesedi nerede bulmuş?" },
            { speaker: 'Hlavac', text: "Suyun kenarında. Söylediğine göre bir şeyler cesedi çekiştiriyormuş." },
            { speaker: 'Varek', text: "Ne görmüş?" },
            { speaker: 'Hlavac', text: "Bir gölge. Uzun boylu, dört ayaklı. Sonra kaçmış." },
            { speaker: 'Varek', text: "Gölgenin dört ayağı olduğunu nasıl anladı?" },
            { speaker: 'Hlavac', text: "Çamurda iz bırakmış." },
            { speaker: 'Varek', text: "O izleri gördünüz mü?" },
            { action: "Hlavac cevap vermeden önce bir an duraksar." },
            { speaker: 'Hlavac', text: "Hayır." },
            { speaker: 'Varek', text: "O hâlde henüz bir şey bilmiyorsunuz." },
            { speaker: 'Hlavac', text: "Ceset ortada. Daha ne görmeniz gerekiyor?" },
            { speaker: 'Varek', text: "Ölüyü değil, onu öldüreni arıyorum." },
            { thought: "Çavuş fazla aceleci. Ya korkuyor ya da anlatmak istemediği bir şey var." }
          ],
          effects: {
            flags: { y1_asked_corpse: true },
            addNpcNote: { npc_hlavac: "Cesedi değirmencinin oğlu Jurek'in bulduğunu söyledi ama çamurdaki izleri görmeden aceleyle köye taşıtmış." }
          }
        },
        {
          id: 't_y1_s1_pelts',
          npcId: 'npc_hlavac',
          label: 'Kurt postları',
          exchanges: [
            { speaker: 'Varek', text: "Çitteki postlar." },
            { speaker: 'Hlavac', text: "Ne olmuş onlara?" },
            { speaker: 'Varek', text: "Buraya kim astı?" },
            { speaker: 'Hlavac', text: "Köylüler. Kıştan önce birkaç kurt vurmuşlardı." },
            { speaker: 'Varek', text: "Kaç tane?" },
            { speaker: 'Hlavac', text: "Üç." },
            { speaker: 'Varek', text: "Postlar aynı hayvanlardan mı?" },
            { speaker: 'Hlavac', text: "Ben post tüccarı değilim, Witcher." },
            { speaker: 'Varek', text: "Ben de değilim. Ama birbirini tutmayan izler gördüğümde sorarım." },
            { speaker: 'Hlavac', text: "Köyde kurt korkusu var. İnsanların bir şey yaptığına inanması gerekiyor. O kadar." },
            { speaker: 'Varek', text: "Bir şey mi yaptılar, yoksa bir şey mi saklıyorlar?" },
            { action: "Hlavac'ın çenesi gerilir. Bakışını postlardan kaçırır." },
            { speaker: 'Hlavac', text: "İşinizi yapın, Varek. Meydandaki her insanı sorgulamanız gerekmiyor." }
          ],
          effects: {
            attitude: { npc_hlavac: -2 }
          }
        },
        {
          id: 't_y1_s1_hlavac_axii',
          npcId: 'npc_hlavac',
          label: '[Axii] Çavuş, cesetle ilgili neyi saklıyorsun?',
          isAxii: true,
          requires: { askedTopic: 't_y1_s1_corpse' },
          exchanges: [
            { action: "Varek parmaklarıyla havada kısa bir işaret çizer. Yağmurun altında Hlavac'ın omuzları bir anlığına gevşer, gözleri bulanır." },
            { speaker: 'Varek', text: "Cesedi getirirken çuvalların üstünde ne vardı?" },
            { speaker: 'Hlavac', text: "Beyaz toz... Zbyszek gördü... Sazlıktan önce başka yerdeydi, ben sadece düzen bozulmasın diye..." },
            { action: "Hlavac başını sertçe sallayıp kendine gelir; eli kılıcının kabzasına gider, gözleri öfkeyle kısılır." },
            { speaker: 'Hlavac', text: "Bir daha kafama büyü sokmaya kalkarsan kontrat biter, Witcher. İster inan ister inanma." }
          ],
          effects: {
            reputation: { garrison: -10, villagers: -3 },
            attitude: { npc_hlavac: -16 },
            flags: { y1_hlavac_axii: true },
            addNpcNote: { npc_hlavac: "Axii altında cesetteki beyaz tozu Zbyszek'in gördüğünü ve düzen bozulmasın diye gizlediğini ağzından kaçırdı." }
          }
        },
        {
          id: 't_y1_s1_ignacy',
          npcId: 'npc_ignacy',
          label: 'Ebedi Ateş ve Rahip Ignacy',
          exchanges: [
            { action: "Varek, sunağın önündeki rahibe döner." },
            { speaker: 'Varek', text: "Rahip. Burada neler oluyor?" },
            { speaker: 'Ignacy', text: "Sonunda aklı başında biriyle konuşacağımızı umuyordum." },
            { speaker: 'Varek', text: "Yanlış kişiye geldiniz." },
            { speaker: 'Ignacy', text: "Vranica'nın insanları geceleri evlerinden çıkamıyor. Çocuklar ağlıyor. Köylüler kayboluyor. Ve siz hâlâ bunun yalnızca bir hayvan olduğunu düşünüyorsunuz." },
            { speaker: 'Varek', text: "Henüz ne olduğunu düşünmüyorum." },
            { speaker: 'Ignacy', text: "Bataklığın çevresinde yaşayanlar eski adetlerinden vazgeçmiyor. Otlarla, kemiklerle ve ölülerle uğraşıyorlar. Sonra felaket geldiğinde şaşırıyorlar." },
            { speaker: 'Varek', text: "Bir isim verin." },
            { speaker: 'Ignacy', text: "Wrona. Nine Wrona. Yıllardır köyün kenarında, herkesten uzakta yaşıyor." },
            { speaker: 'Varek', text: "Onu saldırı yerinde gördünüz mü?" },
            { speaker: 'Ignacy', text: "Görmedim." },
            { speaker: 'Varek', text: "O hâlde?" },
            { speaker: 'Ignacy', text: "Bazı şeyleri görmek gerekmez. Meydandaki korkuya bakmanız yeterli." },
            { speaker: 'Varek', text: "Korku iz bırakmaz. Canavar bırakır." },
            { action: "Ignacy'nin yüzündeki ifade sertleşir." },
            { speaker: 'Ignacy', text: "Umarım aradığınızı bulursunuz, Witcher. Ama karanlıkla uğraşan herkesin elini temiz sanmayın." },
            { speaker: 'Varek', text: "Siz de ateşin başında duruyorsunuz. Elinizin temiz olduğunu söyleyebilir misiniz?" },
            { action: "Ignacy cevap vermez. Madalyonunu avucunun içine alır." }
          ],
          effects: {
            discoverNpcs: ['npc_wrona'],
            flags: { y1_ignacy_blamed_wrona: true },
            addNpcNote: { npc_ignacy: "Köydeki felaketlerden kanıt göstermeden otacı Nine Wrona'yı sorumlu tutuyor." }
          }
        },
        {
          id: 't_y1_s1_dorota',
          npcId: 'npc_dorota',
          label: 'Meydandaki kadın',
          exchanges: [
            { action: "Varek, kalabalığın kıyısında duran Dorota'ya yaklaşır. Kadın, üzerindeki ıslak giysiyi sıkıştırır." },
            { speaker: 'Varek', text: "Cesedi tanıyor musun?" },
            { speaker: 'Dorota', text: "Hayır." },
            { speaker: 'Varek', text: "Cesedin bulunduğu yeri biliyor musun?" },
            { speaker: 'Dorota', text: "Sazlığı bilmeyen mi var?" },
            { speaker: 'Varek', text: "Oraya gidiyor musun?" },
            { speaker: 'Dorota', text: "Eskiden. Şimdi değil." },
            { speaker: 'Varek', text: "Neden?" },
            { action: "Dorota, sunağa doğru kısa bir bakış atar." },
            { speaker: 'Dorota', text: "İnsan yaşlandıkça bazı yerlere gitmemeyi öğreniyor." },
            { speaker: 'Varek', text: "Bir şey mi gördün?" },
            { speaker: 'Dorota', text: "Bir şey görmedim." },
            { speaker: 'Varek', text: "Bunu söylerken neden yere bakıyorsun?" },
            { action: "Dorota'nın parmakları giysisinin kenarını buruşturur." },
            { speaker: 'Dorota', text: "Çünkü ayaklarımın altında çamur var, Witcher. Herkesin bakacak daha güzel bir yeri olmayabilir." },
            { speaker: 'Varek', text: "Bana yardım etmek istemiyorsun." },
            { speaker: 'Dorota', text: "Size mi? Belki. Kendime mi? Kesinlikle." },
            { action: "Dorota kalabalığın arasına karışır." }
          ],
          effects: {
            flags: { y1_met_dorota: true }
          }
        }
      ],
      choices: [
        {
          id: 'c_y1_s1_accept',
          label: "Hlavac'ın teklifini kabul et ve Kırık Testi Meyhanesi'ne git",
          nextNode: 'y1_n02_tavern',
          effects: {
            reputation: { garrison: 6, villagers: 2 },
            attitude: { npc_hlavac: 6 },
            flags: { y1_opening_stance: 'hlavac', y1_backed_hlavac: true },
            decision: "Hlavac'ın kontratını resmen üstlendi ve köyün resmî desteğini aldı."
          }
        },
        {
          id: 'c_y1_s1_ignacy',
          label: "Önce Rahip Ignacy'nin iddialarını araştıracağını söyleyip meyhaneye geç",
          nextNode: 'y1_n02_tavern',
          effects: {
            reputation: { church: 6, garrison: -4 },
            attitude: { npc_ignacy: 6, npc_hlavac: -6 },
            flags: { y1_opening_stance: 'ignacy' },
            decision: "Hlavac'ın hoşnutsuzluğuna rağmen önce Ignacy'nin iddialarına kulak vereceğini söyledi."
          }
        },
        {
          id: 'c_y1_s1_villagers',
          label: "Meydandaki köylülere açıkça soru sorup ardından Kırık Testi'ne geç",
          nextNode: 'y1_n02_tavern',
          effects: {
            reputation: { villagers: 4, garrison: -2 },
            flags: { y1_opening_stance: 'villagers', y1_dorota_cautious: true },
            decision: "Meydandaki köylüleri açıkça sorguladı; Dorota soruşturmanın peşini bırakmayacağını anladı."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 2 — KIRIK TESTİ'NDE SÖYLENTİLER
    // =================================================================
    y1_n02_tavern: {
      id: 'y1_n02_tavern',
      year: 1,
      season: 'Sonbahar',
      weatherLabel: 'Yanan Ocak · Yağmurlu Akşam',
      sceneId: 'broken_jug_tavern',
      weatherEffect: 'candle',
      speakerId: 'npc_lenka',
      discoverNpcs: ['npc_lenka', 'npc_zbyszek'],
      sceneNpcs: [
        { npcId: 'npc_zbyszek', label: 'Zbyszek Kamień', x: 33, y: 85, scale: 0.38, flip: false },
        { npcId: 'npc_lenka', label: 'Lenka', x: 69, y: 88, scale: 0.39, flip: true },
        { npcId: 'npc_hlavac', label: 'Çavuş Hlavac', x: 17, y: 87, scale: 0.36, flip: false },
        { npcId: 'npc_stach', label: 'Stach', x: 49, y: 82, scale: 0.36, flip: true }
      ],
      title: "Kırık Testi'nde Söylentiler",
      objective: "Cerrah Zbyszek'ten cesedin bulgularını, Lenka'dan söylentileri ve Hlavac'tan sazlık hazırlığını öğren.",
      merchant: {
        npcId: 'npc_lenka',
        name: 'Kırık Testi Tezgâhı',
        greeting: "Alacağını söyle, kronunu bırak. Yağmur dinmeden buradan kimse aceleyle çıkmıyor.",
        items: [
          { itemId: 'dwarven_spirit', price: 18, stock: 3 },
          { itemId: 'alcohest', price: 28, stock: 2 },
          { itemId: 'celandine', price: 12, stock: 3 },
          { itemId: 'arenaria', price: 14, stock: 2 },
          { itemId: 'crow_eye', price: 15, stock: 2 },
          { itemId: 'potion_swallow', price: 32, stock: 1 },
          { itemId: 'oil_necrophage', price: 36, stock: 1 }
        ]
      },
      paragraphs: [
        "Meyhanenin alçak kapısından içeri giren Varek, yüzüne vuran sıcak havayla birlikte ıslak yün ve yanmış ardıç kokusunu duydu. Dışarıdaki yağmurun aksine içeride ocak gürül gürül yanıyordu. Taş zemindeki çamur izleri, gün boyunca gelip gidenlerin sayısını ele veriyordu.",
        "Sol tarafta açık bir deri çantanın içinden cerrahi ve tamir aletleri taşıyordu. Çantanın yanında birkaç kil testi duruyordu. Ocağın üstündeki kirişe dört demet ardıç ve kurutulmuş ot asılmıştı. Ortadaki kirişe sararmış bir kâğıt ilan çivilenmişti.",
        "Meyhanenin arka kapısı yağmurlu avluya açılıyordu. Eşiğin önünde kırmızı çamura bulanmış bir çift kadın takunyası duruyordu. Varek bakışlarını yeniden içeri çevirdi.",
        "Tezgâhın arkasındaki genç kadın başını kaldırdı. Saç örgüsündeki koyu kızıl ipek kurdele, ocağın ışığında belli belirsiz parlıyordu. Bir köşede oturan kır sakallı adam ise elindeki testiyi bırakmadan Witcher'ı süzdü."
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y1_opening_stance: 'hlavac' } },
          text: "Hlavac meydandaki anlaşmanın ardından meyhanenin kapısında görünmüş, Varek'in soruları için vakit tanıyıp kenarda beklemeye geçmişti."
        },
        {
          cond: { flags: { y1_opening_stance: 'ignacy' } },
          text: "Hlavac'ın yüzü meydandaki sözlerden sonra hâlâ gergindi; köşede pelerinini silkelemeden duruyor, Varek'in kimi dinlediğini tartıyordu."
        }
      ],
      hotspots: [
        {
          id: 'hs_y1_s2_bag',
          label: 'Deri Çanta ve İçindeki Aletler',
          x: 22,
          y: 76,
          observation: "Çantanın yanına çömeldin. İçinde farklı boylarda bıçaklar, pense, ince metal uçlar ve birkaç cerrahi alet vardı. Bazılarının sapı kemikten yapılmıştı. Derinin iç yüzüne kurumuş kan bulaşmıştı. Aletler eski ama bakımlıydı; bunları kullanan kişi işi biliyordu ve savaş meydanında yaralı bir askerin başında bulunmuş olmalıydı. Çantanın yan gözünde duran yedek bir şişe Cüce Alkolü dikkatini çekti; Zbyszek başıyla onaylayınca çantana attın.",
          clueId: 'clue_surgeon_tools',
          effects: {
            addItems: { dwarven_spirit: 1 },
            addNpcNote: { npc_zbyszek: 'Eski ordu cerrahı; kemik saplı cerrahi aletleri eski ama bakımlı.' }
          }
        },
        {
          id: 'hs_y1_s2_juniper',
          label: 'Ocağın Üzerindeki Dört Ardıç ve Ot Demeti',
          x: 44,
          y: 23,
          observation: "Başını kaldırıp demetleri inceledin. Dört ayrı demet, ocağın sıcaklığında kurumaya bırakılmıştı. Ardıçların bazı dalları henüz yeşilliğini tamamen kaybetmemişti. Kokusu keskin ve reçineliydi; dumanın meyhanenin diğer kokularına karışmasını sağlayan da bu olmalıydı. Aralarında çivilenmiş sararmış kâğıt ilanda kayıp insanlardan söz ediliyor.",
          clueId: 'clue_juniper_ward',
          effects: { flags: { y1_inspected_juniper: true } }
        },
        {
          id: 'hs_y1_s2_clogs',
          label: 'Arka Kapı Eşiğindeki Kırmızı Çamurlu Takunyalar',
          x: 91,
          y: 90,
          observation: "Takunyaların yanına eğildin. Ahşap tabanlarının kenarları kırmızımsı killi çamurla kaplanmıştı. Çamur henüz tamamen kurumamıştı. Takunyaların boyutu, genç bir kadına ait olduklarını düşündürüyordu; avlunun yağmurlu hâline rağmen onları kapının hemen önünde bırakmış olmak alışılmış değildi. Kırmızı kil, sıradan meydan çamurundan farklı bir toprak türüne benziyor.",
          clueId: 'clue_red_clay_clogs',
          effects: {
            flags: { y1_inspected_clogs: true },
            addNpcNote: { npc_lenka: 'Arka kapıdaki takunyalarında köy meydanına benzemeyen taze kırmızı kil var.' }
          }
        }
      ],
      topics: [
        {
          id: 't_y1_s2_lenka',
          npcId: 'npc_lenka',
          label: 'Lenka ile ilk karşılaşma',
          exchanges: [
            { action: "Lenka, elindeki bezi tezgâha bırakır. Varek'e baştan aşağı bakar." },
            { speaker: 'Lenka', text: "Atınızı dışarıda mı bıraktınız?" },
            { speaker: 'Varek', text: "Evet." },
            { speaker: 'Lenka', text: "İyi. Buraya her gelen önce atını içeri sokmaya çalışıyor. Geçen hafta biri sobanın yanına bağladı. Hayvan bütün gece tepindi." },
            { speaker: 'Varek', text: "Atımın aklı, sahibininkinden fazla." },
            { speaker: 'Lenka', text: "O zaman doğru yere gelmişsiniz. Burada ikisine de ihtiyaç var." },
            { action: "Lenka, Varek'in zırhına ve kılıçlarına bakar." },
            { speaker: 'Lenka', text: "Siz Witcher'sınız." },
            { speaker: 'Varek', text: "Gözlerin iyi çalışıyor." },
            { speaker: 'Lenka', text: "Son zamanlarda herkes sizi bekliyordu. Köyde insan yüzü görmeye hasret kaldık." },
            { speaker: 'Varek', text: "İnsan yüzü mü, yoksa insan öldürmeyen bir yüz mü?" },
            { speaker: 'Lenka', text: "Aradaki farkı burada kimse bilmiyor artık." },
            { speaker: 'Varek', text: "Sazlıkta ne oluyor?" },
            { speaker: 'Lenka', text: "Ben meyhanede çalışıyorum. Sazlığa gidip gelenlerin hikâyelerini dinliyorum. Çoğu sarhoş. Bazısı korkmuş. Birkaçı da çoktan ölmüş." },
            { speaker: 'Varek', text: "Ölülerin hikâyeleri daha mı doğru?" },
            { speaker: 'Lenka', text: "En azından para istemiyorlar." }
          ]
        },
        {
          id: 't_y1_s2_zbyszek',
          npcId: 'npc_zbyszek',
          label: 'Zbyszek ve cesetler',
          exchanges: [
            { action: "Varek, köşedeki kır sakallı adama yaklaşır. Zbyszek testisini masaya bırakır." },
            { speaker: 'Varek', text: "Zbyszek Kamień?" },
            { speaker: 'Zbyszek', text: "Eskiden öyle derlerdi. Şimdi yalnızca Zbyszek yeter." },
            { speaker: 'Varek', text: "Eski ordu cerrahı olduğunu söylediler." },
            { speaker: 'Zbyszek', text: "Söyleyenin dili sağlam kalmış, demek ki." },
            { speaker: 'Varek', text: "Meydandaki cesedi gördün mü?" },
            { speaker: 'Zbyszek', text: "Gördüm. Çavuş getirdi." },
            { speaker: 'Varek', text: "Ne söyleyebilirsin?" },
            { action: "Zbyszek elini uzatır. Varek onun parmaklarındaki eski kesik izlerini fark eder." },
            { speaker: 'Zbyszek', text: "Önce şunu söyleyeyim. Adamı öldüren şeyin ne olduğunu bilmiyorum." },
            { speaker: 'Varek', text: "Bu iyi bir başlangıç." },
            { speaker: 'Zbyszek', text: "Ama öldükten sonra onunla uğraşan bir şey var. Yaraların bazıları ölümden sonra açılmış. Diğerleri daha eski." },
            { speaker: 'Varek', text: "İnsan dişleri mi?" },
            { speaker: 'Zbyszek', text: "Hayır. Diş izinden çok, etin yırtılması gibi. Ama kesikler düzenli değil. Bir insanın bıçakla yapacağı türden de değil." },
            { speaker: 'Varek', text: "Hayvan mı?" },
            { speaker: 'Zbyszek', text: "Ben hayvanları tedavi etmedim. İnsanları da yeterince tedavi ettim. Bu yüzden kesin konuşmayacağım." },
            { speaker: 'Varek', text: "Cesetteki bilek izleri?" },
            { speaker: 'Zbyszek', text: "Bir şey tarafından tutulmuş. Ya da biri tarafından bağlanmış. Ölümden önce mi sonra mı, onu söylemek için daha fazla inceleme gerekir." },
            { speaker: 'Varek', text: "Çavuş cesedin nerede bulunduğunu söyledi mi?" },
            { speaker: 'Zbyszek', text: "Sazlıkta. Ama cesedi gördüğümde üzerinde çamurdan başka şeyler de vardı." },
            { speaker: 'Varek', text: "Ne gibi?" },
            { speaker: 'Zbyszek', text: "Kireç. Beyaz toz. Elbisenin dikişlerine kadar işlemişti." },
            { action: "Zbyszek, testisinden bir yudum alır." },
            { speaker: 'Zbyszek', text: "Kireç, Witcher. İnsanların sevdiği bir şey değildir. Bir şeyi örtmek, kurutmak veya kokusunu bastırmak için kullanılır." },
            { thought: "Birisi cesedi yalnızca taşımamış. Üzerinde çalışmış." }
          ],
          effects: {
            clueId: 'clue_corpse_lime',
            flags: { y1_knows_corpse_lime: true },
            addNpcNote: { npc_zbyszek: "Meydandaki cesedin elbise dikişlerinde beyaz kireç tozu ve ölümden sonra açılmış yırtıklar tespit etti." }
          }
        },
        {
          id: 't_y1_s2_notice',
          npcId: 'npc_lenka',
          label: 'Kayıp insanlar ve sararmış ilan',
          exchanges: [
            { action: "Varek, ocağın üstündeki sararmış ilana bakar. Lenka, onun bakışını takip eder." },
            { speaker: 'Varek', text: "Bu ilan ne zamandan kalma?" },
            { speaker: 'Lenka', text: "Hangisi?" },
            { speaker: 'Varek', text: "Çivili olan." },
            { speaker: 'Lenka', text: "Birkaç aylık. Kayıp insanlarla ilgili. Önce iki değirmenci çırağı, sonra bir balıkçı. Ardından da göçmenlerden biri." },
            { speaker: 'Varek', text: "Kim hazırlamış?" },
            { speaker: 'Lenka', text: "Çavuşun adamları. Köylülerin gidip bir şey bulmasını istemediler. Ama kimse bulmadı zaten." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Lenka', text: "Sazlığa giden geri dönmüyor." },
            { speaker: 'Varek', text: "Sen gittin mi?" },
            { speaker: 'Lenka', text: "Ben mi? Hayır. İki ayağımı da seviyorum." },
            { speaker: 'Varek', text: "Peki kaybolanların yakınları?" },
            { speaker: 'Lenka', text: "Bazısı aramaya gitti. Bazısı köyden ayrıldı. Birkaçı hâlâ burada, her akşam aynı masada oturup aynı şeyleri anlatıyor." },
            { speaker: 'Varek', text: "Ne anlatıyorlar?" },
            { speaker: 'Lenka', text: "Geceleri suyun üstünde bir şeylerin yürüdüğünü. Bazen ağlama duyduklarını. Bazen de birinin isimlerini fısıldadığını." },
            { speaker: 'Varek', text: "İsimleri kim söylüyor?" },
            { speaker: 'Lenka', text: "Bunu bana sorma. Benim bildiğim bir şey var: Buradaki insanlar öldükten sonra bile rahat bırakılmıyor." },
            { action: "Lenka, bezle tezgâhı silmeye devam eder. Konuyu kapatmak istediği bellidir." }
          ]
        },
        {
          id: 't_y1_s2_juniper',
          npcId: 'npc_lenka',
          label: 'Ardıç, eski alışkanlıklar ve takunyalar',
          exchanges: [
            { action: "Varek, ocağın üzerindeki demetlere bakar." },
            { speaker: 'Varek', text: "Bu ardıçlar neden burada?" },
            { speaker: 'Lenka', text: "Kokusu güzel." },
            { speaker: 'Varek', text: "Başka?" },
            { speaker: 'Lenka', text: "Yaşlılar kötü kokuyu bastırdığını söyler. Bazıları evin girişine asar, bazıları ateşe atar." },
            { speaker: 'Varek', text: "Cadı Wrona'nın işi mi?" },
            { action: "Lenka'nın bezle silen eli durur." },
            { speaker: 'Lenka', text: "Onunla ilgili bir şey bilmem." },
            { speaker: 'Varek', text: "Adını söyledim sadece." },
            { speaker: 'Lenka', text: "Vranica'da bazı isimleri yüksek sesle söylememek gerekir." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Lenka', text: "Çünkü Rahip Ignacy'nin kulağı iyi çalışıyor." },
            { speaker: 'Varek', text: "Rahip mi korkutuyor seni?" },
            { speaker: 'Lenka', text: "Hayır. İnsanların birbirini korkutması." },
            { action: "Lenka, arka kapıya doğru kısa bir bakış atar." },
            { speaker: 'Varek', text: "O takunyalar kimin?" },
            { speaker: 'Lenka', text: "Benim." },
            { speaker: 'Varek', text: "Çamur yeni." },
            { speaker: 'Lenka', text: "Dışarıda yağmur yağıyor." },
            { speaker: 'Varek', text: "Meydandan mı geldin?" },
            { speaker: 'Lenka', text: "Hayır." },
            { speaker: 'Varek', text: "Nereden?" },
            { speaker: 'Lenka', text: "Bu kadarı yeter, Witcher." },
            { action: "Lenka elindeki bezi bırakıp başka müşterilere yönelir." }
          ],
          effects: {
            flags: { y1_asked_clogs: true }
          }
        },
        {
          id: 't_y1_s2_lenka_axii',
          npcId: 'npc_lenka',
          label: '[Axii] Lenka, kırmızı killi patikaya kimin için gittin?',
          isAxii: true,
          requires: { askedTopic: 't_y1_s2_juniper' },
          exchanges: [
            { action: "Varek tezgâhın üzerinden parmaklarını kıvırıp sessiz bir işaret çizer. Lenka'nın keskin bakışı anlık donar." },
            { speaker: 'Varek', text: "Kırmızı çamurlu yoldan nereye gittin?" },
            { speaker: 'Lenka', text: "Tepeye... eski patikadan... konağın arka duvarına haber bıraktım..." },
            { action: "Lenka aniden irkilip geri çekilir; şakağını tutup Varek'e soğuk bir öfkeyle bakar." },
            { speaker: 'Lenka', text: "Bir daha aklımla oynarsan bu tezgâhtan bir damla su bile alamazsın, Witcher." }
          ],
          effects: {
            reputation: { villagers: -6 },
            attitude: { npc_lenka: -18 },
            flags: { y1_lenka_axii: true },
            addNpcNote: { npc_lenka: "Axii altında kırmızı killi patikadan konağın arka duvarına haber bıraktığını fısıldadı." }
          }
        },
        {
          id: 't_y1_s2_hlavac',
          npcId: 'npc_hlavac',
          label: "Hlavac'ın yeni talimatları",
          exchanges: [
            { action: "Hlavac, pelerininin omuzlarındaki yağmur damlalarını silkelemeden Varek'in yanına gelir." },
            { speaker: 'Hlavac', text: "Buradasınız demek." },
            { speaker: 'Varek', text: "Beni arıyordunuz?" },
            { speaker: 'Hlavac', text: "Sazlığa giden yolu gösterecek birini ayarladım. Jurek yarın sabah sizinle gelecek." },
            { speaker: 'Varek', text: "Cesedi inceleyen Zbyszek, üzerinde kireç olduğunu söyledi." },
            { action: "Hlavac'ın bakışları kısa bir an Zbyszek'e kayar." },
            { speaker: 'Hlavac', text: "Bataklıkta her türlü şey bulunur." },
            { speaker: 'Varek', text: "Kireç, kendiliğinden bulunmaz." },
            { speaker: 'Hlavac', text: "Bunu köylülerden biri taşımış olabilir. Eskiden sazlığın yakınındaki bazı evleri beyazlatmak için kullanırlardı." },
            { speaker: 'Varek', text: "Şimdi o evler nerede?" },
            { speaker: 'Hlavac', text: "Çoğu yıkıldı." },
            { speaker: 'Varek', text: "Kim taşıdı?" },
            { speaker: 'Hlavac', text: "Bilmiyorum." },
            { speaker: 'Varek', text: "Sormadınız mı?" },
            { speaker: 'Hlavac', text: "Witcher, köyde kaybolan insanlar var. Her çuvalın peşine düşecek zamanım yok." },
            { speaker: 'Varek', text: "Benim var." },
            { action: "Hlavac derin bir nefes alır. Ardından masaya yirmi beş sikke bırakır." },
            { speaker: 'Hlavac', text: "Yarın sabah. Sazlığın girişinde. Önce şu yaratıkları temizleyin. Gerisini sonra konuşuruz." },
            { speaker: 'Varek', text: "Gerisi ne?" },
            { speaker: 'Hlavac', text: "Şimdilik yalnızca işinizi yapın." },
            { thought: "Bir asker, bilmediği şeylerden değil, bildiği şeylerin sorulmasından rahatsız olur." }
          ],
          effects: {
            kron: 25,
            flags: { y1_hlavac_dismissed_lime: true }
          }
        }
      ],
      choices: [
        {
          id: 'c_y1_s2_lime',
          label: "Zbyszek'in sözlerini ciddiye al ve kireç izlerini araştırmak için Kara Sazlık'a git",
          nextNode: 'y1_n03_marsh',
          effects: {
            attitude: { npc_zbyszek: 8 },
            flags: { y1_tavern_focus: 'lime', y1_marsh_scouted: true },
            decision: "Zbyszek'in kireç bulgusunu önceliklendirdi ve Kara Sazlık'a indi."
          }
        },
        {
          id: 'c_y1_s2_lenka',
          label: "Lenka'nın kaçamak cevaplarının üzerine gidip not al, ardından Kara Sazlık'a in",
          nextNode: 'y1_n03_marsh',
          effects: {
            attitude: { npc_lenka: -6 },
            flags: { y1_tavern_focus: 'lenka', y1_lenka_pressed: true },
            decision: "Lenka'nın takunyaları ve kaçamak cevapları üzerine şüphelerini kaydetti."
          }
        },
        {
          id: 'c_y1_s2_official',
          label: "Hlavac'ın verdiği güzergâhı takip et ve resmî kontrata bağlı kalarak Kara Sazlık'a git",
          nextNode: 'y1_n03_marsh',
          effects: {
            reputation: { garrison: 4 },
            attitude: { npc_hlavac: 5 },
            flags: { y1_tavern_focus: 'official', y1_official_route: true },
            decision: "Hlavac'ın resmî güzergâhına bağlı kalarak Kara Sazlık'a yöneldi."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 3A — KARA SUYUN ALTINDA (İNCELEME & BOĞUCU SÜRÜSÜ)
    // =================================================================
    y1_n03_marsh: {
      id: 'y1_n03_marsh',
      year: 1,
      season: 'Sonbahar',
      weatherLabel: 'Alçak Sis · Soluk Ay Işığı',
      sceneId: 'marsh_causeway',
      weatherEffect: 'fog',
      speakerId: 'protagonist',
      sceneNpcs: [],
      title: 'Kara Suyun Altında',
      objective: "Kireç çuvallarını, derin kara suyu ve söğüt dalındaki mersin çelengini incele; sudan yükselen Boğucu Sürüsü'nü karşıla.",
      paragraphs: [
        "Varek, köyden ayrıldıktan sonra sazlığa uzanan patikayı takip etti. Yağmur hafiflemişti ama bataklığın üzerinden yükselen sis görüş mesafesini birkaç adımın ötesine bırakmıyordu. Ay, bulutların arasından zaman zaman görünüyordu. Solgun ışığı, kırık taş geçidin ve durgun suyun üzerinde güçlükle seçiliyordu.",
        "Sazlık sessizdi. Kurbağalar susmuş, kuşlar çoktan yuvalarına çekilmişti. Atını geçidin gerisinde bırakan Varek, kılıcının kabzasını kontrol ederek ilerledi. Çamur, çizmelerinin çevresinde ağır ağır yer değiştiriyordu.",
        "Sol taraftaki saz köklerine yırtılmış kenevir çuvallar takılmıştı. İçlerinden dökülen beyaz toz, yağmur suyuyla birleşip kara toprağın üzerinde ince bir tabaka oluşturmuştu. Sağ tarafta kuru söğüt dalına asılmış bir mersin çelengi görünüyordu. Yağmura rağmen yaprakları hâlâ dalından kopmamıştı.",
        "Varek taş geçide yaklaştığında suyun yüzeyinde bir hareket gördü. Önce küçük kabarcıklar belirdi. Ardından birkaç metre ileride su, içeriden biri nefes alıyormuş gibi kabardı."
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y1_tavern_focus: 'lime' } },
          text: "Zbyszek'in sözleri kulaklarındayken saz köklerindeki beyaz toz tabakası daha ilk adımda gözüne çarptı; yaratıkların nereden çıkacağını şimdiden tartabiliyordu."
        }
      ],
      hotspots: [
        {
          id: 'hs_y1_s3_sacks',
          label: 'Kireç Dökülen Kenevir Çuvalları',
          x: 12,
          y: 79,
          observation: "Eğilip çuvalları inceledin. Kenevir lifleri suyu çekmiş, kumaşın bazı yerleri neredeyse siyaha dönmüştü. Yırtığın kenarlarında beyaz toz birikmişti; parmaklarını değdirdiğinde ince bir tabaka hâlinde dağıldı. Kireçti; kaba öğütülmüş, nemle topaklanmıştı. Çuvalların düğümü sıradan bir hayvanın çekiştirmesiyle çözülmemişti. Birileri onları buraya taşıyıp aceleyle bırakmıştı.",
          clueId: 'clue_marsh_lime_sacks',
          effects: { flags: { y1_marsh_scouted: true } }
        },
        {
          id: 'hs_y1_s3_water',
          label: 'Derin Kara Su',
          x: 59,
          y: 79,
          observation: "Taş geçidin önünde durdun. Suyun yüzeyi neredeyse tamamen hareketsizdi; ay ışığı siyah suyun üzerinde kırık bir çizgi oluşturuyordu. Diz çöküp beklediğinde birkaç küçük kabarcık yukarı çıktı ve yüzeyin hemen altında bir şey hareket etti. Kıyıdaki çamurda birbirine karışmış ayak izleri gördün: bazıları insan ayağına, bazılarıysa uzun parmaklı pençelere benziyordu.",
          clueId: 'clue_drowner_feast',
          effects: { unlockBestiary: ['drowner_pack'] }
        },
        {
          id: 'hs_y1_s3_wreath',
          label: 'Söğüt Dalındaki Mersin Çelengi',
          x: 79,
          y: 55,
          observation: "Suya doğru eğilen kuru dalın üzerindeki çelengi inceledin. Yaprakları kurumuş, bazıları kahverengiye dönmüştü ama çelenk dağılmamıştı. Üzerinde herhangi bir aile arması veya isim yoktu. Taş yolun hemen yanına asılmıştı; bir mezarın başında olsa şaşırmazdın ama burada birini bekliyor gibiydi.",
          clueId: 'clue_myrtle_wreath',
          effects: { flags: { y1_saw_wreath: true } }
        }
      ],
      topics: [],
      choices: [
        {
          id: 'c_y1_s3_fight_drowners',
          label: "Gümüş kılıcı çek; siyah suyun içinden yükselen üç Boğucu'yu karşıla",
          tag: 'Savaş',
          effects: { unlockBestiary: ['drowner_pack'] },
          combat: {
            enemyId: 'drowner_pack',
            weakenedFlag: 'y1_marsh_scouted',
            introText: "Varek doğrulurken suyun yüzeyinde büyük bir kabarcık patladı. Siyah suyun içinden çürümüş bir kol uzandı; ilki taş geçidin yanından, ikincisi sazların arasından, üçüncüsü doğrudan arkadan yükseldi. 'Üç tane. Güzel. Akşamımın tamamı doldu.'",
            victoryNode: 'y1_n03b_marsh_after',
            victoryEffects: {
              flags: { y1_drowners_slain: true },
              reputation: { villagers: 4 },
              decision: "Kara Sazlık geçidinde saldıran üç Boğucu'yu gümüş kılıçla temizledi."
            }
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 3B — SAZLIKTA KALANLAR (SAVAŞ SONRASI İNCELEME)
    // =================================================================
    y1_n03b_marsh_after: {
      id: 'y1_n03b_marsh_after',
      year: 1,
      season: 'Sonbahar',
      weatherLabel: 'Durulan Sis · Gece',
      sceneId: 'marsh_causeway',
      weatherEffect: 'fog',
      speakerId: 'protagonist',
      sceneNpcs: [],
      title: 'Sazlıkta Kalanlar',
      objective: "Savaş sonrası çuvalları, suyu, çelengi ve yaratıkların izlerini değerlendir; sonraki durağına karar ver.",
      paragraphs: [
        "Son yaratık taş geçidin dibinde sıkıştığında Varek ona aceleyle yaklaşmadı; önce etrafını kontrol etti, ardından tek bir kesişle işini bitirdi. Sazlık yeniden sessizliğe gömüldü.",
        "Varek gümüş kılıcını temizlemek için bir an durdu. Öldürdüğü yaratıkların bedenleri henüz tamamen hareketsizleşmemişti; birinin parmakları birkaç kez kasıldı, sonra gevşedi.",
        {
          thought: "Boğucular. Burada olmaları şaşırtıcı değil. Ama bu kadar çok leşin arasında dolaşmaları, birilerinin onlara bolca yiyecek bıraktığını gösteriyor."
        }
      ],
      conditionalParagraphs: [],
      hotspots: [],
      topics: [
        {
          id: 't_y1_s3b_sacks',
          isSceneAction: true,
          label: 'Kireç çuvallarını yeniden incele',
          exchanges: [
            { action: "Varek, yeniden çuvalların yanına gider ve kalan tozu inceler." },
            { speaker: 'Varek', text: "Bir çuval değil. Birkaç tane. Hepsi de aynı yerde parçalanmış." },
            { thought: "Köylüler cesetleri buraya mı taşıdı? Yoksa bataklıktan bir şeyleri dışarı mı çıkardılar?" },
            { speaker: 'Varek', text: "Kireç suyu sevmez. Burada işi yok." },
            { action: "Çuvalın ipini inceler, ardından ayağa kalkar." },
            { speaker: 'Varek', text: "Bunu taşıyan biri geri dönmek zorunda kalacak." }
          ],
          effects: { clueId: 'clue_marsh_lime_sacks' }
        },
        {
          id: 't_y1_s3b_water',
          isSceneAction: true,
          label: 'Suyun altındaki izleri tart',
          exchanges: [
            { action: "Varek taş geçide yaklaşır, suyun yüzeyine bakar." },
            { thought: "Bu kadar Boğucu aynı yerde toplanmışsa yakınlarda beslenebilecekleri bir şey var. Cesetler. Taze cesetler." },
            { speaker: 'Varek', text: "Hlavac bana yalnızca kaybolan insanlardan söz etti. Cesetlerin nereden geldiğini söylemedi." },
            { action: "Gümüş kılıcını kınına yerleştirir." },
            { speaker: 'Varek', text: "Ya bilmiyor ya da bilmiyormuş gibi yapıyor." }
          ],
          effects: { clueId: 'clue_drowner_feast' }
        },
        {
          id: 't_y1_s3b_wreath',
          isSceneAction: true,
          label: 'Söğüt dalındaki mersin çelengine son kez bak',
          exchanges: [
            { action: "Varek çelengi bir kez daha inceler." },
            { speaker: 'Varek', text: "Kim bir çelengi bataklığa asar?" },
            { thought: "Mezar taşı yok. İsim yok. Sadece bir dal ve kurumuş yapraklar." },
            { speaker: 'Varek', text: "Biri burada yas tutmuş." },
            { action: "Varek çelengin yerini aklında tutar." },
            { thought: "Bunu köyde birine soracağım. Nine Wrona belki bilir. Bu tür şeyleri bilmesi muhtemel." }
          ],
          effects: { clueId: 'clue_myrtle_wreath' }
        },
        {
          id: 't_y1_s3b_drowners',
          isSceneAction: true,
          label: 'Boğucuların davranışını ve bedenlerini kontrol et',
          exchanges: [
            { action: "Varek öldürdüğü yaratıkların yanına döner. Yaratıkların bedenlerini kontrol eder." },
            { thought: "Diş izleri düzensiz. Çamurla kaplı derileri uzun süredir suda. Ama beslenme izleri taze." },
            { speaker: 'Varek', text: "Bunlar insanları avlamıyor. Buldukları şeyi yiyorlar." },
            { action: "Yaratıkların çevresindeki toprağı inceler." },
            { thought: "Birileri buraya ceset bırakmış olabilir. Boğucular da ziyafete gelmiş." },
            { speaker: 'Varek', text: "İlk işi bitirdik. Şimdi ikinciyi bulalım." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y1_s3b_lime',
          label: "Kireç çuvallarının izini takip et ve Kuzgun Kulübesi'ne git",
          nextNode: 'y1_n04_crowhut',
          effects: {
            flags: { y1_marsh_lead: 'lime' },
            decision: "Kara Sazlık'ta kireç çuvallarının izini önceliklendirip Kuzgun Kulübesi'ne yöneldi."
          }
        },
        {
          id: 'c_y1_s3b_wreath',
          label: "Mersin çelenginin anlamını öğrenmek için Kuzgun Kulübesi'ne git",
          nextNode: 'y1_n04_crowhut',
          effects: {
            flags: { y1_marsh_lead: 'wreath' },
            decision: "Söğüt dalındaki mersin çelenginin kökenini sormak için Nine Wrona'ya gitti."
          }
        },
        {
          id: 'c_y1_s3b_corpses',
          label: "Boğucuların cesetlerle bağlantısını araştırmak üzere Kuzgun Kulübesi'ne git",
          nextNode: 'y1_n04_crowhut',
          effects: {
            flags: { y1_marsh_lead: 'corpses' },
            decision: "Bataklıktaki leşçil beslenmesini sorgulamak için Kuzgun Kulübesi'ne yürüdü."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 4 — KUZGUNLARIN EVİ
    // =================================================================
    y1_n04_crowhut: {
      id: 'y1_n04_crowhut',
      year: 1,
      season: 'Sonbahar',
      weatherLabel: 'Sisli Orman Kenarı · Gece',
      sceneId: 'crow_hut',
      weatherEffect: 'fog',
      speakerId: 'npc_wrona',
      discoverNpcs: ['npc_wrona'],
      sceneNpcs: [
        { npcId: 'npc_wrona', label: 'Nine Wrona', x: 44, y: 91, scale: 0.41, flip: false },
        { npcId: 'npc_hunter', label: 'Cadı Avcısı', x: 76, y: 88, scale: 0.37, flip: true }
      ],
      title: 'Kuzgunların Evi',
      objective: "Kuzgun Kulübesi'ndeki kemikleri, tahta atı ve yanık ambarı incele; Nine Wrona ve kapıya dayanan Cadı Avcısı ile yüzleş.",
      merchant: {
        npcId: 'npc_wrona',
        name: "Nine Wrona'nın Ot ve Simya Rafı",
        greeting: "Otlar bedava toplanmıyor, Witcher. Kesen hazırsa raftan istediğini seç.",
        items: [
          { itemId: 'celandine', price: 13, stock: 3 },
          { itemId: 'arenaria', price: 14, stock: 2 },
          { itemId: 'crow_eye', price: 15, stock: 2 },
          { itemId: 'wolfsbane', price: 22, stock: 2 },
          { itemId: 'alcohest', price: 28, stock: 2 },
          { itemId: 'potion_cat', price: 36, stock: 1 },
          { itemId: 'oil_specter', price: 42, stock: 1 }
        ]
      },
      paragraphs: [
        "Varek, bataklıktan ayrıldıktan sonra köyün dışındaki dar patikayı takip etti. Kuzgun Kulübesi, diğer evlerden uzakta, ağaçların arasında duruyordu. Bacadan yükselen dumanın kokusu daha kapıya ulaşmadan hissediliyordu. Ardıç, sarımsak ve kaynamış otların keskin kokusu birbirine karışmıştı.",
        "Kapıyı ittiğinde içerideki sıcaklık yüzüne vurdu. Tavandan ot demetleri ve sarımsaklar sarkıyordu. Ocağın üzerindeki tencerenin içinden ince bir buhar yükseliyordu. Duvar raflarında farklı boylarda kavanozlar sıralanmıştı.",
        "Kulübenin açık kapısından dışarı baktığında sundurmanın üzerinde üç kuzgun gördü. Kuşlar sessizce yan yana duruyordu. Sis perdesinin gerisinde, uzakta yanmış bir ambarın iskeleti seçiliyordu.",
        "Ocak başındaki yaşlı kadın, elindeki otu kesmeyi bırakmadan başını kaldırdı. Hafif kamburdu. Kırışık yüzündeki gözleriyse Varek'in üzerindeki bütün ayrıntıları aynı anda tartıyor gibiydi.",
        {
          speaker: 'Nine Wrona',
          text: "Ayı Okulu. Beklediğim gibi. Kapıdan önce koku girdi."
        }
      ],
      conditionalParagraphs: [],
      hotspots: [
        {
          id: 'hs_y1_s4_bones',
          label: 'Kızıl İpe Dizilmiş Beş Küçük Beyaz Kemik',
          x: 11,
          y: 74,
          observation: "Taş rafın önüne yaklaştın. Kemikler temizlenmiş ve dikkatlice kızıl bir ipe dizilmişti; hepsinin boyu birbirine yakındı, uçları düzgün biçimde delinmişti. Üzerindeki küçük çizikler uzun zamandır orada asılı olduklarını gösteriyordu. 'Bunlar ne için?' diye sorduğunda Nine kesme işini bırakmadan yanıtladı: 'Bakmak için değil, hatırlamak için. Unutmak istemediğin şeyi.'",
          clueId: 'clue_five_bones',
          effects: {
            addNpcNote: { npc_wrona: "Taş rafında kızıl ipe dizili beş küçük beyaz kemik saklıyor; 'unutmak istemediğin şeyi hatırlamak için' diyor." }
          }
        },
        {
          id: 'hs_y1_s4_horse',
          label: 'Kavanozların Arasındaki Oyma Tahta At',
          x: 51,
          y: 38,
          observation: "Duvar rafındaki kavanozları incelerken tahta atı fark ettin. Küçük, kabaca oyulmuştu; bir ayağındaki kesik daha derindi ve boyası büyük ölçüde dökülmüştü. Yine de doğrudan göz hizasına yerleştirilmişti. 'Çocuk oyuncağı mı?' dediğinde Nine 'Çocukların oyuncakları olur, büyüklerin hatıraları' dedi. Elini uzattığını fark edince sesi sertleşti: 'Dokunma. Çünkü senin değil.'",
          clueId: 'clue_wooden_horse',
          effects: { flags: { y1_saw_wooden_horse: true } }
        },
        {
          id: 'hs_y1_s4_crows',
          label: 'Sundurmadaki Üç Kuzgun ve Uzaktaki Yanık Ambar',
          x: 81,
          y: 56,
          observation: "Kapıya yaklaştın. Üç kuzgun sundurmanın ahşap korkuluğunda yan yana durmuştu; biri başını çevirip sana baktı, diğer ikisi kıpırdamadı. Sisin arkasında, ağaçların ötesinde yanmış bir ambarın kömürleşmiş kirişleri görünüyordu. Ambarın ne zaman yandığını sorduğunda Nine'nin alaycı ifadesi kısa süreliğine silindi: 'Kışın. Uzun zaman önce. İnsanlar her yerde var, Witcher. Bazıları içindeyken yanar, bazıları dışarı çıktıktan sonra.'",
          effects: { flags: { y1_heard_burned_barn: true } }
        }
      ],
      topics: [
        {
          id: 't_y1_s4_marsh',
          npcId: 'npc_wrona',
          label: 'Bataklık ve Boğucular',
          exchanges: [
            { action: "Varek, ocağın karşısındaki boş tabureyi gösterir. Nine izin vermeden oturmaz." },
            { speaker: 'Varek', text: "Bataklıkta üç Boğucu öldürdüm." },
            { speaker: 'Nine', text: "Saymayı biliyorsun. Güzel." },
            { speaker: 'Varek', text: "Orada daha fazlası var." },
            { speaker: 'Nine', text: "Bataklıkta ölü çoktur. Aç olan da çoktur." },
            { speaker: 'Varek', text: "Cesetlerin arasında kireç çuvalları buldum." },
            { action: "Nine elindeki bıçağı bir an durdurur." },
            { speaker: 'Nine', text: "Kireç mi?" },
            { speaker: 'Varek', text: "Beyaz toz. Çuvalların içindeydi. Cesetlerde de gördüm." },
            { speaker: 'Nine', text: "Kireç kötü bir şey değildir. Duvarlara sürerler. Ahırlara serperler. Bazen de çürümeyi yavaşlatmak için kullanırlar." },
            { speaker: 'Varek', text: "Bir cesedin üzerinde neden olur?" },
            { speaker: 'Nine', text: "İnsanlar ölülerini gömmek istemediklerinde türlü şey denerler." },
            { speaker: 'Varek', text: "Peki onları bataklığa kim taşıyor?" },
            { speaker: 'Nine', text: "Bunu bana soruyorsan yanlış kadının kapısındasın." },
            { speaker: 'Varek', text: "Buradaki herkes beni başka bir kapıya gönderiyor." },
            { speaker: 'Nine', text: "Demek ki doğru soruyu henüz sormuyorsun." }
          ]
        },
        {
          id: 't_y1_s4_wreath',
          npcId: 'npc_wrona',
          label: 'Mersin çelengi ve eski gelenekler',
          exchanges: [
            { speaker: 'Varek', text: "Bataklıkta kuru bir mersin çelengi gördüm. Söğüt dalına asılmış." },
            { speaker: 'Nine', text: "Öyle mi?" },
            { speaker: 'Varek', text: "Ne anlama geliyor?" },
            { action: "Nine, tencerenin kapağını kapatır. Bir süre ateşi izler." },
            { speaker: 'Nine', text: "Mersin, yaşayanların ölüler için tuttuğu yastır. Bazı yerlerde böyle kullanılır." },
            { speaker: 'Varek', text: "Mezarlıkta değil, bataklıkta asılmıştı." },
            { speaker: 'Nine', text: "Herkes ölülerini toprağa gömmez." },
            { speaker: 'Varek', text: "Birinin öldüğünü mü anlatıyor?" },
            { speaker: 'Nine', text: "Bazen birinin gittiğini. Bazen de onu gönderenin hâlâ yaşadığını." },
            { speaker: 'Varek', text: "Biraz daha açık konuşabilir misin?" },
            { speaker: 'Nine', text: "Açık konuşanların ömrü kısa olur, Witcher." },
            { thought: "Kadın bilmediği için susmuyor. Bilmek istemediğim şeylerin de farkında." }
          ],
          effects: {
            flags: { y1_asked_wrona_wreath: true }
          }
        },
        {
          id: 't_y1_s4_bones_horse',
          npcId: 'npc_wrona',
          label: 'Beş kemik ve tahta at',
          exchanges: [
            { action: "Varek yeniden rafın üzerindeki kemiklere bakar." },
            { speaker: 'Varek', text: "Beş kemik. Bir tahta at. Bunlar da mı yas için?" },
            { speaker: 'Nine', text: "Her şeyi bir yere bağlamak zorunda mısın?" },
            { speaker: 'Varek', text: "İşim bu." },
            { speaker: 'Nine', text: "Senin işin canavar öldürmek. Benimki insanların başına gelecekleri önceden sezmek." },
            { speaker: 'Varek', text: "O hâlde söyle. Burada ne olacak?" },
            { speaker: 'Nine', text: "İnsanlar her zaman yaptıklarının başına ne getireceğini sonradan öğrenir. Önceden bilseler de aynı şeyi yaparlar." },
            { speaker: 'Varek', text: "Bu bir cevap değil." },
            { speaker: 'Nine', text: "Benden cevap bekleyenler genelde önce kendi sorularından utanırlar." },
            { action: "Nine, tahta ata bakar fakat onu eline almaz." },
            { speaker: 'Nine', text: "Her emanet sahibine dönmez, Witcher." },
            { speaker: 'Varek', text: "Bu atın sahibi kim?" },
            { speaker: 'Nine', text: "Bir daha sorma." }
          ]
        },
        {
          id: 't_y1_s4_hunter_arrives',
          npcId: 'npc_hunter',
          label: "Ebedi Ateş'in adamı",
          exchanges: [
            { action: "Kulübenin dışında ayak sesleri duyulur. Ardından kapıya sertçe vurulur ve içeri kızıl alev armalı silahlı bir muhafız girer." },
            { speaker: 'Cadı Avcısı', text: "Wrona! Kapıyı aç!" },
            { speaker: 'Nine', text: "Misafirlerim çoğaldı. Seninki de kokusundan belli oluyor." },
            { speaker: 'Cadı Avcısı', text: "Witcher. Burada ne yapıyorsun?" },
            { speaker: 'Varek', text: "Çay içiyorum." },
            { speaker: 'Cadı Avcısı', text: "Bu kadınla mı?" },
            { speaker: 'Nine', text: "Erkeklerin sorularını cevaplamaktan bıktım. Kadınlara da mı geçtik?" },
            { speaker: 'Cadı Avcısı', text: "Ağzını topla, ihtiyar." },
            { speaker: 'Nine', text: "Sen de kılıcını biraz uzağa koy. İçeride ateş var." },
            { action: "Cadı Avcısı kulübeyi süzer. Bakışları taş raftaki kemiklere, ardından kavanozlara kayar." },
            { speaker: 'Cadı Avcısı', text: "Hakkında şikâyet var. Bataklıkta ölülerle uğraştığın, insanlara otlarla büyü yaptığın söyleniyor." },
            { speaker: 'Nine', text: "İnsanlara ot veriyorum. Büyüyü kendileri yapıyor." },
            { speaker: 'Cadı Avcısı', text: "Cesetler bulunuyor, sonra da senin adın geçiyor." },
            { speaker: 'Nine', text: "Benim adım çok geçer. İnsanlar sevdikleri şeylerden bahsetmeyi sever." },
            { speaker: 'Cadı Avcısı', text: "Bu kez seninle birlikte gideceğiz." },
            { speaker: 'Nine', text: "Nereye?" },
            { speaker: 'Cadı Avcısı', text: "Bunu orada öğrenirsin." },
            { speaker: 'Nine', text: "Evimden çıkarken bir şey söyleyeyim. Başkasının ateşinde ısınan adam, kendi ocağını kolay unutuyor." }
          ],
          effects: {
            unlockBestiary: ['witch_hunters'],
            flags: { y1_met_hunter: true }
          }
        },
        {
          id: 't_y1_s4_hunter_standoff',
          npcId: 'npc_hunter',
          label: "Witcher'ın müdahalesi",
          requires: { askedTopic: 't_y1_s4_hunter_arrives' },
          exchanges: [
            { action: "Cadı Avcısı, Varek'e döner." },
            { speaker: 'Cadı Avcısı', text: "Bu kadının ne olduğunu biliyor musun?" },
            { speaker: 'Varek', text: "Otacı." },
            { speaker: 'Cadı Avcısı', text: "Daha fazlası." },
            { speaker: 'Varek', text: "Bana ot satmadı. Şimdilik yeter." },
            { speaker: 'Cadı Avcısı', text: "Senin gibi birinin, bir cadının yanında durması yakışık almıyor." },
            { speaker: 'Varek', text: "Bana neyin yakıştığına sen karar vermiyorsun." },
            { speaker: 'Cadı Avcısı', text: "Vranica'da Ebedi Ateş'in emri geçerlidir." },
            { speaker: 'Varek', text: "Vranica'da kontratı ben aldım. Bataklıktaki yaratıkları ben öldürdüm. Şimdi de buradayım." },
            { speaker: 'Cadı Avcısı', text: "O yaratıkların sebebi de bu kadın olabilir." },
            { speaker: 'Nine', text: "Olabilir. Sen de olabilir, ama bunu ispatlamak zor." },
            { action: "Cadı Avcısı, Nine'ye yaklaşır." },
            { speaker: 'Cadı Avcısı', text: "Cadılık yaptığını inkâr mı ediyorsun?" },
            { speaker: 'Nine', text: "Hayır. Ama senin anladığın gibi değil." },
            { speaker: 'Cadı Avcısı', text: "Öyleyse anlat." },
            { speaker: 'Nine', text: "İnsanların ölmesini istemediğimde onlara ilaç veriyorum. Bazısı iyileşiyor, bazısı ölüyor. Senin yaptığın gibi hepsini yakmıyorum." },
            { action: "Cadı Avcısı'nın eli silahına gider. Varek bunu fark eder." },
            { speaker: 'Cadı Avcısı', text: "Bir daha benimle böyle konuşursan—" },
            { speaker: 'Varek', text: "Silahını çekmeden önce iyi düşün. Burada üçümüz varız. İkimiz de senden daha az konuşuyoruz." },
            { action: "Birkaç saniyelik sessizlik olur. Cadı Avcısı elini silahından çeker." },
            { speaker: 'Cadı Avcısı', text: "Bu mesele burada bitmedi, Wrona. Bir daha geleceğim." },
            { speaker: 'Nine', text: "Kapı açık. Yolunu biliyorsun." },
            { action: "Cadı Avcısı kapıyı sertçe iterek dışarı çıkar. Sundurmadaki kuzgunlardan biri kanatlarını çırpar." }
          ],
          effects: {
            flags: { y1_hunter_backed_off: true },
            attitude: { npc_wrona: 6 }
          }
        },
        {
          id: 't_y1_s4_after_hunter',
          npcId: 'npc_wrona',
          label: 'Cadı Avcısı gittikten sonra',
          requires: { askedTopic: 't_y1_s4_hunter_standoff' },
          exchanges: [
            { action: "Nine, kapının kapanmasını bekler. Ardından ocağın yanındaki taburesine döner." },
            { speaker: 'Nine', text: "Pek çok Witcher gördüm. Genelde para alırlar, işlerini yaparlar ve giderler." },
            { speaker: 'Varek', text: "Ben de öyle yaparım." },
            { speaker: 'Nine', text: "Umarım." },
            { speaker: 'Varek', text: "Bana kireç çuvallarını anlat." },
            { speaker: 'Nine', text: "Onları kim taşıdı bilmiyorum." },
            { speaker: 'Varek', text: "Ama ne için kullanıldıklarını biliyorsun." },
            { speaker: 'Nine', text: "Herkes bilir." },
            { speaker: 'Varek', text: "Peki bataklıktaki çelenk?" },
            { speaker: 'Nine', text: "Onu soran ilk kişi sen değilsin." },
            { speaker: 'Varek', text: "Kim sordu?" },
            { action: "Nine cevap vermez. Ocağa birkaç odun parçası ekler." },
            { speaker: 'Nine', text: "Bazı ölüler gömülmek istemez. Bazı yaşayanlar da onların gömülmesini istemez." },
            { speaker: 'Varek', text: "Burada hangisi var?" },
            { speaker: 'Nine', text: "İkisi de." },
            { thought: "Bu köyde bir şey çürümüş. Bataklığın dışında." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y1_s4_defend',
          label: "Cadı Avcısı'nın karşısında Nine Wrona'yı açıkça savun ve Morvan Konağı'na çık",
          nextNode: 'y1_n05_manor',
          effects: {
            reputation: { church: -8 },
            attitude: { npc_wrona: 8, npc_ignacy: -6 },
            flags: { y1_hut_stance: 'defend_nine' },
            decision: "Kuzgun Kulübesi'nde Cadı Avcısı'na karşı Nine Wrona'yı açıkça savundu."
          }
        },
        {
          id: 'c_y1_s4_warn',
          label: "Cadı Avcısı'nın arkasından gidip onu uyar, ardından Morvan Konağı'na çık",
          nextNode: 'y1_n05_manor',
          effects: {
            reputation: { church: -2 },
            flags: { y1_hut_stance: 'warn_hunter', y1_warned_hunter: true },
            decision: "Kulübe dışında Cadı Avcısı'nı temkinli biçimde uyardı ve tarafını gizli tuttu."
          }
        },
        {
          id: 'c_y1_s4_quiet',
          label: "Nine'ye daha fazla baskı yapmadan kulübeden ayrıl ve Morvan Konağı'na git",
          nextNode: 'y1_n05_manor',
          effects: {
            attitude: { npc_wrona: 4 },
            flags: { y1_hut_stance: 'leave_quiet' },
            decision: "Nine Wrona'ya baskı yapmadan ayrılıp Ardıç Tepesi'ndeki Morvan Konağı'na çıktı."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 5 — BEYAZ SAÇLI HANIM
    // =================================================================
    y1_n05_manor: {
      id: 'y1_n05_manor',
      year: 1,
      season: 'Sonbahar',
      weatherLabel: 'Mum Işığı · Taş Salon',
      sceneId: 'morvan_manor',
      weatherEffect: 'candle',
      speakerId: 'npc_halszka',
      discoverNpcs: ['npc_halszka'],
      sceneNpcs: [
        { npcId: 'npc_halszka', label: 'Leydi Halszka', x: 39, y: 89, scale: 0.40, flip: false },
        { npcId: 'npc_witek', label: 'Muhafız Witek', x: 74, y: 88, scale: 0.37, flip: true }
      ],
      title: 'Beyaz Saçlı Hanım',
      objective: "Şömine üstündeki örtülü portreyi, kilerdeki otları ve meşe bodrum kapısını incele; Leydi Halszka Morvan ile konuş.",
      paragraphs: [
        "Morvan Konağı, köyün üzerindeki alçak tepenin yamacına kurulmuştu. Taş duvarları yağmurdan kararmış, pencereleri içeriden tahtalarla kapatılmıştı. Konağın kapısında Varek'i genç bir muhafız karşıladı. Witek, Witcher'ın kılıçlarına baktıktan sonra kapıyı açtı.",
        "Salon loştu. Şömine soğuktu ama odanın dört bir yanında mumlar yanıyordu. Balmumu kokusu, eski taş duvarların nemli kokusunu bastırmaya yetmiyordu.",
        "Sol tarafta şöminenin üzerinde siyah, yarı saydam bir tülle örtülmüş genç bir kadının portresi vardı. Altında erimiş yas mumları birikmişti. Odanın ortasındaki açık kiler kapısında baş aşağı asılmış mor ve yeşil ot demetleri görülüyordu; yanlarında taş bir havan duruyordu. Sağ tarafta ise merdivenlerin altında demir halkalarla güçlendirilmiş ağır bir meşe kapı vardı.",
        "Pencereye yakın duran kadın, Varek'in gelişini fark edince arkasını döndü. Otuzlarında görünüyordu. Saçları bütünüyle beyazdı. Boynuna kadar iliklenmiş siyah yün elbisesinin kollarını siyah deri eldivenler örtüyordu.",
        {
          speaker: 'Halszka',
          text: "Bay Varek. Sonunda tanışabildik. Yolculuğunuz zahmetli geçmiş olmalı; yağmur, Vranica'nın en iyi karşılama biçimidir. İnsan buraya geldiğini hemen anlar."
        }
      ],
      conditionalParagraphs: [],
      hotspots: [
        {
          id: 'hs_y1_s5_portrait',
          label: 'Siyah Tülle Örtülü Portre ve Erimiş Mumlar',
          x: 24,
          y: 25,
          observation: "Şöminenin üzerindeki portreye yaklaştın. Tül inceydi; altındaki resmin açık renk saçlı, ince yüzlü, doğrudan karşıya bakan genç bir kadına ait olduğu seçiliyordu. Çevresindeki mumların bazıları neredeyse tamamen erimiş, balmumu taş çıkıntıdan aşağı sarkmıştı. 'Bu kim?' diye sorduğunda Halszka eldivenli ellerini kenetledi: 'Kız kardeşim Klara. Savaşın son kışında kayboldu, cesedi bulunmadı. Bir insanın mezarı olmayabilir ama bu, yasının da olmayacağı anlamına gelmez. Her gün bakmak istemiyorum.'",
          clueId: 'clue_klara_portrait',
          effects: {
            addNpcNote: { npc_halszka: "Savaşın son kışında kaybolduğunu söylediği kız kardeşi Klara'nın portresini siyah tülle örtülü tutuyor ve altında sürekli yas mumları yakıyor." }
          }
        },
        {
          id: 'hs_y1_s5_herbs',
          label: 'Kiler Kapısındaki Mor ve Yeşil Otlar, Taş Havan',
          x: 56,
          y: 44,
          observation: "Kiler kapısına yaklaştın. Baş aşağı asılmış ot demetlerinin bazıları koyu mora, bazıları soluk yeşile çalıyordu. Taş havanın içinde ezilmiş otlardan kalan koyu, acı kokulu bir toz tabakası vardı; bir demet kurtboğanı dikkatlice çantana aldın. Halszka soğukkanlılıkla 'Bir kısmını uyku için, bir kısmını ağrıları hafifletmek için kullanırım. Nine Wrona benim için çalışmıyor. Bazı kokuların bastırılması gerekir' dedi ve elini elbisenin kolunda kısa bir an gezdirdi.",
          clueId: 'clue_manor_herbs',
          effects: { addItems: { wolfsbane: 1 } }
        },
        {
          id: 'hs_y1_s5_cellar',
          label: 'Demir Halkalı Meşe Bodrum Kapısı',
          x: 86,
          y: 70,
          observation: "Merdivenin altındaki ağır meşe kapıya yaklaştın. Demir halkalar sıradan bir kiler kapısına göre fazla sağlamdı. Kapının altından hafif bir hava akımı geliyordu, taş zeminde sürtünme izleri vardı ve önündeki toz yakın zamanda silinmişti. Witek bir adım öne çıkıp 'Leydim, isterseniz kapıyı—' diyecek oldu ama Halszka ona bakmadan sözünü kesti: 'Gerek yok, Witek. Ailemizin hatıraları var; bunlar Bay Varek'in işi değil.'",
          clueId: 'clue_locked_cellar',
          effects: { flags: { y1_inspected_cellar_door: true } }
        }
      ],
      topics: [
        {
          id: 't_y1_s5_contract',
          npcId: 'npc_halszka',
          label: 'Morvan Konağı ve kontrat',
          exchanges: [
            { action: "Halszka şöminenin karşısındaki sandalyeyi işaret eder. Varek oturmaz." },
            { speaker: 'Halszka', text: "Çavuş Hlavac, bataklıktaki saldırılardan söz etmiştir." },
            { speaker: 'Varek', text: "Söz etti." },
            { speaker: 'Halszka', text: "Köyün güvenliği için gerekli olan neyse yapılmalı. Vranica'da yaşayan insanlar bu korkuyla daha fazla yaşayamaz." },
            { speaker: 'Varek', text: "Boğucular buldum. Üç tane. Öldürdüm." },
            { speaker: 'Halszka', text: "O hâlde sorun çözüldü mü?" },
            { speaker: 'Varek', text: "Hayır." },
            { speaker: 'Halszka', text: "Neden?" },
            { speaker: 'Varek', text: "Boğucular ölüleri yer. İnsanları kaybettiren şeyin ne olduğunu henüz bilmiyorum." },
            { action: "Halszka başını hafifçe eğer." },
            { speaker: 'Halszka', text: "Sizin mesleğinizde belirsizlik alışıldık olmalı." },
            { speaker: 'Varek', text: "Belirsizlik sorun değil. İnsanların eksik anlattıkları sorun." },
            { speaker: 'Halszka', text: "Köylüler korkmuş. Korkmuş insanların anlatacakları da birbirini tutmaz." },
            { speaker: 'Varek', text: "Sizin anlatacaklarınız tutacak mı?" },
            { speaker: 'Halszka', text: "Elbette." },
            { speaker: 'Varek', text: "Güzel. O zaman birkaç sorum olacak." }
          ]
        },
        {
          id: 't_y1_s5_klara',
          npcId: 'npc_halszka',
          label: 'Klara Morvan',
          exchanges: [
            { action: "Varek yeniden portreye bakar." },
            { speaker: 'Varek', text: "Kız kardeşiniz ne zaman kayboldu?" },
            { speaker: 'Halszka', text: "Savaşın son kışında. Nilfgaard birlikleri güneye ilerlerken." },
            { speaker: 'Varek', text: "Burada mı yaşıyordu?" },
            { speaker: 'Halszka', text: "Bu konakta büyüdük. Son zamanlarında da burada bulunuyordu." },
            { speaker: 'Varek', text: "Bir çatışmada mı kayboldu?" },
            { speaker: 'Halszka', text: "Öyle olduğunu düşünüyorum." },
            { speaker: 'Varek', text: "Ceset yok. Tanık yok. Ne düşünüyorsunuz?" },
            { speaker: 'Halszka', text: "Savaşta insanlar kaybolur, Witcher. Bazen geriye yalnızca bir isim kalır." },
            { speaker: 'Varek', text: "Onu en son ne zaman gördünüz?" },
            { action: "Halszka'nın parmakları birbirine kenetlenir. Eldivenlerin deri yüzeyi hafifçe gerilir." },
            { speaker: 'Halszka', text: "O gece çok şey yaşandı." },
            { speaker: 'Varek', text: "Hangi gece?" },
            { speaker: 'Halszka', text: "Ambarın yandığı gece." },
            { speaker: 'Varek', text: "Yangında mı öldü?" },
            { speaker: 'Halszka', text: "Söylediğim gibi, cesedi bulunmadı." },
            { speaker: 'Varek', text: "Sizi neden ilgilendirdiğimi soracak mısınız?" },
            { speaker: 'Halszka', text: "Hayır. Bir Witcher'ın geçmişteki ölüleri araştırması için bir sebebi vardır. Genellikle ücretini canlılardan alır." },
            { thought: "Klara'nın kaybolduğu geceyi hatırlıyor. Ama o geceyle ilgili konuşmak istemiyor." }
          ],
          effects: {
            flags: { y1_asked_klara: true }
          }
        },
        {
          id: 't_y1_s5_wrona',
          npcId: 'npc_halszka',
          label: 'Nine Wrona',
          exchanges: [
            { speaker: 'Varek', text: "Nine Wrona'yı tanıyorsunuz." },
            { speaker: 'Halszka', text: "Vranica'da uzun zamandır yaşıyor." },
            { speaker: 'Varek', text: "Sık görüşür müsünüz?" },
            { speaker: 'Halszka', text: "Hayır." },
            { speaker: 'Varek', text: "Kız kardeşinizle görüşür müydü?" },
            { action: "Halszka kısa süreliğine sessizleşir." },
            { speaker: 'Halszka', text: "Klara köylülerle iyi anlaşırdı. Nine de bunlardan biriydi." },
            { speaker: 'Varek', text: "Onun otlarıyla ilgilenir miydi?" },
            { speaker: 'Halszka', text: "Gençken herkes farklı şeylerle ilgilenir." },
            { speaker: 'Varek', text: "Kardeşinizin ölümünden sonra Nine'yle konuşmadınız mı?" },
            { speaker: 'Halszka', text: "Bay Varek, kız kardeşimin kayboluşu benim için yeterince acı verici. Bu konuyu bir daha açmak istemiyorum." },
            { speaker: 'Varek', text: "Son kez soruyorum. Nine, Klara'nın kaybolduğu gece burada mıydı?" },
            { action: "Halszka'nın sesi biraz soğur." },
            { speaker: 'Halszka', text: "Bu konağa kimin girip çıktığını takip etmek sizin göreviniz değil." },
            { speaker: 'Varek', text: "Haklısınız. Ben yalnızca cesetlerle ilgilenirim." },
            { speaker: 'Halszka', text: "Umarım öyle kalır." }
          ]
        },
        {
          id: 't_y1_s5_cellar',
          npcId: 'npc_halszka',
          label: 'Bodrum kapısı ve konağın güvenliği',
          exchanges: [
            { action: "Varek, merdiven altındaki kapıya doğru bakar." },
            { speaker: 'Varek', text: "Bodrumda ne var?" },
            { speaker: 'Halszka', text: "Aile eşyaları. Eski mahzen. Kullanılmayan bölümler." },
            { speaker: 'Varek', text: "Kapının önündeki zemin temiz." },
            { speaker: 'Halszka', text: "Hizmetçiler düzenli olarak temizlik yapar." },
            { speaker: 'Varek', text: "Dışarıdan bakınca pek kullanılmayan bir yere benzemiyor." },
            { action: "Witek araya girer." },
            { speaker: 'Witek', text: "Bodruma yalnızca Leydi'nin emriyle girilir." },
            { speaker: 'Varek', text: "Bunu biliyorum." },
            { speaker: 'Witek', text: "Öyleyse tekrar sormanıza gerek yok." },
            { action: "Halszka elini kaldırır. Witek susar." },
            { speaker: 'Halszka', text: "Witek işini ciddiye alır. Bu evde bazı sınırların korunması gerekir." },
            { speaker: 'Varek', text: "Her evde vardır." },
            { speaker: 'Halszka', text: "Bunu anlayacağınıza sevindim." }
          ]
        },
        {
          id: 't_y1_s5_hair_gloves',
          npcId: 'npc_halszka',
          label: 'Beyaz saçlar ve siyah eldivenler',
          exchanges: [
            { action: "Varek, Halszka'nın yüzüne ve ellerine dikkatle bakar." },
            { speaker: 'Varek', text: "Saçlarınız." },
            { speaker: 'Halszka', text: "Evet?" },
            { speaker: 'Varek', text: "Tamamı beyaz." },
            { speaker: 'Halszka', text: "Gözleriniz de sarı." },
            { speaker: 'Varek', text: "Doğuştan." },
            { speaker: 'Halszka', text: "Benimkiler de değil." },
            { speaker: 'Varek', text: "Hastalık mı?" },
            { speaker: 'Halszka', text: "Savaşın son kışı. İnsanların saçlarına, yüzlerine ve ellerine neler yapabildiğini görseydiniz bu soruyu sormazdınız." },
            { speaker: 'Varek', text: "Elleriniz de aynı kıştan mı kaldı?" },
            { action: "Halszka'nın siyah eldivenlerinin parmakları birbirine bastırılır." },
            { speaker: 'Halszka', text: "Soğuk havalarda ellerimi korumayı tercih ederim." },
            { speaker: 'Varek', text: "Burada şömine bile yanmıyor." },
            { speaker: 'Halszka', text: "Mumlar yeterli." },
            { speaker: 'Varek', text: "Size yeterli olabilir." },
            { speaker: 'Halszka', text: "Bay Varek, siz bir Witcher'sınız. Yüzlerce insanın hayatını görmüş olmalısınız. Birinin size görünmek istemediği kadarını göstermek zorunda olmadığını da bilirsiniz." },
            { action: "Kısa bir sessizlik olur." },
            { speaker: 'Varek', text: "Haklısınız." },
            { speaker: 'Halszka', text: "Nihayet." }
          ],
          effects: {
            addNpcNote: { npc_halszka: "Saçlarının ve eldiven altında sakladığı ellerinin savaşın son kışında değiştiğini ima etti." }
          }
        },
        {
          id: 't_y1_s5_witek_axii',
          npcId: 'npc_witek',
          label: '[Axii] Witek, merdiven altındaki kapıyı geceleri kim açıyor?',
          isAxii: true,
          requires: { askedTopic: 't_y1_s5_cellar' },
          exchanges: [
            { action: "Halszka şömineye döndüğü anda Varek alçak sesle işaretini çizer. Witek'in gözleri bir an boşalır." },
            { speaker: 'Varek', text: "O kapıyı kim açıyor?" },
            { speaker: 'Witek', text: "Leydi... dolunaydan önce yalnız iner... dışarıdan kilitlememi emreder..." },
            { action: "Halszka hızla başını çevirir; Witek irkilip mızrağına sarılır, rengi solar." },
            { speaker: 'Halszka', text: "Konağımda muhafızımın zihnine dokunacak kadar cüretkârmışsınız, Bay Varek. Konuşmamız burada bitti." }
          ],
          effects: {
            reputation: { garrison: -8 },
            attitude: { npc_halszka: -18 },
            flags: { y1_witek_axii: true },
            addNpcNote: { npc_halszka: "Witek Axii altında Leydi'nin dolunaydan önce bodruma yalnız inip kapıyı dışarıdan kilitlettiğini söyledi." }
          }
        }
      ],
      choices: [
        {
          id: 'c_y1_s5_hlavac',
          label: "Konaktaki soruları şimdilik bırak ve aşağı inip durumu gör",
          nextNode: 'y1_n06_verdict',
          effects: {
            attitude: { npc_halszka: 5 },
            flags: { y1_manor_exit: 'tactful' },
            decision: "Halszka'yı daha fazla zorlamadan konaktan ayrıldı."
          }
        },
        {
          id: 'c_y1_s5_press_barn',
          label: "Halszka'ya ambar yangınını açıkça sor ve soğuk bir ayrılıkla konaktan çık",
          nextNode: 'y1_n06_verdict',
          effects: {
            attitude: { npc_halszka: -8 },
            flags: { y1_manor_exit: 'press_barn' },
            decision: "Ambar gecesi konusunda Halszka'yı açıkça sıkıştırdı; konakla arası soğudu."
          }
        },
        {
          id: 'c_y1_s5_press_cellar',
          label: "Witek'in tavrına rağmen bodrum kapısını incelemek için izin iste",
          nextNode: 'y1_n06_verdict',
          effects: {
            attitude: { npc_halszka: -6 },
            reputation: { garrison: -4 },
            flags: { y1_manor_exit: 'press_cellar' },
            decision: "Bodrum kapısına girmekte ısrar etti; reddedildi ama kapının düzenli kullanıldığından emin oldu."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 5B — ALACAKARANLIK HÜKMÜ (NINE WRONA'NIN KADERİ)
    // =================================================================
    y1_n06_verdict: {
      id: 'y1_n06_verdict',
      year: 1,
      season: 'Sonbahar',
      weatherLabel: 'Meşale Dumanı · Alacakaranlık',
      sceneId: 'crow_hut',
      weatherEffect: 'embers',
      speakerId: 'npc_ignacy',
      discoverNpcs: ['npc_ignacy', 'npc_wrona', 'npc_hlavac'],
      sceneNpcs: [
        { npcId: 'npc_hlavac', label: 'Çavuş Hlavac', x: 20, y: 88, scale: 0.37, flip: false },
        { npcId: 'npc_wrona', label: 'Nine Wrona', x: 43, y: 90, scale: 0.40, flip: false },
        { npcId: 'npc_ignacy', label: 'Rahip Ignacy', x: 63, y: 87, scale: 0.36, flip: true },
        { npcId: 'npc_hunter', label: 'Cadı Avcısı', x: 81, y: 89, scale: 0.38, flip: true }
      ],
      title: 'Alacakaranlık Hükmü',
      objective: "Kuzgun Kulübesi'ne dayanan Ebedi Ateş muhafızları karşısında Nine Wrona'nın kaderine karar ver.",
      paragraphs: [
        "Varek konaktan aşağı inerken orman kenarından meşale dumanı yükseldiğini gördü. Kuzgun Kulübesi'nin önündeki dar açıklıkta Rahip Ignacy ve iki silahlı Ebedi Ateş Cadı Avcısı toplanmıştı. Kapının hemen gerisinde Nine Wrona, sırtını dik tutarak bekliyordu; sundurmadaki üç kuzgun huzursuzca kanat çırpıyordu.",
        "Ağaçların kıyısında Çavuş Bogdan Hlavac elini kılıç kabzasına dayamış duruyordu. Müdahale etmiyor ama geri de çekilmiyordu. Meşale ışığı, kulübenin açık kapısından görünen yanık ambar kirişlerine kadar uzanıyordu.",
        {
          speaker: 'Ignacy',
          text: "Yeterince bekledik, Witcher. Bataklıkta cesetler çürürken bu kadın rafında kemik saklıyor. Ebedi Ateş bu akşam hükmünü yerine getirecek. Kenara çekilin."
        }
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y1_hut_stance: 'defend_nine' } },
          text: "Cadı Avcısı Varek'i görür görmez baltasının sapını sıktı: 'Sana bu meselenin bitmediğini söylemiştim.'"
        },
        {
          cond: { flags: { y1_hut_stance: 'warn_hunter' } },
          text: "Cadı Avcısı daha önceki uyarını hatırlayarak bir adım geride durdu; Varek'in hangi tarafa geçeceğini kestirmeye çalışıyordu."
        }
      ],
      hotspots: [],
      topics: [
        {
          id: 't_y1_s5b_wrona',
          npcId: 'npc_wrona',
          label: "Nine Wrona'nın son sözünü dinle",
          exchanges: [
            { speaker: 'Varek', text: "Kaçabilirdin." },
            { speaker: 'Nine', text: "Bu yaşta nereye? Orman soğuk, rahibin ateşi sıcak. Hangisi daha hızlı öldürür dersin?" },
            { speaker: 'Varek', text: "Eğer seni burada bırakırsam, bildiklerin de seninle gider." },
            { speaker: 'Nine', text: "Bazı şeyleri bilmemek seni daha uzun yaşatır, Witcher. Yine de benim için çelik çekeceksen bunu merhametten yapma. Bu köyde merhametin alıcısı yok." }
          ]
        },
        {
          id: 't_y1_s5b_hlavac',
          npcId: 'npc_hlavac',
          label: "Hlavac'a neden kenarda beklediğini sor",
          exchanges: [
            { speaker: 'Varek', text: "Güvenlikten sen sorumluydun, çavuş." },
            { speaker: 'Hlavac', text: "Ben canavarlarla ve haydutlarla ilgilenirim. Rahibin arkasında Novigrad'dan gelen adamlar var. Onlarla çatışırsam yarın bu köyde düzen diye bir şey kalmaz." },
            { speaker: 'Varek', text: "Ya Nine'yi götürürlerse?" },
            { speaker: 'Hlavac', text: "Bana resmî bir gerekçe verirsen — elinde kontrat ve kanıt varsa — adamlarımı araya sokup onları bu gecelik geri çevirebilirim. Nine gözden uzaklaşır. Yoksa kendi başınasın." }
          ]
        },
        {
          id: 't_y1_s5b_ignacy',
          npcId: 'npc_ignacy',
          label: "Ignacy'ye elinde kanıt olmadığını söyle",
          exchanges: [
            { speaker: 'Varek', text: "Bataklıktaki ölülerin bu kadınla bir ilgisi yok. Sazlıkta kireç çuvalları ve Boğucular buldum." },
            { speaker: 'Ignacy', text: "Kireç de kemik de aynı karanlıktan çıkar, Witcher. Köy korku içindeyken felsefe yapmayız. Ya yolumuzdan çekilirsiniz ya da karanlığın tarafında durduğunuzu herkes görür." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y1_s5b_defend_steel',
          label: "Çelik kılıcı çek; Ebedi Ateş Cadı Avcılarını durdur ve Nine Wrona'nın saklanmasını sağla",
          tag: 'Savaş',
          effects: { unlockBestiary: ['witch_hunters'] },
          combat: {
            enemyId: 'witch_hunters',
            weakenedFlag: 'y1_warned_hunter',
            introText: "Ignacy geri adım atıp meşalesini kaldırdı. Kızıl alev armalı Cadı Avcıları balta ve kalkanlarla kapıya yüklendi; Varek çeliğini çekip kulübe eşiğinin önüne geçti.",
            victoryNode: 'y1_n07_barn',
            victoryEffects: {
              flags: { y1_nine_fate: 'hidden', y1_nine_way: 'steel', y1_hunters_fought: true },
              reputation: { church: -18, villagers: -4, garrison: -4 },
              attitude: { npc_wrona: 16, npc_ignacy: -20, npc_hlavac: -4 },
              decision: "Kuzgun Kulübesi önünde Cadı Avcılarıyla çarpıştı; Nine Wrona kurtulup gizlendi."
            }
          }
        },
        {
          id: 'c_y1_s5b_defend_authority',
          label: "Hlavac'ın kontrat yetkisini ve sazlık kanıtlarını öne sür; kan dökmeden Nine'yi koruma altına aldır",
          requires: {
            anyFlag: ['y1_backed_hlavac', 'y1_official_route'],
            anyClue: ['clue_corpse_lime', 'clue_marsh_lime_sacks', 'clue_corpse_moved']
          },
          nextNode: 'y1_n07_barn',
          effects: {
            flags: { y1_nine_fate: 'hidden', y1_nine_way: 'authority' },
            reputation: { church: -10, garrison: 6, villagers: 2 },
            attitude: { npc_wrona: 12, npc_hlavac: 6, npc_ignacy: -12 },
            decision: "Kontrat yetkisi ve sazlık kanıtlarıyla Ignacy'nin adamlarını geri çektirdi; Nine Wrona saklandı."
          }
        },
        {
          id: 'c_y1_s5b_hand_over',
          label: "Kenara çekil; Ebedi Ateş muhafızları Nine Wrona'yı alıp götürsün",
          nextNode: 'y1_n07_barn',
          effects: {
            flags: { y1_nine_fate: 'handed_over' },
            reputation: { church: 12, villagers: -4, garrison: 2 },
            attitude: { npc_ignacy: 12, npc_wrona: -40 },
            decision: "Müdahale etmedi; Ebedi Ateş Cadı Avcıları Nine Wrona'yı alıp götürdü."
          }
        }
      ]
    },

    // =================================================================
    // SAHNE 6 — YANIK AMBAR (KIŞ ARA BÖLÜMÜ SAHNESİ)
    // =================================================================
    y1_n07_barn: {
      id: 'y1_n07_barn',
      year: 1,
      season: 'Kış Başı',
      weatherLabel: 'Erken Kar · Şafak',
      sceneId: 'burned_farmstead',
      weatherEffect: 'snow',
      speakerId: 'npc_dorota',
      discoverNpcs: ['npc_hlavac'],
      sceneNpcs: [
        { npcId: 'npc_dorota', label: 'Dorota', x: 28, y: 86, scale: 0.35, flip: false },
        { npcId: 'npc_jurek', label: 'Jurek', x: 52, y: 85, scale: 0.35, flip: true },
        { npcId: 'npc_hlavac', label: 'Çavuş Hlavac', x: 74, y: 84, scale: 0.35, flip: true }
      ],
      title: 'Yanık Ambar',
      objective: "Yanık Çiftlik'teki kumaş parçasını, gri kılları ve izleri incele; Dorota, Jurek ve Hlavac'la konuş.",
      paragraphs: [
        "Kış, Vranica'ya erken gelmişti. Kar, köyün dışındaki tarlaları örtmüş; bataklığın sığ sularını ince bir buz tabakasıyla kaplamıştı. Varek, atını eski çiftliğin yakınında durdurduğunda sabah henüz yeni ağarıyordu.",
        "Yanmış ambarın iskeleti, karlı arazinin ortasında siyah bir leke gibi duruyordu. Bazı kirişlerin arasından hâlâ ince duman yükseliyordu. Islak kömür ve yanmış ahşap kokusu, soğuk havada ağırlaşmıştı.",
        "Sol taraftaki çalı dalına takılmış kızıl lekeli bir kumaş parçası vardı. Hemen altında gri kıllardan oluşan küçük bir tutam karın üzerine dökülmüştü. Ambarın önündeki karlı çamurda ormana doğru uzanan izler seçiliyordu.",
        "Yıkıntının sağ yanında taze odun ve çalılar istiflenmişti. Yanık kirişlerin hemen dibindeydiler. Birileri burayı tamamen terk etmemişti.",
        "Varek ilerlerken iki kişinin sesini duydu. Dorota, ambarın biraz ilerisinde Jurek'le konuşuyordu. Jurek, Witcher'ı görünce sustu. Dorota ise geri çekilmedi."
      ],
      conditionalParagraphs: [
        {
          cond: { flags: { y1_nine_fate: 'handed_over' } },
          text: "Kuzgun Kulübesi'nin bacası birkaç gündür tütmüyordu. Ebedi Ateş'in gölgesi karın üstüne çökmüş, köyün suskunluğu daha da ağırlaşmıştı."
        },
        {
          cond: { flags: { y1_nine_fate: 'hidden' } },
          text: "Kulübenin önündeki arbededen sonra Nine Wrona ortadan kaybolmuştu. Hlavac'ın yüzü sabah soğuğunda bile gergindi."
        }
      ],
      hotspots: [
        {
          id: 'hs_y1_s6_cloth',
          label: 'Kızıl Lekeli Yırtık Kumaş',
          x: 14,
          y: 82,
          observation: "Çalı dalına takılmış kumaşa yaklaştın. Kumaşın bir kenarı uzunlamasına yırtılmıştı; üzerindeki kırmızı lekeler pas veya kurumuş kan olabilirdi. Dikişleri eski modaydı, dokusu ucuz askerî giysilerden farklıydı ve bazı lifleri hâlâ sağlamdı. Bu parça burada yıllardır durmuyor; yangından sonra buraya takılmış olabilir.",
          clueId: 'clue_barn_cloth_fur',
          effects: { flags: { y1_inspected_barn_cloth: true } }
        },
        {
          id: 'hs_y1_s6_fur',
          label: 'Gri Kıl Tutamları',
          x: 24,
          y: 92,
          observation: "Kırağının üzerinde kümelenmiş gri kıllara eğildin. Birkaçını parmakların arasında ezdin; yumuşaktılar ama sıradan bir köpek veya kurt postuna benzemiyorlardı. Bazıları daha kalındı ve diplerinde koyu renkli, kurumuş bir madde kalmıştı. Kokladığında ağır bir hayvan kokusu aldın. Kurt değil — en azından sıradan bir kurt değil.",
          clueId: 'clue_barn_cloth_fur',
          effects: { flags: { y1_inspected_barn_fur: true } }
        },
        {
          id: 'hs_y1_s6_tracks',
          label: 'Ormana Uzanan İzler',
          x: 38,
          y: 74,
          observation: "Karlı çamura yaklaştın. İzler birbirine karışmıştı: bir bölümü insan ayağına, diğerleri daha geniş ve derin bir hayvan izine benziyordu. Ormana doğru giden izlerin yanında çamurun üzerinde sürüklenmiş uzun bir çizgi vardı. 'Bunu biri taşımış' dediğinde Jurek alçak sesle 'Ya da bir şey sürüklemiş' diye karşılık verdi. Aradaki fark önemliydi.",
          effects: { flags: { y1_inspected_barn_tracks: true } }
        }
      ],
      topics: [
        {
          id: 't_y1_s6_dorota_klara',
          npcId: 'npc_dorota',
          label: "Dorota ve Klara'nın kayboluşu",
          exchanges: [
            { action: "Varek incelemeyi bitirdikten sonra Dorota'ya döner. Kadının elleri soğuktan kızarmıştır." },
            { speaker: 'Varek', text: "Buraya neden geldin?" },
            { speaker: 'Dorota', text: "Bazen insan geldiği yere bakmak ister." },
            { speaker: 'Varek', text: "Bu çiftlikte mi yaşıyordun?" },
            { speaker: 'Dorota', text: "Hayır. Savaş sırasında burada kaldım. Bir süreliğine." },
            { speaker: 'Varek', text: "Yangını gördün mü?" },
            { action: "Dorota, yanmış ambarın iskeletine bakar." },
            { speaker: 'Dorota', text: "Gördüm." },
            { speaker: 'Varek', text: "O gece burada mıydın?" },
            { speaker: 'Dorota', text: "Evet." },
            { speaker: 'Varek', text: "Ne oldu?" },
            { speaker: 'Dorota', text: "Ambarın kapısı açıldı. İnsanlar dışarı çıkıyordu. Sonra yangın başladı." },
            { speaker: 'Varek', text: "Kim açtı kapıyı?" },
            { speaker: 'Dorota', text: "Klara." },
            { speaker: 'Varek', text: "Morvanların kızı?" },
            { speaker: 'Dorota', text: "Onun başka bir adı yoktu zaten. İnsanlar adını söylerken dikkatli davranırdı. Ama o gece kimse ona Leydi demedi." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Dorota', text: "Çünkü bize yardım ediyordu. Ambarın kapısını açıp tahılı dağıtmaya çalıştı. Birkaç aileyi sazlığa götürecekti." },
            { speaker: 'Varek', text: "Sonra?" },
            { action: "Dorota bir an susar. Gözleri çalıdaki kumaş parçasına kayar." },
            { speaker: 'Dorota', text: "Sonra bir şey geldi." },
            { speaker: 'Varek', text: "Ne?" },
            { speaker: 'Dorota', text: "Görmedim. Sadece duydum. Önce tahtaların kırılma sesi. Sonra insanların bağırışı." },
            { speaker: 'Varek', text: "Klara'yı gördün mü?" },
            { speaker: 'Dorota', text: "Evet. Beni dışarı çıkardı. Sonra geri döndü." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Dorota', text: "İçeride kalanlar vardı." },
            { speaker: 'Varek', text: "Bir daha gördün mü?" },
            { speaker: 'Dorota', text: "Hayır." },
            { speaker: 'Varek', text: "Cesedi bulundu mu?" },
            { speaker: 'Dorota', text: "Bana bulunmadığı söylendi." },
            { speaker: 'Varek', text: "Buna inanıyor musun?" },
            { action: "Dorota başını iki yana sallar." },
            { speaker: 'Dorota', text: "Hayır." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Dorota', text: "Çünkü o gece Klara yalnızca kaybolmadı, Witcher. Bir şey onu aldı." },
            { thought: "Halszka Morvan bana kardeşinin savaşta kaybolduğunu söyledi. Dorota ise onu son kez burada, yanmış bir ambarın önünde görmüş." }
          ],
          effects: {
            clueId: 'clue_klara_opened_barn',
            flags: { y1_dorota_told_klara: true }
          }
        },
        {
          id: 't_y1_s6_jurek_sacks',
          npcId: 'npc_jurek',
          label: "Jurek'in taşıdığı çuvallar",
          exchanges: [
            { action: "Varek, Jurek'e döner. Genç adam botunun ucuyla karı eşeler." },
            { speaker: 'Varek', text: "Burada ne yapıyordun?" },
            { speaker: 'Jurek', text: "Odun getiriyordum." },
            { speaker: 'Varek', text: "Yangın yıllar önce çıkmış. Hâlâ odun mu topluyorsun?" },
            { speaker: 'Jurek', text: "Çiftliğin çevresinde kuru dal çok." },
            { speaker: 'Varek', text: "Kireç çuvallarını da burada mı taşıdın?" },
            { action: "Jurek'in botu durur." },
            { speaker: 'Jurek', text: "Hangi çuvalları?" },
            { speaker: 'Varek', text: "Sazlıktakileri." },
            { speaker: 'Jurek', text: "Ben oraya pek gitmem." },
            { speaker: 'Varek', text: "Ama gitmişsin." },
            { speaker: 'Jurek', text: "Herkes bir yere gider, Witcher." },
            { speaker: 'Varek', text: "Çuvallar ağırdır. Birinin onları taşıması gerekir." },
            { speaker: 'Jurek', text: "Bazen insan, kendisine söyleneni yapar." },
            { speaker: 'Varek', text: "Kim söyledi?" },
            { speaker: 'Jurek', text: "Hatırlamıyorum." },
            { speaker: 'Varek', text: "Unuttuğun şeyin adını soruyorum." },
            { action: "Jurek, Dorota'ya bakar. Kadın gözlerini kaçırır." },
            { speaker: 'Jurek', text: "Çavuş Hlavac." },
            { speaker: 'Varek', text: "Ne zaman?" },
            { speaker: 'Jurek', text: "Yangından birkaç gün sonra. Çuvallar vardı. Bıraktık. Nereye gittiğini bilmiyorum." },
            { speaker: 'Varek', text: "Neden taşıdın?" },
            { speaker: 'Jurek', text: "Tahıl verdiler." },
            { speaker: 'Varek', text: "Kime?" },
            { speaker: 'Jurek', text: "Babamın değirmenine." },
            { speaker: 'Varek', text: "O hâlde karşılığını almışsınız." },
            { speaker: 'Jurek', text: "Kıştı, Witcher. Un bulamıyorduk. Çocuklar açtı." },
            { thought: "Kireç çuvalları. Cesetler. Tahıl. Biri bu işi yalnızca gizlemek için yapmamış; karşılığında insanlara para veya yiyecek de dağıtmış." }
          ],
          effects: {
            clueId: 'clue_klara_opened_barn',
            flags: { y1_jurek_confessed_sacks: true },
            addNpcNote: { npc_hlavac: "Ambar yangınından birkaç gün sonra değirmenciye tahıl vererek Jurek'e kireç çuvallarını bataklığa taşıtmış." }
          }
        },
        {
          id: 't_y1_s6_hlavac_arrives',
          npcId: 'npc_hlavac',
          label: "Hlavac'ın gelişi ve Morvan emri",
          exchanges: [
            { action: "Uzakta kar üzerinde ilerleyen at nalları duyulur. Hlavac, çiftliğin önünde durur ve attan iner." },
            { speaker: 'Hlavac', text: "Burada ne yapıyorsunuz?" },
            { speaker: 'Varek', text: "Geçmişi inceliyorum." },
            { speaker: 'Hlavac', text: "Geçmiş size para kazandırmaz." },
            { speaker: 'Varek', text: "Bazen bugünü de açıklar." },
            { action: "Hlavac, Dorota ve Jurek'e bakar." },
            { speaker: 'Hlavac', text: "İkinizin de burada ne işi var?" },
            { speaker: 'Dorota', text: "Sadece konuştuk." },
            { speaker: 'Hlavac', text: "Kimse bu araziye izinsiz gelmemeli." },
            { speaker: 'Varek', text: "Burası sizin mi?" },
            { speaker: 'Hlavac', text: "Değildi. Artık kimsenin değil." },
            { speaker: 'Varek', text: "Jurek, yangından sonra kireç çuvallarını buradan bataklığa taşıdığını söyledi." },
            { action: "Hlavac yavaşça Jurek'e döner." },
            { speaker: 'Hlavac', text: "Çocuk ne söylediğini bilmiyor." },
            { speaker: 'Varek', text: "Çuvalları kendisinin taşıdığını söyledi." },
            { speaker: 'Hlavac', text: "Herkes savaşta bir şey taşıdı. Odun, tahıl, mühimmat. Kimi nereye gönderdiğimi şimdi hatırlayamam." },
            { speaker: 'Varek', text: "Kireci hatırlıyor musunuz?" },
            { speaker: 'Hlavac', text: "Kireçten neden bu kadar bahsediyorsunuz?" },
            { speaker: 'Varek', text: "Cesetlerin üzerinde buldum." },
            { speaker: 'Hlavac', text: "Belki de cesetlerin çürümesini önlemek içindir." },
            { speaker: 'Varek', text: "Kim istedi?" },
            { speaker: 'Hlavac', text: "Savaş zamanı. Emirler verildi, insanlar uyguladı." },
            { speaker: 'Varek', text: "Kimin emri?" },
            { action: "Hlavac'ın yüzü sertleşir." },
            { speaker: 'Hlavac', text: "O zamanlar burada her şey Morvan Konağı'nın emriyle yapılırdı." },
            { thought: "İşte. İlk kez biri konağın adını kendiliğinden söyledi." },
            { speaker: 'Varek', text: "Leydi Halszka mı?" },
            { speaker: 'Hlavac', text: "Ben öyle bir şey söylemedim." },
            { speaker: 'Varek', text: "Ama söylemeniz de gerekmiyor." },
            { speaker: 'Hlavac', text: "Witcher, savaşın son kışında bu köyde neler yaşandığını bilmeden hüküm vermeyin." },
            { speaker: 'Varek', text: "O hâlde anlatın." },
            { speaker: 'Hlavac', text: "Burası sizin sorgu odanız değil." },
            { action: "Hlavac, Jurek'e yaklaşır ve sertçe emreder: 'Evine git. Bir daha bu çiftliğe gelme.' Jurek başını eğerek uzaklaşır; Dorota yerinden kıpırdamaz." }
          ],
          effects: {
            flags: { y1_hlavac_named_manor: true }
          }
        },
        {
          id: 't_y1_s6_dorota_memory',
          npcId: 'npc_dorota',
          label: "Dorota'nın son hatırası",
          requires: { askedTopic: 't_y1_s6_dorota_klara' },
          exchanges: [
            { action: "Hlavac biraz uzaklaşınca Dorota Varek'e yaklaşır." },
            { speaker: 'Dorota', text: "Onunla burada konuşmayın." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Dorota', text: "Çünkü korktuğunda insanları susturur." },
            { speaker: 'Varek', text: "Kimden korkuyor?" },
            { speaker: 'Dorota', text: "Kendi anlattıklarından." },
            { speaker: 'Varek', text: "Klara'yı son gördüğünde ne olmuştu?" },
            { speaker: 'Dorota', text: "Beni dışarı çıkardı. Ambarın kapısına kadar getirdi. Sonra arkasını döndü." },
            { speaker: 'Varek', text: "Nereye gitti?" },
            { speaker: 'Dorota', text: "İçeri." },
            { speaker: 'Varek', text: "Neden peşinden gitmedin?" },
            { action: "Dorota'nın yüzü gerilir. Bir an boyunca konuşmaz." },
            { speaker: 'Dorota', text: "Çünkü korktum." },
            { speaker: 'Varek', text: "O seni kurtarmış." },
            { speaker: 'Dorota', text: "Biliyorum." },
            { speaker: 'Varek', text: "Sen de onu kurtarabilirdin." },
            { action: "Dorota'nın gözleri dolar ama ağlamaz." },
            { speaker: 'Dorota', text: "Belki. Ama o zaman burada benimle konuşuyor olmazdınız." },
            { thought: "İnsan bazen hayatta kalmak için doğru şeyi yapmaz. Sonra bütün ömrünü bununla yaşar." },
            { speaker: 'Varek', text: "Yaratığı gördün mü?" },
            { speaker: 'Dorota', text: "Bir anlığına." },
            { speaker: 'Varek', text: "Nasıl görünüyordu?" },
            { speaker: 'Dorota', text: "Büyük. Griye yakın bir şey. İnsan gibi yürümüyordu. Ama hayvan gibi de değildi." },
            { speaker: 'Varek', text: "Kurt mu?" },
            { speaker: 'Dorota', text: "Kurt olsaydı onu tanırdım." },
            { speaker: 'Varek', text: "Başka bir şey?" },
            { speaker: 'Dorota', text: "Kokusu. Yanmış et gibi. Bir de kan." },
            { speaker: 'Varek', text: "Klara'yı o mu öldürdü?" },
            { speaker: 'Dorota', text: "Bilmiyorum." },
            { action: "Dorota, yanmış kirişlere bakar." },
            { speaker: 'Dorota', text: "Ama sabaha kadar geri dönmedi." }
          ]
        },
        {
          id: 't_y1_s6_dorota_barn',
          npcId: 'npc_dorota',
          label: 'Yanık ambarın çevresi ve o gece orada olanlar',
          requires: { askedTopic: 't_y1_s6_dorota_klara' },
          exchanges: [
            { action: "Varek, Hlavac'ın uzağa gitmesini bekledikten sonra yeniden yanık yapıya döner." },
            { speaker: 'Varek', text: "Burada başka kim vardı?" },
            { speaker: 'Dorota', text: "Hatırlamıyorum." },
            { speaker: 'Varek', text: "Zbyszek?" },
            { action: "Dorota'nın bakışları bir an değişir." },
            { speaker: 'Dorota', text: "Onu gördüm." },
            { speaker: 'Varek', text: "Ne yapıyordu?" },
            { speaker: 'Dorota', text: "Birilerine yardım ediyordu. Ellerinde bezler vardı." },
            { speaker: 'Varek', text: "Yaralılarla mı ilgileniyordu?" },
            { speaker: 'Dorota', text: "Sanırım." },
            { speaker: 'Varek', text: "Hlavac?" },
            { speaker: 'Dorota', text: "O da buradaydı. Herkese bağırıyordu." },
            { speaker: 'Varek', text: "Halszka?" },
            { action: "Dorota bir süre cevap vermez." },
            { speaker: 'Dorota', text: "Onu görmedim." },
            { speaker: 'Varek', text: "Emin misin?" },
            { speaker: 'Dorota', text: "Eminim." },
            { speaker: 'Varek', text: "Ama daha önce Klara'nın yanına gelenlerin olduğunu söyledin." },
            { speaker: 'Dorota', text: "Herkes geldi. Herkes gitti. Sonra ateş büyüdü." },
            { speaker: 'Varek', text: "Peki neden buradaki kirişlerin dibinde taze odun var?" },
            { speaker: 'Dorota', text: "Bazen biri burayı temizliyor. Bazen de yakacak topluyorlar." },
            { speaker: 'Varek', text: "Kim?" },
            { speaker: 'Dorota', text: "Bilmiyorum." },
            { action: "Varek, yıkıntının çevresine son kez bakar. Taze odun yığını karın üzerinde düzenli biçimde istiflenmiştir." },
            { thought: "Burası terk edilmiş değil. Yalnızca terk edilmiş gibi görünmesi isteniyor." }
          ]
        },
        {
          id: 't_y1_s6_hlavac_warning',
          npcId: 'npc_hlavac',
          label: "Hlavac'ın son uyarısı",
          exchanges: [
            { action: "Hlavac geri döner. Bu kez sesi daha alçaktır." },
            { speaker: 'Hlavac', text: "Varek. Size bir tavsiye vereyim." },
            { speaker: 'Varek', text: "Dinliyorum." },
            { speaker: 'Hlavac', text: "Savaşın üzerinden yıllar geçti. O zamanlar burada ne yaşandığını bilenlerin çoğu öldü. Kalanlar da yeni bir hayat kurmaya çalışıyor." },
            { speaker: 'Varek', text: "Bazıları kuramamış." },
            { speaker: 'Hlavac', text: "Herkesin başına bir şey geldi." },
            { speaker: 'Varek', text: "O hâlde herkes konuşabilir." },
            { speaker: 'Hlavac', text: "Herkes konuşursa hiçbir şey düzelmez." },
            { speaker: 'Varek', text: "Belki bazı şeyler ilk kez düzelir." },
            { speaker: 'Hlavac', text: "Bu köyün size ihtiyacı var. Eski hesaplara değil." },
            { speaker: 'Varek', text: "Canavarlar eski hesaplarla beslenmez. İnsanlarla beslenir." },
            { action: "Hlavac'ın yüzü sertleşir. Bir süre Varek'e bakar, sonra atına yönelir." },
            { speaker: 'Hlavac', text: "Yeterince araştırdınız. Köye dönün." },
            { action: "Hlavac uzaklaşır. Dorota da gitmek için hazırlanır." },
            { speaker: 'Dorota', text: "Witcher. Klara'yı bulursanız... Ne olduğunu öğrenirseniz... Onu bir kayıp diye bırakmayın." },
            { speaker: 'Varek', text: "Neden?" },
            { speaker: 'Dorota', text: "Çünkü kaybolmadı. Birileri onun başına gelenleri anlatmak istemiyor." },
            { action: "Dorota arkasını dönerek yürür." }
          ]
        }
      ],
      choices: [
        {
          id: 'c_y1_s6_zbyszek',
          label: "Hlavac'ın emirlerine rağmen ambarın geçmişini ve Zbyszek'in rolünü araştırmaya karar ver",
          nextInterlude: 'interlude_y1_y2',
          effects: {
            attitude: { npc_hlavac: -10, npc_zbyszek: 4 },
            flags: { y1_barn_verdict: 'investigate_zbyszek' },
            decision: "Hlavac'ın uyarısını dinlemedi; Zbyszek'in savaş gecesindeki rolünü araştırmaya odaklandı."
          }
        },
        {
          id: 'c_y1_s6_dorota',
          label: "Dorota'nın tanıklığını esas al ve Klara'nın kayboluşunun peşine düş",
          nextInterlude: 'interlude_y1_y2',
          effects: {
            reputation: { villagers: 4 },
            flags: { y1_barn_verdict: 'trust_dorota' },
            decision: "Dorota'nın tanıklığını esas alarak Klara'nın son gecesini merkeze aldı."
          }
        },
        {
          id: 'c_y1_s6_hlavac',
          label: "Hlavac'ın uyarısını dikkate al, kış bastırırken araştırmayı şimdilik durdur",
          nextInterlude: 'interlude_y1_y2',
          effects: {
            attitude: { npc_hlavac: 6 },
            reputation: { garrison: 4 },
            flags: { y1_barn_verdict: 'heed_hlavac' },
            decision: "Hlavac'ın uyarısına uyarak kış boyunca soruşturmayı erteledi."
          }
        }
      ]
    }
  });
})();
