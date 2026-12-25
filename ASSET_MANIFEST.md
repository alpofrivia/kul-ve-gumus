# ASSET_MANIFEST.md — Görsel Üretim Listesi (Spoiler İçermez)

Bu belge, oyunun `assets/` klasörlerine eklenecek **22 boyalı görsel** (1 kapak, 8 mekân sahnesi, 8 karakter portresi, 5 canavar/düşman illüstrasyonu) için teknik dosya yollarını, oranlarını ve yalnızca **dış görünüş / mekân / ışık / atmosfer / kompozisyon** tariflerini içerir. Hikâye sürprizi, gizli niyet veya son bilgisi içermez.

## Genel Sanat Yönetimi
- **Üslup:** *The Pillars of the Earth* estetiğinde, yağlı boya ve mürekkep çizimli karanlık fantastik illüstrasyon; düşük doygunluklu, yıpranmış toprak/kömür/pas tonları ve lokal mum/fener/ateş ışığı.
- **Format ve Uzantı:** Motor her temel yolu sırayla `.png` -> `.webp` -> `.jpg` uzantılarıyla otomatik dener. Kodda değişiklik gerekmez.
- **Hotspot Kalibrasyonu:** Görselleri klasöre attıktan sonra oyun içinde `Shift+D` kısayoluyla **Koordinat Ölçer** modunu açıp tıklayarak `%X, %Y` değerlerini panoya kopyalayabilirsiniz.
- **Metin/Logo Yasağı:** Kapak dâhil hiçbir görselin içine yazı, başlık, çerçeve veya arayüz elemanı koymayın.

---

## 1. Ana Ekran Kapağı (`16:9`, 1 Görsel)

| Temel Dosya Yolu | Oran | Konu | Kompozisyon ve Işık Tarifi |
| --- | --- | --- | --- |
| `assets/scenes/title_cover` | `16:9` | Vranica Yolu | Alacakaranlıkta sisli Velen bataklık yolu; uzakta Ardıç Tepesi üzerinde tek penceresi soluk ışık yayan eski bir taş konak silueti. Yolun kenarında kazığa çakılmış yıpranmış bir kurt postu, ön planda arkası dönük kürklü ağır zırhlı ve sırtında çapraz iki kılıç taşıyan yalnız bir yolcu silueti. Soğuk gri-kömür gökyüzü, ıslak çamur yansımaları, alçak sis. Metin alanı için sol üst ve alt orta sade/karanlık bırakılmalı. |

---

## 2. Mekân Sahneleri (`16:9`, 8 Görsel)

Aşağıdaki koordinatlar (`X%`, `Y%`) Yıl I sahnelerindeki tıklanabilir hotspot konumlarıdır. Görselleri üretirken bu nesneleri yaklaşık belirtilen bölgelere yerleştirmeniz önerilir.

### `assets/scenes/velen_square_y1` (`16:9`)
- **Mekân:** Vranica Meydanı (Velen · Kara Dere Ağzı)
- **Işık ve Hava:** Kapalı sonbahar göğü, soğuk çiseleyen yağmur, kapı önlerinden tüten soluk ardıç dumanı, çamurlu tekerlek izleri, meşale ve ıslak fener parıltıları.
- **Hotspot Yerleşim Bölgeleri (Yıl I):**
  - `X: 21% / Y: 52%` — Meydan kenarına sıralı çakılmış ahşap kazıklar ve üzerlerinde sallanan kurt postları
  - `X: 61% / Y: 77%` — Menteşesinden sökülmüş ahşap kapı kanadının üzerinde kaba çuvalla örtülü beden
  - `X: 82% / Y: 50%` — Meydan köşesinde karanlık taş oyuklu küçük Ebedi Ateş sunağı

