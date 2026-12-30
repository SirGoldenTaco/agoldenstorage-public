<!-- source-sha256: 71e22a0f5650334f99efc9d7a32890c92309572da4ddb90dad40e0cedb1a1081 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

Was Platz auf Ihren Laufwerken belegt, wie Sie es aufräumen und wie Sie eine große Datei auf mehrere Laufwerke aufteilen. Für Windows und Linux. Alles bleibt auf Ihrem Computer: Es wird nichts irgendwohin gesendet.

> [!WARNING]
> **Bei falscher Verwendung können Dateien gelöscht werden, die Sie benötigen, oder ein Programm beschädigt werden.** Das Aufräumen sendet Dateien standardmäßig in den Papierkorb (Linux: den Mülleimer), aber **Endgültig entfernen** und **Mit Hardlinks ersetzen** umgehen diesen. Windows löscht endgültig, was der Papierkorb nicht aufnehmen kann (Dateien auf einem USB-Stick oder einem Netzlaufwerk oder zu groß dafür), und als Administrator kann es die eigenen Ordner von Windows aufräumen. aGoldenStorage markiert nie etwas für Sie. Lesen Sie, was jeder Eintrag ist und wie sicher es ist, ihn zu entfernen, bevor Sie aufräumen, markieren Sie alles ab, von dem Sie nicht sicher sind, und behalten Sie eine Sicherung von Dateien, die Sie nicht verlieren können.

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle außer English wurden mit einem lokalen KI-Modell übersetzt und anschließend
geprüft: Einige Zeilen können auf English bleiben oder etwas steif klingen. Korrekturen sind willkommen (Issue öffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrer eigenen Bezeichnung geschrieben ist. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Aufräumen → Groß &amp; alt (ein erfundener Ordner, nichts angekreuzt)"></a><br><b>Aufräumen → Groß &amp; alt (ein erfundener Ordner, nichts angekreuzt)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Einstellungen (alles aus)"></a><br><b>Einstellungen (alles aus)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Speicherplatz (Detailliert, ein erfundener Ordner)"></a><br><b>Speicherplatz (Detailliert, ein erfundener Ordner)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Aufteilen → Was aufteilen (noch nichts ausgewählt)"></a><br><b>Aufteilen → Was aufteilen (noch nichts ausgewählt)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Oberfläche der App, erstellt aus diesem Code, aufgenommen im Vorschau-Modus. Die angezeigten Pfade und Dateien sind erfunden (`C:\Users\You\…`).</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt eine kurze **Start setup** nacheinander durch jede Einstellung, ein Bildschirm nach dem anderen. Es ändert sich nichts, es sei denn, Sie ändern es; **Skip the start setup** lässt alles so, wie es ist, und Einstellungen → Start setup → **Run the start setup again** zeigt es erneut an. **Ask before quitting** (Einstellungen, aus) sorgt dafür, dass das X und Beenden zuerst fragen.

## Speicherplatz

Wähle ein Laufwerk (oder **Ordner scannen…**, oder **Alle Laufwerke scannen**) und drücke **Scannen**. In einem breiten Fenster hat der Bildschirm drei Teile: links die Laufwerke als Karten mit einem Balken (ein Klick zeigt den gespeicherten Scan oder startet ihn), das Laufwerk auf einen Blick, seine größten Ordner und die gespeicherten Scans; in der Mitte eine Werkzeugleiste über dem Ordnerbaum; rechts die Karte, darunter die größten Dateien und die Dateitypen. **Karte ausblenden** faltet die Karte in einen Streifen mit **Karte anzeigen** ein, und die größten Dateien sowie die Dateitypen können jeweils ausgeblendet werden (die **Anzeigen**-Buttons in der unteren Zeile sowie Einstellungen → Speicherplatz-Ansicht). Zwei Ansichten (der **Einfach / Detailliert**-Umschalter, ebenfalls in den Einstellungen):

- **Einfach:** eine Karte des Ordners, in dem Sie sich befinden (jedes Feld so groß wie der Speicherplatz, den es belegt) und eine Liste dessen, was sich darin befindet, beginnend mit dem Größten. Der Ordnerpfad über der Karte ist eine Reihe von Schaltflächen (der aktuelle Ordner in Gold): Jede führt eine Ebene nach oben.
- **Detailliert** (angelegt wie WizTree): ein Ordnerbaum mit %-Anteil am übergeordneten Ordner, Größe, belegter Größe, Elementen, Dateien, Ordnern und letzter Änderung; eine Dateiansicht der 20.000 größten Dateien (mit einem Filterfeld); jede Dateiendung mit ihrem Anteil; und die Karte von allem, wobei Dateien nach Dateiendung eingefärbt sind. Rechtsklick auf alles: Öffnen, Im Ordner anzeigen, Pfad kopieren, Nur diesen Ordner scannen, Entfernen….
- **Jedes gescannte Laufwerk und jeder gescannte Ordner wird aufbewahrt** (sein letzter Scan, komprimiert, im eigenen Einstellungsordner von aGoldenStorage auf diesem Computer), sodass er ohne erneutes Scannen wieder angezeigt wird: **Gescannt:** oben listet sie auf, ein Klick zeigt einen an. Sie werden nur in Einstellungen → **Gespeicherte Scans** vergessen (nichts auf der Speicherplatz-Seite entfernt einen): **Vergessen** neben einem (zweimal drücken), oder **Vergessen** für alle. **Diese gespeicherten Scans enthalten die vollständigen Pfade und Namen Ihrer Dateien und Ordner. Sie verlassen diesen Computer nie** und nichts anderes liest sie.
- Windows: Laufwerke werden nach Buchstaben (C:, D:…) ohne ihre Namen aufgelistet. Einige Ordner, die zu Windows selbst gehören, werden bei einem Laufwerksscan ausgeschlossen (Papierkorb, System Volume Information, Update-Reste); Ordner, die nicht gelesen werden können, werden am Ende gezählt. Um auch diese zu lesen, schließen Sie aGoldenStorage, klicken Sie mit der rechten Maustaste darauf und wählen Sie **Als Administrator ausführen** (Windows fragt zuerst ab). Die App fordert nie selbst nach Administratorrechten an.
- **Platz auf der Festplatte:** Belegt und **Differenz** zeigen den tatsächlichen Platz jeder Datei auf der Festplatte: komprimierte Dateien (blau angezeigt) nehmen weniger als ihre Größe ein, Sparse-Dateien nur ihre gefüllten Teile, die kleinsten Dateien keinen (sie werden in der Dateitabelle des Laufwerks gespeichert), und jede andere Datei den Rest ihres letzten Clusters. Nach einem Scan sagt die untere Zeile, was die Komprimierung spart und wie viel über die Größen der Dateien hinaus belegt ist. Auf Windows stammt dies aus dem eigenen Lese-Modul der App (`agsread.exe`, siehe **Programme, die sie startet**). **Einstellungen → Lese die Laufwerke:** **Normal** (jeder Benutzer, Standard) oder **Schnell** (liest die Dateitabelle eines gesamten NTFS-Laufwerks direkt, wie WizTree; nur wenn die App als Administrator ausgeführt wird, andernfalls der normale Weg).
- **Größen** werden abgerundet, so wie sie in den Eigenschaften von Windows angezeigt werden (352.878 Bytes: 344 KB); halten Sie die Maus über eine, um die exakte Byte-Anzahl zu sehen. **Spalten:** Ziehen Sie die rechte Kante eines Spaltentitels, um ihn breiter oder schmaler zu machen (wird auf diesem Computer gespeichert; doppelklicken Sie auf die Kante für die übliche Breite); breite Spalten scrollen seitwärts mit ihren Titeln.

## Finden

- **Jeder Datei- und Ordnername auf den von Ihnen gewählten Laufwerken,** durchsucht während Sie tippen (wie Everything). Drücken Sie **Liste erstellen** für ein Laufwerk: Die App liest seine Namen einmal (oder ein Speicherplatz-Scan erledigt es, wenn Sie *Speicherplatz-Scans erstellen auch die Suchliste* aktivieren, aus). Die Listen werden komprimiert im eigenen Einstellungsordner der App gespeichert; **Suchlisten aktuell halten** (aus) erstellt sie automatisch neu. **Diese Listen enthalten die vollständigen Pfade und Namen Ihrer Dateien:** Sie verlassen diesen Computer nie. **App zurücksetzen** (Gefahrenzone) löscht sie zusammen mit ihrem Einstellungsordner.
- **Suchbegriffe:** exakte Wörter, `-wort` zum Ausschluss, `a|b`, `*` und `?`, `ext:`, `size:`, `alloc:`, `path:`, `Ordner:` / `Datei:`, `case:`, `regex:` und mehr. Typfilter und sortierbare Spalten.
- **Tasten:** Ctrl+F springt zum Feld; Enter öffnet die Datei, Ctrl+Enter zeigt sie in ihrem Ordner an, Ctrl+C kopiert ihren Pfad.
- **Während eine Liste erstellt wird,** zeigt eine Zeile das Laufwerk, wie viele Namen bisher, die Zeit und **Stopp** an; dann gibt sie an, wie es gelaufen ist (fertig, gestoppt oder warum es fehlgeschlagen ist). ✕ blendet sie aus.

## Aufräumen

**Wie sicher jeder Eintrag ist:** Jeder Müll-Ort und jede Datei in Groß & alt und Duplikate zeigt eines von vier Wörtern, überall gleich: **Sicher**, **Meistens sicher**, **Vorsichtig** oder **Nicht, es sei denn, du weißt es**, und eine **Danach:**-Zeile (was nach dem Entfernen passiert). Müll-Orte werden nach dem benannt, was sie sind; Dateien nach ihrer Art und ihrem Speicherort (ein Installer in Downloads ist *Meistens sicher*; Bilder, Videos, Dokumente, Archive und Disk-Images sind *Vorsichtig*; Programmdateien, die Daten eines Spiels, `.dll` / `.sys`-Dateien und alles in Windows, Program Files oder ProgramData ist *Nicht, es sei denn, du weißt es*). Diese Beschriftungen sind fest eingebaut: Sie funktionieren offline und markieren oder entmarkieren nie etwas.

**✨ KI fragen (optional, KI startet bei Aus):** Nur wenn du in **Einstellungen → KI/Internet → Wer antwortet ✨** eine KI wählst (**Claude** mit deinem eigenen Schlüssel, **OpenRouter** mit deinem eigenen Schlüssel, **Anderer Dienst**: eine OpenAI-kompatible Adresse und ein Schlüssel, die du eingibst, oder **Auf diesem PC (Ollama)**, wo nichts deinen Computer verlässt), erscheint auf jedem Eintrag ein **✨ KI fragen**-Button. Beim Drücken wird zuerst ein Popup mit **genau** dem angezeigt, was gesendet wird und an welche KI, und nichts wird gesendet, bis du zustimmst. Was gesendet wird: die Art des Eintrags, seine Größe und Dateianzahl sowie ein gekürzter Ordner (dein Benutzerordner wird zu `%USERPROFILE%` oder `~`; nur bekannte Ordnernamen bleiben erhalten, alles andere wird zu `…`). Dein Benutzername, die Namen deiner eigenen Ordner und Dateinamen werden nie gesendet. Die KI antwortet, was es ist (Claude kann auch im Web suchen, bis zu 3 Suchen), welches Programm es erstellt hat, wie sicher es ist, was danach passiert und was zuerst zu tun ist, mit den verwendeten Seiten als Links, die sich in deinem Browser öffnen. Die Antwort ist nur ein Rat: Es wird nichts davon markiert oder entfernt. Bei Claude, OpenRouter oder einem anderen kostenpflichtigen Dienst kostet jede Antwort (und jede Websuche) ein wenig auf deinem eigenen Konto dort; Auf diesem PC (Ollama) kostet nichts.

**Sei hier vorsichtig.** Jede Art hat ihr eigenes Risiko, zum Beispiel:
- **Müll:** Programme erstellen diese von selbst neu, aber der erste Start nach einer Bereinigung kann langsamer sein (Caches, Shader-Caches), und einige Programme müssen möglicherweise Dinge erneut laden. Das Leeren des Browser-Caches behält in der Regel deine Anmeldung bei (Cookies werden nicht entfernt); das Leeren des Caches einer Chat-App (Discord, Slack, Teams) führt dazu, dass Bilder und Dateien beim Scrollen erneut heruntergeladen werden (schließe sie vorher).
- **Reste:** Ein Ordner kann ungenutzt aussehen und trotzdem zu etwas gehören: ein portierbares Programm, die Speicherstände eines Spiels, ein Programm, das ohne Eintrag in der Deinstallationsliste installiert wurde. Verwende zuerst **Look inside**.
- **Groß & alt:** Eine alte Datei kann immer noch eine sein, die du brauchst (ein Disk-Image, ein Installer, den du nicht erneut herunterladen kannst, ein Video, das du nie gesichert hast).
- **Duplikate:** Ein Programm kann eine eigene Kopie einer Datei in seinem eigenen Ordner benötigen. Entferne Duplikate unter deinen eigenen Dateien (Bilder, Videos, Downloads), nicht innerhalb von Programm- oder Spielordnern.
- **Mit Hardlinks ersetzen:** Die eigenen Daten der markierten Kopien werden ersetzt und nicht in den Papierkorb verschoben. Ein Programm, das später einen Namen ändert, ändert jeden Namen. Nur für Dateien, die sich nie ändern.
- **Endgültig entfernen** (aus) überspringt den Papierkorb: Danach kann nichts mehr zurückgeholt werden.

**Nichts wird ohne seine Liste von Dateien entfernt, und nichts in einer Liste wird markiert, bis du es markierst.** Entfernte Dateien gehen
in den Papierkorb (Linux: den Papierkorb), es sei denn, du aktivierst **Einstellungen → Endgültig entfernen** (aus). Windows selbst löscht
eine Datei endgültig, wenn sie nicht in den Papierkorb gestellt werden kann (auf einem USB-Stick oder einem Netzlaufwerk, oder größer als der Papierkorb
aufnehmen kann); aGoldenStorage trifft diese Entscheidung nicht.

- **Müll:** Caches und Reste, die Programme von selbst neu aufbauen, jeweils mit ihrer Größe: temporäre Dateien (nur solche, die seit einem Tag nicht angefasst wurden), Windows-Update-Downloads, Delivery Optimization, Crash-Dumps und Fehlerberichte, der vollständige Speicherauszug, der Thumbnail-Cache, Grafik-Shader-Caches (NVIDIA, AMD, Intel, DirectX), die Caches von Brave, Chrome und Edge, die Caches von Firefox und Vivaldi, die Caches von Discord, Slack und Teams, die Caches von VS Code, Entwickler-Download-Caches (npm, pip, Yarn), Steam-Download-Reste und Shader-Caches, die Web-Caches von Steam und dem Epic Games Launcher, NVIDIA-Treiber-Installer-Reste, alte Setup-Protokolle von Windows (Linux: der Thumbnail-Cache, ~/.cache, der npm-Cache, Steam-Reste und Shader-Caches). Das Ankreuzen eines Ortes öffnet die Liste aller Dateien, die es enthält, alle nicht angekreuzt: Kreuze die an, die entfernt werden sollen (**Alle ankreuzen** und ein Suchfeld helfen). Temporäre Dateien von Windows, Windows-Update-Downloads, Delivery Optimization, der vollständige Speicherauszug, NVIDIA-Treiber-Installer-Reste und alte Setup-Protokolle von Windows benötigen Administratorrechte (siehe oben); ohne diese werden sie aufgelistet, können aber nicht bereinigt werden. Der Papierkorb / Trash selbst steht nicht auf der Liste: Leere ihn über Windows oder deinen Dateimanager.
- **Reste:** Ordner, die von Dingen zurückbleiben, die nicht mehr installiert sind: Steam-Spielordner, Shader-Caches, Proton-Daten (Saves können darin sein!), unvollendete Downloads und Workshop-Elemente von Spielen, die weg sind; auf Windows, Ordner in AppData, ProgramData und Program Files, die keinem installierten Programm, Microsoft-Store-App oder Startmenü-Eintrag entsprechen. Ein Ordner, der in den letzten 30 Tagen verwendet wurde, wird ausgeschlossen, es sei denn, du schaltest das ein: Sein eigenes Datum und die neueste Datei bis zu drei Ebenen darin werden beide betrachtet, da ein Datenordner jahrelang alt aussehen kann, während sich seine Dateien täglich ändern (dasselbe gilt für einen Steam-Spielordner, von dem Steam keine Aufzeichnung hat). Nie aufgelistet: ein Ordner mit aktuellen Dateien darin, der Ordner einer Microsoft-Store-App, ein in Verwendung befindlicher Spielordner, ein Ordner, von dem ein laufendes Programm oder ein Dienst ausgeführt wird, und die Spielbibliotheken von Epic, GOG, Ubisoft, EA und Xbox. Die Suche läuft im Hintergrund mit angezeigtem Fortschritt (das Fenster bleibt bedienbar) und **Stopp** beendet sie. **Inhalt ansehen**, bevor du einen entfernst: Nichts wird für dich angekreuzt. Auf Windows liest das Finden installierter Programme die Deinstallationsliste und die Liste der Store-Apps in der Registry (`reg query`, nur Lesezugriff).
- **Groß & alt:** die großen Dateien vom letzten Scan, nach Größe und nach der Zeit seit ihrer letzten Änderung, plus alte Installer, Disk-Images und Archive in Downloads. Nichts angekreuzt.
- **Duplikate:** Dateien mit exakt demselben Inhalt (gleiche Größe, dann die gleichen ersten 64 KB, dann die gleiche gesamte Datei), in einem Ordner deiner Wahl. Nur Dateien von 1 MB oder mehr werden verglichen (der Bildschirm sagt das; **Einstellungen → Duplikate** ändert es, bis hinunter zu 100 KB). **Neueste behalten** oder **Älteste behalten** kreuzt bei jedem Drücken alle außer einer von jedem an; es lässt dich nie jede Kopie entfernen. Hardlinks (eine Datei unter mehr als einem Namen) werden nicht als Kopien gezählt: Jede Datei wird einmal aufgelistet, und eine, die andere Namen hat, gibt an, dass ihre Entfernung nichts freigibt. **Mit Hardlinks ersetzen** (Windows und Linux, neben **Die ausgewählten Elemente entfernen**) macht jede angekreuzte Kopie einen anderen Namen der in ihrer Gruppe behaltenen Kopie: eine Datei auf der Festplatte unter jedem Namen, jeder Name an seinem Ort. Es fragt zuerst und warnt: **nur für Dateien, die gelesen und nie geändert werden** (Installer, Bilder, Videos, Musik, Archive): Eine Änderung, die über einen Namen vorgenommen wird, erscheint unter jedem Namen, und ein Programm, das durch Schreiben einer neuen Datei speichert, teilt sie wieder in Kopien auf; nicht für Dokumente, die du bearbeitest, Spiel-Saves, Einstellungen oder Datenbanken. Jede wird zuerst erneut geprüft (immer noch eine normale Datei, Byte für Byte gleich); die eigenen Daten der angekreuzten Kopie werden ersetzt (nicht in den Papierkorb / Trash verschoben) und sie übernimmt die Daten der behaltenen Kopie. Nur auf demselben Laufwerk wie die behaltenen Kopie und auf Laufwerken, die es können (NTFS, Linux-Laufwerke). **✦ Empfiehlt Hardlinks** kreuzt die Kopien an, die dafür geeignet sind, und schreibt warum auf jeder Gruppe. Empfohlen: Gruppen, in denen jede Kopie eine nur gelesene Datei ist (Videos, Bilder, Musik, Archive, Installer, Disk-Images, PDFs und E-Books, Schriftarten) und auf demselben Laufwerk. Unberührt, mit dem Grund angezeigt: alles in einem Windows- oder Programmordner, Spiel- und Programmdaten (ein Update kann sie an Ort und Stelle ändern, was jede Kopie ändern würde), Kopien auf verschiedenen Laufwerken und alles, was bearbeitet werden kann. Es behält die Kopie, die bereits die meisten Namen hat, dann die älteste. Es kreuzt nur an: nichts wird ersetzt, bis du **Mit Hardlinks ersetzen** drückst und ja sagst.
- **Verbergen** (Reste, Groß & alt, Duplikate): **Verbergen** in einer Zeile lässt sie von nun aus aus den Listen aus, und **Alle verbergen: Sicher / Meistens sicher / Vorsichtig / Nicht, es sei denn, du weißt es** lässt jede Datei mit diesem Label aus (drücke erneut, um sie anzuzeigen). **Verborgen (n)** listet auf, was du einzeln verborgen hast, mit einer Suche, **Wieder anzeigen** und **Alle wieder anzeigen**. Nichts wird verborgen, bis du es tust, und Verbergen ändert nichts auf der Festplatte.

Nicht in aGoldenStorage enthalten: Registry-Reinigung, Entfernen vorinstallierter Apps, Systemwiederherstellungspunkte, Windows.old, die Auslagerungsdatei
und die Ruhezustandsdatei. Es greift in keine dieser Elemente ein.

## Aufteilen

Teilt eine große Datei oder einen gesamten Ordner in Teile auf, die auf mehreren Laufwerken gespeichert werden können, und setzt sie später wieder zusammen.
Der Tab führt schrittweise durch: **Was geteilt wird**, **Teilgröße**, **Wo die Teile hingehen**, dann wird geteilt. Es wird nichts irgendwohin gesendet.

- **Teilgröße**: 4 GB (knapp unter dem, was ein FAT32-USB-Stick oder eine Speicherkarte aufnehmen kann), 25 GB, **Laufwerke füllen** (ein Teil so groß, wie der freie Speicherplatz des jeweiligen markierten Laufwerks es zulässt), eine Anzahl gleich großer Teile oder Ihre eigene Größe (ab 1 MB).
- **Speicherort der Teile**: Laufwerke markieren oder Ordner hinzufügen. **Nach freiem Speicherplatz** füllt das erste und geht mit dem nächsten weiter, **Gleichmäßig** wechselt ab, **Manuell** lässt Sie eingeben, wie viele Teile jedes erhält. Ein gelber Abschnitt auf dem Balken jedes Laufwerks zeigt den Platz an, den die Teile einnehmen werden; 64 MB bleiben immer frei. Es wird nichts für Sie markiert.
- **Was geschrieben wird**: Auf jedem Laufwerk ein Ordner `<name>.agsplit` mit den Teilen dieses Laufwerks (`<name>.001`, `<name>.002`…) und einer kleinen `agsplit.json`, die den gesamten Satz beschreibt: seinen Namen, seine Größe und seine SHA-256-Prüfsumme sowie den Dateinamen, die Größe und die SHA-256-Prüfsumme jedes Teils. Nur Namen: kein Ordner, kein Laufwerk und kein Benutzername sind darin enthalten, sodass die Teile so wie sie sind an jemand anderen weitergegeben werden können. Die Teile sind einfache Schnitte: in der Reihenfolge hintereinandergelegt ergeben sie wieder die Datei, sodass sie ohne diese App zusammengefügt werden können (`copy /b` unter Windows, `cat` unter Linux). Ein Ordner wird als ein standardmäßiger `.tar`-Stream geschnitten (wird nie auf die Festplatte geschrieben); Verknüpfungen darin werden ausgelassen.
- **Ihre aufgeteilten Dateien**: Die App merkt sich, wo sie Teile geschrieben hat, und sucht dort von selbst; **Alle Laufwerke erneut durchsuchen** sucht auch auf jedem Laufwerk (Ordner mit dem Namen `….agsplit`, bis zu zwei Ebenen tief). Ein nicht eingestecktes Laufwerk wird als fehlende Teile angezeigt, mit dem Ort, an dem jedes zuletzt auf diesem Computer gesehen wurde. Suchfeld; ✕ blendet eines aus der Liste aus (es wird nichts gelöscht).
- **Zusammenfügen**: Jedes Teil wird zuerst gelesen und mit seiner Prüfsumme verglichen; ein fehlendes oder beschädigtes Teil wird mit seinem Ort benannt, bevor etwas geschrieben wird. Das Ergebnis wird mit der Prüfsumme des Originals verglichen und nie über etwas geschrieben, das bereits vorhanden ist. **Teile überprüfen** führt das Lesen ohne Zusammenfügen aus. **Zusammenfügen…** nimmt jedes Teil oder jede `agsplit.json`, auf die Sie zeigen.
- **Optionen** (alle aus, bis Sie sie einschalten; auch in Einstellungen → Aufteilen): **Teile nach dem Schreiben zurücklesen**, **Original in den Papierkorb verschieben, wenn fertig** (Linux: der Papierkorb; erst nach dem Zurücklesen und Abgleich jedes Teils, andernfalls wird das Original nie angefasst), **Ordner mit Teilen öffnen, wenn fertig**.
- Das Stoppen eines Aufteilens entfernt die bisher geschriebenen Teile. **Teile löschen…** fragt zuerst.
- Noch nicht vorhanden: ein Passwort, vorheriges Verkleinern, ein Reparaturteil und das Verschieben von Teilen zwischen Laufwerken aus der App.

## Was nur als Administrator funktioniert

Alles funktioniert ohne Administratorrechte. Als Administrator (aGoldenStorage schließen, darauf mit der rechten Maustaste klicken und **Als Administrator ausführen** wählen, oder den Schalter **Als Administrator ausführen** auf der Karte von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) aktivieren), kann aGoldenStorage auch:

