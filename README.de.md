<!-- source-sha256: 0308ee229c378500cc8beb5359d12441d3aab3ee83c81d5c2ab97375f8e8ced0 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenStorage

Was Platz auf Ihren Laufwerken verbraucht, diese bereinigen und eine große Datei auf mehrere Laufwerke aufteilen. Für Windows und Linux. Alles bleibt auf Ihrem Computer: nichts wird
an einen anderen Ort gesendet.

> [!WARNING]
> **Bei falscher Anwendung können Sie Dateien löschen, die Sie benötigen, oder ein Programm beschädigen.** Die Bereinigung sendet Dateien standardmäßig in den Papierkorb (Linux: den Papierkorb), aber **Endgültig entfernen** und **Durch symbolische Links ersetzen** überspringen diesen. Windows löscht unwiederbringlich, was der Papierkorb nicht aufnehmen kann (Dateien auf einem USB-Stick oder einem Netzwerklaufwerk oder die zu groß dafür sind), und als Administrator kann es die eigenen Ordner von Windows bereinigen. aGoldenStorage hakt niemals etwas für Sie an. Lesen Sie, was jeder Eintrag ist und wie sicher es ist, ihn zu entfernen, bevor Sie bereinigen, deaktivieren Sie alles, bei dem Sie sich nicht sicher sind, und bewahren Sie eine Sicherungskopie von Dateien auf, die Sie nicht verlieren können.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls vorhanden, andernfalls auf Englisch. **Einstellungen → Sprache** ändert diese jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Bereinigen → Junk (nichts ausgewählt)"></a><br><b>Bereinigen → Junk (nichts ausgewählt)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Einstellungen (alles deaktiviert)"></a><br><b>Einstellungen (alles deaktiviert)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Speicher (Detailliert, ein erfundener Ordner)"></a><br><b>Speicher (Detailliert, ein erfundener Ordner)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Aufteilen → wohin die Teile kommen (erfundene Laufwerke)"></a><br><b>Aufteilen → wohin die Teile kommen (erfundene Laufwerke)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Benutzeroberfläche der App, die mit diesem Code erstellt wurde, aufgenommen im Vorschau-Modus. Angezeigte Pfade und Dateien sind erfunden (`C:\Users\You\…`).</sub>

## Erster Start

Wenn Sie die App zum ersten Mal öffnen (und einmal nach einem Update), führt eine kurze **Ersteinrichtung** Sie Schritt für Schritt durch jede Einstellung. Nichts ändert sich, es sei denn, Sie ändern es selbst; **Ersteinrichtung überspringen** lässt alles unverändert, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Space

Wähle ein Laufwerk (oder **Scan a folder…**) aus und drücke **Scan**. Zwei Ansichten (der **Basic / Detailed**-Schalter, auch in den Einstellungen):

