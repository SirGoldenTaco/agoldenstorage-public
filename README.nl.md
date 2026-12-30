<!-- source-sha256: 71e22a0f5650334f99efc9d7a32890c92309572da4ddb90dad40e0cedb1a1081 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

Wat ruimte inneemt op je schijven, het opruimen ervan, en het verdelen van een groot bestand over meerdere schijven. Voor Windows en Linux. Alles blijft op je computer: er wordt niets ergens naartoe gestuurd.

> [!WARNING]
> **Bij verkeerd gebruik kan dit bestanden verwijderen die je nodig hebt of een programma kapotmaken.** Opruimen stuurt bestanden standaard naar de Prullenbak (Linux: de Prullenbak), maar **Definitief verwijderen** en **Vervang door harde links** slaan dit over, Windows verwijdert definitief wat de Prullenbak niet kan opnemen (bestanden op een USB-stick of een netwerkschijf, of te groot voor de Prullenbak), en als beheerder kan het de eigen mappen van Windows opruimen. aGoldenStorage vinkt niets voor je aan. Lees wat elk item is en hoe veilig het is om te verwijderen voordat je opruimt, vink alles uit waar je niet zeker van bent, en maak een back-up van bestanden die je niet kunt missen.

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle talen behalve English zijn vertaald met een lokaal AI-model en
daarna gecontroleerd: een paar regels kunnen in English blijven of iets stroef klinken. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt geschreven. Alle tekst zit in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Opruimen → Groot &amp; oud (een verzonnen map, niets aangevinkt)"></a><br><b>Opruimen → Groot &amp; oud (een verzonnen map, niets aangevinkt)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Instellingen (alles uit)"></a><br><b>Instellingen (alles uit)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Ruimte (Gedetailleerd, een verzonnen map)"></a><br><b>Ruimte (Gedetailleerd, een verzonnen map)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Splitsen → wat te splitsen (nog niets geselecteerd)"></a><br><b>Splitsen → wat te splitsen (nog niets geselecteerd)</b></td></tr>
</table>

<sub>De schermafbeeldingen zijn de eigen interface van de app, gemaakt met deze code, genomen in een voorschouwmodus. De weergegeven paden en bestanden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), loopt een korte **Start setup** door alle instellingen, één scherm tegelijk. Er verandert niets tenzij jij iets wijzigt; **Start setup overslaan** laat alles zoals het is, en Instellingen → Start setup → **Start setup opnieuw uitvoeren** toont het opnieuw. **Vragen bij afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst vragen.

## Ruimte

Kies een schijf (of **Een map scannen…**, of **Alle schijven scannen**) en druk op **Scannen**. In een breed venster heeft het scherm drie delen: links de schijven als kaarten met een balk (een klik toont de opgeslagen scan, of scant deze), de schijf in één oogopslag, de grootste mappen en de bewaarde scans; in het midden een gereedschaprij boven de mapstructuur; rechts de kaart, met daaronder de grootste bestanden en de soorten bestanden. **Kaart verbergen** vouwt de kaart in een strook met **Kaart tonen**, en de grootste bestanden en de soorten bestanden kunnen elk worden verborgen (de **Toon**-knoppen in de onderste regel, en Instellingen → Ruimtezicht). Twee weergaven (de **Basis / Gedetailleerd**-schakelaar, ook in Instellingen):

- **Basis:** een kaart van de map waarin je bent (elke vakje zo groot als de ruimte die het inneemt) en een lijst van wat erin staat, grootste eerst. Het mappad boven de kaart is een rij knoppen (de map waarin je bent in goud): elke knop gaat een niveau omhoog.
- **Gedetailleerd** (opgezet zoals WizTree): een mappadboom met % van de bovenliggende map, grootte, toegewezen grootte, items, bestanden, mappen en
  laatste wijziging; een bestandsweergave van de 20.000 grootste bestanden (met een filtervakje); elke extensie met zijn aandeel; en de kaart
  van alles, bestanden gekleurd op extensie. Rechtermuisknop op iets: Openen, Toon in map, Kopieer pad, Alleen deze
  map scannen, Verwijderen….
- **Elke schijf en map die je scant wordt bewaard** (de laatste scan, gecomprimeerd, in de eigen instellingenmap van aGoldenStorage op
  deze computer), zodat ze weer worden getoond zonder te scannen: **Gescand:** bovenaan lijst ze op, één klik toont er één. Ze worden
  alleen vergeten in Instellingen → **Opgeslagen scans** (niets op de Ruimte-pagina verwijdert er één): **Vergeten** naast er één (druk
  twee keer), of **Vergeten** voor alles. **Deze opgeslagen scans bevatten de volledige paden en namen van
  je bestanden en mappen. Ze verlaten deze computer nooit** en niets anders leest ze.
