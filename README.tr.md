<!-- source-sha256: 71e22a0f5650334f99efc9d7a32890c92309572da4ddb90dad40e0cedb1a1081 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

Sürücülerinizde yer kaplayanlar, bunları temizleme ve büyük bir dosyayı birden fazla sürücüye bölme. Windows ve Linux için. Her şey bilgisayarınızda kalır: hiçbir şey hiçbir yere gönderilmez.

> [!WARNING]
> **Yanlış kullanılırsa, bu uygulama ihtiyacınız olan dosyaları silebilir veya bir programı bozabilir.** Temizleme işlemi varsayılan olarak dosyaları Geri Dönüşüm Kutusu'na (Linux: Çöp) gönderir, ancak **Kesin olarak kaldır** ve **Sembolik bağlantılarla değiştir** bunu atlar, Windows Geri Dönüşüm Kutusu'nun alamadıklarını kesin olarak siler (USB bellek veya ağ sürücüsündeki dosyalar, ya da kutu için çok büyük olanlar) ve yönetici olarak Windows'un kendi klasörlerini de temizleyebilir. aGoldenStorage sizin için hiçbir şeyi asla işaretlemez. Temizlemeden önce her bir öğenin ne olduğunu ve kaldırmanın ne kadar güvenli olduğunu okuyun, emin olmadığınız her şeyi işaretlemeyin ve kaybetmek istemediğiniz dosyaların yedeğini alın.

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. English dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildikten sonra
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir issue açın).

Uygulama, cihazınızın diline sahipse o dilde, yoksa İngilizce olarak açılır. **Ayarlar → Dil** bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmış. Tüm metinler uygulamanın kendisinde (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Temizle → Büyük ve eski (uydurma bir klasör, hiçbir şey işaretli değil)"></a><br><b>Temizle → Büyük ve eski (uydurma bir klasör, hiçbir şey işaretli değil)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı)"></a><br><b>Ayarlar (her şey kapalı)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Alan (Detailed, uydurma bir klasör)"></a><br><b>Alan (Detailed, uydurma bir klasör)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Böl → Bölünecek öğe (henüz seçim yapılmadı)"></a><br><b>Böl → Bölünecek öğe (henüz seçim yapılmadı)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzüdür ve önizleme modunda alınmıştır. Gösterilen yollar ve dosyalar kurgusaldır (`C:\Users\You\…`).</sub>

## İlk açılış

İlk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç kurulumu** her ayarı tek tek, ekran ekran işler. Değiştirmedikçe hiçbir şey değişmez; **Başlangıç kurulumunu atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç kurulumu → **Başlangıç kurulumunu tekrar çalıştır** bunu tekrar gösterir. **Çıkıştan önce sor** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Alan

Bir sürücü seçin (veya **Bir klasörü tara…**, veya **Tüm sürücüleri tara**) ve **Tara**'ya basın. Geniş bir pencerede ekranın üç parçası vardır: solda, bir çubukla kartlar halinde sürücüler (tıklama, kayıtlı taramayı gösterir veya tarama yapar), sürücünün genel görünümü, en büyük klasörleri ve saklanan taramalar; ortada klasör ağacının üzerinde bir araç satırı; sağda ise en büyük dosyalar ve dosya türlerinin altında harita. **Haritayı gizle**, haritayı **Haritayı göster** ile bir şeride katlar ve en büyük dosyalar ile dosya türleri ayrı ayrı gizlenebilir (alt satırdaki **Göster** düğmeleri ve Ayarlar → Alan görünümü). İki görünüm (**Temel / Ayrıntılı** anahtarı, ayrıca Ayarlar'da da):