- **Basic:** Eine Karte des Ordners, in dem Sie sich befinden (jedes Feld so groß wie der Raum, den es einnimmt) und eine Liste seines Inhalts, beginnend mit den größten Elementen.
- **Detailed** (angeordnet wie bei WizTree): Ein Ordnerbaum mit % des übergeordneten Elements, Größe, zugewiesene Größe, Elemente, Dateien, Ordner und letzte Änderung; eine Dateiansicht der 20.000 größten Dateien (mit einem Filterfeld); jede Erweiterung mit ihrem Anteil; und die Karte von allem, wobei Dateien nach Erweiterung farblich gekennzeichnet sind. Rechtsklicken Sie auf alles: Öffnen, Im Ordner anzeigen, Pfad kopieren, Nur diesen Ordner scannen, Entfernen….
- **Jeder gescannte Laufwerk und Ordner wird gespeichert** (sein letzter Scan, komprimiert, im eigenen Einstellungsordner von aGoldenStorage auf diesem Computer), sodass er ohne erneutes Scannen wieder angezeigt wird: **Gescannt:** oben werden sie aufgelistet, ein Klick zeigt einen an. Sie werden nur in Einstellungen → **Gespeicherte Scans** vergessen (nichts auf der Space-Seite entfernt einen): **Vergessen** neben einem (zweimal drücken) oder **Alle vergessen** für alle. **Diese gespeicherten Scans enthalten die vollständigen Pfade und Namen Ihrer Dateien und Ordner. Sie verlassen diesen Computer niemals** und werden von nichts anderem gelesen.
- Windows: Laufwerke werden nach Buchstaben (C:, D:…) ohne ihre Namen aufgelistet. Einige Ordner, die Windows selbst gehören, werden von einem Laufwerkscan ausgeschlossen (Papierkorb, System Volume Information, Update-Reste); Ordner, die nicht gelesen werden können, werden am Ende gezählt. Um diese auch zu lesen, schließen Sie aGoldenStorage, klicken Sie mit der rechten Maustaste darauf und wählen Sie **Als Administrator ausführen** (Windows fragt zuerst). Die App fragt niemals selbst nach Administratorrechten.
- **Platz auf der Festplatte:** Zugewiesen und **Differenz** zeigen den tatsächlichen Platz, den jede Datei auf der Festplatte einnimmt: komprimierte Dateien (in blau dargestellt) nehmen weniger als ihre Größe ein, spärliche Dateien nur ihre gefüllten Teile, die kleinsten Dateien gar keinen (sie werden in der Dateitabelle des Laufwerks gespeichert) und jede andere Datei den Rest ihres letzten Clusters. Nach einem Scan sagt die untere Zeile, wie viel Komprimierung spart und wie viel über die Dateigrößen hinaus belegt wird. Unter Windows stammt dies von der eigenen Lesefunktion der App (`agsread.exe`, siehe **Programme, die es startet**). **Einstellungen → Laufwerke lesen:** **Normal** (jeder Benutzer, Standard) oder **Schnell** (liest die gesamte Dateitabelle eines NTFS-Laufwerks direkt, wie WizTree; nur wenn die App als Administrator ausgeführt wird, andernfalls auf die normale Weise).
- **Größen** werden wie von Windows’ Eigenschaften angezeigt abgerundet (352.878 Bytes: 344 KB); fahren Sie mit der Maus darüber, um die genauen Bytes anzuzeigen. **Spalten:** Ziehen Sie die rechte Kante eines Spaltentitels, um ihn breiter oder schmaler zu machen (wird auf diesem Computer gespeichert; doppelklicken Sie auf die Kante, um die Standardbreite zu erhalten); breite Spalten scrollen seitwärts mit ihren Titeln.

## Find

- **Jeder Dateiname und jeder Ordnername auf den von Ihnen ausgewählten Laufwerken,** wird während der Eingabe durchsucht (wie Everything). Drücken Sie **Liste erstellen** für ein Laufwerk: Die App liest deren Namen einmal (oder ein Space-Scan erledigt dies, wenn Sie *Space-Scans erstellen auch die Suchliste* aktivieren, ausgeschaltet). Die Listen werden komprimiert im eigenen Einstellungsordner der App gespeichert; **Suchlisten aktuell halten** (ausgeschaltet) erstellt sie selbst neu. **Diese Listen enthalten die vollständigen Pfade und Namen Ihrer Dateien:** Sie verlassen diesen Computer niemals. **App zurücksetzen** (Gefahrenzone) löscht sie zusammen mit ihrem Einstellungsordner.
- **Suchbegriffe:** exakte Wörter, `-Wort` zum Ausschließen, `a|b`, `*` und `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` und mehr. Artenfilter und sortierbare Spalten.
- **Tasten:** Strg+F springt zum Feld; Eingabe öffnet die Datei, Strg+Eingabe zeigt sie in ihrem Ordner an, Strg+C kopiert ihren Pfad.
- **Während eine Liste erstellt wird,** zeigt eine Zeile das Laufwerk, die bisherige Anzahl der Namen, die Zeit und **Stoppen**; dann wird angezeigt, wie es gelaufen ist (erledigt, gestoppt oder warum es fehlgeschlagen ist). ✕ blendet es aus.

## Clean up

**Wie sicher ein Element ist:** Jeder Junk-Ort und jede Datei in Groß & alt und Duplikate zeigt eines von vier Wörtern an, überall gleich: **Sicher**, **Normalerweise sicher**, **Vorsichtig** oder **Nicht, es sei denn, Sie wissen es**, und eine **Danach:**-Zeile (was nach dem Löschen passiert). Junk-Orte sind nach ihrer Art gekennzeichnet; Dateien nach ihrer Art und ihrem Speicherort (ein Installer in Downloads ist *Normalerweise sicher*; Bilder, Videos, Dokumente, Archive und Datenträgerabbilder sind *Vorsichtig*; Programmdateien, Spieldaten, `.dll` / `.sys`-Dateien und alles in Windows, Program Files oder ProgramData ist *Nicht, es sei denn, Sie wissen es*). Diese Beschriftungen sind fest integriert: Sie funktionieren offline und aktivieren oder deaktivieren niemals etwas.

