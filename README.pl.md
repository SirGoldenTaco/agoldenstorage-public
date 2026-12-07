<!-- source-sha256: 0308ee229c378500cc8beb5359d12441d3aab3ee83c81d5c2ab97375f8e8ced0 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenStorage

Co zajmuje miejsce na Twoich dyskach, porządkowanie ich i dzielenie dużego pliku na kilka dysków. Działa na Windows i Linux. Wszystko pozostaje na Twoim komputerze: nic nie jest wysyłane nigdzie.

> [!WARNING]
> **Użyte w niewłaściwy sposób, może to spowodować usunięcie potrzebnych plików lub uszkodzenie programu.** Czyszczenie domyślnie wysyła pliki do Kosza (Linux: Kosz), ale **Usuń na stałe** i **Zastąp dowiązaniami twardymi** omijają go. Windows usuwa na stałe to, czego Kosz nie może przyjąć (pliki na pendrive'ie lub dysku sieciowym, lub zbyt duże dla niego), a jako administrator może czyścić własne foldery systemu Windows. aGoldenStorage nigdy nie zaznacza nic za Ciebie. Przeczytaj, czym jest każda pozycja i jak bezpieczne jest jej usunięcie, zanim rozpoczniesz czyszczenie, odznacz wszystko, czego nie jesteś pewien, i zachowaj kopię zapasową plików, których nie możesz stracić.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (otwórz zgłoszenie).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** zmienia go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, każdy język zapisany własną nazwą. Każdy tekst znajduje się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Oczyszczanie → Śmieci (nic nie zaznaczone)"><br><b>Oczyszczanie → Śmieci (nic nie zaznaczone)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Ustawienia (wszystko wyłączone)"><br><b>Ustawienia (wszystko wyłączone)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Miejsce (Szczegółowo, wymyślony folder)"><br><b>Miejsce (Szczegółowo, wymyślony folder)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Podział → dokąd trafiają części (zmyślone dyski)"></a><br><b>Podział → dokąd trafiają części (zmyślone dyski)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają własny interfejs aplikacji, utworzony na podstawie tego kodu, wykonany w trybie podglądu. Ścieżki i pliki wyświetlane są fikcyjne (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez każde ustawienie, ekran po ekranie. Nic się nie zmieni, chyba że sam to zmienisz; **Pomiń start setup** pozostawi wszystko bez zmian, a Ustawienia → Start setup → **Uruchom start setup ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje, że X i Zamknij najpierw poproszą o potwierdzenie.

## Przestrzeń

Wybierz dysk (lub **Przeskanuj folder…**) i naciśnij **Skanuj**. Dwa widoki (przełącznik **Podstawowy / Szczegółowy**, również w Ustawieniach):

- **Podstawowe:** mapa folderu, w którym się znajdujesz (każde pole o wielkości odpowiadającej zajmowanej przestrzeni) oraz lista jego zawartości, od największych elementów.
- **Szczegółowe** (ułożone jak w WizTree): drzewo folderów z % udziałem w folderze nadrzędnym, rozmiarem, przydzielonym rozmiarem, liczbą elementów, plików, folderów oraz datą ostatniej zmiany; widok 20 000 największych plików (z polem filtrowania); każde rozszerzenie z jego udziałem; oraz mapa wszystkiego, z plikami kolorowanymi według rozszerzenia. Kliknij prawym przyciskiem myszy dowolny element: Otwórz, Pokaż w folderze, Skopiuj ścieżkę, Skanuj tylko ten folder, Usuń….
- **Każdy zeskanowany dysk i folder jest przechowywany** (ostatni skan, skompresowany, w folderze ustawień aGoldenStorage na tym komputerze), dzięki czemu wyświetla się ponownie bez ponownego skanowania: **Zeskanowane:** na górze wyświetla listę, jedno kliknięcie pokazuje jeden. Są zapominane tylko w Ustawienia → **Zapisane skany** (nic na stronie Kosmos nie usuwa skanu): **Zapomnij** obok danego skanu (naciśnij dwukrotnie), lub **Zapomnij wszystkie**. **Te zapisane skany przechowują pełne ścieżki i nazwy twoich plików i folderów. Nigdy nie opuszczają tego komputera** i nie są odczytywane przez nic innego.
- Windows: dyski są wyświetlane według litery (C:, D:…) bez ich nazw. Kilka folderów należących do samego Windowsa jest pomijanych podczas skanowania dysku (Kosz, Informacje o woluminie systemowym, pozostałości po aktualizacjach); foldery, do których nie można uzyskać dostępu, są zliczane na końcu. Aby je również odczytać, zamknij aGoldenStorage, kliknij go prawym przyciskiem myszy i wybierz **Uruchom jako administrator** (Windows zapyta najpierw). Aplikacja nigdy nie prosi samodzielnie o uprawnienia administratora.
- **Miejsce na dysku:** Przydzielone i **Różnica** pokazują rzeczywiste miejsce zajmowane przez każdy plik na dysku: skompresowane pliki (pokazywane na niebiesko) zajmują mniej niż ich rozmiar, pliki rzadkie tylko ich wypełnione części, najmniejsze pliki w ogóle (są przechowywane wewnątrz tabeli plików dysku), a każdy inny plik resztę ostatniego klastra. Po skanowaniu dolna linia informuje, ile miejsca oszczędza kompresja i ile jest zajmowane ponad rozmiar plików. W systemie Windows pochodzi to z własnego czytnika aplikacji (`agsread.exe`, patrz **Programy, które uruchamia**). **Ustawienia → Odczyt dysków:** **Normalny** (dowolny użytkownik, domyślny) lub **Szybki** (odczytuje bezpośrednio tabelę plików całego dysku NTFS, jak WizTree; tylko gdy aplikacja działa jako administrator, w przeciwnym razie w normalny sposób).
- **Rozmiary** są zaokrąglane w dół w taki sam sposób, jak pokazuje to Właściwości systemu Windows (352 878 bajtów: 344 KB); najedź kursorem na dowolny element, aby zobaczyć dokładną liczbę bajtów. **Kolumny:** przeciągnij prawą krawędź tytułu kolumny, aby ją poszerzyć lub zwęzić (zapisywane na tym komputerze; dwukliknięcie krawędzi przywraca domyślną szerokość); szerokie kolumny przewijają się poziomo wraz z tytułami.

## Find

- **Każda nazwa pliku i folderu na wybranych dyskach,** wyszukiwana w miarę pisania (jak Everything). Naciśnij **Utwórz listę** dla dysku: aplikacja odczytuje jego nazwy raz (lub skanowanie Przestrzeni to robi, jeśli włączysz *Skanowanie przestrzeni tworzy również listę wyszukiwania*, wyłączone). Listy są przechowywane skompresowane w folderze ustawień aplikacji; **Aktualizuj listy wyszukiwania** (wyłączone) odtwarza je samodzielnie. **Te listy przechowują pełne ścieżki i nazwy twoich plików:** nigdy nie opuszczają tego komputera. **Zresetuj aplikację** (Strefa niebezpieczna) usuwa je wraz z folderem ustawień.
- **Słowa kluczowe:** dokładne słowa, `-słowo` aby pominąć, `a|b`, `*` i `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` i wiele innych. Filtry rodzajów i sortowalne kolumny.
- **Klawisze:** Ctrl+F przenosi kursor do pola wyszukiwania; Enter otwiera plik, Ctrl+Enter wyświetla go w folderze, Ctrl+C kopiuje jego ścieżkę.
- **Podczas tworzenia listy,** linia pokazuje dysk, liczbę nazw do tej pory, czas i **Stop**; następnie informuje o przebiegu (zakończone, zatrzymane lub dlaczego się nie powiodło). ✕ ukrywa to.

## Clean up

**Jak bezpieczny jest każdy element:** każde miejsce na śmieci i każdy plik w Duże i stare oraz Duplikaty wyświetla jedno z czterech słów, wszędzie takie samo: **Bezpieczne**, **Zazwyczaj bezpieczne**, **Ostrożnie** lub **Nie usuwaj, jeśli nie wiesz**, oraz linię **Po:** (co się stanie po usunięciu). Miejsca na śmieci są oznaczone tym, czym są; pliki według ich rodzaju i lokalizacji (instalator w Downloads jest *Zazwyczaj bezpieczny*; zdjęcia, filmy, dokumenty, archiwa i obrazy dysków są *Ostrożnie*; pliki programów, dane gry, pliki `.dll` / `.sys` i wszystko w Windows, Program Files lub ProgramData to *Nie usuwaj, jeśli nie wiesz*). Te etykiety są wbudowane: działają offline i nigdy nie zaznaczają ani nie odznaczają niczego.

**✨ Zapytaj Claude (opcjonalne, wyłączone):** tylko gdy umieścisz swój klucz API Claude w **Ustawienia → Claude**, na każdym elemencie pojawi się przycisk **Zapytaj Claude**. Naciśnięcie go najpierw wyświetli wyskakujące okienko z **dokładnie** tym, co zostanie wysłane, a nic nie zostanie wysłane, dopóki nie naciśniesz **Wyślij do Claude**. Wysyłane są: rodzaj elementu, jego rozmiar i liczba plików, oraz skrócona wersja folderu (Twój folder użytkownika staje się `%USERPROFILE%` lub `~`; zachowywane są tylko znane nazwy folderów, reszta staje się `…`). Twoja nazwa użytkownika, nazwy folderów należące do Ciebie i nazwy plików nigdy nie są wysyłane. Claude może przeszukiwać sieć (do 3 wyszukiwań) i odpowiadać, czym to jest, który program to tworzy, jak bezpieczne to jest, co się stanie później i co zrobić na początku, wraz ze stronami, które wykorzystał jako linki otwierające się w Twojej przeglądarce. Odpowiedź jest tylko poradą: nic nie jest zaznaczane ani usuwane przez nią. Każda odpowiedź i każde wyszukiwanie w sieci kosztuje niewiele na Twoim koncie Anthropic.

**Zachowaj ostrożność.** Każdy rodzaj wiąże się z własnym ryzykiem, na przykład:
- **Śmieci:** programy odbudowują je samodzielnie, ale pierwsze uruchomienie po czyszczeniu może być wolniejsze (cache, cache shaderów), a niektóre programy mogą potrzebować ponownie załadować rzeczy. Czyszczenie pamięci podręcznej przeglądarki zazwyczaj utrzymuje Cię w stanie zalogowania (pliki cookie nie są usuwane); czyszczenie pamięci podręcznej aplikacji czatu (Discord, Slack, Teams) powoduje ponowne pobieranie zdjęć i plików podczas przewijania (zamknij ją najpierw).
- **Pozostałości:** folder może wyglądać na nieużywany, a mimo to należeć do czegoś: programu przenośnego, zapisów gry, programu zainstalowanego bez wpisu odinstalowania. Najpierw użyj **Sprawdź w środku**.
- **Duże i stare:** stary plik może być nadal potrzebny (obraz dysku, instalator, którego nie można ponownie pobrać, wideo, którego nigdy nie skopiowano).
- **Duplikaty:** program może potrzebować własnej kopii pliku w swoim folderze. Usuń duplikaty spośród własnych plików (zdjęcia, filmy, pobrane pliki), a nie w folderach programów lub gier.
- **Zastąp twardymi linkami:** dane własnych kopii są zastępowane, a nie wysyłane do Kosza. Program, który później zmieni jedną nazwę, zmieni każdą nazwę. Tylko dla plików, które nigdy się nie zmieniają.
- **Usuń na stałe** (wyłączone) pomija Kosz: nic nie można po tym przywrócić.

**Nic nie jest usuwane bez listy plików, i nic na liście nie jest zaznaczane dopóki tego nie zrobisz.** Usunięte pliki trafiają do Kosza (Linux: do Kosza), chyba że włączysz **Ustawienia → Usuń na stałe** (wyłączone). Windows sam usuwa plik na stałe, jeśli nie może go umieścić w Koszu (np. na pendrive'ie, dysku sieciowym lub jeśli jest większy niż pojemność Kosza); aGoldenStorage nie podejmuje tej decyzji.

- **Śmieci:** pamięci podręczne i pozostałości programów, które same się odbudowują, każdy o określonym rozmiarze: pliki tymczasowe (tylko te, które nie były dotykane przez jeden dzień), pobrane aktualizacje Windows, Optymalizacja Dostarczania, zrzuty pamięci i raporty o błędach, pełny zrzut pamięci, pamięć podręczna miniatur, pamięci podręczne shaderów graficznych (NVIDIA, AMD, Intel, DirectX), pamięci podręczne Brave, Chrome i Edge, pamięci podręczne Firefox i Vivaldi, pamięci podręczne Discord, Slack i Teams, pamięci podręczne VS Code, pamięci podręczne pobierania programów dla deweloperów (npm, pip, Yarn), pozostałości pobierania Steam i pamięci podręczne shaderów, pamięci podręczne Steam i Epic Games Launcher, pozostałości instalatora sterowników NVIDIA, stare dzienniki instalacji Windows (Linux: pamięć podręczna miniatur, ~/.cache, pamięć podręczna npm, pozostałości Steam i pamięci podręczne shaderów). Zaznaczenie miejsca
  otwiera listę wszystkich plików, które zawiera, wszystkie niezaznaczone: zaznacz te, które chcesz usunąć (**Zaznacz wszystkie** i pole wyszukiwania pomagają).
  Pliki tymczasowe Windows, pobrane aktualizacje Windows, Optymalizacja Dostarczania, pełny zrzut pamięci, pozostałości instalatora sterowników NVIDIA i stare dzienniki instalacji Windows wymagają uprawnień administratora
  (patrz powyżej); bez nich są wyświetlane na liście, ale nie można ich wyczyścić. Kosz / Kosz na śmieci sam w sobie nie znajduje się na liście:
  opróżnij go z Windows lub menedżera plików.
- **Pozostałości:** foldery pozostawione przez rzeczy, które nie są już zainstalowane: foldery gier Steam, pamięci podręczne shaderów, dane Protona (zapisy mogą być w środku!), niedokończone pobierania i elementy Warsztatu gier, które zniknęły; w Windows foldery w
  AppData, ProgramData i Program Files, które nie pasują do żadnego zainstalowanego programu ani wpisu w menu Start (foldery zmienione w
  ostatnich 30 dniach są pomijane, chyba że włączysz tę opcję). **Sprawdź w środku** przed usunięciem: nic nie jest zaznaczone.
  W Windows znajdowanie zainstalowanych programów odczytuje listę odinstalowań w rejestrze (`reg query`, tylko do odczytu).
- **Duże i stare:** duże pliki z ostatniego skanowania, posortowane według rozmiaru i czasu od ostatniej zmiany, plus stare instalatory,
  obrazy dysków i archiwa w folderze Pobrane. Nic nie jest zaznaczone.
- **Duplikaty:** pliki o dokładnie takiej samej zawartości (taki sam rozmiar, następnie te same pierwsze 64 KB, następnie cały plik),
  w folderze, który wybierzesz. Porównywane są tylko pliki o rozmiarze 1 MB lub większym (ekran to pokazuje; **Ustawienia → Duplikaty**
  zmienia to, nawet do 100 KB). **Zachowaj najnowszy** lub **Zachowaj najstarszy** zaznacza wszystkie oprócz jednego z każdego, gdy go naciśniesz; nigdy nie pozwala usunąć każdej kopii. Dowiązania twarde (jeden plik pod więcej niż jedną nazwą) nie są liczone jako kopie: każdy plik
  jest wymieniony raz, a ten, który ma inne nazwy, mówi, że jego usunięcie nic nie zwolni.
  **Zastąp dowiązaniami twardymi** (Windows i Linux, obok **Usuń wybrane**) tworzy z każdej zaznaczonej kopii inną nazwę
  kopii zachowanej w jej grupie: jeden plik na dysku pod każdą nazwą, każda nazwa na swoim miejscu. Najpierw pyta i
  ostrzega: **tylko dla plików, które są tylko odczytywane i nigdy nie zmieniane** (instalatory, zdjęcia, filmy, muzyka, archiwa): zmiana
  wprowadzona przez jedną nazwę jest widoczna pod każdą nazwą, a program, który zapisuje, tworząc nowy plik, ponownie je rozdziela; nie dla dokumentów, które edytujesz, zapisów gier, ustawień lub baz danych. Każdy jest sprawdzany ponownie (nadal zwykły plik,
  bajt po bajcie taki sam); dane własnej zaznaczonej kopii są zastępowane (nie przenoszone do Kosza / Kosza na śmieci) i przejmują daty zachowanej kopii. Tylko na tym samym dysku co zachowana kopia i na dyskach, które mogą (NTFS, dyski Linux).
  **✦ Poleć dowiązania twarde** zaznacza kopie, które się do tego nadają i pisze dlaczego w każdej grupie. Zalecane: grupy, w których każda kopia jest plikiem, który jest tylko odczytywany (filmy, zdjęcia, muzyka, archiwa, instalatory, obrazy dysków, PDF-y
  i e-booki) i na tym samym dysku. Pozostawione, z wyświetlonym powodem: wszystko w folderze Windows lub programu, dane gier i programów (aktualizacja może zmienić je w miejscu, co zmieniłoby każdą kopię), kopie na różnych dyskach i
  wszystko, co może być edytowane. Zachowuje kopię, która ma już najwięcej nazw, następnie najstarszą. Zaznacza tylko:
  nic nie jest zastępowane, dopóki nie naciśniesz **Zastąp dowiązaniami twardymi** i nie powiesz tak.
- **Ukryj** (Pozostałości, Duże i stare, Duplikaty): **Ukryj** w wierszu wyklucza go z list od teraz, a **Ukryj wszystkie: Bezpieczne / Zazwyczaj bezpieczne / Ostrożnie / Nie, chyba że wiesz** wyklucza każdy plik z tą etykietą (naciśnij ponownie, aby je wyświetlić). **Ukryte (n)** wyświetla listę tego, co ukryłeś, z wyszukiwaniem, **Pokaż ponownie** i **Pokaż wszystkie ponownie**. Nic nie jest ukryte, dopóki tego nie zrobisz, a ukrywanie niczego nie zmienia na dysku.

Not in aGoldenStorage: czyszczenie rejestru, usuwanie preinstalowanych aplikacji, punkty przywracania systemu, Windows.old, plik stronicowania
i plik hibernacji. Nie dotyka żadnego z nich.

## Split

Dzieli jeden duży plik lub cały folder na części, które mogą zmieścić się na kilku nośnikach, i łączy je później z powrotem.
Zakładka działa krok po kroku: **co podzielić**, **rozmiar części**, **gdzie zapisać części**, a następnie dzieli. Nic nie jest wysyłane nigdzie.

- **Rozmiar części**: 4 GB (nieco poniżej pojemności klucza USB lub karty pamięci FAT32), 25 GB, **Wypełnij każdy dysk** (jedna część tak duża, jak pozwala wolna przestrzeń zaznaczonego dysku), liczba równych części lub własny rozmiar (od 1 MB).
- **Miejsce docelowe części**: zaznacz dyski lub dodaj foldery. **Według wolnej przestrzeni** wypełnia najpierw pierwszy, a następnie przechodzi do kolejnych, **Równomiernie** zmienia kolejność, **Ręcznie** pozwala wpisać, ile części otrzyma każdy dysk. Żółty pasek na każdym dysku pokazuje, ile miejsca zajmą części; zawsze pozostaje 64 MB wolnej przestrzeni. Nic nie jest zaznaczone domyślnie.
- **Co jest zapisywane**: na każdym dysku folder `<name>.agsplit` z częściami tego dysku (`<name>.001`, `<name>.002`…) oraz mały plik `agsplit.json` opisujący cały zestaw: jego nazwę, rozmiar i sumę kontrolną SHA-256, a także nazwę pliku, rozmiar i sumę kontrolną SHA-256 każdej części. Tylko nazwy: w pliku nie ma nazw folderów, dysków ani użytkownika, dzięki czemu części można przekazać komuś innemu w niezmienionej postaci. Części to zwykłe wycinki: po połączeniu w odpowiedniej kolejności odtwarzają oryginalny plik, więc można je złączyć bez użycia tej aplikacji (`copy /b` w Windows, `cat` w Linux). Folder jest traktowany jako pojedynczy strumień `.tar` (nigdy nie zapisywany na dysku); linki wewnątrz niego są pomijane.
- **Twoje podzielone pliki**: aplikacja zapamiętuje, gdzie zapisała części i szuka tam automatycznie; **Ponownie przeszukaj wszystkie dyski** sprawdza również każdy dysk (foldery o nazwie `….agsplit`, do dwóch poziomów w głąb). Odłączony dysk jest wyświetlany jako brakujące części, wraz z informacją o tym, gdzie był ostatnio widziany na tym komputerze. Pole wyszukiwania; ✕ ukrywa element z listy (nic nie jest usuwane).
- **Połącz**: każda część jest najpierw odczytywana i porównywana z jej sumą kontrolną; brakująca lub uszkodzona część jest identyfikowana wraz z jej pozycją, zanim cokolwiek zostanie zapisane. Wynik jest porównywany z sumą kontrolną oryginału i nigdy nie nadpisuje istniejącego pliku. **Sprawdź części** odczytuje je bez łączenia. **Połącz…** akceptuje dowolną część lub plik `agsplit.json`, który wskażesz.
- **Opcje** (wszystkie wyłączone, dopóki ich nie włączysz; również w Ustawienia → Podział): **Ponownie odczytaj części po ich zapisaniu**, **Przenieś oryginał do Kosza** (Linux: Kosz; tylko po odczytaniu i dopasowaniu każdej części, w przeciwnym razie oryginał pozostaje nietknięty), **Otwórz folder z częściami po zakończeniu**.
- Przerwanie podziału usuwa dotychczas zapisane części. **Usuń części…** pyta o potwierdzenie.
- Jeszcze nie zaimplementowano: hasło, zmniejszenie rozmiaru przed podziałem, część naprawcza oraz przenoszenie części między dyskami z poziomu aplikacji.

## Co działa tylko jako administrator

Wszystko działa bez uprawnień administratora. Jako administrator (zamknij aGoldenStorage, kliknij go prawym przyciskiem myszy i wybierz **Uruchom jako
administrator**, lub przełącznik **Uruchom jako administrator** w [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) na jego karcie), aGoldenStorage może również:

- **Szybkie odczytywanie dysku** (Ustawienia → Odczytywanie dysków → Szybkie): cała tabela plików dysku NTFS jest odczytywana bezpośrednio (cały
  dysk w kilka sekund).
- **Czyścić** tymczasowe pliki Windows, pobrane aktualizacje Windows, pamięć podręczną Delivery Optimization, pełny zrzut pamięci
  (`MEMORY.DMP`), pozostałości instalatorów sterowników NVIDIA i stare dzienniki konfiguracji Windows.
- **Odczytywać foldery, do których dostęp mają tylko administratorzy**, więc Space je również liczy.

## Ustawienia

Każdy przełącznik domyślnie jest ustawiony na: Space skanuje również listę wyszukiwania, Utrzymuj aktualność list wyszukiwania, Usuń na stałe, wyświetl pozostałości używane w ciągu ostatnich 30 dni, Minimalizuj i zamknij do zasobnika systemowego, Uruchamiaj z Windowsem (Linux: Uruchamiaj po zalogowaniu się), Zapytaj przed zamknięciem, Sprawdzaj aktualizacje po uruchomieniu aplikacji i
Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje. Motyw podąża za jasnym lub ciemnym ustawieniem systemu, dopóki
nie wybierzesz innego. **Odczytywanie dysków** jest ustawione na **Normalne** (Szybkie działa tylko jako administrator). **Ustawienia → Claude** jest puste: brak klucza, brak Zapytaj Claude, nic nie jest wysyłane.

Ustawienia → **Folder tej aplikacji** pokazuje, gdzie znajduje się aplikacja, z przyciskiem **Otwórz**.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (jej ustawienia, zapisane skany, listy wyszukiwania Find, Twój klucz API Claude, jeśli go dodasz), `Files` (pliki, które wybierzesz do zapisania, chyba że wybierzesz inny folder) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenStorage`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy
  nie przesuwa się samodzielnie.
- **Przechodząc z wcześniejszej wersji:** ustawienia są przenoszone tutaj raz z `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder z plikami, którego używała wcześniejsza wersja i który nadal zawiera
  pliki, pozostaje używany (nic nie przesuwa się samodzielnie).
- **Klucze (Twój klucz API Claude) są przechowywane w postaci zaszyfrowanej:** w systemie Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w systemie Linux w
  systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie następnym razem).
  Klucz z wcześniejszej wersji przechowywany w postaci jawnej jest szyfrowany za pierwszym razem, gdy jest odczytywany.
- **Sztuczna inteligencja pozostaje niewidoczna, dopóki jej nie włączysz.** Ustawienia → **Pokaż funkcje AI** jest domyślnie wyłączone: dopóki go nie włączysz, nigdzie w aplikacji nie pojawiają się informacje o AI, wszystkie ustawienia AI są wyłączone i nic nigdy nie jest wysyłane do AI.
- **Pobierz:** `aGoldenStorage.exe` (Windows) lub `aGoldenStorage.AppImage` (Linux, zezwól na uruchomienie za pomocą `chmod +x`) z
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), lub zainstaluj z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nic nie trzeba instalować.