- **Schnelles Lesen der Laufwerke** (Einstellungen → Lese die Laufwerke → Schnell): Die Dateitabelle eines gesamten NTFS-Laufwerks wird direkt gelesen (ein ganzes Laufwerk in Sekunden).
- **Bereinigen** der temporären Dateien von Windows, der Windows-Update-Downloads, des Caches für die Bereitstellungsoptimierung, des vollständigen Speicherauszugs (`MEMORY.DMP`), der Überreste des NVIDIA-Treiber-Installationsprogramms und der alten Setup-Protokolle von Windows.
- **Nur von Administratoren öffnende Ordner lesen**, damit Speicherplatz sie ebenfalls mitzählt.

## Einstellungen

Jeder Schalter ist standardmäßig deaktiviert: Speicherplatz-Scans erstellen auch die Suchliste, Suchlisten aktuell halten, Endgültig entfernen, Reste anzeigen, die in den letzten 30 Tagen verwendet wurden, Minimieren und Schließen in die System
leiste, Mit Windows starten (Linux: Beim Anmelden starten), Vor dem Beenden fragen, Beim Öffnen der App nach Updates suchen und
Sofort installieren, wenn ich Nach Updates suchen drücke. Das Thema folgt der hellen oder dunklen Einstellung Ihres Systems, bis Sie
eine auswählen. **Lese die Laufwerke** ist **Normal** (Schnell funktioniert nur als Administrator). **Einstellungen → AI/Internet:** **Internet** ist deaktiviert (während es deaktiviert ist, geht nichts in der App online, außer Update-Prüfungen, die über eigene Schalter verfügen) und **Wer antwortet ✨** startet auf **Aus** (keine ✨-Schaltfläche irgendwo, nichts wird jemals an eine KI gesendet). **Backup** ist deaktiviert. Protokolle werden nur auf diesem Computer gespeichert.

