<!-- source-sha256: 0308ee229c378500cc8beb5359d12441d3aab3ee83c81d5c2ab97375f8e8ced0 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenStorage

Sürücülerinizde yer kaplayanları temizleme ve büyük bir dosyayı birden fazla sürücüye bölme. Windows ve Linux için. Her şey bilgisayarınızda kalır: hiçbir şey
bir yere gönderilmez.

> [!WARNING]
> **Yanlış kullanıldığında, ihtiyacınız olan dosyaları silebilir veya bir programı bozabilirsiniz.** Temizleme, dosyaları varsayılan olarak Geri Dönüşüm Kutusu'na (Linux: Çöp Kutusu) gönderir, ancak **Kalıcı olarak kaldır** ve **Sabit bağlantılarla değiştir** bunu atlar. Windows, Geri Dönüşüm Kutusu'nun kaldıramadığı (USB sürücü veya ağ sürücüsündeki dosyalar veya çok büyük olanlar) dosyaları kalıcı olarak siler ve yönetici olarak Windows'un kendi klasörlerini temizleyebilir. aGoldenStorage hiçbir şeyi sizin için işaretlemez. Her öğenin ne olduğunu ve kaldırmanın ne kadar güvenli olduğunu okuyun, emin olmadığınız her şeyi işaretini kaldırın ve kaybetmeyi göze alamayacağınız dosyaların yedeğini alın.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz garip okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda varsa cihazınızın dilinde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz zaman değiştirir: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmıştır. Tüm metin uygulamanın kendisindedir (`web/lang/`): hiçbir şey çevrimiçi çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Temizle → Gereksiz (hiçbir şey işaretlenmemiş)"><br><b>Temizle → Gereksiz (hiçbir şey işaretlenmemiş)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı)"><br><b>Ayarlar (her şey kapalı)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Alan (Ayrıntılı, uydurma bir klasör)"><br><b>Alan (Ayrıntılı, uydurma bir klasör)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Böl → parçaların gideceği yer (uydurma sürücüler)"></a><br><b>Böl → parçaların gideceği yer (uydurma sürücüler)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu koddan oluşturulan uygulamanın kendi arayüzüdür ve önizleme modunda çekilmiştir. Gösterilen yollar ve dosyalar uydurmadır (`C:\Users\You\…`).</sub>

## İlk Başlatma

Uygulamayı ilk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Ayarı** her ayarı tek tek ekranlarda size sunar. Değiştirmediğiniz sürece hiçbir şey değişmez; **Başlangıç Ayarını Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. **Çıkışta Onay İste** (Ayarlar, kapalı) X ve Çıkış'ın önce onay istemesini sağlar.

## Boşluk

