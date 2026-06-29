"""
Seed the Muses' Academy database with rich, realistic content.
Run from the backend directory: python seed_content.py
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app import create_app
from models import db, User, Post, Category, Comment, Like, Follow

app = create_app()

USERS = [
    {
        'username': 'layla_draws',
        'email': 'layla@example.com',
        'password': 'Layla123!',
        'full_name': 'Layla Çelik',
        'bio': 'Karakalem ve suluboya illüstratör. Doğadan ilham alıyorum.',
    },
    {
        'username': 'mert_lens',
        'email': 'mert@example.com',
        'password': 'Mert1234!',
        'full_name': 'Mert Aydın',
        'bio': 'Sokak fotoğrafçısı. İstanbul\'un ruhunu yakalamaya çalışıyorum.',
    },
    {
        'username': 'selin_digital',
        'email': 'selin@example.com',
        'password': 'Selin123!',
        'full_name': 'Selin Kaya',
        'bio': 'Dijital sanatçı ve UI/UX tasarımcısı. Renk teorisi benim tutkum.',
    },
    {
        'username': 'can_animates',
        'email': 'can@example.com',
        'password': 'Can12345!',
        'full_name': 'Can Yıldız',
        'bio': '2D animatör ve çizgi film yönetmeni. Hikaye anlatımına inanıyorum.',
    },
    {
        'username': 'naz_writes',
        'email': 'naz@example.com',
        'password': 'Naz12345!',
        'full_name': 'Nazlı Demir',
        'bio': 'Şair ve kısa hikaye yazarı. Sözcüklerin dansına aşığım.',
    },
    {
        'username': 'omer_films',
        'email': 'omer@example.com',
        'password': 'Omer1234!',
        'full_name': 'Ömer Şahin',
        'bio': 'Bağımsız film yönetmeni ve sinematograf. Her kareyi bir tablo gibi kuruyorum.',
    },
]

POSTS = [
    # ── Visual Arts ──────────────────────────────────────────────────────
    {
        'username': 'layla_draws',
        'category': 'visual-arts',
        'title': 'Karakalem Portre: Annemin Elleri',
        'content': '''## Bir Karakaleme Başlamadan Önce

Karakalem çizmek, fotoğraftan farklı bir şey: ışığı değil, **duyguyu** yakalarsın. Bu sefer modelim annemin elleri oldu. Yıllarca ekmek hamuru yoğuran, beni saçlarımdan tarayıp örgü örerek büyüten eller.

### Kullandığım Malzemeler

- Faber-Castell 9000 serisi kalemler (2H'dan 8B'ye)
- Canson Bristol kartonu 250g/m²
- Kauçuk silgi ve beyaz kalem vurgular için

### Çizim Süreci

**1. Hafif iskelet çizgilerle başladım.** El anatomisi aldatıcıdır — parmak eklemleri, metakarp oranları yanlış giderse bütün çalışma çöker.

**2. Orta tonları yerleştirdim.** Gölge geçişlerini sertleştirmeden, yumuşak kalem baskısıyla kat kat işledim.

**3. Derin gölgeleri 6B ve 8B ile bastırdım.** Yaşlı ellerin kırışıkları lineer değil — her çizgi bir hikaye gibi bükülüyor.

> "Bir insanın ellerine bak; onun tüm hayatını görürsün." — Bilge Karasu

### Teknik Notlar

En büyük zorluk el sırtındaki damar dokusunu doğal göstermekti. Çok sert bastırınca plastik, çok yumuşak bırakınca silik görünüyor. Çözüm: **katmanlı tarama (crosshatching)** yerine yönlü tek hat taraması kullandım.

Sonuç 5 saatlik çalışma: A3 kağıtta doğal boyut portre. Sizce tuttu mu?''',
        'excerpt': 'Annemin ellerini karakalem ile çizdim. 5 saatlik sürecin teknik notları ve kullandığım malzemeler.',
    },
    {
        'username': 'layla_draws',
        'category': 'visual-arts',
        'title': 'Suluboya ile Boğaz Manzarası — Adım Adım Süreç',
        'content': '''## Suluboya'nın Kendine Has Dili

Suluboya kontrol edemezsin — sadece yönlendirebilirsin. Bu felsefe hem beni büyülüyor hem de bazen çıldırtıyor.

Bu ay Boğaz manzarası çalıştım. Güneş batarken turuncu-mor geçişli gökyüzü, suyun üzerindeki tekne siluetleri ve Anadolu yakasının loş hatları.

### Palet

| Renk | Marka | Kullanım |
|------|-------|---------|
| Burnt Sienna | Winsor & Newton | Gün batımı tonları |
| Ultramarine Blue | Schmincke | Derin gölgeler |
| Quinacridone Magenta | Daniel Smith | Mor geçişler |
| Raw Umber | M. Graham | Tekne silüetleri |

### Islak-Islak (Wet-on-Wet) Tekniği

Gökyüzünü yaparken kağıdı tamamen ıslattım. Boyaları doğrudan ıslak yüzeye damlatınca **kendiliklerinden birbirine karıştılar** — hiçbir fırça darbesiyle elde edemeyeceğim organik geçişler.

Tekne silüetlerini **Negatif Boyama** ile yaptım: teknenin etrafını boyayıp beyaz kağıdı tekne olarak bıraktım.

### En Büyük Hata

Su yüzeyini çok erken renklendirdim; yansımalar bulanık çıktı. Bir sonraki deneyde suyu son katmana saklayacağım.

Sizi de teşvik ediyorum: önünüzdeki pencereden ne görüyorsanız, çizin. Mükemmel olmak zorunda değil. Önemli olan fırçayı eline almak.''',
        'excerpt': 'Boğaz gün batımını suluboya ile yorumladım. Islak-ıslak teknik, renk seçimi ve öğrendiklerim.',
    },
    {
        'username': 'layla_draws',
        'category': 'visual-arts',
        'title': 'Yağlı Boya ile Başlamak: Yanlış Bilinen 5 Şey',
        'content': '''Yağlı boyaya başlamak isteyip korkudan vazgeçenler için: **korkularınızın çoğu yanlış.**

## Efsane 1: "Yağlı boya kuruması çok uzun sürer"

Evet, geleneksel yağlı boya haftalarca kurumaz — ama bu **avantaj**. Tablonuzu istediğiniz kadar düzeltebilirsiniz. Kısmi kuruma için retouching varnish kullanabilirsiniz.

## Efsane 2: "Pahalı malzeme olmadan olmaz"

Başlangıçta **5 renk yeterli:** Titanium White, Ivory Black, Cadmium Yellow, Cadmium Red, Ultramarine Blue. Bu beş renkle teorik olarak her rengi karışabilirsiniz.

## Efsane 3: "Tiner zehirli, evde kullanılmaz"

Tiner yerine **Zest-It** veya **citrus-bazlı solvent** kullanın. Neredeyse kokusuz ve ev kullanımına uygun.

## Efsane 4: "Önce karakalem, sonra yağlıboya"

Hayır! Her ikisi **ayrı diller.** Karakalem ustalığı yağlı boyaya direkt transfer olmaz; renk ve boya kıvamını ayrıca öğrenmeniz gerekir.

## Efsane 5: "Sanat okulu olmadan öğrenilemez"

Mark Rober, Bob Ross, Marco Bucci — YouTube'da dünya standartlarında ücretsiz dersler var. Sistematik çalışırsanız, 6 ayda ciddi ilerleme kaydedersiniz.

---

Başlangıç için önerim: **küçük boyda, tek renkli desen çalışmasıyla başlayın.** Büyük tuval, çok renk = bunaltıcı başlangıç.''',
        'excerpt': 'Yağlı boyaya başlamak hakkında yaygın 5 efsaneyi çürütüyorum. Malzeme seçimi, teknik ipuçları ve öneriler.',
    },

    # ── Photography ──────────────────────────────────────────────────────
    {
        'username': 'mert_lens',
        'category': 'photography',
        'title': 'Sokak Fotoğrafçılığı: İnsan Yakalamak Üzerine',
        'content': '''## Sokak Fotoğrafçılığının Etiği

Birinin izinsiz fotoğrafını çekmek etik midir? Bu soruyla her çekimde yüzleşiyorum.

Cevabım şu: **kamusal alanda olan insanlar çekilebilir**, ama **niyetin önemli**. Birisini küçük düşürmek için değil, insanlığın bir anını onurlandırmak için çekiyorum.

### Benim Yaklaşımım

**Hikâye olan anı bekle.** Sahneyi önce belirle, sonra bekle. Balıkçı pazarında kasanın önünde duran yaşlı adam... Işık doğru geldiğinde — çek.

**Ön plan - orta plan - arka plan** katmanlı kompozisyon. Güçlü sokak fotoğrafları düzlemsel değil, derinlikli.

### Ekipman

- Sony A7C + 35mm f/1.8 — hafif, göze batmıyor
- Siyah-beyaz için in-camera JPEG: anın kararını sahnede veriyorum
- Ekstra batarya, şarjlı: iyi an kaçmaz

### İstanbul'dan Notlar

Eminönü'nde sabah 6'da balıkçı tekneleri yanaşırken... Kapalıçarşı'nın tenha koridorlarında sabah namazından çıkan adamlar... Kadıköy'de yağmurlu akşam, şemsiyesiz koşan öğrenci...

> Tek bir fotoğraf, bin kelimeden güçlüdür. Ama o fotoğrafı çekmek için saatlerce beklemeniz gerekebilir.

Sabır sokak fotoğrafçısının en önemli aracıdır. Kamera değil.''',
        'excerpt': 'Sokak fotoğrafçılığında etik, teknik ve sabır. İstanbul sokaklarından öğrendiklerim.',
    },
    {
        'username': 'mert_lens',
        'category': 'photography',
        'title': 'Uzun Pozlama ile Gece Fotoğrafçılığı Rehberi',
        'content': '''Gece fotoğrafçılığı, doğru ayarlarla gündüzden çok daha dramatik sonuçlar verir. İşte başlangıç rehberi:

## Temel Ekipman

- **Tripod zorunlu.** Ellerinizle 10-30 saniyelik pozlamayı tutmanız imkânsız.
- **Deklanşör kablosu veya zamanlayıcı.** Makineye dokunmak titreşim yaratır.
- **Manuel mod (M).** Otomatik ayarlar gece sahnesini yanlış okur.

## Başlangıç Ayarları

| Ayar | Değer |
|------|-------|
| ISO | 400–1600 |
| Diyafram | f/8–f/11 |
| Poz süresi | 10–30 saniye |
| Odak | Manuel, sonsuz |

## İpuçları

**Lamba ışıklarında yıldız efekti** için diyaframı f/11 veya daha kapatın. Yıldız kollarının sayısı diyafram yaprak sayısıyla orantılıdır.

**Işık yolu (light trail)** için poz süresini uzatın ve trafiğin geçmesini bekleyin. 30 saniyede birden fazla araç geçerse katmanlı hareket efekti elde edersiniz.

**Ay ışığı portreleri:** Dolunayda dış mekânda ISO 1600, f/2.8, 1/60 sn deneyin. Sonuçlar büyüleyici olabilir.

## En Sık Yapılan Hatalar

1. ISO'yu çok yüksek tutmak → gürültülü görüntü
2. Odağı otomatik bırakmak → siyah ekranda odak kayar
3. Sabırsızlanmak → sahneyi değiştirmeden 20-30 deneme yapmak gerekebilir

Gece fotoğrafçılığı **keşif** meselesidir. Aynı sahneyi 5 farklı ayarla çekin, karşılaştırın, öğrenin.''',
        'excerpt': 'Gece fotoğrafçılığına başlamak için ekipman, kamera ayarları ve sahadan öğrendiğim pratik ipuçları.',
    },
    {
        'username': 'mert_lens',
        'category': 'photography',
        'title': 'Film Fotoğrafçılığına Dönüş: Dijitalle Karşılaştırma',
        'content': '''2 yıl önce analog bir Pentax K1000 aldım. Dijital kariyerimin 8. yılında. Sonuçlar beni şoke etti.

## Neden Film?

Dijital sonsuz çekme imkânı verir — ve bu bir lanet. Sayısız kare çekersiniz, hiçbirini gerçekten görmezsiniz. Filmde **36 kareniz var.** Her biri için düşünürsünüz.

## Teknik Farklar

### Dinamik Aralık
Film, özellikle siyah-beyaz film, aşırı pozlamayı dijitalden **daha iyi tolere eder.** Pozlandırılmış filmde detay kaybolmaz; dedikten kaybolur.

### Tane vs Piksel
Film tanesi organik. Dijital gürültü mekanik. Baskıda, özellikle büyük boyutta, fark belirginleşir.

### Renk Bilimi
Fujifilm Velvia'nın doygun yeşilleri, Kodak Portra'nın cilt tonları — herhangi bir filtre presetinde birebir kopyalanamaz. Bu **kimyasal bir karakterdir.**

## Pratik Zorluklar

- Film ve baskı maliyeti yüksek (rulobaşı ~150₺ + banyo)
- Anında geri bildirim yok — filmi yıkayana kadar bilmezsiniz
- ISO sabittir, rulo boyunca değiştirilemez

## Sonuç

Film beni **yavaşlattı.** Ve bu en büyük öğretim oldu. Dijitale döndüğümde her kare için daha çok düşünüyorum. İkisi birbirini tamamlar.

Analog denemek isteyenlere öneri: **Pentax K1000** veya **Canon AE-1** + **Kodak ColorPlus 200** ile başlayın.''',
        'excerpt': 'Dijital fotoğrafçıdan analog yolculuğu: film fotoğrafçılığının teknik ve felsefi farkları.',
    },

    # ── Digital Art ──────────────────────────────────────────────────────
    {
        'username': 'selin_digital',
        'category': 'digital-art',
        'title': 'Procreate ile Karakter Tasarımı: Sıfırdan Boya Katmanlarına',
        'content': '''## Neden Procreate?

iPad + Apple Pencil kombinasyonu dijital çizimi gerçek kalem hissine yaklaştırdı. Procreate'in **Streamline** özelliği titreyen elleri düzeltiyor; katman sistemi sonsuz esneklik veriyor.

## Karakter Tasarım Süreci

### 1. Siluet Önce

Karakter tasarımında en sık yapılan hata: detaylardan başlamak. Ben önce **siyah siluet** ile karakterin genel okunabilirliğini test ediyorum. Siluet tanınmıyorsa tasarım çöküyor.

### 2. Değer (Value) Çalışması

Renge geçmeden önce tek renkle ışık ve gölgeyi yerleştiriyorum. Multiply ve Overlay blending modları bu aşamada çok işe yarıyor.

### 3. Renk Paleti

Her karakter için **5 renkli limiti** benimsiyorum: ana renk, gölge, vurgu, ten tonu, aksesuar. Sınırlı palet bütünlük sağlıyor.

### 4. Texture Fırçaları

Kyle T. Webster'ın Procreate fırçaları game-changer. Özellikle **Gouache** ve **Charcoal Blender** kombinasyonu gerçek boya dokusunu taklit ediyor.

## Ortak Hatalar

**Çok erken zoom yapmak.** Procreate'de parmak kaydırınca kolayca yakınlaşırsınız. Bütün çalışmayı %400 zoom'da yapmak hem orantıları bozar hem yorar.

**Çok fazla katman.** 20+ katman beni yavaşlatıyor. Makul birleştirmeler yapıyorum.

## Kaynaklar

- Sinix Design (YouTube) — Anatomy ve form üzerine
- Ethan Becker — Construction methodu
- Marco Bucci — Renk teorisi

Merak ettiğiniz kısım varsa yoruma yazın, adım adım breakdown yapabilirim.''',
        'excerpt': 'Procreate ile sıfırdan karakter tasarımı: siluet testi, değer çalışması ve renk paleti stratejileri.',
    },
    {
        'username': 'selin_digital',
        'category': 'digital-art',
        'title': '3D Render Sanatı: Blender ile Atmosferik Sahne',
        'content': '''Blender ücretsiz, açık kaynaklı ve profesyonel düzeyde. Bu ay 3D atmosferik sahne çalıştım.

## Konsept

Eski bir kütüphane odası. Yüksek tavanlı, küçük pencereden giren gün ışığı, raflarda kitaplar, zeminde eski bir kilim. "Lofi çalışma ortamı" estetiği.

## Temel Teknikler

### HDRI Aydınlatma
Gerçek fotoğraftan türetilen **HDRI (High Dynamic Range Image)** aydınlatması kullandım. Polyhaven.com'dan ücretsiz 4K HDRI indirdim.

### Volumetric Fog
Işık hunilerini yaratmak için Cycles render motoruyla **Volume Scatter** shader kullandım. Pencereden gelen ışık havada görünür hale geliyor.

### Texture Painting
Kitap kapakları için Substance Painter'da texture hazırlayıp Blender'a aktardım. Aşınma efektleri (roughness map) gerçekçilik katıyor.

### Compositing
Render sonrası Blender'ın kendi compositor'unda:
- Glare node → pencere ışığı bloom
- Color Balance → sıcak ton ekleme
- Vignette → köşe kararma

## Render Süresi

RTX 3070 ile Cycles'ta 512 sample, 1920x1080: **~28 dakika.** Denoising'i açık tutmak şart — aksi halde grain çok fazla olur.

## Öğrenme Kaynakları

- Blender Guru (YouTube) — başlangıç için harika
- Grant Abbitt — karakter ve ortam modelleme
- CG Matter — hızlı teknik ipuçları

Blender öğrenmek uzun soluklu ama ödüllendirici. Sabırlı olun.''',
        'excerpt': 'Blender\'da atmosferik kütüphane sahnesi: HDRI aydınlatma, volumetric fog ve compositing teknikleri.',
    },

    # ── Film & Video ──────────────────────────────────────────────────────
    {
        'username': 'can_animates',
        'category': 'film-video',
        'title': 'Çizgi Film Üretiminde 12 Temel Animasyon İlkesi',
        'content': '''Disney'in 1981'de tanımladığı **12 animasyon ilkesi** bugün hâlâ geçerli. Ama bunları dijital ortama nasıl adapte ederiz?

## 1. Squeeze and Stretch (Sıkma ve Esnetme)

Canlı objeler katı değildir. Zıplayan top basınçla yassılaşır, havalanınca uzar. Bu volüm değişmeden olmalıdır — nesne aynı "hacimde" kalır.

## 2. Anticipation (Beklenti)

Her büyük hareket öncesinde küçük bir karşı hareket var. Yumruk atmadan önce kolun geri çekilmesi. İzleyiciyi bir sonraki aksiyona hazırlar.

## 3. Staging (Sahne Kurgusu)

Her kare net bir fikri iletmeli. Karmaşık sahnelerde siluet okunabilirliği test edin.

## 4. Straight Ahead vs. Pose to Pose

**Straight ahead:** Kare kare devam — organik, beklenmedik sonuçlar. Ateş, duman gibi doğal hareketler için ideal.

**Pose to Pose:** Kilit kareleri önce belirle, aralarını doldur — kontrollü, planlanmış hareket. Karakter animasyonu için tercih edilen.

## 5. Follow Through ve Overlapping Action

Bir karakter durduğunda tüm parçaları aynı anda durmuyor. Saç, kıyafet, kuyruk — her biri farklı ataletten dolayı farklı hız ve sürede duruyor.

## 6. Slow In ve Slow Out (Ease)

Gerçek dünyada hiçbir şey anında başlamaz veya bitmez. Animasyon karelerini dağıtırken başlangıç ve bitiş noktalarına daha fazla kare → daha organik hareket.

## 7. Arcs (Yaylar)

Canlı hareket düz çizgide değil, yay üzerinde gerçekleşir. Kol hareketi, baş döndürme — hepsi eliptik yollar izler.

## 8. Secondary Action

Ana eylemi destekleyen ikincil eylem. Yürüyen karakterin kollarının sallanması. Bunlar sahneyi zenginleştirir.

## 9. Timing

Kaç kare = ne kadar hız. 24 fps'de:
- 8 kare = çok hızlı
- 16 kare = orta
- 24 kare = yavaş

## 10. Exaggeration

Gerçekçi animasyon, gerçeğin birebir kopyası değil. Duyguları abartarak anlatırsınız; izleyici daha güçlü hisseder.

## 11. Solid Drawing

3D düşünün, 2D çizin. Formların hacmi ve ağırlığı hissettirilmeli.

## 12. Appeal

Keyfi çizgiler değil: güzel değil olsa bile çekici, ilgi çekici tasarım.

---

Bu ilkeleri uygulamak için Richard Williams'ın **"The Animator's Survival Kit"** kitabını şiddetle tavsiye ediyorum.''',
        'excerpt': 'Disney\'in 12 animasyon ilkesini dijital çizgi film üretimine nasıl uygularız? Kapsamlı teknik rehber.',
    },
    {
        'username': 'omer_films',
        'category': 'film-video',
        'title': 'Bağımsız Film Çekimi: Kamera Hareketleri ve Hikaye Anlatımı',
        'content': '''Kamera bir araç değil, anlatıcıdır. Her hareket bir şey söyler.

## Kamera Hareketleri ve Anlamları

### Pan (Yatay Hareket)
Soldan sağa pan → zamanda ilerleme, keşif
Sağdan sola pan → geçmişe dönüş, yabancılık

### Tilt (Dikey Hareket)
Aşağıdan yukarı tilt → büyüklük, güç, umut
Yukarıdan aşağı tilt → zayıflık, çöküş, utanç

### Dolly (İleri-Geri Hareket)
**Dolly in:** Karaktere yaklaşmak — mahremiyete girme, duygusal yoğunlaşma
**Dolly out:** Uzaklaşmak — yalnızlık, bağlam ortaya çıkma

### Dolly Zoom (Vertigo Efekti)
Kamera uzaklaşırken zoom yakınlaşır (ya da tersi). Hitchcock'un "Vertigo"sundan adını alan bu teknik baş dönmesi/korku hissini yaratır.

### Handheld
Titrek, el kamerasıyla çekim — belgeselvari gerçeklik, gerilim, kaos. Kontrollü kullanılmalı.

## Bağımsız Film Bütçesiyle Neler Yapılabilir

Lens: **Vintage Canon FD lensler** (adaptörlü) → sinematik boke, uygun fiyat
Işık: **Yön ışığı (practical lights)** → masa lambası, mum, çarşaf arkası LED
Stabilizasyon: **Zhiyun Crane** gimbal → profesyonel kayma hareketi

## Altın Kural

Teknik mükemmeliyet hikâyeyi kurtarmaz. Ama güçlü hikâye, teknik kusurları affettirir.

Her kamera pozisyonunu çekmeden önce kendinize sorun: **"Bu karenin görüntülediği şeyin ötesinde ne söylüyor?"**''',
        'excerpt': 'Bağımsız film çekiminde kamera hareketleri ve anlamları. Düşük bütçeyle sinematik görüntü elde etme.',
    },
    {
        'username': 'can_animates',
        'category': 'film-video',
        'title': 'Stop Motion Animasyon: Başlangıç Rehberi',
        'content': '''Stop motion en eski animasyon tekniklerinden biri — ama bugün de taze ve özgün.

## Ne Lazım?

- **Kamera:** Daha iyi ama akıllı telefon bile yeter. Önemli olan sabit durmak.
- **Tripod veya sabit stand:** Kareler arasında kamera hiç kıpırdamamalı.
- **Dragonframe veya Stop Motion Studio (mobil):** Onion skin özelliği için şart.
- **Kil (plastisin) veya nesneler:** Ne canlandırıyorsanız.

## Hesaplama

24 fps'de 1 dakikalık animasyon = 1440 fotoğraf

Ama **ikili çekim (shooting on 2s)** kullanırsanız:
- Her pozisyon 2 kare → 720 fotoğraf

Başlangıç için saniyede 12 kare bile çalışır.

## Işık ve Gölge

Stop motion'da ışık **asla değişmemeli.** Güneş ışığı kullanmayın — bulut geçişleri, gölge kayması imkânsız dışarıda görünür.

**Sabit LED panel** + **diffuser** → yumuşak, tutarlı ışık.

## İlk Projeniz

Sıçrayan top animasyonuyla başlayın. Basit ama tüm temel ilkeleri öğretir:
1. Squeeze and Stretch
2. Ease in / Ease out
3. Arcs (yay üzerinde hareket)

---

Stop motion'ın en büyük cazibesi: **her kare elinizle yapılmış.** Dijitalin pürüzsüzlüğü değil, insan eliyle yapılmış dokunun sıcaklığı. Laika, Aardman gibi stüdyolar hâlâ bu tekniği kullanıyor.''',
        'excerpt': 'Stop motion animasyona başlamak için ekipman listesi, teknik hesaplamalar ve ilk proje önerileri.',
    },

    # ── Writing ──────────────────────────────────────────────────────────
    {
        'username': 'naz_writes',
        'category': 'writing',
        'title': 'Kısa Öykü: Sarı Şemsiye',
        'content': '''Yağmur, Beyazıt Meydanı'nı öğleden beri dövüyordu.

Ahmet, kitapçının saçağı altında sıkışmış bekliyordu. Elinde çay fincanı; küçük, kırmızı kenarlı, kırık kulplu. Her gün o fincanla geçiyordu kitapçının önünden. Her gün "bugün gireyim" deyip girmiyordu.

Karşıdan sarı bir şemsiye yaklaştı.

Şemsiyenin altındaki kadın adımlarına konsantre, yerde köpüklü su birikintilerini atlayarak. Yağmura aldırmaz, sanki su değil de kendine ayrılmış bir alan geçiyordu içinden.

Ahmet fincana baktı. Sonra kadına. Sonra kendi ellerine.

"Affedersiniz," dedi birdenbire. Kadın durdu. Yüzünde ne yabancı ne de tanıdık bir ifade.

"Sarı şemsiyeniz güzel."

Kadın aşağı baktı. Sonra güldü — sesli değil, köşeye sıkışmış bir gülüş. "Babamın."

"Ah."

"İyi yağmurlar," dedi. Ve devam etti.

Ahmet, fincandaki çayın son yudumuyla meydanın o çığlığı andıran sessizliğini içti.

Yarın da o kitapçıya girmeyecekti. Ama bu iyi. Bazı kapılar, önlerinde beklediğin için değerliydi.

---

*Bu öykü bir şehir masalıdır. Gerçek kişi ve mekânlarla ilgisi yoktur.*''',
        'excerpt': 'Yağmurlu bir İstanbul öğlesinde, kitapçı saçağında bekleyen Ahmet ile sarı şemsiyeli bir yabancının kısa karşılaşması.',
    },
    {
        'username': 'naz_writes',
        'category': 'writing',
        'title': 'Şiir Koleksiyonu: Şehrin Dört Mevsimi',
        'content': '''## I. Kış — Pazar Sabahı

köprünün altında
üşüyen güvercin
ve benim gibi
bekleyen

---

## II. İlkbahar — Mart Yağmuru

asfaltta biriken gökyüzü
iki adım daha
ve ben kayboluyorum
kendi aksima

---

## III. Yaz — Gece Yarısı Treni

son metro geçiyor
perona yapışmış gölgen
bir adım
biri daha
ve sesi kalmıyor

---

## IV. Sonbahar — Kitapçı Camı

altı ay önce fiyatına baktım
hâlâ orada kitap
hâlâ orada fiyat
hâlâ orada ben
içeri giremiyorum

---

*Dört şiir, bir şehrin dört yüzü.*

Haiku formundan ilham aldım ama serbest biçimde yazdım. Şehir yaşamının kısa, kesik anlarını yakalamak istedim. Minimalizm bazen en fazla şeyi söyler.''',
        'excerpt': 'Kış, ilkbahar, yaz ve sonbahar — şehrin dört mevsimini haiku formundan ilham alarak kaleme aldım.',
    },
    {
        'username': 'naz_writes',
        'category': 'writing',
        'title': 'Deneme: Yazmak Neden Bunaltır?',
        'content': '''Boş sayfaya bakmak — tek başına bu eylem beni günlerce felç edebilir.

## Mükemmeliyetçilik Tuzağı

"Mükemmel olmayan bir şey yazamam" diyorum. Ve böylece hiçbir şey yazmıyorum. Mükemmel boşluk; kusurlu dolu sayfadan daha çekici geliyor.

Bu bir ego meselesi. Harika yazmak istiyorum — ama harika olmayan bir şeyi yazmaktan, o şeyi görmekten korkuyorum.

## Çözüm: "Pis Taslak"

Anne Lamott'ın **"Shitty First Drafts"** fikri beni kurtardı. Her şeyi yaz. Kötü yaz. Kötü olmak için izin ver kendine. Düzeltmek için ikinci taslak var zaten.

Pis taslak kalemini tutan elin baskısını kaldırır. Yazarsın çünkü güzel olmak zorunda değil — yazarsın çünkü dışarı çıkması gerekiyor.

## Yazmanın Ritüeli

Sabah kalkar kalkmaz, kahve bile içmeden, 10 dakika yazıyorum. Ne hakkında olduğu önemli değil. El ısınması.

Akşam yazdıklarımı okumuyorum. Ertesi sabah bakıyorum — mesafeyle bakınca daha açık görüyorum.

## Yazmayı Engelleyen Asıl Şey

Yazmak değil, **yayımlamak** korkusu. Yazarsın, kimse görmez. Ama bir yere koyarsın — ve itiraz beklersin.

Bu korku geçmiyor. Sadece onunla yayımlamayı öğreniyorsun.

---

Siz ne zaman yazarsınız? Bloğu geçmek için ne yapıyorsunuz?''',
        'excerpt': 'Yazmak neden bu kadar zor? Mükemmeliyetçilik tuzağı, pis taslak yöntemi ve yazma korkusunu aşmak üzerine.',
    },

    # ── Music ──────────────────────────────────────────────────────────
    {
        'username': 'naz_writes',
        'category': 'music',
        'title': 'Şarkı Sözü Yazmak: Teknik ve Duygu Dengesi',
        'content': '''Şarkı sözü, şiirden farklıdır — müzikle nefes alır.

## Şarkı Sözünün Yapısı

**Verse (Kıta):** Hikâye anlat, bağlam kur
**Pre-chorus:** Gerilimi artır
**Chorus (Nakarat):** Duygusal zirve — en akılda kalan kısım
**Bridge:** Perspektif değiştir, yeni bilgi ver

## İyi Nakarat Nasıl Yazılır?

En iyi nakaratlar **basittir.** "I Will Always Love You", "Smells Like Teen Spirit", "Rolling in the Deep" — karmaşık değil ama derin.

Test: Nakarat söylenince yabancı biri de devam edebilmeli. Akılda kalıcılık = tekrarlanabilirlik.

## Metafor Kullanımı

**Somut imgeden yola çık.** "Üzgünüm" söylemek yerine → "Sabah kahveni soğutuyorum her gün çünkü geleceksin diye bekliyorum."

Duygular isimlendirilmez, **gösterilir.**

## Kafiye Tuzakları

**Zorunlu kafiye** sözü öldürür. "Seni seviyorum / her şey çok güzel oluyor" — ikinci satır sadece kafiye için var.

Kafiyelenmemiş ama güçlü söz > kafiyeli ama boş söz.

## Çalışma Yöntemi

Ben kelime listesiyle başlıyorum. Hissettiğim şeyle ilgili 20 kelime yazıyorum: soyut (yalnızlık, boşluk) + somut (istasyon, soğuk kahve, sarı ışık). Sonra bu kelimelerle sahneler kuruluyor.

---

Siz şarkı sözlerini nasıl yazıyorsunuz?''',
        'excerpt': 'Şarkı sözü yazmak: yapı, metafor kullanımı, kafiye tuzakları ve çalışma yöntemleri üzerine.',
    },

    # ── More Visual Arts ──────────────────────────────────────────────
    {
        'username': 'selin_digital',
        'category': 'digital-art',
        'title': 'Renk Teorisi: Sanatçı İçin Pratik Rehber',
        'content': '''Renk teorisi sizi kısıtlamaz — özgürleştirir.

## Temel Kavramlar

**Hue (Ton):** Rengin kendisi — kırmızı, mavi, yeşil
**Value (Değer):** Açıklık-koyuluk. En önemli elemandır.
**Saturation (Doygunluk):** Rengin canlılığı — gri → saf renk

> Değer (value) yanlışsa hiçbir renk seçimi onu kurtaramaz.

## Renk Harmonisi

| Harmoni | Açıklama | Duygu |
|---------|----------|-------|
| Monokromatik | Tek ton, farklı değerler | Birlik, minimalizm |
| Tamamlayıcı | Karşıt renkler | Gerilim, enerji |
| Üçlü | 120° ayrımlı 3 renk | Canlı, dengeli |
| Analogous | Yakın renkler | Huzurlu, doğal |

## Sıcak ve Soğuk

**Işık sıcaksa, gölge soğuk** (ve tersi). Bu doğanın prensibi. Güneş ışığı sarıysa gölgeler mavi-mor olur.

Bu ilke dijital sanatta bazen görmezden geliniyor — sonuç donuk, plastik tablolar.

## Pratik Alıştırma

Sevdiğiniz bir filmin ekran görüntüsünü alın. Üzerindeki renk paletini çıkarın (Adobe Color ile). O paletin hangi harmoniyi kullandığını analiz edin. Ardından aynı palete sadık kalarak bir sahne çizin.

Bu alıştırma renk kararlarını **bilinçli** hale getirir.''',
        'excerpt': 'Renk teorisini sanat pratiğine uygulamak: hue-value-saturation, renk harmonisi ve sıcak-soğuk ilişkisi.',
    },
    {
        'username': 'omer_films',
        'category': 'film-video',
        'title': 'Kısa Film Senaryosu Yazmak: 3 Perde Yapısı',
        'content': '''Kısa filmde hikâye anlatmanın en büyük hatası çok şey anlatmaya çalışmak.

## Kısa Film Nedir, Ne Değildir?

Kısa film uzun filmin küçültülmüş versiyonu değil. Tek bir an, tek bir dönüşüm, tek bir karakter kararı. Odak.

## 3 Perde Yapısı (Kısa Uyarlama)

### 1. Perde: Kuruluş (İlk %25)
- Kim bu karakter?
- Dünyaları nasıl?
- Neyi istiyorlar?
- Engel ne?

### 2. Perde: Yüzleşme (Orta %50)
- Engele çarpıyorlar
- Durum kötüleşiyor
- Karanlık an

### 3. Perde: Çözüm (Son %25)
- Karar
- Eylem
- Sonuç (mutlaka mutlu olmak zorunda değil)

## 10 Dakikalık Kısa İçin Pratik Formül

10 dakika = yaklaşık 10 sayfa senaryo

Sahne sayısını kısıtlayın: **3-5 lokasyon maksimum.** Bütçe kadar estetik zorunluluk da bu.

## Diyalog Tuzağı

Karakterler her şeyi söylemiyor. Suskunluk, bakış, eylem — bunlar da diyalog. Metni oku ve "Bu sahneyi diyalogsuz çekebilir miydim?" diye sor. Evet ise, çek.

## Referans Filmler

- **Stutterer** (2015, Oscar kısa film) — 13 dakika, mükemmel yapı
- **Skin** (2018, Oscar kısa film) — güçlü twist
- **The Phone Call** (2013) — tek mekân, güçlü karakter

---

Kendi kısa film fikriniz var mı? Yorumda paylaşın, üzerine konuşalım.''',
        'excerpt': 'Kısa film senaryosu için 3 perde yapısı, diyalog tuzakları ve referans filmler.',
    },
]


def seed():
    with app.app_context():
        created_users = {}
        category_map = {c.slug: c for c in Category.query.all()}

        print(f"[seed] Found categories: {list(category_map.keys())}")

        for ud in USERS:
            existing = User.query.filter_by(email=ud['email']).first()
            if existing:
                created_users[ud['username']] = existing
                print(f"[seed] User already exists: {ud['username']}")
                continue
            user = User(
                username=ud['username'],
                email=ud['email'],
                full_name=ud['full_name'],
                bio=ud['bio'],
            )
            user.set_password(ud['password'])
            db.session.add(user)
            db.session.flush()
            created_users[ud['username']] = user
            print(f"[seed] Created user: {ud['username']}")

        db.session.commit()

        post_count = 0
        for pd in POSTS:
            author = created_users.get(pd['username'])
            if not author:
                print(f"[seed] Author not found: {pd['username']}, skipping")
                continue
            cat = category_map.get(pd['category'])
            if not cat:
                print(f"[seed] Category not found: {pd['category']}, skipping")
                continue

            existing = Post.query.filter_by(title=pd['title']).first()
            if existing:
                print(f"[seed] Post already exists: {pd['title'][:40]}")
                continue

            from utils.helpers import unique_slug, generate_excerpt
            slug = unique_slug(pd['title'], Post)
            excerpt = pd.get('excerpt') or generate_excerpt(pd['content'])

            post = Post(
                user_id=author.id,
                category_id=cat.id,
                title=pd['title'],
                slug=slug,
                content=pd['content'],
                excerpt=excerpt,
                status='published',
            )
            db.session.add(post)
            post_count += 1

        db.session.commit()
        print(f"\n[seed] Done! Created {post_count} posts.")

        # Add some cross-user follows for a social feel
        user_list = list(created_users.values())
        from models import Follow
        for i, follower in enumerate(user_list):
            for j, following in enumerate(user_list):
                if i != j:
                    exists = Follow.query.filter_by(
                        follower_id=follower.id,
                        following_id=following.id
                    ).first()
                    if not exists:
                        db.session.add(Follow(
                            follower_id=follower.id,
                            following_id=following.id
                        ))
        db.session.commit()
        print("[seed] Added follow relationships.")

        final_posts = Post.query.filter_by(status='published').count()
        final_users = User.query.count()
        print(f"\n[seed] Final state: {final_users} users, {final_posts} posts.")


if __name__ == '__main__':
    seed()