- **In einem breiten Fenster** ist jede Gruppe eine Karte, in 2 oder 3 Spalten, mit einer Suche oben (sie findet auch ähnliche Treffer), und Updates und die Gefahrenzone unten quer. **Wo die App ist** zeigt die .exe (AppImage) mit **Anzeigen** und **Verschieben…** (Mit Windows starten und die Verknüpfungen folgen ihr).
- **Backup (optional, deaktiviert):** das Speichern-Symbol neben Einstellungen. Eine Kopie der App-Einstellungen (Ihre Schlüssel nur in einer kopierten, mit einem Passwort gesicherten Version) wird an die von Ihnen gewählten Orte gesendet: **ein Ordner** (Ordner in OneDrive, Google Drive oder Dropbox funktionieren ebenfalls), **ein USB-Stick** (kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (nur, wenn Internet aktiviert ist), bei jeder Änderung, einmal täglich oder nur, wenn Sie drücken. **Mit einem Passwort sperren** verschlüsselt die Kopie (AES-256-GCM, Schlüssel aus Ihrem Passwort mit scrypt); **Vergleichen** zeigt, was eine Kopie ändern würde, und **Wiederherstellen** stellt sie wieder her. Kopien werden in `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) und an den von Ihnen gewählten Orten aufbewahrt.
- **Protokolle:** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, maximal 512 KB, eine ältere Datei wird aufbewahrt; Zurücksetzen leert sie). Nichts wird gesendet. **Meine Protokolle exportieren** speichert eine Kopie, aus der zuerst persönliche Details entfernt wurden (Ihr Benutzername, der Name dieses Computers, Ihr Home-Ordner, E-Mail- und Internetadressen, Schlüssel) und zeigt sie an, bevor Sie sie speichern.
- **Setup starten:** ein Pfad aus Schritten, zwischen denen Sie springen können, die Einstellungen jedes Schritts als große Karten mit dem, was Sie geändert haben, und **Rückgängig**, Zurück und Weiter sind immer sichtbar.
- **Touchscreens:** Wischen Sie nach links oder rechts, um die Tabs zu wechseln.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem einzigen Ordner Ihres eigenen Windows-Kontos: `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (ihre Einstellungen, gespeicherte Scans, die Suchlisten von Finden, Ihre KI-Schlüssel, falls Sie welche hinzufügen, verschlüsselt, sowie `logs` mit ihren eigenen Fehlern), `Files` (Dateien, die Sie zum Speichern auswählen, sofern Sie keinen anderen Ordner wählen) und, falls die App ein Hilfsprogramm benötigt, `bin` (wird vor jedem Start anhand des
  SHA-256-Prüfwerts verifiziert; es wird nichts aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann ihn öffnen, daher hat jedes Konto
  auf einem gemeinsam genutzten PC seinen eigenen.
- **Linux:** Dasselbe, unter `~/aGolden/aGoldenStorage`.
- **Die .exe (oder AppImage) kann in jedem beliebigen Ordner liegen** und kann jederzeit verschoben werden: nichts hängt davon ab, wo sie sich befindet. Sie
  verschiebt sich nie von selbst.
- **Kommen Sie von einer früheren Version:** Ihre Einstellungen werden einmalig von `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`)
  hierher verschoben; der alte Ordner wird erst entfernt, nachdem die Kopie geprüft wurde. Ein Dateiornder, der von einer früheren Version verwendet wurde und noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben).