**✨ Claude fragen (optional, deaktiviert):** Wenn Sie Ihren eigenen Claude API-Schlüssel unter **Einstellungen → Claude** hinterlegt haben, erscheint bei jedem Eintrag ein Button **Claude fragen**. Durch Drücken wird zuerst ein Pop-up mit **genau** dem angezeigt, was gesendet wird, und nichts wird versendet, bis Sie **An Claude senden** drücken. Folgendes wird gesendet: die Art des Eintrags, seine Größe und Dateianzahl sowie ein gekürztes Verzeichnis (Ihr Benutzerordner wird zu `%USERPROFILE%` oder `~`; nur bekannte Ordnernamen werden beibehalten, alles andere wird zu `…`). Ihr Benutzername, Ihre Ordnernamen und Dateinamen werden niemals gesendet. Claude kann im Web suchen (bis zu 3 Suchanfragen) und antworten, was es ist, welches Programm es erstellt hat, wie sicher es ist, was danach passiert und was Sie zuerst tun sollten, wobei die verwendeten Seiten als Links angezeigt werden, die sich in Ihrem Browser öffnen. Die Antwort ist nur ein Ratschlag: nichts wird angekreuzt oder entfernt. Jede Antwort und jede Websuche kostet einen kleinen Betrag auf Ihrem eigenen Anthropic-Konto.

**Seien Sie hier vorsichtig.** Jede Art birgt ihr eigenes Risiko, zum Beispiel:
- **Müll:** Programme erstellen diese selbst neu, aber der erste Start nach einer Bereinigung kann langsamer sein (Caches, Shader-Caches), und einige Programme müssen möglicherweise Dinge neu laden. Das Löschen des Browser-Cache hält Sie normalerweise angemeldet (Cookies werden nicht entfernt); das Löschen des Cache einer Chat-App (Discord, Slack, Teams) führt dazu, dass Bilder und Dateien beim Scrollen erneut heruntergeladen werden (schließen Sie diese zuerst).
- **Reste:** Ein Ordner kann unbenutzt aussehen und dennoch zu etwas gehören: einem portablen Programm, Spielständen, einem Programm, das ohne Deinstallationsroutine installiert wurde. Verwenden Sie zuerst **Im Ordner nachschauen**.
- **Groß & alt:** Eine alte Datei kann immer noch eine sein, die Sie benötigen (ein Datenträgerabbild, ein Installationsprogramm, das Sie nicht erneut herunterladen können, ein Video, das Sie nie gesichert haben).
- **Duplikate:** Ein Programm benötigt möglicherweise seine eigene Kopie einer Datei in seinem eigenen Ordner. Entfernen Sie Duplikate unter Ihren eigenen Dateien (Bilder, Videos, Downloads), nicht innerhalb von Programm- oder Spielordnern.
- **Durch Hardlinks ersetzen:** Die eigenen Daten der angekreuzten Kopien werden ersetzt, nicht in den Papierkorb verschoben. Ein Programm, das später einen Namen ändert, ändert alle Namen. Nur für Dateien, die sich nie ändern.
- **Endgültig entfernen** (deaktiviert) überspringt den Papierkorb: Nichts kann danach wiederhergestellt werden.

**Nichts wird ohne seine Dateiliste entfernt, und nichts in einer Liste wird angekreuzt, bis du es ankreuzt.** Entfernte Dateien landen im Papierkorb (Linux: im Papierkorb), es sei denn, du aktivierst **Einstellungen → Endgültig löschen** (deaktiviert). Windows löscht eine Datei, die es nicht in den Papierkorb verschieben kann (auf einem USB-Stick oder einem Netzwerklaufwerk oder wenn sie größer ist als der Papierkorb aufnehmen kann), endgültig; aGoldenStorage entscheidet das nicht.