### `assets/scenes/morvan_manor` (`16:9`)
- **Mekân:** Morvan Konağı (Ardıç Tepesi)
- **Işık ve Hava:** Yarısı tahtayla kapatılmış yüksek pencereler, yanmayan soğuk şömine, yoğun mum ışığı, temizlenmiş taş zemin ve loş ahşap salon gölgeleri.
- **Hotspot Yerleşim Bölgeleri (Yıl I):**
  - `X: 24% / Y: 25%` — Şöminenin üstünde siyah yarı saydam tülle örtülü büyük çerçeveli yağlı boya portre
  - `X: 56% / Y: 44%` — Aralık kiler kapısından görünen rafta baş aşağı asılı kurutulmuş mor çiçekli ot demetleri ve taş havan
  - `X: 86% / Y: 70%` — Merdiven altında derin gölgede kalan ağır meşe kapı ve taş eşik

### `assets/scenes/broken_jug_tavern` (`16:9`)
- **Mekân:** Kırık Testi Meyhanesi (Vranica)
- **Işık ve Hava:** Alçak isli tavan kirişleri, sıcak ama dumanlı ocak ışığı, kaba ahşap masalar, loş köşeler ve yarı karanlık arka avlu kapısı.
- **Hotspot Yerleşim Bölgeleri (Yıl I):**
  - `X: 22% / Y: 76%` — Köşe masanın yanındaki taburede ağzı yarı açık eski deri alet torbası ve taş içki testileri
  - `X: 44% / Y: 23%` — Ocağın üst kirişine asılı taze ardıç dalları ve arasına çivilenmiş sararmış kâğıt ilan
  - `X: 91% / Y: 90%` — Arka kapının eşiğinde kurumaya bırakılmış, tabanı kırmızı killi ahşap kadın takunyaları

### `assets/scenes/marsh_causeway` (`16:9`)
- **Mekân:** Kara Sazlık (Vranica Batısı)
- **Işık ve Hava:** Alçak yoğun bataklık sisi, koyu durgun kara su, yarısı suya gömülmüş kırık taş geçit, eğik ölü söğüt dalları ve soğuk alacakaranlık/ay ışığı.
- **Hotspot Yerleşim Bölgeleri (Yıl I):**
  - `X: 12% / Y: 79%` — Saz köklerine takılmış yırtık, beyaz kireç tozlu kenevir çuvallar
  - `X: 59% / Y: 79%` — Taş geçidin kenarında derin, karanlık ve durgun su birikintisi
  - `X: 79% / Y: 55%` — Eğik söğüt köküne takılmış kuru, kenarları kararmış mersin dalı çelengi

### `assets/scenes/crow_hut` (`16:9`)
- **Mekân:** Kuzgun Kulübesi (Kara Sazlık · Orman Kenarı)
- **Işık ve Hava:** Toprağa yarı gömülü saz damlı eski kulübe kesiti, çatıda tüneyen birkaç kuzgun silueti, tavandan sarkan ot demetleri, ocak ateşinin sıcak kehribar ışığı ile dışarıdaki sisli mavi-gri gece kontrastı.
- **Hotspot Yerleşim Bölgeleri (Yıl I):**
  - `X: 11% / Y: 74%` — Ocak yanındaki taş rafta kızıl ipe dizili küçük kemikler ve kurutulmuş otlarla kurulmuş sunak
  - `X: 51% / Y: 38%` — Ot kavanozlarıyla dolu ahşap duvardaki rafta küçük, yıpranmış oyma tahta at
  - `X: 81% / Y: 56%` — Aralık kapıdan veya sisli orman kenarında seçilen kömürleşmiş ahşap ambar iskeleti

### `assets/scenes/burned_farmstead` (`16:9`)
- **Mekân:** Yanık Çiftlik (Kara Sazlık · Orman Kenarı)
- **Işık ve Hava:** Kurşuni soğuk şafak, kırağı tutmuş kara çamur, havada süzülen sönmeye yüz tutmuş kıvılcımlar ve meşale dumanı, ayakta kalmış kömürleşmiş ambar kirişleri.
- **Hotspot Yerleşim Bölgeleri (Yıl I):**
  - `X: 20% / Y: 90%` — Kırağılı çamurda kavruk gri kıl tutamları ve yırtık keten kumaş parçası
  - `X: 35% / Y: 75%` — Yıkık ambar arkasından orman kenarına ve dereye doğru uzanan belirgin çamur izleri
  - `X: 82% / Y: 71%` — Kömürleşmiş ana ambar kirişinin dibine yığılmış taze odun ve kuru çalı yığını