- **Schlüssel und Passwörter (Ihre KI-Schlüssel sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), auf Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während die App läuft, sodass Sie ihn beim nächsten Mal erneut eingeben müssen).
  Ein Schlüssel, den eine frühere Version im Klartext gespeichert hat, wird beim ersten Lesen verschlüsselt.
- **KI startet auf Aus und Internet startet aus.** Bis Sie in Einstellungen → AI/Internet eine KI auswählen, wird nirgendwo in der App ein ✨-Button angezeigt und es wird niemals etwas an eine KI gesendet.
- **Download:** `aGoldenStorage.exe` (Windows) oder `aGoldenStorage.AppImage` (Linux, Ausführung mit `chmod +x` erlauben) von
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), oder installieren Sie es von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nichts zu installieren.

## Was es auf diesem Computer schreibt

Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App zurückgelassen wird, oder von einer zweiten Kopie dieser App, wenn Sie deren **Force close** wählen (die geöffnete Kopie wird dann auf die übliche Weise beendet), und `raise.txt`, die von aGoldenHub zurückgelassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbliebene Notiz beim Start. Nichts wird online gesendet.

- Ihre Einstellungen (mit der Liste der Dateien und Ordner, die Sie in Aufräumen zum Ausblenden ausgewählt haben: ihre vollständigen Pfade, die nur hier gespeichert und nirgendwohin gesendet werden, nicht einmal mit **Ask AI**), gespeicherte Scans, Suchlisten von Finden (`find\`), Ihre KI-Schlüssel, falls Sie welche hinzufügen (verschlüsselt) und ihr Fehlerprotokoll (`logs\`), in ihrem `Settings`-Ordner
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Dateien, die Sie zum Speichern auswählen, werden in
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) gespeichert, es sei denn, Sie wählen einen anderen Ordner.
- **Ihre Dateien, nur wenn Sie es verlangen:** Bereinigen (Standardmäßig Papierkorb) und **Mit Hardlinks ersetzen** (die eigenen Daten der markierten Kopien werden ersetzt).
- **Aufteilen, nur wenn Sie es verlangen:** die Teile und deren `agsplit.json`, in einem Ordner `<name>.agsplit` auf jedem Laufwerk oder Ordner, den Sie markiert haben; die zusammengeführte Datei, wo Sie es wählen. Was die App darüber merkt, befindet sich in ihrem `Settings`-Ordner, nur auf diesem Computer und nirgendwohin gesendet (`split.json`): die Ordner, in denen Teile geschrieben oder gefunden wurden, die Ordner, die Sie zur Liste hinzugefügt haben, die aufgeteilten Dateien, die Sie ausgeblendet haben, und der Ordner, in dem jedes Teil zuletzt gesehen wurde (damit ein Teil auf einem Laufwerk, das nicht eingesteckt ist, mit seinem Ort benannt werden kann). **Teile löschen…** entfernt auch die Notizen zu diesem Satz.
- Mit Windows starten (nur wenn Sie es aktivieren): ein Eintrag in der Liste „Beim Anmelden ausführen“ Ihres Windows-Kontos.

## Womit sie sich verbindet

- **GitHub**, nur wenn du auf **Check for updates** drückst (oder den automatischen Check aktivierst): `github.com`, wohin die Adresse „newest release“ dieser Seite zeigt (die neueste Version) und, wenn du dich für ein Update entscheidest, der direkte Downloadlink der Datei.
  GitHub zählt entweder das eine oder das andere nicht gegen sein stündliches Limit.
- **Die KI, die du auswählst** (Einstellungen → AI/Internet, startet auf Off), nur wenn du auf **✨ Ask AI** drückst und im Pop-up mit „Ja“ antwortest: der darin angezeigte Text, zusammen mit deinem Schlüssel. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Other service:** die Adresse, die du eingegeben hast; **On this PC (Ollama):** `127.0.0.1:11434`, was deinen Computer nie verlässt. Nichts anderes und nie von selbst.
- Ein Quellenlink unter der Antwort öffnet sich in deinem Browser nur, wenn du darauf klickst.
- **WebDAV / Nextcloud**, nur wenn du Backup mit einem WebDAV-Ort aktiviert und Internet eingeschaltet ist: die Sicherungskopie, an die Adresse, die du eingegeben hast.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps, mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (anfangs aus) fügt eine Leiste hinzu, die durch sie hindurchgeht. Beide sind
  einfache Links: Es wird nichts geladen oder gesendet, bis du auf einen klickst.

## Programme, die sie startet

Kein Skript, und Windows PowerShell nur für **Force close** nach Ihrem **Ja** (siehe Pop-ups und Befehlsfenster). Unter Windows: `agsread.exe` für jeden Scan (der eigene Reader der App, kopiert von der App nach `C:\Users\<you>\aGolden\aGoldenStorage\bin` und vor jedem Start anhand seines SHA-256-Werts geprüft, erstellt aus
`desktop/helper/AgsRead.cs` mit dem C#-Compiler, der mit Windows mitgeliefert wird: Er liest nur Dateigrößen, ohne Fenster;
mit **Schnell** und Administratorrechten öffnet er das Laufwerk schreibgeschützt, um seine Dateitabelle zu lesen) und wenn der Tab **Aufteilen** die Laufwerke auflistet (`agsread.exe drives`: Buchstabe, Name, Größe, freier Speicherplatz und Dateisystem jedes Laufwerks; nichts auf den Laufwerken wird geöffnet), `net.exe session` einmal (läuft die App als Administrator?), `reg.exe query`
(schreibgeschützt, für Reste), beide ohne Fenster, und, nur wenn Sie sich für ein Update entscheiden, ein sichtbares Befehlsfenster
(„aGoldenStorage wird aktualisiert“, zuvor durch ein Pop-up in der App angekündigt), das darauf wartet, dass die App geschlossen wird, die neue .exe anstelle der alten einsetzt und sie startet. Unter Linux: `df` (die Laufwerke) und `flatpak list` (für Reste).

## Entferne es

> ⚠️ **App zurücksetzen** und **Deinstallieren** können nicht rückgängig gemacht werden: Sie löschen deine gespeicherten Scans, die Suchlisten von Finden und deren Einstellungen, einschließlich deiner AI-Keys und des Fehlerprotokolls. **Von dir gespeicherte Dateien bleiben erhalten**, es sei denn, du aktivierst das Kästchen unten, und auch die Kopien von Backup (`Backups` und die Orte, die du ausgewählt hast): Lösche sie selbst, wenn du sie loswerden möchtest.

**Aus der App:** Einstellungen → **Gefahrenzone** (dunkelrot, eingeklappt, bis du sie öffnest). Drücke eine Schaltfläche 3-mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, es sei denn, du sagst Ja.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen und das Starten mit Windows (Linux: bei der Anmeldung), und teilt dir dann mit, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im Ordner der App befindet; andernfalls löschst du sie selbst). **Von dir gespeicherte Dateien bleiben erhalten**, es sei denn, du aktivierst **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (anfangs nicht aktiviert). Ein Ordner, den du selbst ausgewählt hast, bleibt immer erhalten. Der Ordner der App wird nur entfernt, wenn nichts mehr darin übrig ist.

**Manuell:**

**Windows:** Schließe es (auch aus der Systemleiste) und lösche `aGoldenStorage.exe`, wo auch immer du es abgelegt hast, dann `C:\Users\<you>\aGolden\aGoldenStorage` (sein `Files`-Ordner enthält, was du gespeichert hast: Behalte ihn, wenn du ihn behalten möchtest). Wenn du *Mit Windows starten* aktiviert hast, deaktiviere es zuerst.

**Linux:** Schließe es (auch aus der Systemleiste) und lösche `aGoldenStorage.AppImage`, dann `~/aGolden/aGoldenStorage`. Wenn du *Beim Anmelden starten* aktiviert hast, deaktiviere es zuerst (oder lösche seine Datei in `~/.config/autostart`). Ein Schlüssel, der in deinem System-Schlüsselbund gespeichert ist, bleibt dort, bis du ihn mit der Schlüsselbund-App deines Desktops entfernst.

## Pop-ups und Befehlsfenster

Jede Frage und jede Meldung ist ein eigenes Pop-up der App mit eigenem Erscheinungsbild. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up in der App kündigt dies vorher an und erklärt, was es tut: während eine Installation läuft (**Update to v…**, **Force update** oder **Install right away when I press Check for updates**: Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, legt die neue Version anstelle der alten .exe ab, öffnet die App erneut und schließt sich selbst) und für **Reset the app** / **Uninstall** im Bereich Danger zone (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Beenden** (wird angeboten, wenn eine zweite Instanz geöffnet wird, während bereits eine läuft): Wenn die laufende Instanz als Administrator ausgeführt wird und Windows das Beenden verweigert, erscheint ein Popup, das dies mitteilt und zunächst nachfragt. Erst nach **Ja** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Abfrage) und diese Instanz zu beenden; es wird nichts anderes ausgeführt. **Nein** lässt alles unverändert.

Die **Beenden …?**-Frage (wird angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein **Nicht mehr fragen**-Kästchen: Wenn dieses angekreuzt und **Beenden** gedrückt wird, wird **Vor dem Beenden fragen** deaktiviert, und Einstellungen schaltet es wieder ein. Kein anderes Pop-up hat ein solches Kästchen; die Gefahrenzone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Erstellt von GitHub:** Jede Version wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf den eigenen Maschinen von GitHub (Windows und Linux); nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt auf den exakten Build.
- **Signierte Attestationen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 and VirusTotal:** jede Version listet die SHA-256-Prüfsumme jeder Datei und verlinkt deren VirusTotal-Scan (ca. 70 Virenscanner-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Logs oder Berichte gesendet werden.

## Selber bauen

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Lizenz

MIT, siehe [LICENSE](LICENSE). Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