- **Temel:** Bulunduğunuz klasörün haritası (her kutu, kapladığı alana göre) ve içindekilerin en büyükten küçüğe sıralı listesi. Haritanın üstündeki klasör yolu, bir dizi düğmeden oluşur (bulunduğunuz klasör altın renginde): her biri bir üst seviyeye gider.
- **Ayrıntılı** (WizTree düzeninde): ebeveynin yüzdesi, boyut, tahsis edilmiş boyut, öğeler, dosyalar, klasörler ve son değişiklik içeren bir klasör ağacı; 20.000 en büyük dosyanın dosya görünümü (filtre kutusuyla); her uzantının payı; ve her şeyin haritası, dosyalar uzantılarına göre renklendirilmiş. Herhangi bir öğeye sağ tıklayın: Aç, Klasörü göster, Yolu kopyala, Sadece bu klasörü tara, Kaldır….
- **Taranan her sürücü ve klasör saklanır** (son taraması, sıkıştırılmış olarak, bu bilgisayarda aGoldenStorage'ın kendi ayarlar klasöründe), böylece tarama yapmadan tekrar görünür: üstteki **Taranan:** kısmında listelenir, tek tıkla biri gösterilir. Sadece Ayarlar → **Kaydedilmiş taramalar** içinde unutulurlar (Alan sayfasında hiçbir şey birini silmez): birinin yanındaki **Unut** (iki kez basın) veya tümü için **Unut**. **Bu kaydedilmiş taramalar, dosyalarınızın ve klasörlerinizin tam yollarını ve adlarını içerir. Hiçbir zaman bu bilgisayardan ayrılmazlar** ve başka hiçbir şey onları okumaz.
- Windows: sürücüler adları olmadan harflerine göre listelenir (C:, D:…). Windows'a ait birkaç klasör, sürücü taramasında hariç tutulur (Geri Dönüşüm Kutusu, Sistem Hacmi Bilgisi, güncelleme artıkları); okuyamadığı klasörler sona eklenir. Bunları da okumak için aGoldenStorage'ı kapatın, üzerine sağ tıklayın ve **Yönetici olarak çalıştır** seçeneğini seçin (Windows önce sorar). Uygulama asla kendi başına yönetici yetkisi istemez.
- **Diskteki alan:** Tahsis Edilmiş ve **Fark**, her dosyanın diskteki gerçek alanını gösterir: sıkıştırılmış dosyalar (mavi renkte gösterilir) boyutlarından daha az yer kaplar, seyrek dosyalar yalnızca dolu parçalarını, en küçük dosyalar hiç yer kaplamaz (sürücünün dosya tablosu içinde tutulurlar) ve diğer her dosya son kümesinin kalanını kaplar. Bir taramadan sonra, alt satır sıkıştırmanın ne kadar tasarruf sağladığını ve dosyaların boyutlarının ötesinde ne kadar alanın kaplandığını belirtir. Windows'ta bu, uygulamanın kendi okuyucusundan gelir (`agsread.exe`, bkz. **Başlattığı programlar**). **Ayarlar → Sürücüleri okuma:** **Normal** (herhangi bir kullanıcı, varsayılan) veya **Hızlı** (bir NTFS sürücüsünün dosya tablosunu doğrudan okur, WizTree gibi; yalnızca uygulama yönetici olarak çalıştığında, aksi halde normal yöntem).
- **Boyutlar**, Windows'un Özellikleri penceresinin gösterdiği şekilde aşağı yuvarlanır (352.878 bayt: 344 KB); tam bayt sayısını görmek için üzerine gelin. **Sütunlar:** bir sütun başlığının sağ kenarını sürükleyerek genişletin veya daraltın (bu bilgisayarda saklanır; normal genişlik için kenara çift tıklayın); geniş sütunlar başlıklarıyla birlikte yatay olarak kaydırılır.

## Bul

- **Seçtiğiniz sürücülerdeki tüm dosya ve klasör adları,** yazdıkça aranır (Everything gibi). Bir sürücü için **Listeyi oluştur** düğmesine basın: uygulama adlarını bir kez okur (veya *Alan taramaları ayrıca arama listesini de oluşturur* seçeneğini açarsanız bir Alan taraması bunu yapar, kapalı). Listeler, uygulamanın kendi ayarlar klasöründe sıkıştırılmış olarak saklanır; **Arama listelerini güncel tut** (kapalı) onları kendiliğinden yeniden oluşturur. **Bu listeler dosyalarınızın tam yollarını ve adlarını içerir:** bu bilgisayardan asla ayrılmazlar. **Uygulamayı sıfırla** (Tehlike bölgesi) onları ayarlar klasörüyle birlikte siler.
- **Anahtar kelimeler:** tam kelimeler, hariç tutmak için `-kelime`, `a|b`, `*` ve `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` ve daha fazlası. Tür filtreleri ve sıralanabilir sütunlar.
- **Tuşlar:** Ctrl+F kutuya gider; Enter dosyayı açar, Ctrl+Enter onu kendi klasöründe gösterir, Ctrl+C yolunu kopyalar.
- **Bir liste oluşturulurken,** bir satır sürücüyü, şu ana kadar kaç adın okunduğunu, süreyi ve **Durdur** düğmesini gösterir; ardından nasıl gittiğini belirtir (tamamlandı, durduruldu veya neden başarısız olduğu). ✕ bunu gizler.

## Temizle

**Her öğenin ne kadar güvenli olduğu:** Çöp'teki her yer ve Büyük ve eski ile Yinelenenler'deki her dosya, her yerde aynı olan dört kelimeden birini gösterir: **Güvenli**, **Genellikle güvenli**, **Dikkatli** veya **Bilmiyorsanız yapmayın** ve bir **Sonra:** satırı (kaldırıldıktan sonra ne olacağı). Çöp yerleri oldukları şeye göre etiketlenir; dosyalar türlerine ve konumlarına göre (İndirilenler'deki bir kurulum dosyası *Genellikle güvenli*; resimler, videolar, belgeler, arşivler ve disk görüntüleri *Dikkatli*; program dosyaları, bir oyunun verileri, `.dll` / `.sys` dosyaları ve Windows, Program Files veya ProgramData içindeki her şey *Bilmiyorsanız yapmayın*). Bu etiketler yerleşiktir: çevrimdışı çalışırlar ve hiçbir şeyi işaretleyip işaretlemezler.

**✨ AI'dan Sor (isteğe bağlı, AI Off'tan başlar):** yalnızca **Ayarlar → AI/İnternet → Kim yanıtlıyor ✨** kısmında bir AI seçtiğinizde (**Claude** kendi anahtarınızla, **OpenRouter** kendi anahtarınızla, **Diğer hizmet**: girdiğiniz bir OpenAI uyumlu adres ve anahtar, veya **Bu bilgisayarda (Ollama)**, burada hiçbir şey bilgisayarınızdan çıkmaz), her öğede bir **✨ AI'dan Sor** düğmesi görünür. Bunu basmak, gönderilecek olanın **tam olarak** ne olduğunu ve hangi AI'a gideceğini gösteren bir açılır pencereyi ilk olarak gösterir ve evet demenize kadar hiçbir şey gitmez. Gönderilenler: öğenin türü, boyutu ve dosya sayısı, ve kısaltılmış bir klasör (kullanıcı klasörünüz `%USERPROFILE%` veya `~` olur; yalnızca iyi bilinen klasör adları korunur, diğer her şey `…` olur). Kullanıcı adınız, kendi klasör adlarınız ve dosya adlarınız asla gönderilmez. AI, bunun ne olduğunu (Claude ayrıca web'de arama yapabilir, en fazla 3 arama), hangi programın oluşturduğunu, ne kadar güvenli olduğunu, sonrasında ne olacağını ve önce ne yapılacağını yanıtlar, kullandığı sayfalar tarayıcınızda açılan bağlantılar olarak. Yanıt yalnızca tavsiyedir: onunla hiçbir şey işaretlenmez veya kaldırılmaz. Claude, OpenRouter veya başka bir ücretli hizmetle, her yanıt (ve her web araması) oradaki kendi hesabınızda biraz maliyetlidir; Bu bilgisayarda (Ollama) hiçbir şey maliyet etmez.

**Burada dikkatli olun.** Her türün kendi riski vardır, örneğin:
- **Çöp:** programlar bunları kendileri yeniden oluşturur, ancak bir temizlikten sonraki ilk başlatma daha yavaş olabilir (önbellekler, gölge önbellekleri) ve bazı programların şeyleri yeniden yüklemesi gerekebilir. Bir tarayıcının önbelleğini temizlemek genellikle oturumunuzun açık kalmasını sağlar (çerezler silinmez); bir sohbet uygulamasının önbelleğini temizlemek (Discord, Slack, Teams) kaydırdıkça resimleri ve dosyaları yeniden indirmesine neden olur (önce kapatın).
- **Artıklar:** bir klasör kullanılmıyormuş gibi görünebilir ama hâlâ bir şeye ait olabilir: taşınabilir bir program, bir oyunun kayıtları, kaldırma girdisi olmadan kurulan bir program. Önce **İçine bak** seçeneğini kullanın.
- **Büyük ve eski:** eski bir dosya hâlâ ihtiyacınız olan bir şey olabilir (disk imajı, bir daha indirilemeyecek bir kurulum dosyası, yedeklenmemiş bir video).
- **Yinelenenler:** bir program, kendi klasöründe bir dosyanın kendi kopyasına ihtiyaç duyabilir. Yinelenenleri kendi dosyalarınız arasında (resimler, videolar, indirmeler) kaldırın, program veya oyun klasörlerinin içinde değil.
- **Sembolik bağlantılarla değiştir:** işaretli kopyaların kendi verileri değiştirilir, Geri Dönüşüm Kutusuna gönderilmez. Daha sonra bir program bir adı değiştirirse her adı değiştirir. Sadece asla değişmeyen dosyalar için.
- **Kesin olarak kaldır** (kapalı) Geri Dönüşüm Kutusunu atlar: o andan sonra hiçbir şey geri getirilemez.

**Dosya listesi olmadan hiçbir şey kaldırılmaz ve bir listedeki hiçbir şey, siz işaretleyene kadar işaretlenmez.** Kaldırılan dosyalar
Geri Dönüşüm Kutusuna (Linux: Çöp) gider, **Ayarlar → Kesin olarak kaldır** (kapalı) seçeneğini açmadığınız sürece. Windows'un kendisi, Geri Dönüşüm Kutusuna koyamadığı bir dosyayı
kesin olarak siler (USB bellek veya ağ sürücüsünde, ya da Geri Dönüşüm Kutusunun tutabileceğinden büyükse); aGoldenStorage bunu belirlemez.

- **Çöp:** önbellekler ve programların kendilerinin yeniden oluşturduğu artıklar, her biri kendi boyutuyla: geçici dosyalar (sadece bir gündür dokunulmamış olanlar), Windows Güncelleme indirmeleri, Dağıtım Optimizasyonu, çökme dökümleri ve hata raporları, tam bellek dökümü, küçük resim önbelleği, grafik shader önbellekleri (NVIDIA, AMD, Intel, DirectX), Brave'in, Chrome'un ve Edge'in önbellekleri, Firefox'un ve Vivaldi'nin önbellekleri, Discord'un, Slack'in ve Teams'in önbellekleri, VS Code'un önbellekleri, geliştirici indirme önbellekleri (npm, pip, Yarn), Steam'in indirme artıkları ve shader önbellekleri, Steam'in ve Epic Games Launcher'ın web önbellekleri, NVIDIA sürücü kurulumu artıkları, Windows'un eski kurulum günlükleri (Linux: küçük resim önbelleği, ~/.cache, npm önbelleği, Steam'in artıkları ve shader önbellekleri). Bir yeri işaretlemek, o yerin içerdiği her dosyanın listesini açar, hepsi işaretlenmemiş olarak: kaldırmak istediklerinizi işaretleyin (**Tümünü işaretle** ve bir arama kutusu yardımcı olur). Windows'un geçici dosyaları, Windows Güncelleme indirmeleri, Dağıtım Optimizasyonu, tam bellek dökümü, NVIDIA sürücü kurulumu artıkları ve Windows'un eski kurulum günlükleri yönetici yetkileri gerektirir (yukarıya bakın); bunlar olmadan listelenirler ama temizlenemezler. Geri Dönüşüm Kutusu / Çöp'ün kendisi listede değildir: onu Windows'tan veya dosya yöneticinizden boşaltın.
- **Artıklar:** artık kurulu olmayan şeylerin arkasında bıraktığı klasörler: Steam oyun klasörleri, shader önbellekleri, Proton verileri (kaydedilmiş oyunlar içinde olabilir!), silinen oyunların yarım kalmış indirmeleri ve Workshop öğeleri; Windows'ta, kurulu hiçbir program, Microsoft Store uygulaması veya Başlat menüsü öğesiyle eşleşmeyen AppData, ProgramData ve Program Files içindeki klasörler. Son 30 gün içinde kullanılmış bir klasör, bunu açmadığınız sürece hariç tutulur: kendi tarihi ve içindeki en fazla üç seviyeye kadar en yeni dosya her ikisi de incelenir, çünkü bir veri klasörü yıllar önce gibi görünse de dosyaları her gün değişebilir (aynı durum, Steam'in kaydı olmayan bir Steam oyun klasörü için de geçerlidir). Asla listelenmez: içinde yakın tarihli dosyalar olan bir klasör, bir Microsoft Store uygulamasının klasörü, kullanımda olan bir oyun klasörü, çalışan bir programın veya hizmetin çalıştığı klasör ve Epic, GOG, Ubisoft, EA ve Xbox oyun kütüphaneleri. Arama arka planda, ilerlemesi gösterilerek çalışır (pencere kullanılabilir kalır) ve **Durdur** bunu sonlandırır. Birini kaldırmadan önce **İçine bakın**: sizin için hiçbir şey işaretlenmez. Windows'ta, kurulu programları bulmak, kayıt defterindeki kaldırma listesini ve Store uygulamalarının listesini okur (`reg query`, salt okunur).
- **Büyük ve eski:** son taramadan büyük dosyalar, boyutlarına ve ne zamandır değişmediklerine göre, ayrıca İndirilenler'deki eski kurulum dosyaları, disk görüntüleri ve arşivler. Hiçbir şey işaretlenmez.
- **Yinelenenler:** tam olarak aynı içeriğe sahip dosyalar (aynı boyut, ardından aynı ilk 64 KB, ardından aynı tüm dosya), seçtiğiniz bir klasörde. Sadece 1 MB veya daha büyük dosyalar karşılaştırılır (ekran bunu belirtir; **Ayarlar → Yinelenenler** bunu değiştirir, 100 KB'ye kadar). **En yeniyi tut** veya **En eskini tut**, bastığınızda her birinin tüm kopyalarından birini hariç tutar; asla tüm kopyaları kaldırmamanıza izin vermez. Sabit bağlantılar (birden fazla ad altında tek bir dosya) kopya olarak sayılmaz: her dosya bir kez listelenir ve başka adları olan bir dosya, kaldırılmasının hiçbir şey açmayacağını belirtir. **Sembolik bağlantılarla değiştir** (Windows ve Linux, **Seçilenleri kaldır** yanında), işaretlenen her kopyayı, grubundaki tutulan kopyanın başka bir adı yapar: her ad altında diskte tek bir dosya, her ad kendi yerinde. Önce sorar ve uyarır: **sadece okunan ve asla değiştirilmeyen dosyalar için** (kurulum dosyaları, resimler, videolar, müzik, arşivler): bir ad üzerinden yapılan değişiklik her ad altında görünür ve yeni bir dosya yazarak kaydeden bir program onları tekrar kopyalara böler; düzenlediğiniz belgeler, oyun kayıtları, ayarlar veya veritabanları için değil. Her biri önce yeniden kontrol edilir (hâlâ düz bir dosya, bayt bayt aynı); işaretlenen kopyanın kendi verileri değiştirilir (Geri Dönüşüm Kutusu / Çöp'e taşınmaz) ve tutulan kopyanın tarihlerini alır. Sadece tutulan kopyayla aynı sürücüde ve yapabilecek sürücülerde (NTFS, Linux sürücüleri). **✦ Sabit bağlantılar öner**, bunun için uygun olan kopyaları işaretler ve her gruba nedenini yazar. Önerilen: her kopyası sadece okunan bir dosya olan (videolar, resimler, müzik, arşivler, kurulum dosyaları, disk görüntüleri, PDF'ler ve e-kitaplar, yazı tipleri) ve aynı sürücüdeki gruplar. Dokunulmaz, neden gösterilerek: bir Windows veya program klasöründeki her şey, oyun ve program verileri (bir güncelleme onu yerinde değiştirebilir, bu da her kopyayı değiştirir), farklı sürücülerdeki kopyalar ve düzenlenebilecek her şey. Zaten en çok ada sahip olan kopyayı, ardından en eskisini tutar. Sadece işaretler: **Sembolik bağlantılarla değiştir**'e basıp evet demeden hiçbir şey değiştirilmez.
- **Gizle** (Artıklar, Büyük ve eski, Yinelenenler): bir satırdaki **Gizle**, onu bundan sonra listelerden hariç tutar ve **Tümünü gizle: Güvenli / Genellikle güvenli / Dikkatli / Bilmiyorsanız yapmayın**, o etikete sahip her dosyayı hariç tutar (göstermek için tekrar basın). **Gizlenen (n)**, tek tek gizlediklerinizi bir arama, **Tekrar göster** ve **Tümünü tekrar göster** ile listeler. Siz yapmadıkça hiçbir şey gizlenmez ve gizleme diskte hiçbir şeyi değiştirmez.

aGoldenStorage'da şunlar yer almaz: kayıt defteri temizliği, önceden yüklenmiş uygulamaların kaldırılması, Sistem Geri Yükleme noktaları, Windows.old, sayfa dosyası ve bekleme dosyası. Bunların hiçbirine dokunmaz.

## Böl

Tek bir büyük dosyayı veya tüm bir klasörü, birden fazla sürücüde tutulabilecek parçalara böler ve daha sonra yeniden bir araya getirir.
Sekme adım adım ilerler: **ne bölünecek**, **parça boyutu**, **parçaların nereye gideceği**, ardından bölme işlemi yapılır. Hiçbir şey hiçbir yere gönderilmez.

- **Bölüm boyutu**: 4 GB (FAT32 USB bellek veya hafıza kartının tutabileceğinin hemen altında), 25 GB, **Her sürücüyü doldur** (her işaretli sürücünün boş alanına izin verdiği kadar büyük bir bölüm), eşit sayıda bölüm veya kendi boyutunuz (1 MB'dan itibaren).
- **Parçaların gideceği yer**: sürücüleri işaretleyin veya klasörler ekleyin. **Boş alana göre** ilkiyle doldurur ve sonrakine geçer, **Eşit olarak** sırayla ilerler, **Elle** her birinin kaç parça alacağını yazmanıza izin verir. Her sürücünün çubuğundaki sarı bölüm, parçaların kaplayacağı alanı gösterir; 64 MB her zaman boş bırakılır. Sizin için hiçbir şey işaretlenmez.
- **Yazılanlar**: her sürücüde, o sürücünün parçalarını (`<name>.001`, `<name>.002`…) ve tüm seti tanımlayan küçük bir `agsplit.json` dosyası içeren `<name>.agsplit` adında bir klasör: adı, boyutu ve SHA-256 doğrulama kodu, ayrıca her parçanın dosya adı, boyutu ve SHA-256 doğrulama kodu. Sadece adlar: içinde klasör, sürücü veya kullanıcı adı yoktur, bu yüzden parçalar olduğu gibi başkalarına verilebilir. Parçalar düz dilimlerdir: sırasıyla uç uca konulduğunda dosya tekrar oluşur, bu yüzden bu uygulama olmadan birleştirilebilirler (Windows'ta `copy /b`, Linux'ta `cat`). Bir klasör, tek bir standart `.tar` akışı olarak kesilir (asla diske yazılmaz); içindeki bağlantılar hariç tutulur.
- **Bölünmüş dosyalarınız**: uygulama, parçaları nereye yazdığını hatırlar ve oraya kendiliğinden bakar; **Tüm sürücüleri tekrar ara** ayrıca her sürücüyü de arar (`….agsplit` adlı klasörler, en fazla iki klasör derinliğinde). Takılı olmayan bir sürücü, parçalar eksik olarak gösterilir ve her birinin bu bilgisayarda son görüldüğü yer belirtilir. Arama kutusu; ✕ birini listeden gizler (hiçbir şey silinmez).
- **Birleştir**: her parça önce okunur ve doğrulama koduyla karşılaştırılır; eksik veya hasarlı bir parça, herhangi bir şey yazılmadan önce yeriyle birlikte adlandırılır. Sonuç, orijinalin doğrulama koduyla karşılaştırılır ve zaten orada olan bir şeyin üzerine asla yazılmaz. **Parçaları kontrol et** birleştirmeden okumayı yapar. **Birleştir…** işaret ettiğiniz herhangi bir parçayı veya `agsplit.json` dosyasını alır.
- **Seçenekler** (açana kadar hepsi kapalı; ayrıca Ayarlar → Böl'de de): **Yazdıktan sonra bölümleri tekrar oku**, **İşlem bittikten sonra orijinali Geri Dönüşüm Kutusuna taşı** (Linux: Çöp; yalnızca her parça geri okunup eşleştiyse, aksi takdirde orijinale asla dokunulmaz), **İşlem bittikten sonra bölümlerin klasörünü aç**.
- Bir bölme işlemini durdurmak, şu ana kadar yazılmış parçaları kaldırır. **Parçaları sil…** önce sorar.
- Henüz yok: bir şifre, önce küçültme, bir onarım parçası ve parçaları sürücüler arasında uygulamadan taşıma.

## Yalnızca yönetici olarak çalışan özellikler

Her şey yönetici hakları olmadan çalışır. Yönetici olarak (aGoldenStorage'ı kapatın, üzerine sağ tıklayıp **Yönetici olarak çalıştır** seçeneğini seçin veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) kartındaki **Yönetici olarak çalıştır** anahtarını açın), aGoldenStorage ayrıca şunları yapabilir:

- **Hızlı sürücü okuma** (Ayarlar → Sürücüleri okuma → Hızlı): Bir NTFS sürücüsünün tüm dosya tablosu doğrudan okunur (tüm sürücü saniyeler içinde).
- Windows'un geçici dosyalarını, Windows Update indirmelerini, Dağıtım Optimizasyonu önbelleğini, tam bellek dökümünü (`MEMORY.DMP`), NVIDIA sürücü kurulum artıklarını ve Windows'un eski kurulum günlüklerini **Temizle**.
- Yalnızca yöneticilerin açabildiği klasörleri **okur**, böylece Alan bunları da sayar.

## Ayarlar

Her anahtar kapalı olarak başlar: Alan taramaları ayrıca arama listesini de oluşturur, Arama listelerini güncel tut, Kesin olarak kaldır, Son 30 günde kullanılan artıkları göster, Sistem tepsisine küçült ve kapat, Windows ile başlat (Linux: Oturum açtığımda başlat), Kapanmadan önce sor, Uygulama açıldığında güncellemeleri kontrol et ve Güncellemeleri kontrol et düğmesine bastığımda hemen yükle. Tema, siz bir seçim yapana kadar sisteminizin açık veya koyu ayarını takip eder. **Sürücüleri okuma** **Normal**dir (Hızlı yalnızca yönetici olarak çalışır). **Ayarlar → AI/İnternet:** **İnternet** kapalı olarak başlar (kapalıyken, kendi anahtarlarına sahip güncelleme kontrolleri dışında uygulamada hiçbir şey çevrimiçi olmaz) ve **Kim cevap verir ✨** **Kapalı** olarak başlar (herhangi bir yerde ✨ düğmesi yok, hiçbir zaman bir yapay zekaya hiçbir şey gönderilmez). **Yedekleme** kapalıdır. Günlükler yalnızca bu bilgisayarda tutulur.

- **Geniş bir pencerede** her grup, üstte tek bir arama (yakın eşleşmeleri de bulur) ile 2 veya 3 sütun halinde kart olarak, altta ise Güncellemeler ve Tehlike bölgesi yer alır. **Uygulamanın yeri**, .exe'yi (AppImage) **Göster** ve **Taşı…** ile gösterir (Windows ile başlat ve kısayollar onu takip eder).
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar yanındaki kayıt simgesi. Uygulamanın ayarlarının bir kopyası (anahtarlarınız yalnızca şifreyle kilitli bir kopyada) seçtiğiniz yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de işe yarar), **bir USB anahtar** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (yalnızca İnternet açıkken), her değişiklikte, günde bir kez veya yalnızca siz bastığınızda. **Şifreyle kilitle** kopyayı şifreler (AES-256-GCM, anahtar şifrenizden scrypt ile); **Karşılaştır** bir kopyanın neyi değiştireceğini gösterir ve **Geri getir** onu geri yükler. Kopyalar `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) ve seçtiğiniz yerlerde tutulur.
- **Günlükler:** Uygulama, kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar (`Settings\logs\errors.txt`, en fazla 512 KB, bir eski dosya tutulur; Sıfırla onu boşaltır). Hiçbir şey gönderilmez. **Günlüklerimi dışa aktar**, önce kişisel ayrıntılar çıkarılarak (kullanıcı adınız, bu bilgisayarın adı, ana dizininiz, e-posta ve internet adresleri, anahtarlar) bir kopya kaydeder ve kaydetmeden önce onu gösterir.
- **Kurulumu başlat:** Boyunca atlayabileceğiniz adımlar yolu, her adımın ayarları ne değiştirdiğinizi ve **Geri al**, Geri ve İleri her zaman görünür olacak şekilde büyük kartlar olarak.
- **Dokunmatik ekranlar:** Sekmeler arasında geçiş yapmak için sola veya sağa kaydırın.

## Verilerini nerede tutar

- **Windows:** uygulamanın sakladığı her şey, kendi Windows hesabınızın tek bir klasöründe bulunur: `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (ayarları, kaydedilen taramalar, Bul'un arama listeleri, ekleme durumunda şifrelenmiş yapay zeka anahtarlarınız ve kendi hatalarını içeren `logs`), `Files` (başka bir klasör seçmediğiniz sürece kaydetmeyi seçtiğiniz dosyalar) ve uygulama bir yardımcı programa ihtiyaç duyuyorsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Bunu yalnızca kendi hesabınız açabilir, bu nedenle paylaşılan bir PC'deki her hesabın kendine ait bir klasörü vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenStorage` içinde.
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey konumuna bağlı değildir. Kendiliğinden asla taşınmaz.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`) buraya taşınır; eski klasör yalnızca kopya kontrol edildikten sonra kaldırılır. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosyalar klasörü kullanılmaya devam eder (hiçbir şey kendiliğinden taşınmaz).
- **Anahtarlar ve şifreler (yapay zeka anahtarlarınız ve WebDAV ile Yedekleme şifreleri) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi koruması (DPAPI) ile, Linux'ta sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde yeniden girmeniz gerekir).
  Daha önceki bir sürümün düz metin olarak sakladığı bir anahtar, ilk okunduğunda şifrelenir.
- **Yapay zeka Kapalı olarak başlar ve İnternet kapalıdır.** Ayarlar → AI/Internet'te bir yapay zeka seçene kadar, uygulamanın hiçbir yerinde ✨ düğmesi görünmez ve hiçbir şey bir yapay zekaya gönderilmez.
- **İndirme:** `aGoldenStorage.exe` (Windows) veya `aGoldenStorage.AppImage` (Linux, çalışmasına izin vermek için `chmod +x` kullanın) [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases) adresinden veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) adresinden yükleyin. Kurulacak hiçbir şey yok.

## Bu bilgisayara ne yazar

Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyasını yaklaşık saniyede iki kez arar: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulamayı kapatmadan önce bırakılır ya da uygulamanın ikinci bir kopyasını seçtiğinizde **Force close** seçeneğini işaretlediğinizde (açık kopya o zaman normal yoldan kapanır) bırakılır; ve `raise.txt`, aGoldenHub tarafından, uygulama zaten açıkken orada uygulamanın üzerine tıkladığınızda bırakılır (ön plana gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; ayrıca başlangıçta kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez.

- Ayarları (Clean up'ta gizlemeyi seçtiğiniz dosya ve klasörlerin listesiyle: tam yolları, yalnızca burada saklanır ve hiçbir yere gönderilmez, **Ask AI** ile bile değil), kaydedilmiş taramalar, Find'in arama listeleri (`find\`), eklerseniz yapay zeka anahtarlarınız (şifrelenmiş) ve hata günlüğü (`logs\`), `Settings` klasöründe
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Kaydetmeyi seçtiğiniz dosyalar
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) konumuna gider, başka bir klasör seçmediğiniz sürece.
- **Sizin dosyalarınız, yalnızca istediğinizde:** temizleme (varsayılan olarak Geri Dönüşüm Kutusu) ve **Sembolik bağlantılarla değiştir** (işaretli kopyaların kendi verileri değiştirilir).
- **Böl, yalnızca istediğinizde:** parçalar ve `agsplit.json` dosyaları, işaretlediğiniz her sürücü veya klasördeki `<name>.agsplit` klasöründe; birleştirilen dosya, seçtiğiniz yerde. Uygulamanın bunlar hakkında hatırladığı şeyler, yalnızca bu bilgisayardaki `Settings` klasöründedir ve hiçbir yere gönderilmez (`split.json`): parçaların yazıldığı veya bulunduğu klasörler, listeye eklediğiniz klasörler, gizlediğiniz bölünmüş dosyalar ve her parçanın son görüldüğü klasör (böylece takılı olmayan bir sürücüdeki parça, yeriyle adlandırılabilir). **Parçaları sil…** o setin notlarını da siler.
- Windows ile başlat (yalnızca açarsanız): Windows hesabınızın "oturum açılışta çalıştır" listesinde bir giriş.

## Nereye bağlanır

- **GitHub**, yalnızca **Güncellemeleri kontrol et** düğmesine bastığınızda (veya otomatik kontrolü açtığınızda): `github.com`, bu sayfanın
  "en yeni sürüm" adresinin işaret ettiği yere (en yeni sürüm) ve güncellemeyi seçtiğinizde dosyanın düz indirme bağlantısına.
  GitHub, herhangi birini saatlik sınırına dahil etmez.
- **Seçtiğiniz yapay zeka** (Ayarlar → AI/İnternet, başlangıçta Kapalı), yalnızca **✨ Yapay zekaya sor** düğmesine bastığınızda ve açılan pencerede onay verdiğinizde: içinde gösterilen metin, anahtarınızla birlikte. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Diğer hizmet:** yazdığınız adres; **Bu bilgisayarda (Ollama):** `127.0.0.1:11434`, asla bilgisayarınızdan ayrılmaz. Başka hiçbir şey ve asla kendi kendine.
- Cevabın altındaki bir kaynak bağlantısı, yalnızca üzerine tıkladığınızda tarayıcınızda açılır.
- **WebDAV / Nextcloud**, yalnızca WebDAV yeriyle Yedeklemeyi açtıysanız ve İnternet açıksa: yedek kopyası, yazdığınız adrese.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer halka açık aGolden uygulamalarından birini,
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla birlikte gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (ilk başta kapalı) bunlar arasında gezinen bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklamadan hiçbir şey yüklenmez veya gönderilmez.

## Başlattığı programlar

Betik yok; Windows PowerShell yalnızca **Force close** için ve ancak **Evet** dedikten sonra (bkz. Açılır pencereler ve komut pencereleri). Windows'ta: her tarama için `agsread.exe` (uygulamanın kendi okuyucusu; uygulamadan `C:\Users\<you>\aGolden\aGoldenStorage\bin` klasörüne kopyalanır, her başlatmadan önce SHA-256 değeriyle denetlenir ve Windows ile gelen C# derleyicisiyle
`desktop/helper/AgsRead.cs` dosyasından derlenir: penceresiz, yalnızca dosya boyutlarını okur;
**Hızlı** ve yönetici haklarıyla dosya tablosunu okumak için sürücüyü salt okunur açar) ve Böl sekmesi sürücüleri listelediğinde (`agsread.exe drives`: her sürücünün harfi, adı, boyutu, boş alanı ve dosya sistemi; sürücülerdeki hiçbir şey açılmaz), bir kez `net.exe session` (uygulama yönetici olarak mı çalışıyor?), `reg.exe query`
(salt okunur, Artıklar için), ikisi de penceresiz; ve yalnızca güncellemeyi seçtiğinizde görünür bir komut penceresi
("Updating aGoldenStorage", önce uygulama içi bir açılır pencereyle duyurulur): uygulamanın kapanmasını bekler, yeni .exe dosyasını eskisinin yerine koyar ve başlatır. Linux'ta: `df` (sürücüler) ve `flatpak list` (Artıklar için).

## Kaldırılıyor

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: kaydedilen taramalarınızı, Bul'un arama listelerini ve ayarlarını, yapay zeka anahtarlarınızı ve hata günlüğünü silerler. Aşağıdaki kutuyu işaretlememeniz durumunda **kaydettiğiniz dosyalar kalır**; yedeklemelerin kopyaları da (`Backups` ve seçtiğiniz yerler) kalır: bunları istemiyorsanız kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama
bir kez daha sorar ve tam olarak neyin gideceğini ve neyin kalacağını gösterir; Evet demeniz durumunda hiçbir şey gerçekleşmez.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlatma özelliğini (Linux: oturum açarken) kaldırır, ardından
  .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse silinir; aksi halde kendiniz silin).
  **Kaydettiğiniz dosyalar kalır**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretlememeniz durumunda (başlangıçta işaretli değildir). Kendiniz seçtiğiniz bir klasör her zaman kalır. Uygulama klasörü yalnızca içinde hiçbir şey kalmamışsa gider.

**Elle:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenStorage.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenStorage`
( `Files` klasörü kaydettiğiniz şeyleri içerir: istiyorsanız saklayın). *Windows ile başlat* özelliğini açtıysanız, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenStorage.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenStorage`. *Oturum açtığımda başlat* özelliğini açtıysanız,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtarlığınızda saklanan bir anahtar, masaüstünüzün anahtarlık uygulamasıyla
kaldırana kadar orada kalır.

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, kendi görünümüne sahip olan uygulamanın kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda gösterilir ve uygulama içi bir açılır pencere, ne yaptığını belirterek bunu önceden bildirir: bir güncelleme yüklenirken (**Update to v…**, **Force update** veya **Install right away when I press Check for updates**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı yeniden açar ve kendini kapatır) ve Tehlike bölgesindeki **Reset the app** / **Uninstall** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Force close** (zaten açık bir kopya varken ikinci bir kopya açtığınızda önerilir): Açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Yes** seçildikten sonra uygulama, Windows PowerShell'i bir kez, pencere olmadan başlatır; Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **No** seçeneği her şeyi olduğu gibi bırakır.

**Quit …?** sorusu (**Ask before quitting** açıyken gösterilir) bir **Don't ask again** kutusuna sahiptir: Bu kutuyu işaretleyip **Quit** tuşuna bastığınızda **Ask before quitting** kapatılır ve Ayarlar bunu yeniden açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz doğrulayın

- **Kod:** Uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/`).
- **GitHub tarafından derlendi:** Her sürüm, bu koddan GitHub Actions tarafından ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub'ın kendi makinelerinde (Windows ve Linux) oluşturulur; hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, hangi derlemenin hangi dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına (yaklaşık 70 antivirüs motoru) bağlantı verir.
- **Log sunucusu yok:** uygulamanın log veya rapor göndermek için bir adresi yoktur.

## Kendiniz oluşturun

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Neler değişti

[CHANGELOG.md](CHANGELOG.md)'ye bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Lisans

MIT, bkz. [LICENSE](LICENSE). Bir hobi projesidir, olduğu gibi sağlanmakta olup garanti verilmemektedir.