### `assets/scenes/rye_field` (`16:9`)
- **Mekân:** Çavdar Tarlası (Vranica Doğusu)
- **Işık ve Hava:** Keskin, hareketsiz yaz başı öğle güneşi; soluk altın-saman tonlarında yüksek çavdar başakları, sıcaktan titreyen ufuk çizgisi, bulutsuz solgun gökyüzü.
- **Hotspot Yerleşim Bölgeleri (Yıl II):**
  - `X: 19% / Y: 64%` — Çavdarların arasından hendeğe uzanan dar, ezilmiş kuru toprak patika
  - `X: 63% / Y: 39%` — Tarlanın ortasında, çevresindeki başakların yana yattığı eğri ahşap korkuluk
  - `X: 80% / Y: 78%` — Tarlanın kenarında yosunlu, yıkık alçak taş çit ve dibindeki kuru otlar

### `assets/scenes/manor_cellar` (`16:9`)
- **Mekân:** Konak Bodrumu (Ardıç Tepesi · Yeraltı)
- **Işık ve Hava:** Rutubetli alçak taş tonozlar, duvardaki tek yağ fenerinin titrek kehribar ışığı, nemli soğuk taş gölgeleri, yerde dağıtılmış saman.
- **Hotspot Yerleşim Bölgeleri (Yıl II):**
  - `X: 24% / Y: 66%` — Sol taş duvara çakılı ağır demir halkalar, prangalar ve dağıtılmış saman
  - `X: 49% / Y: 61%` — Parmaklıklı taş hücrenin önündeki saman kaplı gölgeli zemin ve paslı demir ızgara
  - `X: 81% / Y: 56%` — Dipte ağır demir parmaklıklı ve kilitli eski taş aile mezar kemeri

---

## 3. Karakter Portreleri (`3:4`, 8 Görsel)

Göğüs hizasından yukarı, koyu nötr/dumanlı arka plan, tek yönlü yan mum veya soğuk gün ışığı, gerçekçi yıpranmış dokular.