- Windows: schijven worden per letter (C:, D:…) vermeld zonder hun namen. Een paar mappen die tot Windows zelf behoren worden
  uitgesloten van een schijfscan (Prullenbak, System Volume Information, update-resten); mappen die het niet kan lezen worden geteld
  aan het einde. Om die ook te lezen, sluit aGoldenStorage, rechtermuisknop erop en kies **Uitvoeren als administrator** (Windows vraagt
  eerst). De app vraagt nooit zelf om administratierechten.
- **Ruimte op de schijf:** Toegekend en **Verschil** tonen de echte ruimte van elk bestand op de schijf: gecomprimeerde bestanden (getoond in
  blauw) nemen minder in dan hun grootte, dunne bestanden alleen hun gevulde delen, de kleinste bestanden niets (ze worden bewaard in
  de bestandstabel van de schijf), en elk ander bestand de rest van zijn laatste cluster. Na een scan zegt de onderstaande regel wat
  compressie bespaart en hoeveel er wordt ingenomen bovenop de grootte van de bestanden. Op Windows komt dit van de eigen lezer van de app
  (`agsread.exe`, zie **Programma's die het start**). **Instellingen → Bezig met het lezen van de schijven:** **Normaal** (elke gebruiker, de standaard)
  of **Snel** (leest de bestandstabel van een hele NTFS-schijf direct, zoals WizTree; alleen wanneer de app als administrator draait,
  anders de normale manier).
- **Groottes** worden afgerond op de manier zoals Windows' Eigenschappen ze toont (352.878 bytes: 344 KB); beweeg de muis erover voor de exacte
  bytes. **Kolommen:** sleep de rechterrand van een kolomtitel om deze breder of smaller te maken (wordt op deze computer bewaard; dubbelklik
  op de rand voor de gebruikelijke breedte); brede kolommen scrollen zijwaarts met hun titels.

## Zoeken

- **Elke bestands- en mapnaam op de schijven die u kiest,** wordt doorzocht terwijl u typt (zoals Everything). Druk op **Maak de lijst** voor een schijf: de app leest de namen één keer (of een Ruimte-scan doet dit, als u *Ruimte scans maken ook de zoeklijst aan* inschakelt, uit). De lijsten worden gecomprimeerd bewaard in de eigen instellingenmap van de app; **Houd de zoeklijsten up-to-date** (uit) maakt ze automatisch opnieuw aan. **Deze lijsten bevatten de volledige paden en namen van uw bestanden:** ze verlaten nooit deze computer. **Reset de app** (Gevarenzone) verwijdert ze samen met de instellingenmap.
- **Zoekwoorden:** exacte woorden, `-woord` om uit te sluiten, `a|b`, `*` en `?`, `ext:`, `size:`, `alloc:`, `path:`, `map:` / `bestand:`, `case:`, `regex:` en meer. Typefilters en sorteerbare kolommen.
- **Sleutels:** Ctrl+F springt naar het vak; Enter opent het bestand, Ctrl+Enter toont het in de map, Ctrl+C kopieert het pad.
- **Terwijl een lijst wordt gemaakt,** toont een regel de schijf, het aantal namen tot nu toe, de tijd en **Stoppen**; daarna geeft het aan hoe het ging (voltooid, gestopt, of waarom het mislukte). ✕ verbergt het.

## Opruimen

**Hoe veilig elk item is:** elke ongewenste plaats en elk bestand in Groot & oud en Dubbele bestanden toont een van vier woorden, overal hetzelfde: **Veilig**, **Meestal veilig**, **Let op** of **Niet tenzij je het weet**, en een **Na:**-regel (wat er gebeurt na het verwijderen). Ongewenste plaatsen worden gelabeld op basis van wat ze zijn; bestanden op basis van hun type en locatie (een installer in Downloads is *Meestal veilig*; foto's, video's, documenten, archieven en schijfimages zijn *Let op*; programmabestanden, speldata, `.dll` / `.sys`-bestanden en alles in Windows, Program Files of ProgramData is *Niet tenzij je het weet*). Deze labels zijn ingebouwd: ze werken offline en vinken nooit iets aan of uit.

**✨ Vraag AI (optioneel, AI start op Uit):** alleen als je een AI kiest in **Instellingen → AI/Internet → Wie antwoordt ✨** (**Claude** met je eigen sleutel, **OpenRouter** met je eigen sleutel, **Andere dienst**: een OpenAI-compatibel adres en sleutel die je intypt, of **Op deze PC (Ollama)**, waarbij niets je computer verlaat), verschijnt er een **✨ Vraag AI**-knop bij elk item. Als je deze indrukt, verschijnt er eerst een pop-up met **exact** wat er wordt verzonden en naar welke AI, en er gaat niets door totdat je ja zegt. Wat er wordt verzonden: het type item, de grootte en het aantal bestanden, en een afgekorte map (je gebruikersmap wordt `%USERPROFILE%` of `~`; alleen bekende mappen worden behouden, alles else wordt `…`). Je gebruikersnaam, mappen van jou en bestandsnamen worden nooit verzonden. De AI antwoordt wat het is (Claude kan ook het web doorzoeken, tot 3 zoekopdrachten), welk programma het maakt, hoe veilig het is, wat er na het verwijderen gebeurt en wat je eerst moet doen, met de pagina's die het gebruikte als links die in je browser openen. Het antwoord is alleen advies: er wordt niets door aangevinkt of verwijderd. Met Claude, OpenRouter of een andere betaalde dienst kost elk antwoord (en elke webzoekopdracht) een klein bedrag op je eigen account daar; Op deze PC (Ollama) kost niets.

**Wees hier voorzichtig.** Elk type heeft zijn eigen risico, bijvoorbeeld:
- **Ongewenste bestanden:** programma's bouwen deze zelf opnieuw op, maar de eerste start na een opruiming kan trager zijn (caches, shader caches), en sommige programma's moeten mogelijk dingen opnieuw laden. Het wissen van de cache van een browser houdt je normaal gesproken aangemeld (cookies worden niet verwijderd); het wissen van de cache van een chatapp (Discord, Slack, Teams) zorgt ervoor dat het afbeeldingen en bestanden opnieuw downloadt terwijl je scrolt (sluit deze eerst).
- **Restanten:** een map kan onbruikt lijken en toch tot iets behoren: een draagbaar programma, de saves van een spel, een programma dat geïnstalleerd is zonder een verwijderingstoepassing. Gebruik eerst **Bekijk inhoud**.
- **Groot & oud:** een oud bestand kan nog steeds iets zijn dat je nodig hebt (een schijfbeeld, een installatieprogramma dat je niet opnieuw kunt downloaden, een video die je nooit hebt gebackupt).
- **Dubbele bestanden:** een programma kan een eigen kopie van een bestand in zijn eigen map nodig hebben. Verwijder dubbele bestanden onder je eigen bestanden (afbeeldingen, video's, downloads), niet in programmamappen of spellen.
- **Vervang door harde links:** de eigen data van de aangevinkte kopieën wordt vervangen, niet naar de Prullenbak gestuurd. Een programma dat later een naam wijzigt, wijzigt elke naam. Alleen voor bestanden die nooit veranderen.
- **Definitief verwijderen** (uit) slaat de Prullenbak over: niets kan daarna nog worden teruggehaald.

**Er wordt niets verwijderd zonder zijn lijst van bestanden, en niets in een lijst wordt aangevinkt totdat je het aanvinkt.** Verwijderde bestanden gaan
naar de Prullenbak (Linux: de Prullenbak), tenzij je **Instellingen → Definitief verwijderen** (uit) inschakelt. Windows zelf verwijdert
een bestand definitief als het het niet in de Prullenbak kan plaatsen (op een USB-stick of een netwerkstation, of groter dan de Prullenbak kan
bevatten); aGoldenStorage beslist dat niet.

- **Ongewenste bestanden:** caches en restanten die programma's zelf opnieuw opbouwen, elk met hun grootte: tijdelijke bestanden (alleen die die een dag niet zijn aangeraakt), Windows Update downloads, Delivery Optimization, crash dumps en foutrapporten, de volledige geheugendump, de miniaturencache, graphics shader caches (NVIDIA, AMD, Intel, DirectX), de caches van Brave, Chrome en Edge, de caches van Firefox en Vivaldi, de caches van Discord, Slack en Teams, de caches van VS Code, downloadcaches voor ontwikkelaars (npm, pip, Yarn), downloadrestanten en shader caches van Steam, de webcaches van Steam en de Epic Games Launcher, restanten van de NVIDIA driver installer, oude opstartlogs van Windows (Linux: de miniaturencache, ~/.cache, de cache van npm, restanten en shader caches van Steam). Een plaats aanvinken opent de lijst van elk bestand dat het bevat, allemaal niet aangevinkt: vink de bestanden aan die je wilt verwijderen (**Alles aanvinken** en een zoekveld helpen). Tijdelijke bestanden van Windows, Windows Update downloads, Delivery Optimization, de volledige geheugendump, restanten van de NVIDIA driver installer en oude opstartlogs van Windows hebben administratieve rechten nodig (zie hierboven); zonder die rechten worden ze wel vermeld, maar kunnen ze niet worden opgeschoond. De Prullenbak / Papierkorf zelf staat niet op de lijst: leeg deze vanuit Windows of je bestandsbeheer.
- **Restanten:** mappen die achterblijven van dingen die niet meer zijn geïnstalleerd: Steam-spelmappen, shader caches, Proton-data (saves kunnen erin zitten!), onvoltooide downloads en Workshop-items van games die weg zijn; op Windows, mappen in AppData, ProgramData en Program Files die niet overeenkomen met een geïnstalleerd programma, Microsoft Store-app of Startmenu-item. Een map die in de laatste 30 dagen is gebruikt, wordt overgeslagen tenzij je dat aanzet: zowel de eigen datum ervan als het nieuwste bestand tot drie niveaus diep erin worden bekeken, omdat een datamap er jaren oud uit kan zien terwijl de bestanden erin elke dag veranderen (hetzelfde geldt voor een Steam-spelmap waar Steam geen record van heeft). Nooit vermeld: een map met recente bestanden erin, de map van een Microsoft Store-app, een spelmap in gebruik, een map waar een draaiend programma of een service vanaf draait, en de spellibraries van Epic, GOG, Ubisoft, EA en Xbox. De zoekopdracht wordt in de achtergrond uitgevoerd met de voortgang weergegeven (het venster blijft bruikbaar) en **Stoppen** beëindigt deze. **Bekijk de inhoud** voordat je er een verwijdert: er wordt niets voor je aangevinkt. Op Windows leest het vinden van geïnstalleerde programma's de verwijderlijst en de lijst van Store-apps in het register (`reg query`, alleen-lezen).
- **Groot & oud:** de grote bestanden van de laatste scan, op grootte en op hoe lang het geleden is dat ze zijn gewijzigd, plus oude installers, schijfimages en archieven in Downloads. Niets aangevinkt.
- **Dubbele bestanden:** bestanden met exact dezelfde inhoud (zelfde grootte, dan dezelfde eerste 64 KB, dan hetzelfde volledige bestand), in een map die je kiest. Alleen bestanden van 1 MB of groter worden vergeleken (het scherm zegt dit; **Instellingen → Dubbele bestanden** wijzigt dit, tot 100 KB). **Nieuwste behouden** of **Oudste behouden** vinkt alles behalve één van elk aan wanneer je erop drukt; het laat je nooit toe om elke kopie te verwijderen. Harde links (één bestand onder meer dan één naam) tellen niet als kopieën: elk bestand wordt één keer vermeld, en een die andere namen heeft, zegt dat het verwijderen ervan niets vrijgeeft. **Vervang door harde links** (Windows en Linux, naast **Verwijder de geselecteerde items**) maakt van elke aangevinkte kopie een andere naam van de kopie die in zijn groep wordt bewaard: één bestand op de schijf onder elke naam, elke naam op zijn plaats. Het vraagt eerst en waarschuwt: **alleen voor bestanden die worden gelezen en nooit worden gewijzigd** (installers, foto's, video's, muziek, archieven): een wijziging die via één naam wordt gemaakt, verschijnt onder elke naam, en een programma dat opslaat door een nieuw bestand te schrijven, splitst ze weer in kopieën; niet voor documenten die je bewerkt, spelsaves, instellingen of databases. Elk wordt eerst opnieuw gecontroleerd (nog steeds een gewoon bestand, byte voor byte hetzelfde); de eigen gegevens van de aangevinkte kopie worden vervangen (niet verplaatst naar de Prullenbak / Papierkorf) en het krijgt de datums van de bewaarde kopie. Alleen op hetzelfde station als de bewaarde kopie, en op stations die dat kunnen (NTFS, Linux-stations). **✦ Stel harde links voor** vinkt de kopieën aan die geschikt zijn hiervoor en schrijft waarom op elke groep. Aanbevolen: groepen waar elke kopie een bestand is dat alleen wordt gelezen (video's, foto's, muziek, archieven, installers, schijfimages, PDF's en e-books, lettertypen) en op hetzelfde station. Onaangetast, met de reden weergegeven: alles in een Windows- of programmamap, spel- en programmadata (een update kan het op de plaats veranderen, wat elke kopie zou veranderen), kopieën op verschillende stations, en alles dat mogelijk kan worden bewerkt. Het behoudt de kopie die al de meeste namen heeft, dan de oudste. Het vinkt alleen aan: niets wordt vervangen totdat je op **Vervang door harde links** drukt en ja zegt.
- **Verbergen** (Restanten, Groot & oud, Dubbele bestanden): **Verbergen** op een regel laat het voortaan buiten de lijsten, en **Alles verbergen: Veilig / Meestal veilig / Voorzichtig / Niet tenzij je het weet** laat elk bestand met dat label buiten (druk opnieuw om ze te tonen). **Verborgen (n)** vermeldt wat je één voor één hebt verborgen, met een zoekfunctie, **Opnieuw tonen** en **Alles opnieuw tonen**. Niets is verborgen totdat je het doet, en verbergen verandert niets op de schijf.

Niet in aGoldenStorage: registeropruiming, verwijderen van vooraf geïnstalleerde apps, Systeemherstelpunten, Windows.old, het paginabestand en het slaapstandbestand. Het raakt geen van die aan.

## Splitsen

Snijt één groot bestand, of een hele map, in delen die op verschillende schijven kunnen staan, en zet het later weer samen.
Het tabblad gaat stap voor stap: **wat te splitsen**, **deelgrootte**, **waar de delen naartoe gaan**, en dan wordt het opgesplitst. Er wordt niets ergens naartoe gestuurd.

- **Onderdeelgrootte**: 4 GB (net onder wat een FAT32 USB-stick of geheugenkaart kan bevatten), 25 GB, **Vul elke schijf** (één deel zo groot als de vrije ruimte van elke aangevinkte schijf toelaat), een aantal gelijke delen, of een eigen grootte (vanaf 1 MB).
- **Waar de delen naartoe gaan**: vink schijven aan, of voeg mappen toe. **Op basis van vrije ruimte** vult de eerste en gaat door met de volgende, **Gelijkmatig** wisselt af, **Handmatig** laat je invoeren hoeveel delen er op elk van hen komen. Een gele streep op de balk van elke schijf toont de ruimte die de delen in beslag zullen nemen; 64 MB blijft altijd vrij. Er is niets voor je aangevinkt.
- **Wat er wordt geschreven**: op elke schijf, een map `<name>.agsplit` met de delen van die schijf (`<name>.001`, `<name>.002`…) en een kleine `agsplit.json` die de hele set beschrijft: de naam, grootte en SHA-256-controlesom, en de bestandsnaam, grootte en SHA-256-controlesom van elk deel. Alleen namen: er staat geen map, geen schijf en geen gebruikersnaam in, zodat de delen zo aan iemand anders kunnen worden gegeven. De delen zijn gewone sneden: zet ze in de volgorde waarin ze staan aan elkaar en je hebt het bestand terug, zodat ze kunnen worden samengevoegd zonder deze app (`copy /b` op Windows, `cat` op Linux). Een map wordt als één standaard `.tar`-stroom gesneden (nooit naar de schijf geschreven); koppelingen erin worden overgeslagen.
- **Je gesplitste bestanden**: de app onthoudt waar hij delen heeft geschreven en kijkt daar zelf na; **Zoek opnieuw op alle schijven** kijkt ook op elke schijf (mappen met de naam `….agsplit`, tot twee mappen diep). Een schijf die niet is aangesloten, wordt weergegeven als ontbrekende delen, met de plaats waar elk van hen het laatst op deze computer is gezien. Zoekbalk; ✕ verbergt er één in de lijst (er wordt niets verwijderd).
- **Voeg samen**: elk deel wordt eerst gelezen en vergeleken met de controlesom; een ontbrekend of beschadigd deel wordt vernoemd, met de plaats, voordat er iets wordt geschreven. Het resultaat wordt vergeleken met de controlesom van het origineel, en nooit over iets geschreven dat er al is. **De delen controleren** doet het lezen zonder samen te voegen. **Voeg samen…** pakt elk deel of `agsplit.json` waar je naar wijst.
- **Opties** (allemaal uit totdat je ze aanzet; ook in Instellingen → Splitsen): **Lees de onderdelen terug nadat ze zijn geschreven**, **Verplaats het origineel naar de Prullenbak als het klaar is** (Linux: de Prullenbak; pas nadat elk deel is teruggelezen en overeenkomt, anders wordt het origineel nooit aangeraakt), **Open de map met onderdelen als het klaar is**.
- Het stoppen van een splitsing verwijdert de delen die tot dusver zijn geschreven. **De delen verwijderen…** vraagt eerst.
- Nog niet aanwezig: een wachtwoord, het eerst verkleinen, een reparatie-deel, en het verplaatsen van delen tussen schijven vanuit de app.

## Wat alleen werkt als administrator

Alles werkt zonder administratierechten. Als administrator (sluit aGoldenStorage, klik met de rechtermuisknop erop en kies **Uitvoeren als administrator**, of de **Uitvoeren als administrator**-schakelaar van [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) op de kaart ervan), kan aGoldenStorage ook:

- **Snel lezen van schijven** (Instellingen → Bezig met het lezen van de schijven → Snel): de bestandstabel van een volledige NTFS-schijf wordt direct gelezen (een volledige schijf in seconden).
- **Opschonen** van tijdelijke bestanden van Windows, Windows Update-downloaden, de Delivery Optimization-cache, de volledige geheugendump (`MEMORY.DMP`), restanten van de NVIDIA-driverinstallatie en oude opstartlogs van Windows.
- **Alleen mappen lezen die administratoren kunnen openen**, zodat Ruimte ze ook meetelt.

## Instellingen

Elke schakelaar staat standaard uit: Ruimte scans maken ook de zoeklijst aan, Houd de zoeklijsten up-to-date, Definitief verwijderen, Toon restanten die in de afgelopen 30 dagen zijn gebruikt, Minimaliseren en Sluiten naar het systeemvak, Start met Windows (Linux: Start wanneer ik inlog), Vraag voor het afsluiten, Controleer op updates wanneer de app opent, en Installeer direct wanneer ik op Controleer op updates druk. Het thema volgt de lichte of donkere instelling van je systeem totdat je er een kiest. **Bezig met het lezen van de schijven** is **Normaal** (Snel werkt alleen als beheerder). **Instellingen → AI/Internet:** **Internet** staat uit (terwijl het uit staat, gaat niets in de app online behalve updatecontroles, die hun eigen schakelaars hebben) en **Wie antwoordt ✨** staat op **Uit** (geen ✨-knop ergens, niets wordt ooit naar een AI gestuurd). **Back-up** staat uit. Logs worden alleen op deze computer bewaard.

- **In een breed venster** is elke groep een kaart, in 2 of 3 kolommen, met één zoekbalk bovenaan (die ook nabije matches vindt), en Updates en het Gevaarzone-gedeelte onderaan. **Waar de app staat** toont de .exe (AppImage) met **Toon** en **Verplaatsen…** (Start met Windows en de snelkoppelingen volgen dit).
- **Back-up (optioneel, uit):** het bewaaricon naast Instellingen. Een kopie van de instellingen van de app (je sleutels alleen in een met een wachtwoord vergrendelde kopie) gaat naar de plaatsen die je kiest: **een map** (mappen van OneDrive, Google Drive of Dropbox werken ook), **een USB-stick** (gekopieerd wanneer deze is aangesloten) of **WebDAV / Nextcloud** (alleen terwijl Internet aan staat), bij elke wijziging, een keer per dag of alleen wanneer je drukt. **Vergrendelen met een wachtwoord** versleutelt de kopie (AES-256-GCM, sleutel uit je wachtwoord met scrypt); **Vergelijken** toont wat een kopie zou wijzigen en **Terughalen** herstelt deze. Kopieën worden bewaard in `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) en de plaatsen die je hebt gekozen.
- **Logs:** de app houdt een korte lijst van zijn eigen fouten bij, alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB, één oudere bestand wordt bewaard; Reset leegt dit). Er wordt niets verzonden. **Mijn logs exporteren** bewaart een kopie waarbij eerst persoonlijke gegevens zijn verwijderd (je gebruikersnaam, de naam van deze computer, je home-map, e-mail- en internetadressen, sleutels) en toont deze voordat je deze opslaat.
- **Opzet starten:** een pad van stappen waar je doorheen kunt springen, met de instellingen van elke stap als grote kaarten met wat je hebt gewijzigd en **Ongedaan maken**, Terug en Volgende altijd zichtbaar.
- **Touchscreens:** veeg naar links of rechts om van tab te wisselen.

## Waar het zijn gegevens bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (de instellingen, opgeslagen scans, de zoeklijsten van Zoeken, je AI-sleutels als je er welke toevoegt, versleuteld, en `logs` met de eigen fouten), `Files` (bestanden die je kiest om op te slaan, tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd op de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde PC heeft het zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenStorage`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: niets hangt af van waar hij staat. Hij verplaatst
  zichzelf nooit.
- **Kom je van een eerdere versie:** de instellingen worden hier één keer vanuit `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`) verplaatst;
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en nog steeds
  bestanden bevat, blijft in gebruik (niets verplaatst zichzelf).
- **Sleutels en wachtwoorden (je AI-sleutels, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert het volgende keer opnieuw in).
  Eén die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat het wordt gelezen.
- **AI start op Uit en Internet staat uit.** Totdat je in Instellingen → AI/Internet een AI kiest, verschijnt er nergens in de app een ✨-knop en wordt er nooit iets naar een AI gestuurd.
- **Download:** `aGoldenStorage.exe` (Windows) of `aGoldenStorage.AppImage` (Linux, laat hem uitvoeren met `chmod +x`) van
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), of installeer hem vanuit [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Niets te installeren.

## Wat het op deze computer schrijft

Terwijl de app draait, zoekt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Force close** kiest (de open kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je de app daar klikt terwijl deze al open is (die komt dan naar voren). De app verwijdert het notitiebestand en leest er niets uit; het verwijdert ook een overgebleven bestand bij het opstarten. Er gaat niets online.

- De instellingen (met de lijst van bestanden en mappen die je hebt gekozen om te verbergen in Opruimen: hun volledige paden, alleen hier opgeslagen en nergens naartoe gestuurd, niet eens met **Ask AI**), opgeslagen scans, de zoeklijsten van Zoeken (`find\`), je AI-sleutels als je er een toevoegt (versleuteld) en de foutlog (`logs\`), in de `Settings` map
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Bestanden die je kiest om op te slaan gaan naar
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) tenzij je een andere map kiest.
- **Je bestanden, alleen wanneer je het vraagt:** opschonen (standaard de Prullenbak) en **Vervang door harde links** (de eigen gegevens van de aangevinkte kopieën worden vervangen).
- **Splitsen, alleen wanneer je het vraagt:** de delen en hun `agsplit.json`, in een map `<name>.agsplit` op elk station of in elke map die je aanvinkt; het samengevoegde bestand, waar jij kiest. Wat de app over hen onthoudt, staat in de `Settings` map, alleen op deze computer en nergens naartoe gestuurd (`split.json`): de mappen waar delen zijn geschreven of gevonden, de mappen die je aan de lijst hebt toegevoegd, de gesplitste bestanden die je hebt verborgen, en de map waar elk deel het laatst is gezien (zodat een deel op een station dat niet is aangesloten, met zijn plaats kan worden benoemd). **De delen verwijderen…** verwijdert ook de notities van die set.
- Opstarten met Windows (alleen als je het inschakelt): één item in de "bij aanmelden uitvoeren" lijst van je Windows-account.

## Waarmee het verbinding maakt

- **GitHub**, alleen als je op **Check for updates** drukt (of de automatische controle inschakelt): `github.com`, waar het adres van de "nieuwste release" van deze pagina naartoe wijst (de nieuwste versie) en, als je kiest om te updaten, de eenvoudige downloadlink van het bestand.
  GitHub telt een van beide niet mee in het per-uur limiet.
- **De AI die je kiest** (Instellingen → AI/Internet, start op Off), alleen als je op **✨ Ask AI** drukt en ja zegt op het pop-upvenster: de tekst die erin wordt getoond, met je sleutel. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Other service:** het adres dat je hebt ingetypt; **On this PC (Ollama):** `127.0.0.1:11434`, wat nooit je computer verlaat. Niets anders, en nooit vanzelf.
- Een bronlink onder het antwoord opent in je browser alleen als je erop klikt.
- **WebDAV / Nextcloud**, alleen als je Backup hebt ingeschakeld met een WebDAV plaats en Internet aan staat: de back-upkopie, naar het adres dat je hebt ingetypt.
- **De aGoldenHub kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub balk onderaan de app** (in eerste instantie uit) voegt een balk toe die door ze heen gaat. Beide zijn
  eenvoudige links: er wordt niets geladen of verzonden totdat je erop klikt.

## Programma's die het start

Geen script, en Windows PowerShell alleen voor **Force close** na je **Ja** (zie Pop-ups and command windows). Op Windows: `agsread.exe` voor elke scan (de eigen lezer van de app, gekopieerd van de app naar `C:\Users\<you>\aGolden\aGoldenStorage\bin` en vóór elke start gecontroleerd op basis van de SHA-256, gebouwd vanuit
`desktop/helper/AgsRead.cs` met de C#-compiler die bij Windows wordt geleverd: deze leest alleen bestandsgroottes, zonder venster;
met **Snel** en beheerdersrechten opent deze het station alleen-lezen om de bestandstabel te lezen) en wanneer het tabblad Splitsen de stations toont (`agsread.exe drives`: het letterteken, de naam, de grootte, de vrije ruimte en het bestandssysteem van elk station; er wordt niets op de stations geopend), `net.exe session` één keer (draait de app als beheerder?), `reg.exe query`
(alleen-lezen, voor Restanten), beide zonder venster, en, alleen wanneer je kiest om te updaten, één zichtbaar commandovenster
("aGoldenStorage wordt bijgewerkt", eerst aangekondigd door een pop-up in de app) dat wacht tot de app is gesloten, het nieuwe .exe op de plaats van het oude zet en het start. Op Linux: `df` (de stations) en `flatpak list` (voor Restanten).

## Bezig met verwijderen

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete your saved scans, Find's search lists and its settings, with your AI keys and its error log. **Files you saved stay** unless you tick the box below, and so do Backup's copies (`Backups`, and the plaatsen you picked): delete them yourself if you want them gone.

**Van de app:** Instellingen → **Danger zone** (donkerrood, ingeklapt totdat je het opent). Druk 3 keer op een knop, waarna de app
je nogmaals vraagt en precies toont wat er weggaat en wat blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset the app** leegt de `Settings`-map en opent deze opnieuw.
- **Uninstall** verwijdert de `Settings`- en `bin`-map, de snelkoppelingen en het opstarten met Windows (Linux: bij het aanmelden), en vertelt je
  waar het .exe-bestand zich bevindt (dit wordt alleen ook verwijderd als het zich in de map van de app bevindt; verwijder het anders zelf).
  **Files you saved stay**, tenzij je **Also delete my saved files (N files, X MB)** aanvinkt (standaard niet aangevinkt). Een map die
  je zelf hebt gekozen blijft altijd. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenStorage.exe` waar je het ook hebt geplaatst, daarna `C:\Users\<you>\aGolden\aGoldenStorage`
(de `Files`-map daarin bevat wat je hebt opgeslagen: bewaar het als je het wilt). Als je *Start with Windows* hebt ingeschakeld, schakel dit eerst uit.

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenStorage.AppImage`, daarna `~/aGolden/aGoldenStorage`. Als je *Start when I sign in* hebt ingeschakeld,
schakel dit eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeemkeyring is opgeslagen, blijft daar tot je deze verwijdert
met de keyring-app van je desktop.

## Pop-ups en commando-vensters

Elke vraag en bericht is een eigen pop-up van de app, met een eigen uiterlijk. Een commando-venster verschijnt alleen in twee gevallen, en een pop-up in de app geeft dit eerst aan, met wat het doet: tijdens het installeren van een update (**Bijwerken naar v…**, **Force update**, of **Direct installeren wanneer ik op Controleer op updates druk**: het eigen commandoprompt van Windows wacht tot de app is gesloten, plaatst de nieuwe versie ter vervanging van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset the app** / **Uninstall** in de Danger zone (het voltooit de klus zodra de app is gesloten).

**Force close** (biedt zich aan wanneer je een tweede kopie opent terwijl er al één open is): als de open kopie als beheerder wordt uitgevoerd en Windows het sluiten weigert, verschijnt er een pop-up die dit meldt en eerst om bevestiging vraagt. Pas na **Ja** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont hierbij zijn eigen vraag) en die kopie te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Afsluiten …?** (getoond wanneer **Vragen vóór afsluiten** is ingeschakeld) heeft een **Niet opnieuw vragen**-vakje: als je dit vakje aanvinkt en op **Afsluiten** drukt, wordt **Vragen vóór afsluiten** uitgeschakeld, en Instellingen schakelt het weer in. Geen ander pop-upvenster heeft zo'n vakje; het Gevaarzone-gedeelte en alles wat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op GitHub's eigen machines (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 and VirusTotal:** elke release vermeldt de SHA-256 van elk bestand en linkt naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Geen logserver:** de app heeft geen adres om logs of rapporten naar te sturen.

## Bouw het zelf

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Licentie

MIT, zie [LICENSE](LICENSE). Een hobbyproject, verstrekt zoals het is, zonder garantie.