- **Junk:** Caches und Überbleibsel, die Programme selbst wiederherstellen, jeweils mit ihrer Größe: temporäre Dateien (nur solche, die seit einem Tag nicht mehr berührt wurden), Windows Update-Downloads, Delivery Optimization, Crash-Dumps und Fehlerberichte, der vollständige Speicher-Dump, der Thumbnail-Cache, Grafik-Shader-Caches (NVIDIA, AMD, Intel, DirectX), Brave-, Chrome- und Edge-Caches, Firefox- und Vivaldi-Caches, Discord-, Slack- und Teams-Caches, VS Code-Caches, Entwickler-Download-Caches (npm, pip, Yarn), Steam-Download-Überbleibsel und Shader-Caches, Steam- und Epic Games Launcher-Web-Caches, NVIDIA-Treiberinstallations-Überbleibsel, alte Windows-Einrichtungsprotokolle (Linux: der Thumbnail-Cache, ~/.cache, npm-Cache, Steam-Überbleibsel und Shader-Caches). Das Ankreuzen eines Eintrags
  öffnet die Liste aller darin enthaltenen Dateien, alle nicht angekreuzt: kreuzen Sie diejenigen an, die Sie entfernen möchten (**Alle ankreuzen** und ein Suchfeld helfen).
  Windows-Temporärdateien, Windows Update-Downloads, Delivery Optimization, der vollständige Speicher-Dump, NVIDIA-Treiberinstallations-Überbleibsel und alte Windows-Einrichtungsprotokolle benötigen Administratorrechte
  (siehe oben); ohne diese werden sie zwar aufgelistet, können aber nicht bereinigt werden. Der Papierkorb / Trash selbst steht nicht auf der Liste:
  leeren Sie ihn über Windows oder Ihren Dateimanager.
- **Leftovers:** Ordner, die von nicht mehr installierten Dingen übrig geblieben sind: Steam-Spieleordner, Shader-Caches, Proton-Daten (Speicherdateien können sich darin befinden!), unvollständige Downloads und Workshop-Elemente von verschwundenen Spielen; unter Windows Ordner in
  AppData, ProgramData und Program Files, die keinem installierten Programm oder Startmenüeintrag entsprechen (Ordner, die in den letzten 30 Tagen geändert wurden, werden ausgeschlossen, es sei denn, Sie aktivieren dies). **Schauen Sie hinein**, bevor Sie einen löschen: nichts ist für Sie angekreuzt.
  Unter Windows liest das Auffinden installierter Programme die Deinstallationsliste in der Registrierung (`reg query`, schreibgeschützt).
- **Big & old:** Die großen Dateien vom letzten Scan, nach Größe und wie lange sie seit der Änderung vergangen sind, plus alte Installationsprogramme,
  Datenträgerabbilder und Archive in Downloads. Nichts angekreuzt.
- **Duplicates:** Dateien mit genau dem gleichen Inhalt (gleiche Größe, dann die gleichen ersten 64 KB, dann die gesamte Datei),
  in einem von Ihnen gewählten Ordner. Es werden nur Dateien von 1 MB oder mehr verglichen (es wird auf dem Bildschirm angezeigt; **Einstellungen → Duplikate**
  ändert dies, bis zu 100 KB). **Die neueste behalten** oder **Die älteste behalten** kreuzen alle bis auf eine von jeder an, wenn Sie darauf drücken; es
  erlaubt Ihnen niemals, jede Kopie zu entfernen. Hardlinks (eine Datei unter mehr als einem Namen) werden nicht als Kopien gezählt: jede Datei
  wird einmal aufgelistet, und eine, die andere Namen hat, sagt, dass das Löschen davon nichts freigibt.
  **Durch Hardlinks ersetzen** (Windows und Linux, neben **Die ausgewählten entfernen**) macht jede angekreuzte Kopie einen weiteren Namen
  der in ihrer Gruppe behaltenen Kopie: eine Datei auf der Festplatte unter jedem Namen, jeder Name an seinem Platz. Es fragt zuerst und
  warnt: **nur für Dateien, die nur gelesen werden und niemals geändert werden** (Installationsprogramme, Bilder, Videos, Musik, Archive): eine Änderung
  die über einen Namen vorgenommen wird, zeigt sich unter jedem Namen, und ein Programm, das durch das Schreiben einer neuen Datei speichert, teilt sie wieder in Kopien auf; nicht für Dokumente, die Sie bearbeiten, Spielstände, Einstellungen oder Datenbanken. Jede wird zuerst erneut geprüft (immer noch eine einfache Datei,
  Byte für Byte gleich); die Daten der angekreuzten Kopie werden ersetzt (nicht in den Papierkorb / Trash verschoben) und sie übernimmt die
  Daten der behaltenen Kopie. Nur auf derselben Festplatte wie die behaltene Kopie und auf Festplatten, die dies können (NTFS, Linux-Laufwerke).
  **✦ Hardlinks empfehlen** kreuzt die Kopien an, die dafür geeignet sind, und schreibt den Grund für jede Gruppe. Empfohlen: Gruppen,
  in denen jede Kopie eine Datei ist, die nur gelesen wird (Videos, Bilder, Musik, Archive, Installationsprogramme, Datenträgerabbilder, PDFs und
  E-Books) und sich auf derselben Festplatte befinden. Allein gelassen, mit dem angezeigten Grund: alles in einem Windows- oder Programmordner, Spieldaten und Programmdateien (ein Update kann es an Ort und Stelle ändern, was jede Kopie ändern würde), Kopien auf verschiedenen Laufwerken und
  alles, was möglicherweise bearbeitet wird. Es behält die Kopie, die bereits die meisten Namen hat, dann die älteste. Es kreuzt nur an:
  nichts wird ersetzt, bis Sie **Durch Hardlinks ersetzen** drücken und Ja sagen.
