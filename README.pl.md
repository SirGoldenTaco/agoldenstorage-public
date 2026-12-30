<!-- source-sha256: 71e22a0f5650334f99efc9d7a32890c92309572da4ddb90dad40e0cedb1a1081 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

Co zajmuje miejsce na dyskach, jak to posprzątać i jak podzielić duży plik na kilka dysków. Dla Windows i Linux. Wszystko zostaje na Twoim komputerze: nic nie jest nigdzie wysyłane.

> [!WARNING]
> **Używane w niewłaściwy sposób, może usunąć pliki, których potrzebujesz, lub uszkodzić program.** Sprzątanie domyślnie wysyła pliki do Kosza (Linux: do Kosza), ale **Usuń na stałe** i **Zastąp dowiązaniami twardymi** pomijają go, Windows usuwa na stałe to, czego Kosz nie może przyjąć (pliki na pendrive'ie lub dysku sieciowym, albo zbyt duże dla niego), a jako administrator może posprzątać własne foldery Windows. aGoldenStorage nigdy nie zaznacza niczego za Ciebie. Przeczytaj, czym jest każdy element i jak bezpieczne jest jego usunięcie, zanim posprzątasz, odznacz wszystko, co budzi wątpliwości, i zachowaj kopię zapasową plików, których nie możesz stracić.

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wszystkie oprócz angielskiego zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie
sprawdzone: kilka linii może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz problem).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go obsługuje, w przeciwnym razie w języku angielskim. **Ustawienia → Język** umożliwia zmianę w dowolnym momencie: to menu, które można zwijać, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Oczyść → Duże i stare (wymyślony folder, nic nie zaznaczono)"></a><br><b>Oczyść → Duże i stare (wymyślony folder, nic nie zaznaczono)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Ustawienia (wszystko wyłączone)"></a><br><b>Ustawienia (wszystko wyłączone)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Miejsce (Szczegółowe, wymyślony folder)"></a><br><b>Miejsce (Szczegółowe, wymyślony folder)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Podział → co podzielić (nic jeszcze nie wybrano)"></a><br><b>Podział → co podzielić (nic jeszcze nie wybrano)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji utworzony na podstawie tego kodu, wykonane w trybie podglądu. Ścieżki i pliki pokazane na zrzutach są fikcyjne (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Przy pierwszym uruchomieniu (oraz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez wszystkie ustawienia, po jednym ekranie na raz. Nic się nie zmieni, jeśli niczego nie zmienisz; **Skip the start setup** pozostawia wszystko bez zmian, a Ustawienia → Start setup → **Run the start setup again** pokaże go ponownie. **Ask before quitting** (Ustawienia, wyłączony) sprawia, że X i Quit najpierw pytają o potwierdzenie.

## Miejsce

Wybierz dysk (lub **Skanuj folder…**, lub **Skanuj wszystkie dyski**) i naciśnij **Skanuj**. W szerokim oknie ekran ma trzy części: po lewej dyski jako karty z paskiem (kliknięcie pokazuje jego zapisane skanowanie lub wykonuje skanowanie), dyski w skrócie, ich największe foldery i przechowywane skanowania; w środku rząd narzędzi nad drzewem folderów; po prawej mapa, z największymi plikami i rodzajami plików pod nią. **Ukryj mapę** zwija mapę w pasek z **Pokaż mapę**, a największe pliki i rodzaje plików mogą być ukryte osobno (przyciski **Pokaż** w dolnym wierszu oraz Ustawienia → Widok miejsca). Dwa widoki (przełącznik **Podstawowe / Szczegółowe**, również w Ustawieniach):

- **Podstawowe:** mapa folderu, w którym się znajdujesz (każde pole ma rozmiar odpowiadający zajmowanemu miejscu) oraz lista jego zawartości, posortowana od największych. Ścieżka folderu nad mapą to rząd przycisków (aktualny folder w kolorze złotym): każdy z nich cofa się o jeden poziom.
- **Szczegółowe** (układ jak w WizTree): drzewo folderów z % względem folderu nadrzędnego, rozmiarem, rozmiarem przydzielonym, elementami, plikami, folderami i ostatnią zmianą; widok plików z 20 000 największych plików (z polem filtrowania); każde rozszerzenie z jego udziałem; oraz mapa wszystkiego, z plikami kolorowanymi według rozszerzenia. Kliknij prawym przyciskiem myszy na dowolny element: Otwórz, Pokaż w folderze, Skopiuj ścieżkę, Skanuj tylko ten folder, Usuń….
- **Każdy dysk i folder, który zeskanujesz, jest przechowywany** (jego ostatni skan, skompresowany, we własnym folderze ustawień aGoldenStorage na tym komputerze), dzięki czemu ponownie się wyświetla bez skanowania: **Zeskanowano:** na górze je wymienia, jedno kliknięcie pokazuje jeden. Są one zapominane tylko w Ustawienia → **Zapisane skany** (nic na stronie Miejsce ich nie usuwa): **Zapomnij** obok jednego (naciśnij dwukrotnie) lub **Zapomnij je** dla wszystkich. **Te zapisane skany zawierają pełne ścieżki i nazwy Twoich plików i folderów. Nigdy nie opuszczają tego komputera** i nic innego ich nie odczytuje.
- Windows: dyski są wymieniane według liter (C:, D:…) bez ich nazw. Kilka folderów należących do samego Windowsa jest pomijanych przy skanowaniu dysku (Kosz, Informacje o wolumenie systemowym, pozostałości po aktualizacjach); foldery, których nie można odczytać, są liczone na końcu. Aby odczytać również te foldery, zamknij aGoldenStorage, kliknij go prawym przyciskiem myszy i wybierz **Uruchom jako administrator** (Windows najpierw o to zapyta). Aplikacja sama nigdy nie prosi o uprawnienia administratora.
- **Miejsce na dysku:** Przydzielone i **Różnica** pokazują rzeczywiste miejsce każdego pliku na dysku: pliki skompresowane (wyświetlane na niebiesko) zajmują mniej niż ich rozmiar, pliki rozrzedzone tylko swoje wypełnione części, najmniejsze pliki w ogóle (są przechowywane w tabeli plików dysku), a każdy inny plik resztę swojego ostatniego klastra. Po skanowaniu dolny wiersz informuje, ile oszczędza kompresja i ile jest zajęte ponad rozmiary plików. Na Windowsie pochodzi to z własnego odczytywacza aplikacji (`agsread.exe`, patrz **Programy, które uruchamia**). **Ustawienia → Wczytywanie dysków:** **Normalny** (dowolny użytkownik, domyślny) lub **Szybko** (odczytuje bezpośrednio całą tabelę plików dysku NTFS, jak WizTree; tylko gdy aplikacja działa jako administrator, w przeciwnym razie w zwykły sposób).
- **Rozmiary** są zaokrąglane w dół tak, jak pokazuje to Właściwości w Windowsie (352 878 bajtów: 344 KB); najedź kursorem, aby zobaczyć dokładną liczbę bajtów. **Kolumny:** przeciągnij prawą krawędź nagłówka kolumny, aby ją poszerzyć lub zawęzić (zapisywane na tym komputerze; dwuklik na krawędzi przywraca standardową szerokość); szerokie kolumny przewijają się w poziomie wraz z nagłówkami.

## Szukaj

- **Każda nazwa pliku i folderu na dyskach, które wybierzesz,** przeszukiwana jest podczas pisania (jak w Everything). Naciśnij **Utwórz listę** dla dysku: aplikacja odczytuje jego nazwy raz (lub skanowanie Miejsca to robi, jeśli włączysz *Skanowanie miejsca również tworzy listę wyszukiwania*, domyślnie wyłączona). Listy są przechowywane w skompresowanej formie we własnym folderze ustawień aplikacji; **Utrzymuj listy wyszukiwania w aktualności** (wyłączone) odświeża je automatycznie. **Te listy zawierają pełne ścieżki i nazwy Twoich plików:** nigdy nie opuszczają tego komputera. **Resetuj aplikację** (Strefa niebezpieczna) usuwa je wraz z folderem ustawień.
- **Słowa kluczowe:** dokładne słowa, `-słowo`, aby wykluczyć, `a|b`, `*` i `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` i więcej. Filtry typów i sortowalne kolumny.
- **Klawisze:** Ctrl+F przenosi do pola; Enter otwiera plik, Ctrl+Enter pokazuje go w jego folderze, Ctrl+C kopiuje jego ścieżkę.
- **Podczas tworzenia listy,** wiersz pokazuje dysk, ile nazw dotychczas, czas i **Zatrzymaj**; następnie informuje o przebiegu (ukończono, zatrzymano lub dlaczego nie powiodło się). ✕ ukrywa go.

## Oczyść

**Jak bezpieczny jest każdy element:** każde miejsce ze śmieciami oraz każdy plik w sekcjach **Duże i stare** i **Duplikaty** wyświetla jedno z czterech słów, wszędzie takie samo: **Bezpieczny**, **Zwykle bezpieczny**, **Ostrożnie** lub **Nie, chyba że wiesz co robisz**, oraz linię **Po usunięciu:** (co się stanie po jego usunięciu). Miejsca ze śmieciami są oznaczone według tego, czym są; pliki według ich rodzaju i lokalizacji (instalator w Pobrane to *Zwykle bezpieczny*; obrazy, filmy, dokumenty, archiwa i obrazy dysków to *Ostrożnie*; pliki programów, dane gry, pliki `.dll` / `.sys` oraz wszystko w Windows, Program Files lub ProgramData to *Nie, chyba że wiesz co robisz*). Te etykiety są wbudowane: działają offline i nigdy nie zaznaczają ani odznaczają niczego.

**✨ Zapytaj AI (opcjonalnie, AI domyślnie wyłączone):** tylko gdy wybierzesz AI w **Ustawienia → AI/Internet → Kto odpowiada ✨** (**Claude** z własnym kluczem, **OpenRouter** z własnym kluczem, **Inna usługa**: adres i klucz zgodne z OpenAI, które wpiszesz, lub **Na tym PC (Ollama)**, gdzie nic nie opuszcza Twojego komputera), na każdym elemencie pojawi się przycisk **✨ Zapytaj AI**. Po jego naciśnięciu najpierw wyświetli się okno z **dokładnym** podglądem tego, co zostanie wysłane i do którego AI, a nic nie zostanie wysłane, dopóki nie potwierdzisz. Co jest wysyłane: rodzaj elementu, jego rozmiar i liczba plików, oraz skrócony folder (Twój folder użytkownika staje się `%USERPROFILE%` lub `~`; zachowywane są tylko powszechnie znane nazwy folderów, wszystko inne staje się `…`). Twoja nazwa użytkownika, nazwy Twoich folderów i nazwy plików nigdy nie są wysyłane. AI odpowiada, czym jest (Claude może też przeszukiwać internet, do 3 wyszukiwań), który program go tworzy, jak bezpieczny jest, co się stanie po usunięciu i co zrobić najpierw, z linkami do stron, których użył, otwieranymi w Twojej przeglądarce. Odpowiedź ma charakter wyłącznie doradczy: nic nie jest przez nią zaznaczane ani usuwane. W przypadku Claude, OpenRouter lub innej płatnej usługi każda odpowiedź (i każde wyszukiwanie w internecie) kosztuje niewielką kwotę na Twoim koncie tam; Na tym PC (Ollama) jest bezpłatne.

**Bądź tu ostrożny.** Każdy rodzaj ma swoje własne ryzyko, na przykład:
- **Śmieci:** programy odtwarzają je samodzielnie, ale pierwsze uruchomienie po czyszczeniu może być wolniejsze (pamięci podręczne, pamięci podręczne shaderów), a niektóre programy mogą potrzebować ponownego załadowania elementów. Czyszczenie pamięci podręcznej przeglądarki zazwyczaj pozwala pozostać zalogowanym (ciasteczka nie są usuwane); czyszczenie pamięci podręcznej aplikacji do czatu (Discord, Slack, Teams) powoduje ponowne pobieranie obrazów i plików podczas przewijania (najpierw ją zamknij).
- **Pozostałości:** folder może wyglądać na nieużywany, a nadal należeć do czegoś: programu przenośnego, zapisów gry, programu zainstalowanego bez wpisu odinstalowania. Najpierw użyj **Look inside**.
- **Duże i stare:** stary plik może nadal być tym, którego potrzebujesz (obraz dysku, instalator, którego nie można ponownie pobrać, wideo, którego nigdy nie skopiowano do archiwum).
- **Duplikaty:** program może potrzebować własnej kopii pliku we własnym folderze. Usuń duplikaty wśród własnych plików (obrazy, wideo, pobrania), nie w folderach programów lub gier.
- **Zastąp dowiązaniami twardymi:** własne dane zaznaczonych kopii są zastępowane, a nie wysyłane do Kosza. Program, który później zmieni jedną nazwę, zmieni każdą nazwę. Tylko dla plików, które się nigdy nie zmieniają.
- **Usuń na stałe** (wyłączone) pomija Kosz: po tym nic nie można odzyskać.

**Nic nie jest usuwane bez jego listy plików, a nic na liście nie jest zaznaczane, dopóki go nie zaznaczysz.** Usunięte pliki trafiają
do Kosza (Linux: Kosz), chyba że włączysz **Ustawienia → Usuń na stałe** (wyłączone). Sam Windows usuwa
na stałe plik, którego nie może umieścić w Koszu (na pendrive lub dysku sieciowym, lub większy niż Kosz może
pomieścić); aGoldenStorage nie podejmuje tej decyzji.

- **Śmieci:** cache i pozostałości, które programy odtwarzają samodzielnie, każdy z własnym rozmiarem: pliki tymczasowe (tylko te
  nietknięte przez dzień), pobrania Windows Update, Optymalizacja dostarczania, zrzuty awarii i raporty o błędach, pełny zrzut pamięci
  (full memory dump), cache miniaturek, cache shaderów graficznych (NVIDIA, AMD, Intel, DirectX), cache przeglądarki Brave, Chrome i Edge,
  cache przeglądarki Firefox i Vivaldi, cache aplikacji Discord, Slack i Teams, cache VS Code, cache pobierania dla deweloperów (npm,
  pip, Yarn), pozostałości pobierania i cache shaderów Steam, cache sieciowe Steam i Epic Games Launcher, pozostałości instalatora sterowników
  NVIDIA, stare logi instalacyjne Windows (Linux: cache miniaturek, ~/.cache, cache npm, pozostałości i cache shaderów Steam). Zaznaczenie miejsca
  otwiera listę każdego pliku w nim zawartego, wszystkie niezaznaczone: zaznacz te, które chcesz usunąć (**Zaznacz wszystkie** i pole wyszukiwania pomagają).
  Pliki tymczasowe Windows, pobrania Windows Update, Optymalizacja dostarczania, pełny zrzut pamięci (full memory dump), pozostałości instalatora sterowników
  NVIDIA i stare logi instalacyjne Windows wymagają uprawnień administratora
  (patrz wyżej); bez nich są wymienione, ale nie można ich wyczyścić. Sam Kosz / Śmieci nie znajduje się na liście:
  opróżnij go z poziomu Windows lub menedżera plików.
- **Pozostałości:** foldery pozostawione przez rzeczy, które nie są już zainstalowane: foldery gier Steam, cache shaderów, dane Proton
  (zapisy mogą się w nich znajdować!), niedokończone pobrania i elementy Warsztatu (Workshop) dla gier, które zniknęły; na Windows, foldery w
  AppData, ProgramData i Program Files, które nie odpowiadają żadnemu zainstalowanemu programowi, aplikacji ze Sklepu Microsoft ani wpisowi w menu Start. Folder
  używany w ciągu ostatnich 30 dni jest pomijany, chyba że to włączysz: sprawdzane są zarówno jego własna data, jak i najnowszy plik do trzech
  poziomów w głąb, ponieważ folder z danymi może wyglądać na wieloletni, podczas gdy jego pliki zmieniają się codziennie (to
  samo dotyczy folderu gry Steam, o którym Steam nie ma zapisu). Nigdy nie wymieniane: folder z niedawnymi plikami wewnątrz, folder aplikacji ze Sklepu Microsoft,
  folder gry w użyciu, folder, z którego działa uruchomiony program lub usługa, oraz biblioteki gier Epic, GOG, Ubisoft, EA i Xbox.
  Wyszukiwanie działa w tle z wyświetlaniem postępu (okno pozostaje użyteczne), a **Zatrzymaj** je kończy. **Zajrzyj wewnątrz** przed usunięciem: nic nie jest zaznaczone za Ciebie.
  Na Windows, wyszukiwanie zainstalowanych programów odczytuje listę odinstalowań i listę aplikacji ze Sklepu w rejestrze (`reg query`, tylko do odczytu).
- **Duże i stare:** duże pliki z ostatniego skanowania, według rozmiaru i czasu od ostatniej modyfikacji, plus stare instalatory,
  obrazy dysków i archiwa w folderze Pobrane. Nic nie jest zaznaczone.
- **Duplikaty:** pliki o dokładnie tej samej zawartości (ten sam rozmiar, potem te same pierwsze 64 KB, potem ten sam cały plik),
  w folderze, który wybierzesz. Porównywane są tylko pliki o rozmiarze 1 MB lub większym (ekran to informuje; **Ustawienia → Duplikaty**
  to zmienia, w dół do 100 KB). **Zachowaj najnowszy** lub **Zachowaj najstarszy** zaznacza wszystkie, ale jeden z każdej grupy, gdy to naciśniesz; nigdy
  nie pozwala usunąć każdej kopii. Dowiązania twarde (jeden plik pod więcej niż jedną nazwą) nie są liczone jako kopie: każdy plik
  jest wymieniony raz, a ten, który ma inne nazwy, informuje, że jego usunięcie niczego nie zwolni.
  **Zastąp dowiązaniami twardymi** (Windows i Linux, obok **Usuń wybrane**) sprawia, że każda zaznaczona kopia staje się inną nazwą
  kopii zachowanej w jej grupie: jeden plik na dysku pod każdą nazwą, każda nazwa na swoim miejscu. Najpierw pyta i
  ostrzega: **tylko dla plików, które są tylko odczytywane i nigdy nie zmieniane** (instalatory, obrazy, wideo, muzyka, archiwa): zmiana
  dokonana przez jedną nazwę pojawi się pod każdą nazwą, a program, który zapisuje, tworząc nowy plik, ponownie rozdzieli je na kopie;
  nie dla dokumentów, które edytujesz, zapisów gier, ustawień ani baz danych. Każdy jest ponownie sprawdzany najpierw (czy nadal to zwykły plik,
  bajt po bajcie taki sam); własne dane zaznaczonej kopii są zastępowane (nie przenoszone do Kosza / Śmieci) i przyjmuje
  daty zachowanej kopii. Tylko na tym samym dysku co zachowana kopia i na dyskach, które to obsługują (NTFS, dyski Linux).
  **✦ Poleć dowiązania twarde** zaznacza kopie, które nadają się do tego, i pisze dlaczego przy każdej grupie. Polecane: grupy,
  w których każda kopia to plik tylko do odczytu (wideo, obrazy, muzyka, archiwa, instalatory, obrazy dysków, PDF-y i
  e-booki, czcionki) i na tym samym dysku. Pozostawione bez zmian, z wyświetlonym powodem: cokolwiek w folderze Windows lub programu, dane
  gier i programów (aktualizacja może je zmienić w miejscu, co zmieniłoby każdą kopię), kopie na różnych dyskach oraz
  cokolwiek, co może być edytowane. Zachowuje kopię, która już ma najwięcej nazw, a następnie najstarszą. Tylko zaznacza:
  nic nie jest zastępowane, dopóki nie naciśniesz **Zastąp dowiązaniami twardymi** i nie potwierdzisz.
- **Ukryj** (Pozostałości, Duże i stare, Duplikaty): **Ukryj** w wierszu wyklucza go z list od teraz, a **Ukryj
  wszystkie: Bezpieczne / Zwykle bezpieczne / Ostrożnie / Nie, chyba że wiesz** wyklucza każdy plik z tą etykietą (naciśnij ponownie,
  aby je pokazać). **Ukryte (n)** wymienia to, co ukryłeś pojedynczo, z wyszukiwarką, **Pokaż ponownie** i **Pokaż wszystkie ponownie**. Nic
  nie jest ukryte, dopóki tego nie zrobisz, a ukrywanie niczego nie zmienia na dysku.

Nie w aGoldenStorage: czyszczenie rejestru, usuwanie preinstalowanych aplikacji, punkty przywracania systemu, Windows.old, plik stronicowania
i plik hibernacji. Nie dotyka żadnego z tych elementów.

## Podział

Dzieli jeden duży plik lub cały folder na części, które mogą znajdować się na kilku dyskach, a następnie składa je z powrotem.
Zakładka prowadzi krok po kroku: **co podzielić**, **rozmiar części**, **gdzie umieścić części**, a następnie dzieli. Nic nie jest wysyłane nigdzie.

- **Rozmiar części**: 4 GB (nieco mniej niż mieści klucz USB lub karta pamięci w formacie FAT32), 25 GB, **Wypełnij każdy dysk** (jedna część tak duża, na ile pozwala wolna przestrzeń na każdym zaznaczonym dysku), liczba równych części lub własny rozmiar (od 1 MB).
- **Miejsce dla części**: zaznacz dyski lub dodaj foldery. **Wolna przestrzeń** wypełnia pierwszy dysk i przechodzi do następnego, **Równomiernie** naprzemiennie, **Ręcznie** pozwala wpisać, ile części trafia na każdy dysk. Żółty odcinek na pasku każdego dysku pokazuje miejsce, które zajmą części; 64 MB jest zawsze pozostawione wolne. Nic nie jest zaznaczone automatycznie.
- **Co jest zapisywane**: na każdym dysku folder `<name>.agsplit` z częściami tego dysku (`<name>.001`, `<name>.002`…) oraz mały plik `agsplit.json` opisujący cały zestaw: jego nazwa, rozmiar i suma kontrolna SHA-256, a także nazwa pliku, rozmiar i suma kontrolna SHA-256 każdej części. Tylko nazwy: nie ma w nim nazwy folderu, dysku ani użytkownika, więc części można przekazać komuś innemu bez zmian. Części to zwykłe fragmenty: ułożone kolejno tworzą ponownie plik, więc można je połączyć bez tej aplikacji (`copy /b` na Windows, `cat` na Linux). Folder jest cięty jako jeden standardowy strumień `.tar` (nigdy zapisywany na dysku); linki wewnątrz niego są pomijane.
- **Twoje podzielone pliki**: aplikacja zapamiętuje, gdzie zapisała części, i sama tam szuka; **Ponownie przeszukaj wszystkie dyski** przeszukuje również każdy dysk (foldery o nazwie `….agsplit`, do dwóch poziomów głębokości). Dysk, który nie jest podłączony, wyświetla się jako brakujące części, z informacją, gdzie każda z nich była ostatnio widziana na tym komputerze. Pole wyszukiwania; ✕ ukrywa jeden element z listy (nic nie jest usuwane).
- **Połącz**: każda część jest najpierw odczytana i porównana z jej sumą kontrolną; brakująca lub uszkodzona część jest nazwana wraz z jej miejscem, zanim cokolwiek zostanie zapisane. Wynik jest porównywany z sumą kontrolną oryginału i nigdy nie nadpisuje istniejącego pliku. **Sprawdź części** wykonuje odczyt bez łączenia. **Połącz…** przyjmuje dowolną część lub `agsplit.json`, na które wskażesz.
- **Opcje** (wszystkie wyłączone, dopóki ich nie włączysz; również w Ustawienia → Podział): **Odczytaj części po ich zapisaniu**, **Przenieś oryginał do Kosza po zakończeniu** (Linux: Kosz; tylko po tym, jak każda część została odczytana i zweryfikowana, w przeciwnym razie oryginał nie jest dotykany), **Otwórz folder z częściami po zakończeniu**.
- Przerwanie podziału usuwa części zapisane do tej pory. **Usuń części…** najpierw pyta.
- Jeszcze niedostępne: hasło, wcześniejsze zmniejszenie rozmiaru, część naprawcza oraz przenoszenie części między dyskami z poziomu aplikacji.

## Co działa tylko jako administrator

Wszystko działa bez uprawnień administratora. Jako administrator (zamknij aGoldenStorage, kliknij prawym przyciskiem i wybierz **Uruchom jako administrator**, lub przełącznik **Uruchom jako administrator** na karcie [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), aGoldenStorage może również:

- **Szybkie wczytywanie dysków** (Ustawienia → Wczytywanie dysków → Szybko): tabela plików całego dysku NTFS jest odczytywana bezpośrednio (cały dysk w kilka sekund).
- **Oczyścić** pliki tymczasowe systemu Windows, pobrane aktualizacje Windows Update, pamięć podręczną Optymalizacji dostarczania, pełny zrzut pamięci (`MEMORY.DMP`), pozostałości instalatora sterowników NVIDIA oraz stare logi instalacji systemu Windows.
- **Odczytać foldery, które mogą otworzyć tylko administratorzy**, dzięki czemu Miejsce uwzględnia je również.

## Ustawienia

Każdy przełącznik jest domyślnie wyłączony: Skanowanie miejsca również tworzy listę wyszukiwania, Utrzymuj listy wyszukiwania w aktualności, Usuń na stałe, pokazywanie resztek używanych w ciągu ostatnich 30 dni, Minimalizuj i Zamknij do zasobnika systemowego, Start with Windows (Linux: Start when I sign in), Pytaj przed wyjściem, Sprawdzaj aktualizacje przy uruchomieniu aplikacji oraz Instaluj od razu, gdy naciśniesz Check for updates. Motyw podąża za ustawieniem jasnym lub ciemnym Twojego systemu, dopóki nie wybierzesz jednego. **Wczytywanie dysków** jest ustawione na **Normalny** (Szybko działa tylko jako administrator). **Ustawienia → AI/Internet:** **Internet** jest domyślnie wyłączony (gdy jest wyłączony, nic w aplikacji nie łączy się z internetem, z wyjątkiem sprawdzania aktualizacji, które mają własne przełączniki), a **Who answers ✨** jest domyślnie ustawione na **Off** (brak przycisku ✨ w żadnym miejscu, nic nigdy nie jest wysyłane do AI). **Backup** jest wyłączony. Dzienniki są przechowywane wyłącznie na tym komputerze.

- **W szerokim oknie** każda grupa jest kartą, w 2 lub 3 kolumnach, z jednym wyszukiwaniem na górze (znajduje też podobne dopasowania), oraz Aktualizacjami i Strefą niebezpieczną na dole. **Where the app is** pokazuje .exe (AppImage) z przyciskami **Pokaż** i **Move…** (Start with Windows i skróty podążają za nim).
- **Backup (opcjonalny, wyłączony):** ikona zapisu obok Ustawień. Kopia ustawień aplikacji (Twoje klucze tylko w kopii zabezpieczonej hasłem) trafia do miejsc, które wybierzesz: **folder** (działają też foldery OneDrive, Google Drive lub Dropbox), **klucz USB** (kopiowany, gdy jest podłączony) lub **WebDAV / Nextcloud** (tylko gdy Internet jest włączony), przy każdej zmianie, raz dziennie lub tylko gdy naciśniesz. **Lock with a password** szyfruje kopię (AES-256-GCM, klucz z Twojego hasła za pomocą scrypt); **Compare** pokazuje, co zmieniłaby kopia, a **Bring back** przywraca ją. Kopie są przechowywane w `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) oraz w miejscach, które wybrałeś.
- **Dzienniki:** aplikacja przechowuje krótką listę własnych błędów wyłącznie na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB, zachowywany jeden starszy plik; Reset czyści go). Nic nie jest wysyłane. **Export my logs** zapisuje kopię z wcześniej usuniętymi danymi osobowymi (Twoja nazwa użytkownika, nazwa tego komputera, Twój folder domowy, adresy e-mail i internetowe, klucze) i pokazuje ją przed zapisaniem.
- **Start setup:** ścieżka kroków, po których możesz przeskakiwać, ustawienia każdego kroku jako duże karty z tym, co zmieniłeś, oraz **Undo**, Back i Next zawsze widoczne.
- **Ekrany dotykowe:** przesuwaj w lewo lub w prawo, aby zmieniać zakładki.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (jej ustawienia, zapisane skany, listy wyszukiwania funkcji Szukaj, Twoje klucze AI, jeśli je dodasz, zaszyfrowane, oraz `logs` z jej własnymi błędami), `Files` (pliki, które wybierzesz do zapisania, chyba że wybierzesz inny folder) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (weryfikowany pod kątem
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym komputerze ma własny.
- **Linux:** to samo, w `~/aGolden/aGoldenStorage`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przenosi się sam.
- **Przechodzenie z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przenosi się samo).
- **Klucze i hasła (Twoje klucze AI oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną Windows dla Twojego konta (DPAPI), na Linux w
  systemowym sejfie kluczy (bez sejfu kluczy: tylko podczas działania aplikacji, więc wpiszesz je ponownie za następnym razem).
  Jeden, który wcześniejsza wersja przechowywała w postaci zwykłego tekstu, jest szyfrowany przy pierwszym odczycie.
- **AI startuje na Wyłączony, a Internet startuje wyłączony.** Dopóki nie wybierzesz AI w Ustawienia → AI/Internet, nigdzie w aplikacji nie pojawi się przycisk ✨ i nic nie jest wysyłane do AI.
- **Pobieranie:** `aGoldenStorage.exe` (Windows) lub `aGoldenStorage.AppImage` (Linux, zezwól na uruchomienie za pomocą `chmod +x`) z
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), lub zainstaluj go z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nic do instalacji.

## Co zapisuje na tym komputerze

Podczas działania aplikacji co około pół sekundy sprawdza dwa małe pliki notatek we własnym folderze `Settings`: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugi egzemplarz tej aplikacji, gdy wybierzesz **Force close** (otwarty egzemplarz zamyka się wtedy w normalny sposób), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane do sieci.

- Jej ustawienia (z listą plików i folderów, które wybrałeś do ukrycia w Clean up: ich pełne ścieżki, przechowywane tylko tutaj i nigdzie nie wysyłane, nawet z **Ask AI**), zapisane skany, listy wyszukiwania Find (`find\`), Twoje klucze AI, jeśli je dodasz (zaszyfrowane) oraz jej dziennik błędów (`logs\`), w jej folderze `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Pliki, które wybierzesz do zapisu, trafiają do
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`), chyba że wybierzesz inny folder.
- **Twoje pliki, tylko gdy poprosisz:** czyszczenie (domyślnie Kosz) i **Zastąp dowiązaniami twardymi** (własne dane zaznaczonych kopii są zastępowane).
- **Podział, tylko gdy poprosisz:** części i ich `agsplit.json`, w folderze `<name>.agsplit` na każdym dysku lub w folderze, który zaznaczysz; połączony plik, tam gdzie wybierzesz. To, co aplikacja o nich pamięta, znajduje się w jej folderze `Settings`, tylko na tym komputerze i nigdzie nie jest wysyłane (`split.json`): foldery, w których zapisano lub znaleziono części, foldery dodane do listy, podzielone pliki, które ukryłeś, oraz folder, w którym każda część była ostatnio widziana (dzięki temu część na dysku, który nie jest podłączony, może zostać nazwana zgodnie z jej miejscem). **Usuń części…** usuwa również notatki tego zestawu.
- Start z Windows (tylko jeśli to włączysz): jeden wpis na liście „uruchamiaj przy logowaniu” Twojego konta Windows.

## Z czym się łączy

- **GitHub**, tylko gdy naciśniesz **Check for updates** (lub włączysz automatyczną kontrolę): `github.com`, gdzie adres „newest release” tej strony wskazuje (najnowsza wersja) oraz, gdy wybierzesz aktualizację, zwykły link do pobrania pliku.
  GitHub nie zalicza żadnego z tych zapytań do swojego limitu godzinowego.
- **Wybrana przez Ciebie AI** (Ustawienia → AI/Internet, domyślnie Wyłączona), tylko gdy naciśniesz **✨ Ask AI** i potwierdzisz w oknie: tekst wyświetlany w nim, z Twoim kluczem. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Other service:** adres, który wpisałeś; **On this PC (Ollama):** `127.0.0.1:11434`, który nigdy nie opuszcza Twojego komputera. Nic więcej i nigdy samodzielnie.
- Link do źródła pod odpowiedzią otwiera się w Twojej przeglądarce tylko wtedy, gdy na niego klikniesz.
- **WebDAV / Nextcloud**, tylko jeśli włączyłeś Backup z miejscem WebDAV i Internet jest włączony: kopia zapasowa, na adres, który wpisałeś.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który przechodzi przez nie. Oba to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego z nich.

## Programy, które uruchamia

Bez skryptu, a Windows PowerShell wyłącznie dla **Force close** po Twoim **Yes** (zobacz Pop-ups and command windows). Na Windows: `agsread.exe` dla każdego skanu (własny czytnik aplikacji, skopiowany z aplikacji do `C:\Users\<you>\aGolden\aGoldenStorage\bin` i sprawdzany pod kątem SHA-256 przed każdym uruchomieniem, kompilowany z
`desktop/helper/AgsRead.cs` za pomocą kompilatora C# dostępnego w Windowsie: odczytuje wyłącznie rozmiary plików, bez okna;
z **Szybko** i uprawnieniami administratora otwiera dysk tylko do odczytu, aby odczytać jego tabelę plików) oraz gdy zakładka Podział wyświetla dyski (`agsread.exe drives`: litera, nazwa, rozmiar, wolna przestrzeń i system plików każdego dysku; nic na dyskach nie jest otwierane), `net.exe session` raz (czy aplikacja działa jako administrator?), `reg.exe query`
(tryb tylko do odczytu, dla Pozostałości), oba bez okna, oraz, wyłącznie gdy wybierzesz aktualizację, jedno widoczne okno polecenia
(„Aktualizowanie aGoldenStorage”, najpierw ogłoszone przez okno dialogowe w aplikacji), które czeka na zamknięcie aplikacji, umieszcza nowy .exe w miejscu starego i uruchamia go. Na Linuxie: `df` (dyski) i `flatpak list` (dla Pozostałości).

## Usuwanie

> ⚠️ **Reset the app** i **Uninstall** nie można cofnąć: usuwają one zapisane skany, listy wyszukiwania z funkcji Szukaj oraz jej ustawienia, wraz z kluczami AI i dziennikiem błędów. **Zapisane pliki pozostają**, chyba że zaznaczysz pole poniżej, podobnie jak kopie z Backup (`Backups` oraz wybrane przez Ciebie miejsca): usuń je samodzielnie, jeśli chcesz, aby zniknęły.

**Z aplikacji:** Ustawienia → **Strefa niebezpieczna** (ciemnoczerwona, zwinięta, dopóki jej nie otworzysz). Naciśnij przycisk 3 razy, a następnie aplikacja zapyta jeszcze raz i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie wydarzy, dopóki nie potwierdzisz.

- **Reset the app** wyczyści folder `Ustawienia` i otworzy go ponownie.
- **Uninstall** usunie foldery `Ustawienia` i `bin`, skróty oraz uruchamianie przy starcie systemu (Windows; Linux: przy logowaniu), a następnie wskaże, gdzie znajduje się plik .exe (zostanie on usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane pliki pozostaną**, chyba że zaznaczysz **Also delete my saved files (N files, X MB)** (domyślnie niezaznaczone). Folder wybrany przez Ciebie zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nie będzie w nim niczego.

**Ręcznie:**

**Windows:** Zamknij ją (także z zasobnika systemowego) i usuń `aGoldenStorage.exe` z miejsca, w którym ją umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenStorage`
(jego folder `Files` zawiera zapisane dane: zachowaj go, jeśli chcesz je zachować). Jeśli włączyłeś *Uruchamiaj z Windows*, najpierw go wyłącz.

**Linux:** Zamknij ją (także z zasobnika systemowego) i usuń `aGoldenStorage.AppImage`, a następnie `~/aGolden/aGoldenStorage`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym skrzynce kluczy pozostanie tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania skrzynką kluczy w swoim środowisku graficznym.

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno aplikacji, w jej własnym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a wcześniej okno w aplikacji informuje o tym, co się stanie: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnię Check for updates**: własny wiersz poleceń systemu Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego pliku .exe, ponownie otwiera aplikację i zamyka się) oraz dla **Reset the app** / **Uninstall** w strefie Danger zone (zadanie kończy się po zamknięciu aplikacji).

**Wymuszone zamknięcie** (oferowane przy otwarciu drugiej kopii, gdy jedna jest już otwarta): jeśli otwarta kopia działa jako administrator, a Windows odmawia jej zamknięcia, pojawi się okno powiadomienia informujące o tym i najpierw zadające pytanie. Dopiero po wybraniu **Tak** aplikacja uruchomi Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetli własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Wyjść …?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) zawiera pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno pop-up nie ma takiego pola; Strefa niebezpieczeństwa oraz wszystko, co przesuwa lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Budowane przez GitHub:** każdy wydanie jest tworzone przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każde wydanie zawiera nazwę commita i link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord, który build utworzył każdy plik. Z [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 and VirusTotal:** każda wersja zawiera SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu, na który wysyłałaby dzienniki lub raporty.

## Zbuduj to samodzielnie

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Licencja

MIT, patrz [LICENCJA](LICENSE). Projekt hobbystyczny, dostarczany w stanie „jaki jest”, bez gwarancji.
