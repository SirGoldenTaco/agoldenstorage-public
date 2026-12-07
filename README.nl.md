<!-- source-sha256: 0308ee229c378500cc8beb5359d12441d3aab3ee83c81d5c2ab97375f8e8ced0 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenStorage

Wat neemt ruimte in op je schijven, het opschonen ervan en het opsplitsen van een groot bestand over meerdere schijven. Voor Windows en Linux. Alles blijft op je computer: er wordt niets
naar ergens anders gestuurd.

> [!WARNING]
> **Gebruik je dit verkeerd, dan kun je bestanden verwijderen die je nodig hebt of een programma beschadigen.** Opschonen stuurt bestanden standaard naar de Prullenbak (Linux: de Vuilnisbak), maar **Definitief verwijderen** en **Vervangen door harde links** slaan deze stap over. Windows verwijdert definitief wat de Prullenbak niet kan bevatten (bestanden op een USB-stick of een netwerkstation, of te groot voor de Prullenbak), en als administrator kan het de eigen mappen van Windows opschonen. aGoldenStorage vinkt nooit iets voor je aan. Lees wat elk item is en hoe veilig het is om te verwijderen voordat je gaat opschonen, haal het vinkje weg bij alles waar je niet zeker van bent, en maak een back-up van bestanden die je niet kunt verliezen.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven staan of wat stijf klinken. Correcties zijn welkom (open een issue).

De app opent in de taal van uw apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat u kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt geschreven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Opruimen → Ongewenste bestanden (niets aangevinkt)"></a><br><b>Opruimen → Ongewenste bestanden (niets aangevinkt)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Instellingen (alles uit)"></a><br><b>Instellingen (alles uit)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Ruimte (Gedetailleerd, een fictieve map)"></a><br><b>Ruimte (Gedetailleerd, een fictieve map)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Splitsen → waar de delen naartoe gaan (verzonnen schijven)"></a><br><b>Splitsen → waar de delen naartoe gaan (verzonnen schijven)</b></td></tr>
</table>