- **Hide** (Leftovers, Big & old, Duplicates): **Hide** in einer Zeile schließt sie von nun an aus den Listen aus, und **Hide all: Safe / Usually safe / Careful / Don't unless you know** schließt jede Datei mit dieser Bezeichnung aus (drücken Sie erneut, um sie anzuzeigen). **Hidden (n)** listet auf, was Sie einzeln ausgeblendet haben, mit einer Suche, **Show again** und **Show all again**. Nichts ist ausgeblendet, bis Sie es tun, und das Ausblenden ändert nichts auf der Festplatte.

Nicht in aGoldenStorage enthalten: Registry-Bereinigung, Entfernen vorinstallierter Apps, Systemwiederherstellungspunkte, Windows.old, die Auslagerungsdatei und die Hibernationsdatei. Es berührt keines davon.

## Split

Schneidet eine große Datei oder einen ganzen Ordner in Teile, die auf mehreren Laufwerken gespeichert werden können, und fügt sie später wieder zusammen.
Der Reiter führt Sie Schritt für Schritt durch den Prozess: **was aufgeteilt werden soll**, **Teilgröße**, **wo die Teile gespeichert werden sollen**, und führt dann die Aufteilung durch. Nichts wird an einen anderen Ort gesendet.

- **Partgröße**: 4 GB (knapp unter der Kapazität eines FAT32-USB-Sticks oder einer Speicherkarte), 25 GB, **Jeden Datenträger füllen** (ein Teil so groß, wie der freie Speicherplatz des ausgewählten Datenträgers erlaubt), eine Anzahl gleicher Teile oder eine eigene Größe (ab 1 MB).
- **Wohin die Teile gelangen**: Datenträger auswählen oder Ordner hinzufügen. **Nach freiem Speicherplatz** füllt zuerst den ersten und geht dann mit den nächsten weiter, **Gleichmäßig** wechselt sich ab, **Manuell** ermöglicht die Eingabe, wie viele Teile jeder Datenträger erhalten soll. Eine gelbe Markierung auf der Leiste jedes Datenträgers zeigt, wie viel Platz die Teile benötigen; 64 MB bleiben immer frei. Es ist nichts voreingestellt.
- **Was geschrieben wird**: auf jedem Datenträger ein Ordner `<name>.agsplit` mit den Teilen dieses Datenträgers (`<name>.001`, `<name>.002`…) und eine kleine `agsplit.json`-Datei, die das gesamte Set beschreibt: seinen Namen, seine Größe und die SHA-256-Prüfsumme sowie den Dateinamen, die Größe und die SHA-256-Prüfsumme jedes Teils. Nur Namen: kein Ordner, kein Laufwerk und kein Benutzername sind darin enthalten, sodass die Teile so weitergegeben werden können. Die Teile sind einfache Ausschnitte: Aneinandergereiht in der Reihenfolge ergeben sie die Datei wieder, sodass sie ohne diese App zusammengefügt werden können (`copy /b` unter Windows, `cat` unter Linux). Ein Ordner wird als ein Standard-`.tar`-Stream behandelt (niemals auf die Festplatte geschrieben); darin enthaltene Verknüpfungen werden ausgelassen.
- **Ihre Split-Dateien**: Die App merkt sich, wo sie Teile geschrieben hat, und sucht dort automatisch. **Alle Laufwerke erneut durchsuchen** sucht auch auf jedem Laufwerk (Ordner mit dem Namen `….agsplit`, bis zu zwei Ordner tief). Ein nicht angeschlossener Datenträger wird als fehlende Teile angezeigt, mit dem letzten bekannten Speicherort auf diesem Computer. Suchfeld; ✕ blendet ein Element aus der Liste aus (wird nicht gelöscht).
- **Zusammenfügen**: Jedes Teil wird zuerst gelesen und mit seiner Prüfsumme verglichen. Ein fehlendes oder beschädigtes Teil wird benannt, zusammen mit seiner Position, bevor etwas geschrieben wird. Das Ergebnis wird mit der Prüfsumme des Originals verglichen und niemals über etwas überschrieben, das bereits vorhanden ist. **Die Teile prüfen** liest die Teile, ohne sie zusammenzufügen. **Zusammenfügen…** akzeptiert jedes Teil oder jede `agsplit.json`-Datei, die Sie angeben.
- **Optionen** (alle sind deaktiviert, bis Sie sie aktivieren; auch unter Einstellungen → Aufteilen): **Die Teile nach dem Schreiben zurücklesen**, **Das Original nach Abschluss in den Papierkorb verschieben** (Linux: Papierkorb; nur nachdem jedes Teil zurückgelesen und abgeglichen wurde, andernfalls wird das Original niemals berührt), **Den Ordner mit den Teilen nach Abschluss öffnen**.
- Das Abbrechen eines Aufteilvorgangs entfernt die bisher geschriebenen Teile. **Die Teile löschen…** fragt vorher nach.
- Noch nicht implementiert: ein Passwort, zuerst verkleinern, ein Reparaturteil und das Verschieben von Teilen zwischen Datenträgern innerhalb der App.