| Temel Dosya Yolu | Oran | Karakter | Dış Görünüş ve Kıyafet Tarifi |
| --- | --- | --- | --- |
| `assets/portraits/protagonist` | `3:4` | Varek (Ayı Okulu Witcher'ı) | Otuzlu yaşların sonunda, yorgun ve soğukkanlı bakışlı, solgun tenli erkek. Kirli sarı/açık kahve dağınık saç ve kısa sakal, kaş üstünde eski kesik izi, sarı kedi gözleri. Kalın koyu deri ve kürk yakalı ağır Ayı Okulu zırhı, boyunda gümüş ayı başı madalyonu. |
| `assets/portraits/npc_hlavac` | `3:4` | Çavuş Bogdan Hlavac | Kırklı yaşların sonlarında, kalın boyunlu, kel kafalı, en az iki kez kırılmış burunlu ve sol kulağı yarım, sert bakışlı eski asker. Çiziklerle dolu deri-metal omuzluk üzerinde eski mavi-gri Temerya pelerini, göğüste sade demir kanca. |
| `assets/portraits/npc_ignacy` | `3:4` | Rahip Ignacy | Yirmili yaşlarının ortasında, sıska, solgun yüzlü, gözleri uykusuzluktan kızarık ve gergin ifadeli genç vaiz. Kısa koyu saç, boynuna kadar kapalı yüksek yakalı koyu kızıl-bordo yün cübbe ve boyunda pirinç Ebedi Ateş madalyonu. |
| `assets/portraits/npc_halszka` | `3:4` | Leydi Halszka Morvan | Yüz hatları otuzlarında gösteren ama saçları tamamen ağarmış, zarif ve soğukkanlı soylu kadın. Boynuna kadar iliklenmiş sade siyah yün elbise, siyah ince deri eldivenler, ölçülü ama mesafeli soluk bir gülümseme. |
| `assets/portraits/npc_zbyszek` | `3:4` | Zbyszek Kamień | Elli-altmış yaşlarında, kemikli yüzlü, dağınık kır sakallı ve göz altları torbalanmış eski ordu felçeri. Rütbe şeritleri sökülmüş yıpranmış koyu mavi-gri Temerya ceketi, soluk keten gömlek, yorgun ve dalgın bakış. |
| `assets/portraits/npc_lenka` | `3:4` | Lenka | Yirmili yaşlarının başında, keskin hatlı, uyanık ve sert bakışlı genç kadın. Dirseklerine kadar sıvanmış sade keten gömlek ve koyu yün önlük; omuz üstünden öne düşen koyu saç örgüsünün ucunda koyu kızıl ince ipek kurdele. |
| `assets/portraits/npc_wrona` | `3:4` | Nine Wrona | Sırtı hafif kambur, yüzü derin kırışıklıklarla çizilmiş ama gözleri keskin ve alaycı parlayan yaşlı otacı kadın. Dağınık kır saçlarını kısmen örten yıpranmış koyu yün şal, kaba keten elbise, omuzda kurutulmuş ot kesesi bağı. |
| `assets/portraits/npc_dariusz` | `3:4` | Dariusz Morvan | Yirmili yaşlarının başında, açık renk dağınık saçlı, ince çeneli, solgun ve mesafeli bakışlı genç soylu subay. Eski Temerya mavisi subay ceketi, yakada sade gümüş zambak broşu; yumuşak yağlı boya gölgeleme ile soğuk yan ışık. |

---

## 4. Bestiary ve Savaş İllüstrasyonları (`4:3`, 5 Görsel)

Savaş panelinde ve Bestiary defterinde kullanılır. Koyu dumanlı/parşömen uyumlu arka plan, merkezde okunabilir siluet.

| Temel Dosya Yolu | Oran | Yaratık / Düşman | Dış Görünüş Tarifi |
| --- | --- | --- | --- |
| `assets/monsters/drowner_pack` | `4:3` | Boğucu Sürüsü | Bataklık suyundan yükselen, ıslak solgun mavi-yeşil derili, kamburlaşmış, uzun tırnaklı ve sırtında yüzgeçli iki nekrofaj silueti. Sazlık ve soğuk gri sis arka planı. |
| `assets/monsters/werewolf` | `4:3` | Kurtadam | Arka ayakları üzerinde yükselmiş, uzun kaslı kollu, gür koyu gri-kahve postlu, geniş çeneli ve sarı gözlü iri kurtadam silueti; kırağılı çamur ve soluk kızıl dolunay ışığında orman kenarı arka planı. |
| `assets/monsters/witch_hunters` | `4:3` | Ebedi Ateş Cadı Avcıları | Göğüslerine kızıl alev amblemi dikilmiş kaba tunikler giyen, ellerinde tırmık, meşale, balta ve çizikli eski ordu kılıcı ile tahta kalkan taşıyan iki-üç sert bakışlı insan figürü; dumanlı şafak ışığı. |
| `assets/monsters/noonwraith` | `4:3` | Öğle Hayaleti | Öğle güneşinde süzülen, yırtık soluk keten gelinlikli, kuru ve çatlak derili, başında yanık kuru ot/mersin çelengi ve uzun dağınık saçlarıyla sararmış çavdar tarlası üzerinde beliren tekinsiz hayalet figürü. |
| `assets/monsters/grave_hag` | `4:3` | Mezar Cadısı | Kamburlaşmış sırtlı, çürümüş bataklık toprağı ve yosun lekeli solgun derili, uzun keskin tırnaklı ve ağzından kırbaç gibi ince uzun dili sarkan yaşlı nekrofaj; kemik ve bataklık sazları arasında loş sis. |