<sub>De screenshots zijn de eigen interface van de app, gemaakt met deze code, genomen in een preview-modus. De weergegeven paden en bestanden zijn fictief (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Start setup** elke instelling, één scherm per keer. Er verandert niets tenzij je het verandert; **Sla de start setup over** laat alles zoals het is, en Instellingen → Start setup → **Voer de start setup opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## Space

Kies een schijf (of **Scan een map…**) en druk op **Scan**. Twee weergaven (de **Basic / Detailed** schakelaar, ook in Instellingen):

- **Basic:** een plattegrond van de map waarin je je bevindt (elke box even groot als de ruimte die het inneemt) en een lijst van wat erin zit, van groot naar klein.
- **Detailed** (ingedeeld zoals WizTree): een mappenboom met % van de bovenliggende map, grootte, toegewezen grootte, items, bestanden, mappen en laatste wijziging; een bestandsoverzicht van de 20.000 grootste bestanden (met een filtervak); elke extensie met zijn aandeel; en de plattegrond van alles, bestanden gekleurd per extensie. Klik met de rechtermuisknop op iets: Openen, Tonen in map, Pad kopiëren, Scan alleen deze map, Verwijderen….
- **Elke schijf en map die je scant wordt bewaard** (de laatste scan, gecomprimeerd, in de eigen instellingenmap van aGoldenStorage op deze computer), zodat deze opnieuw wordt weergegeven zonder opnieuw te scannen: **Gescand:** bovenaan staan ze opgesomd, één klik toont er één. Ze worden alleen vergeten in Instellingen → **Opgeslagen scans** (niets op de Ruimte-pagina verwijdert er één): **Vergeten** naast er één (druk er twee keer op), of **Vergeten allemaal** voor alles. **Deze opgeslagen scans bevatten de volledige paden en namen van je bestanden en mappen. Ze verlaten deze computer nooit** en niets anders leest ze.
- Windows: schijven worden weergegeven op letter (C:, D:…) zonder hun namen. Enkele mappen die tot Windows zelf behoren, worden weggelaten uit een schijfscan (Prullenbak, Systeemvolume-informatie, update-resten); mappen die het niet kan lezen, worden aan het einde geteld. Om die ook te lezen, sluit je aGoldenStorage, klik er met de rechtermuisknop op en kies je **Als administrator uitvoeren** (Windows vraagt eerst). De app vraagt nooit zelf om beheerdersrechten.
- **Ruimte op de schijf:** Toegewezen en **Verschil** tonen de werkelijke ruimte die elk bestand op de schijf inneemt: gecomprimeerde bestanden (weergegeven in blauw) nemen minder ruimte in dan hun grootte, sparse bestanden alleen hun gevulde delen, de kleinste bestanden geen (ze worden bewaard in de bestandstabel van de schijf) en elk ander bestand de rest van zijn laatste cluster. Na een scan zegt de onderste regel hoeveel compressie bespaart en hoeveel ruimte er meer wordt gebruikt dan de grootte van de bestanden. Op Windows komt dit van de eigen lezer van de app (`agsread.exe`, zie **Programma's die het start**). **Instellingen → Schijven lezen:** **Normaal** (elke gebruiker, de standaard) of **Snel** (leest direct de bestandstabel van een hele NTFS-schijf, zoals WizTree; alleen als de app als administrator wordt uitgevoerd, anders de normale manier).
- **Grootten** worden naar beneden afgerond zoals Windows' Eigenschappen ze weergeven (352.878 bytes: 344 KB); houd er een aan om de exacte bytes te zien. **Kolommen:** sleep de rechterrand van een kolomtitel om deze breder of smaller te maken (wordt op deze computer bewaard; dubbelklik op de rand voor de gebruikelijke breedte); brede kolommen scrollen horizontaal met hun titels.

## Find

- **Elke bestands- en mapnaam op de schijven die je kiest,** wordt doorzocht terwijl je typt (zoals Everything). Druk op **Maak de lijst** voor een schijf: de app leest de namen één keer (of een Space scan doet dit, als je *Space scans maken ook de zoeklijst* inschakelt, uit). De lijsten worden gecomprimeerd bewaard in de eigen instellingenmap van de app; **Houd de zoeklijsten up-to-date** (uit) maakt ze zelf opnieuw. **Deze lijsten bevatten de volledige paden en namen van je bestanden:** ze verlaten deze computer nooit. **Reset de app** (Gevaarlijk gebied) verwijdert ze samen met de instellingenmap.
- **Zoekwoorden:** exacte woorden, `-woord` om uit te sluiten, `a|b`, `*` en `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` en meer. Soort filters en sorteerbare kolommen.
- **Toetsen:** Ctrl+F springt naar het vak; Enter opent het bestand, Ctrl+Enter toont het in zijn map, Ctrl+C kopieert het pad.
- **Terwijl een lijst wordt gemaakt,** toont een regel de schijf, het aantal namen tot nu toe, de tijd en **Stop**; daarna wordt aangegeven hoe het ging (klaar, gestopt of waarom het mislukte). ✕ verbergt het.

## Clean up

**Hoe veilig elk item is:** elke rommelplek en elk bestand in Groot & oud en Duplicaten toont één van vier woorden, overal hetzelfde: **Veilig**, **Meestal veilig**, **Voorzichtig** of **Niet tenzij je het weet**, en een **Na:** regel (wat er gebeurt na het verwijderen). Rommelplekken worden gelabeld door wat ze zijn; bestanden door hun soort en waar ze zich bevinden (een installatieprogramma in Downloads is *Meestal veilig*; afbeeldingen, video's, documenten, archieven en schijfkopieën zijn *Voorzichtig*; programma bestanden, de data van een spel, `.dll` / `.sys` bestanden en alles in Windows, Program Files of ProgramData is *Niet tenzij je het weet*). Deze labels zijn ingebouwd: ze werken offline en vinken of deactiveren nooit iets.

**✨ Vraag Claude (optioneel, uit):** wanneer je je eigen Claude API-sleutel in **Instellingen → Claude** hebt gezet, verschijnt er een **Vraag Claude** knop bij elk item. Door erop te drukken, verschijnt eerst een pop-up met **precies** wat er verstuurd zal worden, en er gaat niets totdat je op **Verstuur naar Claude** drukt. Wat er verstuurd wordt: het soort item, de grootte en het aantal bestanden, en een verkorte map (je gebruikersmap wordt `%USERPROFILE%` of `~`; alleen bekende mapnamen worden behouden, alles anders wordt `…`). Je gebruikersnaam, mapnamen van jezelf en bestandsnamen worden nooit verstuurd. Claude kan het web doorzoeken (tot 3 zoekopdrachten) en antwoorden wat het is, welk programma het maakt, hoe veilig het is, wat er daarna gebeurt en wat je eerst moet doen, met de gebruikte pagina's als links die in je browser openen. Het antwoord is slechts advies: er wordt niets aangevinkt of verwijderd door Claude. Elk antwoord en elke webzoekopdracht kost een klein bedrag op je eigen Anthropic-account.

**Wees hier voorzichtig.** Elk type heeft zijn eigen risico, bijvoorbeeld:
- **Rommel:** programma's bouwen deze zelf opnieuw op, maar de eerste start na een opschoning kan langzamer zijn (caches, shader caches), en sommige programma's moeten mogelijk dingen opnieuw laden. Het wissen van de cache van een browser houdt je normaal gesproken ingelogd (cookies worden niet verwijderd); het wissen van de cache van een chat-app (Discord, Slack, Teams) zorgt ervoor dat afbeeldingen en bestanden opnieuw worden gedownload terwijl je scrollt (sluit deze eerst).
- **Restanten:** een map kan ongebruikt lijken, maar nog steeds ergens toe behoren: een draagbaar programma, de opgeslagen gegevens van een spel, een programma dat zonder een verwijderingsitem is geïnstalleerd. Gebruik eerst **Bekijk binnenin**.
- **Groot en oud:** een oud bestand kan nog steeds een bestand zijn dat je nodig hebt (een schijfkopie, een installatieprogramma dat je niet opnieuw kunt downloaden, een video die je nooit hebt geback-upt).
- **Dubbelen:** een programma heeft mogelijk zijn eigen kopie van een bestand in zijn eigen map nodig. Verwijder dubbelen onder je eigen bestanden (afbeeldingen, video's, downloads), niet in programma- of spelmappen.
- **Vervang door harde links:** de gegevens van de aangevinkte kopieën worden vervangen, niet naar de Prullenbak gestuurd. Een programma dat later een naam wijzigt, wijzigt elke naam. Alleen voor bestanden die nooit veranderen.
- **Definitief verwijderen** (uit) slaat de Prullenbak over: er kan niets meer worden teruggehaald daarna.

**Niets wordt verwijderd zonder de bijbehorende lijst met bestanden, en niets in een lijst is aangevinkt totdat je het zelf aanvinkt.** Verwijderde bestanden gaan
naar de Prullenbak (Linux: de Prullenmand), tenzij je **Instellingen → Definitief verwijderen** (uit) inschakelt. Windows verwijdert
zelf definitief een bestand dat het niet in de Prullenbak kan plaatsen (op een USB-stick of een netwerkstation, of groter dan de Prullenbak kan
bevatten); aGoldenStorage beslist dat niet.

- **Onzin:** caches en restbestanden die programma's zelf opnieuw opbouwen, elk met een eigen grootte: tijdelijke bestanden (alleen diegenen die een dag niet zijn aangeraakt), Windows Update downloads, Delivery Optimization, crash dumps en foutrapporten, het volledige geheugendump, de thumbnail cache, graphics shader caches (NVIDIA, AMD, Intel, DirectX), Brave's, Chrome's en Edge's caches, Firefox's en Vivaldi's caches, Discord's, Slack's en Teams' caches, VS Code's caches, ontwikkelaar download caches (npm, pip, Yarn), Steam's download restbestanden en shader caches, Steam's en de Epic Games Launcher's web caches, NVIDIA driver installer restbestanden, Windows' oude setup logs (Linux: de thumbnail cache, ~/.cache, npm's cache, Steam's restbestanden en shader caches). Het aanvinken van een plek
  opent de lijst met alle bestanden die het bevat, alles niet aangevinkt: vink de bestanden die je wilt verwijderen aan (**Alles aanvinken** en een zoekvak helpen).
  Windows' tijdelijke bestanden, Windows Update downloads, Delivery Optimization, het volledige geheugendump, NVIDIA driver installer restbestanden en Windows' oude setup logs vereisen administrator
  rechten (zie hierboven); zonder deze worden ze wel weergegeven, maar kunnen ze niet worden opgeschoond. De Prullenbak / Vuilnisbak zelf staat niet op de lijst:
  leeg deze vanuit Windows of je bestandsbeheerder.
- **Restbestanden:** mappen die achterblijven bij dingen die niet meer geïnstalleerd zijn: Steam game mappen, shader caches, Proton data (er kunnen saves in zitten!), onvoltooide downloads en Workshop items van games die weg zijn; op Windows, mappen in AppData, ProgramData en Program Files die niet overeenkomen met een geïnstalleerd programma of Startmenu-item (mappen die de laatste 30 dagen zijn gewijzigd worden overgeslagen, tenzij je dat inschakelt). **Bekijk de inhoud** voordat je er een verwijdert: niets is standaard aangevinkt.
  Op Windows leest het vinden van geïnstalleerde programma's de uninstall lijst in het register (`reg query`, alleen-lezen).
- **Groot & oud:** de grote bestanden van de laatste scan, gesorteerd op grootte en hoe lang geleden ze zijn gewijzigd, plus oude installers, schijfimages en archieven in Downloads. Niets is aangevinkt.
- **Dubbelingen:** bestanden met exact dezelfde inhoud (dezelfde grootte, dan de eerste 64 KB, dan het hele bestand),
  in een map die je kiest. Alleen bestanden van 1 MB of groter worden vergeleken (het scherm geeft dit aan; **Instellingen → Dubbelingen**
  verandert dit, tot 100 KB). **Houd de nieuwste** of **Houd de oudste** vinkt alles behalve één van elk aan wanneer je erop drukt; het
  staat je nooit toe om elke kopie te verwijderen. Harde links (één bestand onder meer dan één naam) worden niet als kopieën geteld: elk bestand
  wordt één keer weergegeven, en er staat bij dat het verwijderen ervan niets vrijmaakt.
  **Vervang door harde links** (Windows en Linux, naast **Verwijder de geselecteerde**) maakt van elke aangevinkte kopie een andere naam
  van de kopie die in de groep wordt bewaard: één bestand op de schijf onder elke naam, elke naam op zijn plaats. Het vraagt eerst en
  waarschuwt: **alleen voor bestanden die alleen worden gelezen en nooit worden gewijzigd** (installers, foto's, video's, muziek, archieven): een wijziging
  die via één naam wordt gedaan, verschijnt onder elke naam, en een programma dat opslaat door een nieuw bestand te schrijven, splitst ze weer in kopieën
  op; niet voor documenten die je bewerkt, game saves, instellingen of databases. Elk wordt opnieuw gecontroleerd (nog steeds een gewoon bestand,
  byte voor byte hetzelfde); de data van de aangevinkte kopie wordt vervangen (niet verplaatst naar de Prullenbak / Vuilnisbak) en neemt de
  datums van de bewaarde kopie over. Alleen op dezelfde schijf als de bewaarde kopie, en op schijven die dat kunnen (NTFS, Linux schijven).
  **✦ Aanbevolen harde links** vinkt de kopieën aan die hiervoor geschikt zijn en schrijft waarom bij elke groep. Aanbevolen: groepen
  waar elke kopie een bestand is dat alleen wordt gelezen (video's, foto's, muziek, archieven, installers, schijfimages, PDF's en
  e-books, lettertypen) en op dezelfde schijf. Met de reden weergegeven: alles in een Windows- of programmamap, game- en programmagegevens (een update kan het ter plekke wijzigen, wat elke kopie zou wijzigen), kopieën op verschillende schijven, en
  alles wat mogelijk bewerkt kan worden. Het houdt de kopie die al de meeste namen heeft, dan de oudste. Het vinkt alleen aan:
  er wordt niets vervangen totdat je op **Vervang door harde links** drukt en ja zegt.
- **Verbergen** (Restbestanden, Groot & oud, Dubbelingen): **Verbergen** op een rij sluit het uit van de lijsten vanaf nu, en **Verberg alles: Veilig / Meestal veilig / Voorzichtig / Niet tenzij je het weet** sluit elk bestand met dat label uit (druk nogmaals om ze te tonen). **Verborgen (n)** geeft één voor één weer wat je hebt verborgen, met een zoekfunctie, **Opnieuw tonen** en **Toon alles opnieuw**. Niets is verborgen totdat je het doet, en het verbergen verandert niets op de schijf.

Niet in aGoldenStorage: register opschonen, vooraf geïnstalleerde apps verwijderen, systeemherstelpunten, Windows.old, het paginabestand
en het sluimerbestand. Het raakt deze niet aan.

## Split

Snijdt één groot bestand, of een hele map, in delen die op verschillende schijven passen, en voegt het later weer samen.
Het tabblad werkt stap voor stap: **wat te splitsen**, **grootte van de delen**, **waar de delen naartoe gaan**, en splitst dan. Er wordt niets naar ergens anders verzonden.

- **Part grootte**: 4 GB (net onder wat een FAT32 USB-stick of geheugenkaart kan bevatten), 25 GB, **Vul elke schijf** (één part zo groot
  als de beschikbare ruimte van elke aangevinkte schijf toestaat), een aantal gelijke parts, of je eigen grootte (vanaf 1 MB).
- **Waar de parts naartoe gaan**: vink schijven aan, of voeg mappen toe. **Op vrije ruimte** vult de eerste en gaat verder met de volgende,
  **Gelijkmatig** neemt om de beurt, **Handmatig** laat je typen hoeveel parts elke schijf krijgt. Een gele balk op elke schijf toont
  de ruimte die de parts zullen innemen; er blijft altijd 64 MB vrij. Er is niets voor je aangevinkt.
- **Wat er geschreven wordt**: op elke schijf, een map `<name>.agsplit` met de parts van die schijf (`<name>.001`, `<name>.002`…) en een
  klein `agsplit.json` dat de hele set beschrijft: de naam, grootte en SHA-256 checksum, en de bestandsnaam, grootte en
  SHA-256 checksum van elke part. Alleen namen: er staan geen map-, schijf- of gebruikersnamen in, zodat de parts zo aan iemand anders
  gegeven kunnen worden. De parts zijn platte plakken: achter elkaar geplaatst in volgorde is het weer het bestand, dus ze kunnen
  gevoegd worden zonder deze app (`copy /b` op Windows, `cat` op Linux). Een map wordt als één standaard `.tar`-stream behandeld (nooit
  naar de schijf geschreven); links erin worden weggelaten.
- **Je gesplitste bestanden**: de app onthoudt waar hij parts heeft geschreven en kijkt daar automatisch; **Zoek opnieuw op alle schijven** kijkt ook op elke schijf (mappen met de naam `….agsplit`, tot twee mappen diep). Een niet-aangesloten schijf wordt weergegeven als ontbrekende parts, met waar elke part voor het laatst op deze computer te vinden was. Zoekvak; ✕ verbergt er één uit de lijst (er wordt niets verwijderd).
- **Voegen**: elke part wordt eerst gelezen en vergeleken met zijn checksum; een ontbrekende of beschadigde part wordt genoemd, met zijn plaats,
  voordat er iets geschreven wordt. Het resultaat wordt vergeleken met de checksum van het origineel, en nooit over iets heen geschreven dat
  er al staat. **Controleer de parts** leest zonder te voegen. **Voegen…** accepteert elke part of `agsplit.json` die je aanwijst.
- **Opties** (alles uit tot je het aanzet; ook in Instellingen → Splitsen): **De parts teruglezen nadat ze geschreven zijn**,
  **Het origineel naar de Prullenbak verplaatsen wanneer klaar** (Linux: de Prullenbak; alleen nadat elke part is teruggelezen en overeenkomt,
  anders wordt het origineel nooit aangeraakt), **De parts-map openen wanneer klaar**.
- Het stoppen van een splitsing verwijdert de tot nu toe geschreven parts. **De parts verwijderen…** vraagt eerst.
- Nog niet beschikbaar: een wachtwoord, eerst verkleinen, een reparatiepart en parts tussen schijven verplaatsen vanuit de app.

## Wat werkt alleen als administrator

Alles werkt zonder administratorrechten. Als administrator (sluit aGoldenStorage, klik er met de rechtermuisknop op en kies **Als administrator uitvoeren**, of de **Als administrator uitvoeren** schakelaar op de kaart van [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), kan aGoldenStorage ook:

- **Snelle schijf uitlezing** (Instellingen → Schijven uitlezen → Snel): de bestandstabel van een hele NTFS-schijf wordt direct uitgelezen (een hele
  schijf in seconden).
- **Windows' tijdelijke bestanden, Windows Update downloads, de Delivery Optimization cache, de volledige geheugendump** (`MEMORY.DMP`), NVIDIA driver installatie restanten en Windows' oude installatielogboeken **opschonen**.
- **Mappen lezen die alleen beheerders kunnen openen**, zodat Space ze ook meetelt.

## Instellingen

Elke schakelaar staat standaard aan: Space scant ook de zoeklijst, Houd de zoeklijsten up-to-date, Verwijder definitief, laat restanten zien die de laatste 30 dagen zijn gebruikt, Minimaliseer en sluit naar het systeem
vak, Start met Windows (Linux: Start wanneer ik inlog), Vraag voordat je afsluit, Controleer op updates wanneer de app opent, en
Installeer direct wanneer ik op Controleer op updates druk. Het thema volgt de lichte of donkere instelling van je systeem totdat je
er een kiest. **Schijven uitlezen** is **Normaal** (Snel werkt alleen als administrator). **Instellingen → Claude** is leeg: geen sleutel, geen Vraag Claude, niets wordt verzonden.

Instellingen → **Map van deze app** toont waar de app zich bevindt, met **Openen**.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (de instellingen, opgeslagen scans, zoeklijsten van Find, je Claude API-sleutel als je die toevoegt), `Files` (bestanden die je wilt opslaan, tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde pc heeft zijn eigen.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenStorage`.
- **Het .exe (of AppImage) kan in elke map staan** en je kunt het op elk moment verplaatsen: er hangt niets af van de locatie. Het verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden één keer verplaatst van `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een map met bestanden die een eerdere versie gebruikte en die nog bestanden bevat, blijft gebruikt worden (er wordt niets zelfstandig verplaatst).
- **Sleutels (je Claude API-sleutel) worden versleuteld bewaard:** op Windows met de eigen beveiliging van Windows voor je account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen terwijl de app draait, dus je voert het de volgende keer opnieuw in).
  Een sleutel die in een eerdere versie in platte tekst werd bewaard, wordt de eerste keer dat deze wordt gelezen versleuteld.
- **AI blijft uit het zicht totdat je het wilt.** Instellingen → **Toon AI-functies** staat standaard uit: totdat je het inschakelt, wordt er nergens in de app iets over AI weergegeven, zijn alle AI-instellingen uitgeschakeld en wordt er nooit iets naar een AI gestuurd.
- **Download:** `aGoldenStorage.exe` (Windows) of `aGoldenStorage.AppImage` (Linux, geef het uitvoerrechten met `chmod +x`) van
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Er hoeft niets geïnstalleerd te worden.

## Wat er op deze computer geschreven staat

Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij bijwerkt, de-installeert of de app sluit, of door een tweede kopie van deze app wanneer je **Forceer sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets uit; hij verwijdert ook een achtergebleven notitie bij het opstarten. Er gaat niets online.

- Zijn instellingen (met de lijst met bestanden en mappen die je hebt gekozen om te verbergen in Opruimen: hun volledige paden, alleen hier opgeslagen en nergens anders heen gestuurd, zelfs niet met **Vraag Claude**), opgeslagen scans, de zoeklijsten van Zoeken (`find\`) en je Claude API sleutel als je die toevoegt (versleuteld), in zijn `Settings` map
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Bestanden die je wilt opslaan gaan naar
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) tenzij je een andere map kiest.
- **Jouw bestanden, alleen wanneer je dat vraagt:** opruimen (Prullenbak standaard) en **Vervangen door harde links** (de gegevens van de aangevinkte kopieën worden vervangen).
- **Splitsen, alleen wanneer je dat vraagt:** de delen en hun `agsplit.json`, in een map `<name>.agsplit` op elke schijf of map die je hebt aangevinkt; het samengevoegde bestand, waar je kiest. Wat de app zich herinnert van deze delen staat in zijn `Settings` map, alleen op deze computer en nergens anders heen gestuurd (`split.json`): de mappen waar delen zijn geschreven of gevonden, de mappen die je aan de lijst hebt toegevoegd, de verborgen gesplitste bestanden en de map waarin elk deel voor het laatst is gezien (zodat een deel op een niet-aangesloten schijf kan worden benoemd met zijn plaats). **Verwijder de delen…** verwijdert ook de notities van die set.
- Starten met Windows (alleen als je het inschakelt): één vermelding in de "starten bij aanmelden" lijst van je Windows account.

## Waarmee het verbinding maakt

- **GitHub**, alleen wanneer je op **Check for updates** drukt (of de automatische controle inschakelt): `github.com`, waar het adres van de "nieuwste release" van deze pagina naar verwijst (de nieuwste versie) en, wanneer je ervoor kiest om bij te werken, de directe downloadlink van het bestand. GitHub rekent geen van beide mee voor de uurgrens.
- **Anthropic** (`api.anthropic.com`), alleen als je je eigen Claude API-sleutel hebt toegevoegd en op **Ask Claude** drukt, en vervolgens op **Send to Claude**: de tekst die in het pop-upvenster wordt weergegeven, samen met je sleutel. Niets anders, en nooit op zichzelf.
- Een bronlink onder Claude's antwoord opent in je browser wanneer je erop klikt.
- **De aGoldenHub kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden apps, met een link naar [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub balk onderaan de app** (standaard uitgeschakeld) voegt een balk toe die erdoorheen gaat. Beide zijn gewone links: er wordt niets geladen of verzonden totdat je op een ervan klikt.

## Programma's die het start

No script, en Windows PowerShell alleen voor **Forceer sluiten** na uw **Ja** (zie Pop-ups en opdrachtvensters). Op Windows: `agsread.exe` voor elke scan (de eigen lezer van de app, gekopieerd van de app naar `C:\Users\<you>\aGolden\aGoldenStorage\bin` en gecontroleerd aan de hand van de SHA-256 vóór elke start, gebouwd vanuit
`desktop/helper/AgsRead.cs` met de C#-compiler die bij Windows wordt geleverd: deze leest alleen bestandsgroottes, zonder venster;
met **Snel** en beheerdersrechten opent het de schijf alleen-lezen om de bestandstabel te lezen) en wanneer het tabblad Splitsen de schijven weergeeft (`agsread.exe drives`: de letter, naam, grootte, vrije ruimte en bestandssysteem van elke schijf; er wordt niets op de schijven geopend), `net.exe session` één keer (wordt de app als beheerder uitgevoerd?) en `reg.exe query`
(alleen-lezen, voor Restanten), beide zonder venster, en, alleen wanneer u ervoor kiest om bij te werken, één zichtbaar opdrachtvenster
("aGoldenStorage bijwerken", eerst aangekondigd door een pop-up in de app) dat wacht tot de app sluit, de nieuwe .exe plaatst in plaats van de oude en deze start. Op Linux: `df` (de schijven) en `flatpak list` (voor Restanten).

## Removing it

> ⚠️ **Reset de app** en **Verwijderen** kunnen niet ongedaan worden: ze verwijderen je opgeslagen scans, Find's zoeklijsten en de instellingen, inclusief je Claude API-sleutel. **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je de onderstaande vakje aanvinkt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt tot je het opent). Druk 3 keer op een knop, dan vraagt de app het nog een keer en laat precies zien wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset de app** leegt de `Settings` map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten van Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (deze wordt ook verwijderd als hij zich in de app's map bevindt; anders moet je hem zelf verwijderen).
  **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd behouden. De app's map verdwijnt alleen als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenStorage.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenStorage`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je hem wilt behouden). Als je *Starten met Windows* hebt ingeschakeld, schakel dit dan eerst uit.

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenStorage.AppImage`, en vervolgens `~/aGolden/aGoldenStorage`. Als je *Starten bij inloggen* hebt ingeschakeld,
schakel dit dan eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar totdat je hem verwijdert met de keyring-app van je desktopomgeving.

## Pop-ups en opdrachtvensters

Elke vraag en bericht is een eigen pop-up van de app, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**): de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset de app** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één open staat): als het open exemplaar als administrator wordt uitgevoerd en Windows weigert het te sluiten, zegt een pop-up dit en vraagt eerst. Pas na **Ja** start de app één keer Windows PowerShell zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert vragen elke keer.

## Zelf controleren

- **The code:** alles waar de app op draait staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 en VirusTotal:** bij elke release wordt de SHA-256 van elk bestand vermeld en een link naar de VirusTotal scan (ongeveer 70 antivirus engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.

## Bouw het zelf

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, zie [LICENSE](LICENSE). Een hobbyproject, aangeboden zoals het is, zonder garantie.