## Was nur als Administrator funktioniert

Alles funktioniert ohne Administratorrechte. Als Administrator (aGoldenStorage schließen, mit der rechten Maustaste anklicken und **Als Administrator ausführen** wählen, oder den Schalter **Als Administrator ausführen** von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) auf dessen Karte verwenden), kann aGoldenStorage auch:

- **Schnelles Lesen der Festplatte** (Einstellungen → Die Laufwerke lesen → Schnell): Die Dateitabelle einer gesamten NTFS-Festplatte wird direkt gelesen (ein ganzes Laufwerk in Sekunden).
- **Windows-Temporärdateien**, Windows Update-Downloads, den Delivery Optimization-Cache, den vollständigen Speicherabbild (`MEMORY.DMP`), NVIDIA-Treiberinstallationsreste und alte Windows-Einrichtungsprotokolle **bereinigen**.
- **Ordner lesen, die nur Administratoren öffnen können**, sodass Space diese ebenfalls zählt.

## Einstellungen

Jeder Schalter beginnt standardmäßig mit: Space scannt auch die Suchliste, Suchlisten aktuell halten, Endgültig entfernen, Reste anzeigen, die in den letzten 30 Tagen verwendet wurden, Minimieren und in das Systemfach schließen, Mit Windows starten (Linux: Starten, wenn ich mich anmelde), Vor dem Beenden fragen, Beim Öffnen der App nach Updates suchen und Updates sofort installieren, wenn ich auf "Nach Updates suchen" klicke. Das Thema folgt der hellen oder dunklen Einstellung Ihres Systems, bis Sie eines auswählen. **Laufwerke lesen** ist standardmäßig **Normal** (Schnell funktioniert nur als Administrator). **Einstellungen → Claude** ist leer: kein Schlüssel, keine Claude-Abfrage, nichts wird gesendet.

Einstellungen → **Ordner dieser App** zeigt, wo sich die App befindet, mit **Öffnen**.

## Wo es Dinge speichert