## Co zapisuje na tym komputerze

Podczas działania aplikacja sprawdza około dwa razy na sekundę w swoim folderze `Settings` obecność dwóch małych plików tekstowych: `quit.txt`, pozostawionego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz opcję **Force close** (otwarta kopia wtedy zamyka się normalnie), oraz `raise.txt`, pozostawionego przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na wierzch). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałe pliki podczas uruchamiania. Nic nie jest wysyłane online.

- Jej ustawienia (z listą plików i folderów, które wybrałeś do ukrycia w funkcji Clean up: ich pełne ścieżki, przechowywane tylko tutaj i nigdzie nie wysyłane, nawet z **Ask Claude**), zapisane skany, listy wyszukiwania Find (`find\`) i Twój klucz API Claude, jeśli go dodasz (zaszyfrowany), w folderze `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Pliki, które wybierzesz do zapisania, trafiają do
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`), chyba że wybierzesz inny folder.
- **Twoje pliki, tylko na Twoje żądanie:** czyszczenie (Kosz standardowo) i **Replace with hard links** (dane własne zaznaczonych kopii są zastępowane).
- **Split, tylko na Twoje żądanie:** części i ich `agsplit.json`, w folderze `<name>.agsplit` na każdym dysku lub folderze, które zaznaczyłeś; połączony plik, gdzie go wybierzesz. To, co aplikacja o nich pamięta, znajduje się w folderze `Settings`, tylko na tym komputerze i nigdzie nie jest wysyłane (`split.json`): foldery, w których zapisano lub znaleziono części, foldery dodane do listy, ukryte pliki split i folder, w którym ostatnio widziano każdą część (dzięki czemu część na odłączonym dysku może być nazwana jej miejscem). **Delete the parts…** usuwa również notatki tego zestawu.
- Uruchamianie z Windows (tylko jeśli włączysz): jeden wpis na liście "uruchom przy starcie" konta Windows.

## Co się łączy

- **GitHub**, tylko gdy naciśniesz **Sprawdź aktualizacje** (lub włączysz automatyczne sprawdzanie): `github.com`, gdzie wskazuje adres "najnowszej wersji" tej strony (najnowsza wersja) i, gdy wybierzesz aktualizację, zwykły link do pobrania pliku. GitHub nie wlicza żadnego z tych zapytań do swojego limitu godzinowego.
- **Anthropic** (`api.anthropic.com`), tylko jeśli dodałeś swój własny klucz API Claude i naciśniesz **Zapytaj Claude**, a następnie **Wyślij do Claude**: tekst wyświetlany w wyskakującym okienku, wraz z Twoim kluczem. Nic więcej i nigdy samodzielnie.
- Link źródłowy pod odpowiedzią Claude otwiera się w Twojej przeglądarce tylko po kliknięciu.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta pokazuje jedną z innych publicznych aplikacji aGolden, z linkiem do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (wyłączony domyślnie) dodaje pasek przechodzący przez nie. Obydwa to zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego.

## Programy, które uruchamia

No script, and Windows PowerShell only for **Force close** after your **Yes** (see Pop-ups and command windows). On Windows: `agsread.exe` dla każdego skanowania (własny czytnik aplikacji, skopiowany z aplikacji do `C:\Users\<you>\aGolden\aGoldenStorage\bin` i sprawdzany pod kątem SHA-256 przed każdym uruchomieniem, zbudowany z
`desktop/helper/AgsRead.cs` z kompilatorem C# dołączonym do Windows: odczytuje tylko rozmiary plików, bez okna;
z **Fast** i uprawnieniami administratora otwiera dysk w trybie tylko do odczytu, aby odczytać jego tabelę plików) a gdy zakładka Split wyświetla listę dysków (`agsread.exe drives`: litera, nazwa, rozmiar, wolna przestrzeń i system plików każdego dysku; nic na dyskach nie jest otwierane), `net.exe session` raz (czy aplikacja działa jako administrator?), `reg.exe query`
(tylko do odczytu, dla Leftovers), oba bez okna i, tylko gdy wybierzesz aktualizację, jedno widoczne okno poleceń
("Updating aGoldenStorage", najpierw ogłoszone w oknie pop-up w aplikacji), które czeka na zamknięcie aplikacji, umieszcza nowy plik .exe w miejscu starego i go uruchamia. On Linux: `df` (dyski) i `flatpak list` (dla Leftovers).

## Removing it

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają zapisane skany, listy wyszukiwania Find, ustawienia oraz klucz API Claude. **Zapisane pliki pozostają** chyba że zaznaczysz pole poniżej.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta do momentu jej otwarcia). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje pytanie jeszcze raz i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Zresetuj aplikację** opróżnia folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie wraz z Windows (Linux: przy logowaniu), a następnie informuje
  o lokalizacji pliku .exe (zostanie usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane pliki pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder wybrany przez Ciebie zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nic w nim nie zostanie.

**Ręcznie:**

**Windows:** Zamknij aplikację (również z zasobnika systemowego) i usuń `aGoldenStorage.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenStorage`
(folder `Files` zawiera zapisane dane: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchom z Windowsem*, wyłącz go najpierw.

**Linux:** Zamknij aplikację (również z zasobnika systemowego) i usuń `aGoldenStorage.AppImage`, a następnie `~/aGolden/aGoldenStorage`. Jeśli włączyłeś *Uruchom przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w menedżerze haseł systemu pozostaje tam do momentu usunięcia
go za pomocą aplikacji do zarządzania hasłami w Twoim środowisku graficznym.

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o własnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, co robi: podczas instalacji aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: własne okno poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (kończy zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją o tym i prosi o potwierdzenie. Dopiero po wybraniu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pytają za każdym razem.

## Sprawdzanie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje rekord, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów.

## Zbuduj to samodzielnie

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md).

## Licencja

MIT, zobacz [LICENSE](LICENSE). Projekt hobbystyczny, udostępniany w takim stanie, w jakim jest, bez gwarancji.