Bir sürücü seçin (veya **Bir klasörü tara…**) ve **Tara** tuşuna basın. İki görünüm (**Temel / Ayrıntılı** anahtarı, ayrıca Ayarlar'da):

- **Temel:** Bulunduğunuz klasörün bir haritası (her kutu, kapladığı alan kadar büyük) ve içeriğinin en büyükten en küçüğe doğru sıralanmış listesi.
- **Ayrıntılı** (WizTree gibi düzenlenmiş): % üst klasör, boyut, tahsis edilmiş boyut, öğe, dosya, klasör ve son değişiklik içeren bir klasör ağacı; bir filtre kutusuyla birlikte en büyük 20.000 dosyanın dosya görünümü; her uzantının payı; ve her şeyi renklendirilmiş uzantılarla gösteren harita. Her şeye sağ tıklayın: Aç, Klasörde Göster, Yolu Kopyala, Yalnızca Bu Klasörü Tara, Kaldır….
- **Taramadan geçen her sürücü ve klasör saklanır** (son taraması, sıkıştırılmış olarak bu bilgisayardaki aGoldenStorage'ın kendi ayarlar klasöründe), böylece tekrar taramadan gösterilir: En üstte listelenen **Tarananlar**, tek tıklama birini gösterir. Yalnızca Ayarlar → **Kaydedilmiş Taramalar** bölümünde unutulurlar (Alan sayfasındaki hiçbir şey birini kaldırmaz): Birinin yanındaki **Unut** (iki kez basın) veya hepsi için **Onları Unut**. **Bu kaydedilmiş taramalar, dosyalarınızın ve klasörlerinizin tam yollarını ve adlarını tutar. Asla bu bilgisayarı terk etmezler** ve başka hiçbir şey onları okumaz.
- Windows: sürücüler harfle listelenir (C:, D:…) adları olmadan. Birkaç klasör Windows'a aittir ve bir sürücü taramasından çıkarılır (Geri Dönüşüm Kutusu, Sistem Birimi Bilgileri, güncelleme kalıntıları); okunamayan klasörler sonunda sayılır. Onları da okumak için aGoldenStorage'ı kapatın, sağ tıklayın ve **Yönetici olarak çalıştır** seçeneğini seçin (Windows önce sorar). Uygulama asla kendi başına yönetici hakları istemez.
- **Diskteki Yer:** Tahsis Edilen ve **Fark** her dosyanın diskteki gerçek yerini gösterir: sıkıştırılmış dosyalar (mavi olarak gösterilir) boyutlarından daha az yer kaplar, seyrek dosyalar yalnızca doldurulmuş kısımlarını, en küçük dosyalar hiç yer kaplamaz (sürücünün dosya tablosu içinde saklanır) ve diğer her dosya son kümesinin geri kalanı. Bir taramadan sonra, alt satır sıkıştırmanın ne kadar tasarruf sağladığını ve boyutların ötesinde ne kadar yer kapladığını gösterir. Windows'ta bu, uygulamanın kendi okuyucusundan (`agsread.exe`, **Başlattığı Programlar** bölümüne bakın) gelir. **Ayarlar → Sürücüleri Okuma:** **Normal** (herhangi bir kullanıcı, varsayılan) veya **Hızlı** (WizTree gibi tüm NTFS sürücüsünün dosya tablosunu doğrudan okur; yalnızca uygulama yönetici olarak çalıştırıldığında, aksi takdirde normal şekilde).
- **Boyutlar** Windows'un Özellikler bölümünde gösterdiği şekilde aşağı yuvarlanır (352.878 bayt: 344 KB); tam bayt için birinin üzerine gelin. **Sütunlar:** bir sütun başlığının sağ kenarını sürükleyerek daha geniş veya daha dar yapın (bu bilgisayarda saklanır; normal genişlik için kenara çift tıklayın); geniş sütunlar başlıklarıyla birlikte yana doğru kaydırılır.

## Find

- **Seçtiğiniz sürücülerdeki her dosya ve klasör adı,** yazarken aranır (Everything gibi). Bir sürücü için **Listeyi oluştur**'a basın: uygulama adlarını bir kez okur (veya *Space taramaları ayrıca arama listesini oluşturur* etkinse, devre dışı). Listeler uygulamanın kendi ayarlar klasöründe sıkıştırılmış olarak saklanır; **Arama listelerini güncel tut** (devre dışı) bunları kendisi yeniden oluşturur. **Bu listeler dosyalarınızın tam yollarını ve adlarını tutar:** asla bu bilgisayarı terk etmezler. **Uygulamayı sıfırla** (Tehlike bölgesi) bunları ayarlar klasörüyle birlikte siler.
- **Arama kelimeleri:** tam kelimeler, dışlamak için `-kelime`, `a|b`, `*` ve `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` ve daha fazlası. Tür filtreleri ve sıralanabilir sütunlar.
- **Tuşlar:** Ctrl+F kutuya atlar; Enter dosyayı açar, Ctrl+Enter klasöründe gösterir, Ctrl+C yolunu kopyalar.
- **Bir liste oluşturulurken,** bir satır sürücüyü, şu ana kadar kaç adı, saati ve **Durdur**'u gösterir; ardından nasıl gittiğini söyler (bitti, durduruldu veya neden başarısız oldu). ✕ gizler.

## Clean up

**Her öğenin ne kadar güvenli olduğu:** Büyük & eski ve Yinelenen'deki her gereksiz yer ve her dosya, her yerde aynı dört kelimeden birini gösterir: **Güvenli**, **Genellikle güvenli**, **Dikkatli** veya **Bilmiyorsanız dokunmayın** ve bir **Sonra:** satırı (silindikten sonra ne olur). Gereksiz yerler ne olduklarına göre etiketlenir; dosyalar türlerine ve bulundukları yere göre (İndirilenler'deki bir kurulum programı *Genellikle güvenlidir*; resimler, videolar, belgeler, arşivler ve disk görüntüleri *Dikkatli*; program dosyaları, bir oyunun verileri, `.dll` / `.sys` dosyaları ve Windows, Program Dosyaları veya ProgramData'daki her şey *Bilmiyorsanız dokunmayın*). Bu etiketler yerleşiktir: çevrimdışı çalışırlar ve hiçbir şeyi işaretlemez veya işaretini kaldırmazlar.

**✨ Claude'ye Sor (isteğe bağlı, kapalı):** **Settings → Claude** kısmına kendi Claude API anahtarınızı girdikten sonra her öğenin yanında **Claude'ye Sor** butonu görünür. Buna bastığınızda önce gönderilecek olanın **tam olarak** ne olduğu gösteren bir açılır pencere gelir ve **Claude'ye Gönder**'e basana kadar hiçbir şey gönderilmez. Gönderilenler: öğe türü, boyutu ve dosya sayısı ile kısaltılmış bir klasör (kullanıcı klasörünüz `%USERPROFILE%` veya `~` olur; yalnızca iyi bilinen klasör adları korunur, geri kalanı `…` olur). Kullanıcı adınız, kendi klasör adlarınız ve dosya adlarınız asla gönderilmez. Claude, web'de arama yapabilir (en fazla 3 arama) ve ne olduğunu, hangi program tarafından yapıldığını, ne kadar güvenli olduğunu, bundan sonra ne olacağını ve ilk olarak ne yapmanız gerektiğini cevaplar; kullandığı sayfalar bağlantılar olarak tarayıcınızda açılır. Cevap sadece tavsiyedir: hiçbir şey işaretlenmez veya kaldırılmaz. Her cevap ve her web araması, kendi Anthropic hesabınızda biraz maliyete neden olur.

**Burada dikkatli olun.** Her türün kendi riski vardır, örneğin:
- **Gereksizler:** programlar bunları kendileri yeniden oluşturur, ancak temizlemeden sonra ilk başlatma daha yavaş olabilir (önbellekler, shader önbellekleri) ve bazı programların tekrar bir şeyler yüklemesi gerekebilir. Bir tarayıcının önbelleğini temizlemek genellikle oturumunuzu açık tutar (çerezler kaldırılmaz); bir sohbet uygulamasının önbelleğini (Discord, Slack, Teams) temizlemek, kaydırırken resimleri ve dosyaları tekrar indirmesine neden olur (önce kapatın).
- **Kalanlar:** bir klasör kullanılmamış görünebilir ve yine de bir şeye ait olabilir: taşınabilir bir program, bir oyunun kayıtları, kaldırılma girişi olmadan yüklenmiş bir program. Önce **İçine Bak**'ı kullanın.
- **Büyük ve eski:** eski bir dosya hala ihtiyacınız olan bir şey olabilir (disk görüntüsü, tekrar indiremeyeceğiniz bir kurulum dosyası, hiç yedeklemediğiniz bir video).
- **Yinelenenler:** bir programın kendi klasöründe bir dosyanın kendi kopyasına ihtiyacı olabilir. Kendi dosyalarınız arasındaki yinelenenleri (resimler, videolar, indirmeler) kaldırın, program veya oyun klasörlerinin içindeki değil.
- **Sert bağlantılarla değiştir:** İşaretli kopyaların kendi verileri değiştirilir, Geri Dönüşüm Kutusu'na gönderilmez. Daha sonra bir adı değiştiren program, her adı değiştirir. Sadece hiç değişmeyen dosyalar için.
- **Kesin olarak kaldır** (kapalı) Geri Dönüşüm Kutusu'nu atlar: bundan sonra hiçbir şey geri getirilemez.

**Hiçbir dosya, dosya listesinden silinmeden önce onaylanmaz ve listedeki hiçbir öğe işaretlenmez.** Silinen dosyalar Geri Dönüşüm Kutusu'na (Linux: Çöp Kutusu) gider, **Ayarlar → Kesin Olarak Sil** (kapalı) seçeneğini etkinleştirmediğiniz sürece. Windows, Geri Dönüşüm Kutusu'na alamadığı bir dosyayı (USB sürücüde, ağ sürücüsünde veya Geri Dönüşüm Kutusu'nun kapasitesinden büyükse) kesin olarak siler; aGoldenStorage buna karar vermez.

- **Gereksiz Dosyalar:** programların kendileri yeniden oluşturduğu önbellekler ve artanlar, her birinin boyutu: geçici dosyalar (yalnızca bir gündür dokunulmamış olanlar), Windows Update indirmeleri, Teslimat Optimizasyonu, çökme dökümleri ve hata raporları, tam bellek dökümü, küçük resim önbelleği, grafik shader önbellekleri (NVIDIA, AMD, Intel, DirectX), Brave, Chrome ve Edge önbellekleri, Firefox ve Vivaldi önbellekleri, Discord, Slack ve Teams önbellekleri, VS Code önbellekleri, geliştirici indirme önbellekleri (npm, pip, Yarn), Steam indirme artıkları ve shader önbellekleri, Steam ve Epic Games Launcher web önbellekleri, NVIDIA sürücü kurulumu artıkları, Windows'un eski kurulum günlükleri (Linux: küçük resim önbelleği, ~/.cache, npm önbelleği, Steam artıkları ve shader önbellekleri). Bir yeri işaretlemek
  içindeki her bir dosyanın listesini açar, hepsi işaretlenmemiş: kaldırılacak olanları işaretleyin (**Hepsini İşaretle** ve bir arama kutusu yardımcı olur).
  Windows geçici dosyaları, Windows Update indirmeleri, Teslimat Optimizasyonu, tam bellek dökümü, NVIDIA sürücü kurulumu artıkları ve Windows'un eski kurulum günlükleri yönetici
  hakları gerektirir (yukarıya bakın); aksi takdirde listelenir ancak temizlenemez. Geri Dönüşüm Kutusu / Çöp Kutusu listede yer almaz:
  Windows'tan veya dosya yöneticinizden boşaltın.
- **Artıklar:** artık kurulu olmayan şeylerin geride bıraktığı klasörler: Steam oyun klasörleri, shader önbellekleri, Proton verileri (kayıtlar içinde olabilir!), bitmemiş indirmeler ve kaldırılan oyunların Workshop öğeleri; Windows'ta, AppData, ProgramData ve Program Dosyaları'ndaki hiçbir kurulu programın veya Başlat menüsü girdisinin eşleşmediği klasörler (son 30 günde değiştirilen klasörler, siz bunu açmadığınız sürece hariçtir). **İçine Bak** kaldırmadan önce: hiçbir şey sizin için işaretlenmez.
  Windows'ta, kurulu programları bulmak kayıt defterindeki kaldırma listesini okur (`reg query`, salt okunur).
- **Büyük ve Eski:** son taramadan büyük dosyalar, boyuta ve ne kadar süredir değişmediğine göre, ayrıca İndirmeler'deki eski kurulum dosyaları, disk görüntüleri ve arşivler. Hiçbiri işaretlenmemiş.
- **Yinelenenler:** tam olarak aynı içeriğe (aynı boyut, ardından ilk 64 KB'nin aynı, ardından tüm dosyanın aynı) sahip dosyalar, seçtiğiniz bir klasörde. Yalnızca 1 MB veya daha büyük dosyalar karşılaştırılır (ekran bunu söyler; **Ayarlar → Yinelenenler**
  onu 100 KB'ye kadar değiştirir). **En yenisini koru** veya **En eskisini koru** bir gruptaki her birinin tümünü işaretler, ancak birini bırakır; asla her bir kopyayı kaldırmanıza izin vermez. Sert bağlantılar (bir dosyanın birden fazla ad altında olması) kopyalar olarak sayılmaz: her dosya bir kez listelenir ve başka adları olan bir dosya, kaldırılmasının hiçbir şey serbest bırakmayacağını söyler.
  **Sert bağlantılarla değiştir** (Windows ve Linux, **Seçilenleri Kaldır**'ın yanında) her işaretlenmiş kopyayı, grubunda tutulan kopyanın başka bir adı yapar: her ad altında diskin üzerinde tek bir dosya, her ad yerinde. Önce sorar ve uyarır: **yalnızca okunan ve asla değiştirilmeyen dosyalar için** (kurulum dosyaları, resimler, videolar, müzik, arşivler): bir değişiklik bir ad aracılığıyla yapıldığında her ad altında görünür ve bir program kaydederek yeni bir dosya yazarsa bunları kopyalara böler; düzenlediğiniz belgeler, oyun kayıtları, ayarlar veya veritabanları için değil. Her biri tekrar kontrol edilir (hala düz bir dosya, bayt bayta aynı); işaretlenmiş kopyanın kendi verileri değiştirilir (Geri Dönüşüm Kutusu / Çöp Kutusu'na taşınmaz) ve tutulan kopyanın tarihlerini alır. Yalnızca tutulan kopyayla aynı sürücü üzerinde ve (NTFS, Linux sürücüleri) yapabilen sürücüler üzerinde.
  **✦ Sert bağlantıları öner** bu işe yarayan kopyaları işaretler ve her grupta nedenini yazar. Önerilen: her kopyası yalnızca okunan bir dosya olan (videolar, resimler, müzik, arşivler, kurulum dosyaları, disk görüntüleri, PDF'ler ve e-kitaplar) ve aynı sürücü üzerinde olan gruplar. Yalnız bırakılır, nedeni gösterilir: Windows veya program klasörlerindeki her şey, oyun ve program verileri (bir güncelleme onu yerinde değiştirebilir, bu da her kopyayı değiştirir), farklı sürücülerdeki kopyalar ve düzenlenebilecek her şey. Zaten en çok ada sahip olanı, ardından en eskisi korunur. Yalnızca işaretler: **Sert bağlantılarla değiştir**'e basana ve evet diyene kadar hiçbir şey değiştirilmez.
- **Gizle** (Artıklar, Büyük ve Eski, Yinelenenler): bir satırdaki **Gizle**, bundan sonraki listelerden çıkarır ve **Hepsini Gizle: Güvenli / Genellikle Güvenli / Dikkatli / Bilmiyorsanız Gizlemeyin** o etikete sahip her dosyayı çıkarır (tekrar basarak gösterin). **Gizli (n)**, birer birer gizlediğiniz şeyi bir arama ile listeler, **Tekrar Göster** ve **Hepsini Tekrar Göster**. Hiçbir şey gizlenene kadar hiçbir şey değiştirmez ve gizleme diskin üzerinde hiçbir şeyi değiştirmez.

Not in aGoldenStorage: kayıt defterinin temizlenmesi, önceden yüklenmiş uygulamaların kaldırılması, Sistem Geri Yükleme noktaları, Windows.old, sayfa dosyası ve hibernasyon dosyası. Bunlara dokunmaz.

## Split

Tek bir büyük dosyayı veya tüm bir klasörü, birden fazla sürücüye sığabilecek parçalara böler ve daha sonra bunları tekrar birleştirir.
Sekme adım adım ilerler: **ne bölünecek**, **parça boyutu**, **parçaların nereye kaydedileceği**, ardından bölme işlemi başlar. Herhangi bir şey herhangi bir yere gönderilmez.

- **Parça boyutu**: 4 GB (FAT32 USB anahtarı veya hafıza kartının tutabileceğinden biraz az), 25 GB, **Her sürücüyü doldur** (her bir işaretli sürücünün boş alanına sığacak kadar büyük bir parça), eşit sayıda parça veya kendi boyutunuz (1 MB'den itibaren).
- **Parçaların nereye gideceği**: sürücüleri işaretleyin veya klasörler ekleyin. **Boş alana göre** ilk sürücüyü doldurur ve sonraki sürücüye geçer, **Eşit olarak** sırayla kullanır, **Elle** her birine kaç parça vereceğinizi yazmanıza olanak tanır. Her sürücünün çubuğunda sarı bir alan, parçaların kaplayacağı alanı gösterir; her zaman 64 MB boş bırakılır. Hiçbir şey sizin için işaretlenmez.
- **Ne yazılır**: her sürücüde, o sürücünün parçalarını içeren `<name>.agsplit` adlı bir klasör (`<name>.001`, `<name>.002`…) ve tüm seti tanımlayan küçük bir `agsplit.json`: adı, boyutu ve SHA-256 sağlama toplamı, ayrıca her bir parçanın dosya adı, boyutu ve SHA-256 sağlama toplamı. Yalnızca adlar: klasör, sürücü veya kullanıcı adı içermez, böylece parçalar olduğu gibi başkasına verilebilir. Parçalar düz dilimlerdir: uç uca birleştirildiğinde dosya tekrar elde edilir, bu nedenle bu uygulama olmadan birleştirilebilirler (`copy /b` Windows'ta, `cat` Linux'ta). Bir klasör tek bir standart `.tar` akışı olarak kesilir (asla diske yazılmaz); içindeki bağlantılar çıkarılır.
- **Bölünmüş dosyalarınız**: uygulama, parçaları nereye yazdığını hatırlar ve kendiliğinden orada arar; **Tüm sürücüleri tekrar kontrol et** ayrıca her sürücüde de arar ( `….agsplit` adlı klasörler, en fazla iki klasör derinliğinde). Takılı olmayan bir sürücü, parçaların nerede eksik olduğunu ve her birinin bu bilgisayarda en son nerede görüldüğünü gösterir. Arama kutusu; ✕ listeden gizler (hiçbir şey silinmez).
- **Birleştir**: her parça önce okunur ve sağlama toplamı ile karşılaştırılır; eksik veya hasarlı bir parça, konumuyla birlikte belirtilir, hiçbir şey yazılmadan önce. Sonuç, orijinalin sağlama toplamı ile karşılaştırılır ve zaten orada olanın üzerine asla yazılmaz. **Parçaları kontrol et** okumayı birleştirme olmadan yapar. **Birleştir…** gösterdiğiniz herhangi bir parçayı veya `agsplit.json` dosyasını alır.
- **Seçenekler** (hepsi siz açana kadar kapalıdır; ayrıca Ayarlar → Bölme): **Yazdıktan sonra parçaları tekrar oku**, **İşlem bittiğinde orijinali Geri Dönüşüm Kutusu'na taşı** (Linux: Çöp Kutusu; yalnızca her parça okunduktan ve eşleştiğinde, aksi takdirde orijinal asla dokunulmaz), **İşlem bittiğinde parçaların klasörünü aç**.
- Bir bölmeyi durdurmak, yazılan parçaları kaldırır. **Parçaları sil…** önce sorar.
- Henüz hazır değil: bir şifre, önce küçültmek, bir onarım parçası ve uygulamadan parçaları sürücüler arasında taşımak.

## Yalnızca yönetici olarak çalışanlar

Her şey yönetici hakları olmadan çalışır. Yönetici olarak (aGoldenStorage'ı kapatın, sağ tıklayın ve **Yönetici olarak çalıştır**'ı seçin veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'ın kartındaki **Yönetici olarak çalıştır** anahtarını kullanın), aGoldenStorage ayrıca şunları yapabilir:

- **Hızlı sürücü okuma** (Ayarlar → Sürücüleri oku → Hızlı): Tüm NTFS sürücüsünün dosya tablosu doğrudan okunur (tüm sürücü saniyeler içinde).
- **Windows'un geçici dosyalarını, Windows Update indirmelerini, Teslimat Optimizasyonu önbelleğini, tam bellek dökümünü** (`MEMORY.DMP`), NVIDIA sürücü kurulumu kalıntılarını ve Windows'un eski kurulum günlüklerini **temizler**.
- **Yalnızca yöneticilerin açabileceği klasörleri okur**, böylece Space bunları da sayar.

## Ayarlar

Her anahtar başlangıçta şu şekilde ayarlanır: Space taramaları da arama listesine dahil olur, Arama listelerini güncel tut, Kesin olarak kaldır, son 30 günde kullanılan kalıntıları göster, Küçült ve Sistem tepsisine Kapat, Windows ile Başlat (Linux: Oturum açtığımda başlat), Çıkmadan önce sor, Uygulama açıldığında güncelleştirmeleri kontrol et ve Güncelleştirmeleri kontrol ettiğimde hemen yükle. Tema, birini seçene kadar sisteminizin açık veya koyu ayarını takip eder. **Sürücüleri okuma** **Normal**dir (Hızlı yalnızca yönetici olarak çalışır). **Ayarlar → Claude** boştur: anahtar yok, Claude'ye sor yok, hiçbir şey gönderilmez.

Ayarlar → **Bu uygulamanın klasörü**, uygulamanın nerede olduğunu ve **Aç** düğmesini gösterir.

## Verileri Nerede Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Ayarlar` (ayarları, kaydedilmiş taramalar, Find'ın arama listeleri, bir tane eklerseniz Claude API anahtarınız), `Dosyalar` (başka bir klasör seçmediğiniz sürece kaydetmeyi seçtiğiniz dosyalar) ve uygulama bir yardımcı programa ihtiyaç duyarsa `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Sadece hesabınız bunu açabilir, böylece paylaşımlı bir bilgisayardaki her hesabın kendi klasörü olur.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenStorage` içinde.
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendisi asla hareket etmez.
- **Önceki bir sürümden geçiş:** Ayarları, `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`) konumundan buraya bir kez taşınır; eski klasör sadece kopyalama kontrol edildikten sonra kaldırılır. Önceki bir sürümün hala dosya içerdiği bir dosya klasörü, kullanılmaya devam eder (hiçbir şey kendi başına hareket etmez).
- **Anahtarlar (Claude API anahtarınız) şifreli saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: sadece uygulama çalışırken, böylece bir sonraki sefer tekrar girersiniz). Önceki bir sürümde düz metin olarak saklanan anahtar, ilk okunduğunda şifrelenir.
- **Yapay zeka, siz istemediğiniz sürece görünmez.** Ayarlar → **Yapay zeka özelliklerini göster** kapalı başlar: Açana kadar, uygulamada hiçbir yerde yapay zeka görünmez, her yapay zeka ayarı kapalıdır ve hiçbir şey asla bir yapay zekaya gönderilmez.
- **İndirme:** `aGoldenStorage.exe` (Windows) veya `aGoldenStorage.AppImage` (Linux, çalıştırmasına izin vermek için `chmod +x` kullanın) adresinden [Sürümler](https://github.com/SirGoldenTaco/agoldenstorage-public/releases) veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) adresinden yükleyebilirsiniz. Kurulacak bir şey yok.

## Bu bilgisayarda ne yazıyor

Uygulama çalışırken, kendi `Settings` klasöründe saniyede yaklaşık iki kez iki küçük not dosyası arar: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulamayı kapatmadan önce veya uygulamanın ikinci bir kopyası tarafından **Zorla Kapat** seçeneğini seçtiğinizde (açık kopya daha sonra normal şekilde çıkar) bırakılan dosya ve uygulama orada açıkken tıkladığınızda aGoldenHub tarafından bırakılan `raise.txt` (öne gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; ayrıca başlatıldığında kalan bir dosyayı da siler. Hiçbir şey çevrimiçi gitmez.

- Ayarları (Temizlemede seçtiğiniz dosyaların ve klasörlerin listesi: yalnızca burada saklanan tam yolları, hiçbir yere gönderilmeyen, hatta **Claude'ye Sor** ile bile), kaydedilmiş taramalar, Bul'un arama listeleri (`find\`) ve bir tane eklerseniz Claude API anahtarınız (şifrelenmiş), `Settings` klasöründe
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Kaydetmeyi seçtiğiniz dosyalar
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) konumuna gider, başka bir klasör seçmediğiniz sürece.
- **Yalnızca siz istediğinizde dosyalarınız:** temizleme (varsayılan olarak Geri Dönüşüm Kutusu) ve **Sabit bağlantılarla değiştir** (işaretli kopyaların kendi verileri değiştirilir).
- **Bölme, yalnızca siz istediğinizde:** parçalar ve `agsplit.json` dosyası, tıkladığınız her sürücü veya klasördeki `<name>.agsplit` klasöründe; birleştirilmiş dosya, seçtiğiniz yerde. Uygulamanın bunlar hakkında hatırladığı bilgiler, yalnızca bu bilgisayarda saklanır ve hiçbir yere gönderilmez (`split.json`): parçaların yazıldığı veya bulunduğu klasörler, listeye eklediğiniz klasörler, gizlediğiniz bölünmüş dosyalar ve her parçanın en son görüldüğü klasör (takılı olmayan bir sürücüdeki bir parça, bulunduğu yerle adlandırılabilir). **Parçaları Sil…** aynı zamanda bu setin notlarını da kaldırır.
- Windows ile başlayın (yalnızca etkinleştirirseniz): Windows hesabınızın "oturum açarken çalıştır" listesinde bir girdi.

## Neye bağlanır

- **GitHub**, yalnızca **Güncellemeleri Kontrol Et**'e bastığınızda (veya otomatik kontrolü açtığınızda): bu sayfanın "en son sürüm" adresinin işaret ettiği (en yeni sürüm) ve güncellemeye karar verdiğinizde dosyanın doğrudan indirme bağlantısı. GitHub, bu ikisini de saatlik sınırına dahil etmez.
- **Anthropic** (`api.anthropic.com`), yalnızca kendi Claude API anahtarınızı eklediyseniz ve **Claude'ye Sor**'a, ardından **Claude'ye Gönder**'e bastıysanız: açılır pencerede görünen metin, anahtarınızla birlikte. Başka hiçbir şey, kendi başına asla.
- Claude'nin cevabının altındaki kaynak bağlantısı yalnızca tıkladığınızda tarayıcınızda açılır.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) bu çubuğu uygulamalarda gezdirir. Her ikisi de basit bağlantıdır: herhangi bir şey yüklenmez veya gönderilmez, tıklayana kadar.

## Başlattığı programlar

No script, ve Windows PowerShell yalnızca **Zorla Kapat** için **Evet**'inizden sonra (açılır pencerelere ve komut pencerelerine bakın). Windows'ta: her tarama için `agsread.exe` (uygulamanın kendi okuyucusu, uygulamadan `C:\Users\<you>\aGolden\aGoldenStorage\bin` içine kopyalanmış ve her başlatmadan önce SHA-256'sına karşı kontrol edilmiş, `desktop/helper/AgsRead.cs` ile Windows ile birlikte gelen C# derleyicisi kullanılarak oluşturulmuş: yalnızca dosya boyutlarını okur, penceresi yoktur;
**Hızlı** ve yönetici haklarıyla sürücüyü salt okunur olarak açar ve dosya tablosunu okur) ve Bölme sekmesi sürücüleri listelediğinde (`agsread.exe drives`: her sürücünün harfi, adı, boyutu, boş alanı ve dosya sistemi; sürücülerde hiçbir şey açılmaz), `net.exe session` bir kez (uygulama yönetici olarak çalışıyor mu?) ve `reg.exe query`
(salt okunur, Artıklar için), her ikisi de penceresiz ve yalnızca güncellemeyi seçtiğinizde, bir görünür komut penceresi
("aGoldenStorage Güncelleniyor", önce uygulama içi bir açılır pencere ile duyurulur) uygulama kapanmasını bekler, yeni .exe'yi eskisinin yerine koyar ve başlatır. Linux'ta: `df` (sürücüler) ve `flatpak list` (Artıklar için).

## Kaldırılması

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: kaydedilmiş taramalarınızı, Find'ın arama listelerini ve ayarlarınızı, Claude API anahtarınızla birlikte silerler. **Kaydettiğiniz dosyalar kalır** aşağıda işaret kutusunu işaretlemediğiniz sürece.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla** `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır** `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile birlikte başlatmayı (Linux: oturum açmada) kaldırır, ardından size
  .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörü içindeyse silinir; aksi takdirde kendiniz silin).
  **Kaydettiğiniz dosyalar kalır**, **Ayrıca kaydedilmiş dosyalarımı sil (N dosya, X MB)** (başlangıçta işaretli değil) seçeneğini işaretlemediğiniz sürece. Kendi seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.

**Elle:**

**Windows:** Kapatın (görev çubuğundan da) ve nereye koyduysanız `aGoldenStorage.exe` dosyasını silin, ardından `C:\Users\<you>\aGolden\aGoldenStorage`
(içindeki `Files` klasörü kaydettiklerinizi tutar: isterseniz saklayın). *Windows ile birlikte başlatmayı* etkinleştirdiyseniz, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenStorage.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenStorage`. *Oturum açtığımda başlatmayı* etkinleştirdiyseniz,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar zincirinizde tutulan bir anahtar, masaüstünüzün anahtar zinciri uygulamasıyla silene kadar orada kalır.

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere öncelikle ne yaptığını belirtir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda hemen yükle**: Windows'un kendi komut istemi uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** seçeneklerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu söyler ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: işaretlemek ve **Çıkış Yap**'a basmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Kontrolünüz

- **Kod:** uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `web/`) bulunuyor.
- **GitHub tarafından oluşturuldu:** her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux) GitHub Actions tarafından oluşturuluyor; hiçbir şey elle yüklenmiyor. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, her dosyayı oluşturan derlemenin kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) bağlantılandırır.
- **Günlük sunucusu yok:** Uygulama, günlük veya rapor göndermek için bir adrese sahip değildir.

## Kendiniz Oluşturun

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın.

## Lisans

MIT, [LICENSE](LICENSE) bölümüne bakın. Bir hobi projesi olup, herhangi bir garanti olmaksızın, olduğu gibi sağlanmaktadır.