- **Windows:** alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (seine Einstellungen, gespeicherte Scans, Suchlisten von Find, Ihr Claude API-Schlüssel, falls Sie einen hinzufügen), `Files` (Dateien, die Sie speichern möchten, es sei denn, Sie wählen einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC sein eigenes hat.
- **Linux:** das Gleiche, in `~/aGolden/aGoldenStorage`.
- **Die .exe-Datei (oder AppImage) kann sich in jedem Ordner befinden** und Sie können sie jederzeit verschieben: nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version:** Seine Einstellungen werden einmal von `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`) hierher verschoben;
  der alte Ordner wird erst nach der Prüfung der Kopie entfernt. Ein Ordner für Dateien, der von einer früheren Version verwendet wurde und noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).
- **Schlüssel (Ihr Claude API-Schlüssel) werden verschlüsselt gespeichert:** Unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen).
  Ein Schlüssel, der in einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.
- **KI bleibt unsichtbar, bis Sie sie wünschen.** Einstellungen → **KI-Funktionen anzeigen** ist standardmäßig deaktiviert: bis Sie es aktivieren, wird nirgendwo in der App etwas über KI angezeigt, jede KI-Einstellung ist deaktiviert und nichts wird jemals an eine KI gesendet.
- **Download:** `aGoldenStorage.exe` (Windows) oder `aGoldenStorage.AppImage` (Linux, erlauben Sie die Ausführung mit `chmod +x`) von
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), oder installieren Sie es von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nichts zu installieren.

## Was auf diesem Computer geschrieben wird

Während die App läuft, sucht sie etwa zweimal pro Sekunde in ihrem eigenen `Settings`-Ordner nach zwei kleinen Notizdateien: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor Updates, Deinstallationen oder dem Schließen der App hinterlassen wird, oder von einer zweiten Kopie dieser App, wenn Sie dort **Force close** wählen (die geöffnete Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie wird dann in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts wird online übertragen.

- Ihre Einstellungen (mit der Liste der Dateien und Ordner, die Sie in "Clean up" ausblenden möchten: ihre vollständigen Pfade, die nur hier gespeichert werden und nirgendwohin gesendet werden, nicht einmal mit **Ask Claude**), gespeicherte Scans, die Suchlisten von Find (`find\`) und Ihr Claude API-Schlüssel, falls Sie einen hinzufügen (verschlüsselt), in ihrem `Settings`-Ordner
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Dateien, die Sie speichern möchten, werden nach
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) gespeichert, es sei denn, Sie wählen einen anderen Ordner.
- **Ihre Dateien, nur wenn Sie es wünschen:** Bereinigung (standardmäßig Papierkorb) und **Replace with hard links** (die Daten der angekreuzten Kopien werden ersetzt).
- **Split, nur wenn Sie es wünschen:** die Teile und ihre `agsplit.json` in einem Ordner `<name>.agsplit` auf jedem Laufwerk oder Ordner, den Sie angekreuzt haben; die zusammengefügte Datei, wo Sie es wählen. Was die App darüber merkt, wird in ihrem `Settings`-Ordner gespeichert, nur auf diesem Computer und nirgendwohin gesendet (`split.json`): die Ordner, in denen Teile geschrieben oder gefunden wurden, die Ordner, die Sie zur Liste hinzugefügt haben, die ausgeblendeten Split-Dateien und der Ordner, in dem jeder Teil zuletzt gesehen wurde (so kann ein Teil auf einem nicht angeschlossenen Laufwerk mit seinem Ort benannt werden). **Delete the parts…** löscht auch die Notizen dieses Sets.
- Start mit Windows (nur wenn Sie es aktivieren): ein Eintrag in der "beim Anmelden ausführen"-Liste Ihres Windows-Kontos.

## Womit sie sich verbindet

- **GitHub**, nur wenn Sie auf **Check for updates** (oder die automatische Überprüfung aktivieren) drücken: `github.com`, wohin die "newest release"-Adresse dieser Seite zeigt (die neueste Version) und, wenn Sie sich für ein Update entscheiden, die einfache Download-Adresse der Datei. GitHub zählt weder das eine noch das andere gegen sein stündliches Limit.
- **Anthropic** (`api.anthropic.com`), nur wenn Sie Ihren eigenen Claude API-Schlüssel hinzugefügt haben und auf **Ask Claude** und dann auf **Send to Claude** drücken: der im Pop-up-Fenster angezeigte Text, zusammen mit Ihrem Schlüssel. Nichts anderes und niemals von selbst.
- Ein Quelllink unter Claude's Antwort öffnet sich nur in Ihrem Browser, wenn Sie darauf klicken.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Zeige die aGoldenHub-Leiste am unteren Rand der App** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch sie verläuft. Beides sind einfache Links: nichts wird geladen oder gesendet, bis Sie auf einen klicken.

## Programme, die sie startet

No script, und Windows PowerShell nur für **Force close** nach Ihrem **Ja** (siehe Pop-ups und Befehlsfenster). Unter Windows: `agsread.exe` für jeden Scan (der eigene Reader der App, kopiert von der App nach `C:\Users\<you>\aGolden\aGoldenStorage\bin` und vor jedem Start anhand seines SHA-256 geprüft, erstellt aus
`desktop/helper/AgsRead.cs` mit dem C#-Compiler, der mit Windows geliefert wird: er liest nur Dateigrößen, ohne Fenster;
mit **Fast** und Administratorrechten öffnet er das Laufwerk schreibgeschützt, um seine Dateitabelle zu lesen) und wenn der Split-Tab die Laufwerke auflistet (`agsread.exe drives`: Laufwerksbuchstabe, Name, Größe, freier Speicherplatz und Dateisystem jedes Laufwerks; nichts auf den Laufwerken wird geöffnet), `net.exe session` einmal (wird die App als Administrator ausgeführt?) und `reg.exe query`
(schreibgeschützt, für Leftovers), beides ohne Fenster, und nur bei Auswahl der Aktualisierung ein sichtbares Befehlsfenster
("Aktualisiere aGoldenStorage", zuerst durch ein In-App-Pop-up angekündigt), das auf das Schließen der App wartet, die neue .exe anstelle der alten platziert und startet. Unter Linux: `df` (die Laufwerke) und `flatpak list` (für Leftovers).

## Removing it

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen Ihre gespeicherten Scans, Find's Suchlisten und die Einstellungen, einschließlich Ihres Claude API-Schlüssels. **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren das Kontrollkästchen unten.

**In der App:** Einstellungen → **Gefahrenbereich** (dunkelrot, zusammengeklappt, bis Sie ihn öffnen). Drücken Sie dreimal auf eine Schaltfläche, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was beibehalten wird; nichts passiert, bis Sie Ja sagen.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start von Windows (Linux: bei der Anmeldung), und zeigt Ihnen dann,
  wo sich die .exe-Datei befindet (sie wird ebenfalls gelöscht, aber nur, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.

**Manuell:**

**Windows:** Schließen Sie die App (auch aus dem Infobereich) und löschen Sie `aGoldenStorage.exe` an dem Ort, an dem Sie sie gespeichert haben, dann `C:\Users\<you>\aGolden\aGoldenStorage`
(ihr `Files`-Ordner enthält Ihre gespeicherten Dateien: behalten Sie ihn, wenn Sie ihn behalten möchten). Wenn Sie *Start mit Windows* aktiviert haben, deaktivieren Sie es zuerst.

**Linux:** Schließen Sie die App (auch aus dem Infobereich) und löschen Sie `aGoldenStorage.AppImage`, dann `~/aGolden/aGoldenStorage`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie die Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen.

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster mit eigenem Aussehen. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up innerhalb der App informiert Sie vorher darüber, was es tut: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf Nach Updates suchen drücke** – die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich selbst) und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Erst nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows um Administratorrechte (Windows zeigt eine eigene Frage an) zu bitten und diese Kopie zu schließen; nichts anderes wird ausgeführt. **Nein** belässt alles beim Alten.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein Kontrollkästchen **Nicht erneut fragen**: Wenn Sie dieses aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können es wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über ein solches Kontrollkästchen; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragen jedes Mal.

## Selbst nachprüfen

- **The code:** alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Built by GitHub:** jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jede Version nennt den Commit und verlinkt zum genauen Build.
- **Signed attestations:** GitHub signiert einen Nachweis, welche Build-Datei erstellt wurde. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden können.

## Selbst erstellen

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Was hat sich geändert

Siehe [CHANGELOG.md](CHANGELOG.md).

## Lizenz

MIT, siehe [LICENSE](LICENSE). Ein Hobbyprojekt, das wie es ist bereitgestellt wird, ohne jegliche Garantie.
