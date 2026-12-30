<!-- source-sha256: 71e22a0f5650334f99efc9d7a32890c92309572da4ddb90dad40e0cedb1a1081 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

Cosa occupa spazio sui tuoi dischi, come ripulirlo e come dividere un file grande su più dischi. Per Windows e Linux. Tutto resta sul tuo computer: nulla viene inviato altrove.

> [!WARNING]
> **Se usato in modo errato, può eliminare file di cui hai bisogno o danneggiare un programma.** La pulizia invia i file nel Cestino (Linux: il Cestino) in modo predefinito, ma **Rimuovi definitivamente** e **Sostituisci con collegamenti fisici** lo bypassano, Windows elimina definitivamente ciò che il Cestino non può contenere (file su una chiavetta USB o su un'unità di rete, o troppo grandi per esso) e, come amministratore, può ripulire le cartelle di Windows stesso. aGoldenStorage non spunta mai nulla per te. Leggi cosa sia ogni elemento e quanto sia sicuro eliminarlo prima di ripulire, deseleziona tutto ciò di cui non sei sicuro e conserva un backup dei file che non puoi perdere.

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello di IA locale e poi
verificate: alcune righe potrebbero restare in inglese o risultare un po' rigide. Correzioni benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Language** la modifica in qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca e ogni lingua scritta con il proprio nome. Tutto il testo è all'interno dell'app (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Pulisci → Grandi e vecchi (una cartella inventata, nessuna spunta)"></a><br><b>Pulisci → Grandi e vecchi (una cartella inventata, nessuna spunta)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato)"></a><br><b>Impostazioni (tutto disattivato)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Spazio (Dettagliato, una cartella inventata)"></a><br><b>Spazio (Dettagliato, una cartella inventata)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Dividi → cosa dividere (nessuna selezione)"></a><br><b>Dividi → cosa dividere (nessuna selezione)</b></td></tr>
</table>

<sub>Le screenshot mostrano l'interfaccia dell'app creata da questo codice, scattata in modalità anteprima. I percorsi e i file mostrati sono fittizi (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** percorre ogni impostazione, uno schermo alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto com'è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che X e Esci chiedano prima.

## Spazio

Scegli un'unità (o **Scansiona una cartella…**, o **Scansiona tutte le unità**) e premi **Scansiona**. In una finestra larga, lo schermo ha tre parti: a sinistra le unità come card con una barra (un clic mostra la scansione salvata, o la esegue), l'unità a colpo d'occhio, le sue cartelle più grandi e le scansioni conservate; al centro una riga di strumenti sopra l'albero delle cartelle; a destra la mappa, con i file più grandi e i tipi di file sotto. **Nascondi mappa** ripiega la mappa in una striscia con **Mostra mappa**, e i file più grandi e i tipi di file possono essere nascosti singolarmente (i pulsanti **Mostra** nella riga inferiore, e Impostazioni → Vista spazio). Due viste (l'interruttore **Base / Dettagliato**, anche in Impostazioni):

- **Base:** una mappa della cartella in cui ti trovi (ogni riquadro grande quanto lo spazio che occupa) e un elenco di ciò che contiene, dal più grande al più piccolo. Il percorso della cartella sopra la mappa è una riga di pulsanti (la cartella in cui ti trovi in oro): ognuno torna un livello sopra.
- **Dettagliato** (disposto come WizTree): un albero delle cartelle con % del genitore, dimensione, dimensione allocata, elementi, file, cartelle e ultima modifica; una vista dei file con i 20.000 file più grandi (con una casella di filtro); ogni estensione con la sua quota; e la mappa di tutto, con i file colorati per estensione. Tasto destro su qualsiasi elemento: Apri, Mostra nella cartella, Copia percorso, Scansiona solo questa cartella, Rimuovi….
- **Ogni unità e cartella che scansioni viene conservata** (la sua ultima scansione, compressa, nella cartella delle impostazioni di aGoldenStorage su questo computer), così viene mostrata di nuovo senza scansionare: **Scansionato:** in alto li elenca, un clic ne mostra uno. Vengono dimenticate solo in Impostazioni → **Scansioni salvate** (niente nella pagina Spazio le rimuove): **Dimentica** accanto a una (premerlo due volte), oppure **Dimenticali** per tutte. **Queste scansioni salvate contengono i percorsi completi e i nomi dei tuoi file e cartelle. Non lasciano mai questo computer** e nessun altro le legge.
- Windows: le unità sono elencate per lettera (C:, D:…) senza i loro nomi. Alcune cartelle che appartengono a Windows stesso sono escluse da una scansione dell'unità (Cestino, System Volume Information, residui di aggiornamento); le cartelle che non può leggere vengono conteggiate alla fine. Per leggerle anche, chiudi aGoldenStorage, fai clic destro su di esso e scegli **Esegui come amministratore** (Windows chiede prima). L'app non richiede mai diritti di amministratore da sola.
- **Spazio su disco:** Allocato e **Differenza** mostrano lo spazio reale su disco di ogni file: i file compressi (mostrati in blu) occupano meno della loro dimensione, i file sparsi solo le loro parti riempite, i file più piccoli nessuno (sono conservati all'interno della tabella dei file dell'unità) e ogni altro file il resto del suo ultimo cluster. Dopo una scansione, la riga in basso dice quanto risparmia la compressione e quanto viene occupato oltre le dimensioni dei file. Su Windows questo proviene dal lettore dell'app (`agsread.exe`, vedi **Programmi che avvia**). **Impostazioni → Lettura delle unità:** **Normale** (qualsiasi utente, il predefinito) o **Veloce** (legge direttamente la tabella dei file di un'intera unità NTFS, come WizTree; solo quando l'app viene eseguita come amministratore, altrimenti nel modo normale).
- **Dimensioni** vengono arrotondate per difetto come mostrato nelle Proprietà di Windows (352.878 byte: 344 KB); passa il mouse sopra una per i suoi byte esatti. **Colonne:** trascina il bordo destro del titolo di una colonna per renderla più larga o più stretta (conservato su questo computer; doppio clic sul bordo per la larghezza abituale); le colonne larghe scorrono lateralmente con i loro titoli.

## Trova

- **Ogni nome di file e cartella sui dischi che scegli,** cercato mentre digiti (come Everything). Premi **Crea la lista** per un disco: l'app legge i suoi nomi una volta (o una scansione dello Spazio lo fa, se attivi *Le scansioni dello spazio creano anche la lista di ricerca*, disattivato). Le liste sono mantenute compresse nella cartella impostazioni dell'app; **Mantieni le liste di ricerca aggiornate** (disattivato) le ricrea automaticamente. **Queste liste contengono i percorsi completi e i nomi dei tuoi file:** non lasciano mai questo computer. **Reimposta l'app** (Zona di pericolo) le elimina insieme alla sua cartella impostazioni.
- **Cerca parole:** parole esatte, `-parola` per escludere, `a|b`, `*` e `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` e altro. Filtri per tipo e colonne ordinabili.
- **Tasti:** Ctrl+F va al campo di ricerca; Invio apre il file, Ctrl+Invio lo mostra nella sua cartella, Ctrl+C copia il suo percorso.
- **Mentre una lista viene creata,** una riga mostra il disco, quanti nomi finora, l'ora e **Stop**; poi indica come è andata (completata, interrotta o perché è fallita). ✕ la nasconde.

## Pulisci

**Quanto è sicuro ogni elemento:** ogni posto di Spazzatura e ogni file in Grandi e vecchi e Duplicati mostra una delle quattro parole, la stessa ovunque: **Safe**, **Usually safe**, **Careful** o **Don't unless you know**, e una riga **After:** (cosa succede dopo la rimozione). I posti di Spazzatura sono etichettati per ciò che sono; i file per il loro tipo e per la loro posizione (un installer in Downloads è *Usually safe*; immagini, video, documenti, archivi e immagini disco sono *Careful*; file di programma, dati di un gioco, file `.dll` / `.sys` e qualsiasi cosa in Windows, Program Files o ProgramData è *Don't unless you know*). Queste etichette sono integrate: funzionano offline e non spuntano o deselezionano mai nulla.

**✨ Ask AI (opzionale, l'AI parte da Off):** solo quando selezioni un'AI in **Impostazioni → AI/Internet → Who answers ✨** (**Claude** con la tua chiave, **OpenRouter** con la tua chiave, **Other service**: un indirizzo e una chiave compatibili con OpenAI che digiti, o **On this PC (Ollama)**, dove nulla lascia il tuo computer), un pulsante **✨ Ask AI** appare su ogni elemento. Premendolo, viene prima mostrato un pop-up con **esattamente** ciò che verrà inviato e a quale AI, e nulla viene inviato finché non dici di sì. Ciò che viene inviato: il tipo di elemento, la sua dimensione e il numero di file, e una cartella ridotta (la tua cartella utente diventa `%USERPROFILE%` o `~`; vengono mantenuti solo i nomi di cartella ben noti, tutto il resto diventa `…`). Il tuo nome utente, i nomi delle tue cartelle personali e i nomi dei file non vengono mai inviati. L'AI risponde a cosa sia (Claude può anche cercare sul web, fino a 3 ricerche), quale programma lo crea, quanto sia sicuro, cosa succede dopo e cosa fare per primo, con le pagine utilizzate come link che si aprono nel tuo browser. La risposta è solo un consiglio: nulla viene spuntato o rimosso da essa. Con Claude, OpenRouter o un altro servizio a pagamento, ogni risposta (e ogni ricerca web) costa un po' sul tuo account lì; On this PC (Ollama) non costa nulla.

**Attenzione qui.** Ogni tipo ha i suoi rischi, ad esempio:
- **Spazzatura:** i programmi ricostruiscono questi elementi da soli, ma il primo avvio dopo una pulizia può essere più lento (cache, cache dei shader) e alcuni programmi potrebbero dover ricaricare determinati elementi. La pulizia della cache di un browser normalmente mantiene l'accesso attivo (i cookie non vengono rimossi); la pulizia della cache di un'app di chat (Discord, Slack, Teams) fa sì che immagini e file vengano scaricati di nuovo durante lo scorrimento (chiudila prima).
- **Rimanenze:** una cartella può sembrare non utilizzata ma appartenere comunque a qualcosa: un programma portatile, i salvataggi di un gioco, un programma installato senza voce di disinstallazione. Usa prima **Look inside**.
- **Grandi e vecchi:** un file vecchio può essere ancora uno di cui hai bisogno (un'immagine del disco, un programma di installazione che non puoi più scaricare, un video che non hai mai eseguito il backup).
- **Duplicati:** un programma potrebbe aver bisogno della propria copia di un file nella propria cartella. Rimuovi i duplicati tra i tuoi file (immagini, video, download), non all'interno delle cartelle di programmi o giochi.
- **Sostituisci con collegamenti fisici:** i dati delle copie selezionate vengono sostituiti, non inviati al Cestino. Un programma che in seguito modifica un nome modifica tutti i nomi. Solo per file che non cambiano mai.
- **Rimuovi definitivamente** (disattivato) salta il Cestino: dopo di che nulla può essere ripristinato.

**Niente viene rimosso senza la sua lista di file, e nulla in una lista viene selezionato finché non lo selezioni tu.** I file rimossi vanno
nel Cestino (Linux: il Cestino), a meno che non attivi **Impostazioni → Rimuovi definitivamente** (disattivato). Windows stesso elimina
definitivamente un file che non può mettere nel Cestino (su una chiavetta USB o un'unità di rete, o più grande di quanto il Cestino possa
contenere); aGoldenStorage non decide questo.

- **Spazzatura:** le cache e le rimanenze dei programmi vengono ricostruite da sole, ciascuna con la propria dimensione: file temporanei (solo quelli
  non modificati da un giorno), download di Windows Update, Ottimizzazione della distribuzione, dump di crash e rapporti di errore, il dump di memoria
  completo, la cache delle miniature, le cache dei shader grafici (NVIDIA, AMD, Intel, DirectX), le cache di Brave, Chrome ed Edge,
  le cache di Firefox e Vivaldi, le cache di Discord, Slack e Teams, le cache di VS Code, le cache di download per sviluppatori (npm,
  pip, Yarn), le rimanenze dei download di Steam e le cache dei shader, le cache web di Steam e di Epic Games Launcher, le
  rimanenze dell'installatore dei driver NVIDIA, i vecchi log di configurazione di Windows (Linux: la cache delle miniature, ~/.cache, la cache di npm, le rimanenze di Steam e
  le cache dei shader). Selezionando un posto
  si apre l'elenco di tutti i file che contiene, tutti non selezionati: seleziona quelli da rimuovere (**Seleziona tutto** e una casella di ricerca aiutano).
  I file temporanei di Windows, i download di Windows Update, l'Ottimizzazione della distribuzione, il dump di memoria
  completo, le rimanenze dell'installatore dei driver NVIDIA e i vecchi log di configurazione di Windows richiedono i diritti di amministratore
  (vedi sopra); senza di essi vengono elencati ma non possono essere puliti. Il Cestino / Trash in sé non è nell'elenco:
  svuotalo da Windows o dal tuo gestore file.
- **Rimanenze:** cartelle lasciate indietro da cose che non sono più installate: cartelle di giochi Steam, cache dei shader, dati di Proton
  (i salvataggi potrebbero essere all'interno!), download incompleti e elementi della Workshop di giochi che non esistono più; su Windows, cartelle in
  AppData, ProgramData e Program Files che non corrispondono a nessun programma installato, app Microsoft Store o voce del menu Start. Una
  cartella usata negli ultimi 30 giorni viene esclusa a meno che non si attivi l'opzione: vengono considerati sia la sua data sia il file più recente fino a tre
  livelli all'interno, perché una cartella dati può sembrare vecchia di anni mentre i suoi file cambiano ogni giorno (lo
  stesso vale per una cartella di gioco Steam di cui Steam non ha traccia). Mai elencate: una cartella con file recenti all'interno, la cartella di un'app Microsoft Store,
  una cartella di gioco in uso, una cartella da cui un programma in esecuzione o un servizio viene eseguito, e le librerie di giochi di Epic, GOG, Ubisoft, EA e Xbox.
  La ricerca viene eseguita in background mostrando i progressi (la finestra rimane utilizzabile) e **Stop** la termina. **Guarda dentro** prima di rimuoverne una: nulla viene selezionato per te.
  Su Windows, il rilevamento dei programmi installati legge l'elenco di disinstallazione e l'elenco delle app Store nel registro (`reg query`, solo lettura).
- **Grandi e vecchi:** i file grandi dell'ultima scansione, per dimensione e per tempo trascorso dall'ultima modifica, più vecchi installatori,
  immagini disco e archivi in Downloads. Nulla è selezionato.
- **Duplicati:** file con esattamente lo stesso contenuto (stessa dimensione, poi gli stessi primi 64 KB, poi l'intero file identico),
  in una cartella che scegli. Vengono confrontati solo file di 1 MB o più (lo schermo lo indica; **Impostazioni → Duplicati**
  lo modifica, fino a 100 KB). **Mantieni il più recente** o **Mantieni il più vecchio** seleziona tutti tranne uno di ciascun gruppo quando lo premi; non
  permette mai di rimuovere tutte le copie. I collegamenti fisici (un file con più di un nome) non vengono conteggiati come copie: ogni file
  viene elencato una volta, e uno che ha altri nomi indica che la sua rimozione non libera spazio.
  **Sostituisci con collegamenti fisici** (Windows e Linux, accanto a **Rimuovi gli elementi selezionati**) rende ogni copia selezionata un altro nome
  della copia mantenuta nel suo gruppo: un file su disco sotto ogni nome, ogni nome nel suo posto. Chiede prima e
  avverte: **solo per file che vengono letti e mai modificati** (installatori, immagini, video, musica, archivi): una modifica
  fatta tramite un nome appare sotto ogni nome, e un programma che salva scrivendo un nuovo file li divide di nuovo in copie;
  non per documenti che modifichi, salvataggi di giochi, impostazioni o database. Ogni file viene ricontrollato prima (è ancora un file normale,
  identico byte per byte); i dati della copia selezionata vengono sostituiti (non spostati nel Cestino / Trash) e assume le
  date della copia mantenuta. Solo sullo stesso disco della copia mantenuta, e su dischi che lo supportano (NTFS, dischi Linux).
  **✦ Consiglia collegamenti fisici** seleziona le copie adatte a questo e scrive il motivo per ogni gruppo. Consigliati: gruppi
  in cui ogni copia è un file solo di lettura (video, immagini, musica, archivi, installatori, immagini disco, PDF e
  e-book, font) e sullo stesso disco. Lasciati così, con il motivo mostrato: qualsiasi cosa in una cartella di Windows o di programma, dati di giochi
  e programmi (un aggiornamento può modificarli in loco, il che modificherebbe ogni copia), copie su dischi diversi, e
  qualsiasi cosa che potrebbe essere modificata. Mantiene la copia che ha già più nomi, poi la più vecchia. Seleziona solo:
  nulla viene sostituito finché non premi **Sostituisci con collegamenti fisici** e rispondi sì.
- **Nascondi** (Rimanenze, Grandi e vecchi, Duplicati): **Nascondi** su una riga la esclude dagli elenchi da ora in poi, e **Nascondi
  tutto: Sicuro / Di solito sicuro / Con cautela / Non a meno che tu non sappia** esclude ogni file con quell'etichetta (premi di nuovo per
  mostrarli). **Nascosti (n)** elenca ciò che hai nascosto uno per uno, con una ricerca, **Mostra di nuovo** e **Mostra tutto di nuovo**. Nulla
  viene nascosto finché non lo fai, e nascondere non cambia nulla su disco.

Non presente in aGoldenStorage: pulizia del registro, rimozione delle app preinstallate, punti di ripristino del sistema, Windows.old, il file di paging
e il file di ibernazione. Non tocca nessuno di questi.

## Dividi

Divide un singolo file grande, o un'intera cartella, in parti che possono essere conservate su più unità, e le ricompone successivamente.
La scheda procede passo dopo passo: **cosa dividere**, **dimensione della parte**, **dove vanno le parti**, quindi esegue la divisione. Nessun dato viene inviato altrove.

- **Dimensione componente**: 4 GB (poco meno di quanto possa contenere una chiavetta USB o una scheda di memoria in FAT32), 25 GB, **Riempi ogni unità** (una parte grande quanto lo spazio libero di ciascuna unità selezionata lo consente), un numero di parti uguali, o una dimensione personalizzata (da 1 MB).
- **Dove vanno le parti**: seleziona le unità o aggiungi cartelle. **Per spazio libero** riempie la prima e prosegue con la successiva, **Uniformemente** alterna, **Manualmente** ti permette di digitare quante parti riceve ciascuna. Una sezione gialla sulla barra di ciascuna unità mostra lo spazio che le parti occuperanno; 64 MB vengono sempre lasciati liberi. Nessuna opzione è preimpostata.
- **Cosa viene scritto**: su ciascuna unità, una cartella `<name>.agsplit` con le parti di quella unità (`<name>.001`, `<name>.002`…) e un piccolo `agsplit.json` che descrive l'intero set: il suo nome, dimensione e checksum SHA-256, e per ogni parte il nome del file, la dimensione e la checksum SHA-256. Solo nomi: non contiene cartella, unità o nome utente, quindi le parti possono essere date ad altri così come sono. Le parti sono semplici fette: messe in sequenza nell'ordine corretto ricompongono il file, quindi possono essere unite senza questa app (`copy /b` su Windows, `cat` su Linux). Una cartella viene tagliata come un singolo flusso `.tar` standard (mai scritto su disco); i link al suo interno vengono esclusi.
- **I tuoi file divisi**: l'app ricorda dove ha scritto le parti e cerca lì automaticamente; **Cerca di nuovo su tutti i dischi** cerca anche su ogni unità (cartelle nominate `….agsplit`, fino a due livelli di profondità). Un'unità non collegata viene mostrata come parti mancanti, indicando dove ciascuna è stata vista l'ultima volta su questo computer. Casella di ricerca; ✕ nasconde una voce dall'elenco (niente viene eliminato).
- **Unisci**: ogni parte viene letta e confrontata con la sua checksum prima di tutto; una parte mancante o danneggiata viene indicata, con la sua posizione, prima che venga scritto qualsiasi cosa. Il risultato viene confrontato con la checksum dell'originale e non sovrascrive mai qualcosa che è già presente. **Verifica le parti** esegue la lettura senza unire. **Unisci…** accetta qualsiasi parte o `agsplit.json` a cui punti.
- **Opzioni** (tutte disattivate finché non le attivi; anche in Impostazioni → Dividi): **Rileggi i componenti dopo averli scritti**, **Sposta l'originale nel Cestino al termine** (Linux: il Cestino; solo dopo che ogni parte è stata rilettà e verificata, altrimenti l'originale non viene mai toccato), **Apri la cartella dei componenti al termine**.
- Interrompere una divisione rimuove le parti scritte finora. **Elimina le parti…** chiede prima.
- Non ancora disponibile: una password, la riduzione preliminare delle dimensioni, una parte di riparazione e lo spostamento delle parti tra unità dall'app.

## Cosa funziona solo come amministratore

Tutto funziona senza diritti di amministratore. Come amministratore (chiudi aGoldenStorage, fai clic destro e scegli **Esegui come amministratore**, oppure l'interruttore **Esegui come amministratore** di [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) sulla sua scheda), aGoldenStorage può anche:

- **Lettura veloce delle unità** (Impostazioni → Lettura delle unità → Veloce): la tabella dei file di un'intera unità NTFS viene letta direttamente (un'intera unità in pochi secondi).
- **Pulisci** i file temporanei di Windows, i download di Windows Update, la cache di Delivery Optimization, il dump di memoria completo (`MEMORY.DMP`), i residui dell'installer dei driver NVIDIA e i vecchi log di configurazione di Windows.
- **Leggere le cartelle che solo gli amministratori possono aprire**, in modo che Spazio le includa nel conteggio.

## Impostazioni

Tutti gli interruttori sono disattivati all'avvio: Le scansioni dello spazio creano anche la lista di ricerca, Mantieni le liste di ricerca aggiornate, Rimuovi definitivamente, mostra i residui utilizzati negli ultimi 30 giorni, Minimizza e Chiudi nella tray di sistema, Avvia con Windows (Linux: Avvia quando accedo), Chiedi prima di uscire, Controlla aggiornamenti all'apertura dell'app e Installa subito quando premo Controlla aggiornamenti. Il tema segue l'impostazione chiara o scura del sistema finché non ne scegli uno. **Lettura delle unità** è **Normale** (Veloce funziona solo come amministratore). **Impostazioni → AI/Internet:** **Internet** è disattivato (mentre è disattivato, nulla nell'app va online tranne i controlli degli aggiornamenti, che hanno i propri interruttori) e **Chi risponde ✨** parte da **Off** (nessun pulsante ✨ da nessuna parte, nulla viene mai inviato a un'AI). **Backup** è disattivato. I log sono conservati solo su questo computer.

- **In una finestra larga** ogni gruppo è una card, in 2 o 3 colonne, con una ricerca in alto (trova anche corrispondenze approssimative), e Aggiornamenti e la Zona di pericolo in fondo. **Dove si trova l'app** mostra il .exe (AppImage) con **Mostra** e **Sposta…** (Avvia con Windows e le scorciatoie lo seguono).
- **Backup (facoltativo, disattivato):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'app (le tue chiavi solo in una copia bloccata con una password) va nei posti che scegli: **una cartella** (funzionano anche cartelle di OneDrive, Google Drive o Dropbox), **una chiavetta USB** (copiata quando è collegata) o **WebDAV / Nextcloud** (solo mentre Internet è attivo), a ogni modifica, una volta al giorno o solo quando premi. **Blocca con una password** crittografa la copia (AES-256-GCM, chiave derivata dalla tua password con scrypt); **Confronta** mostra cosa cambierebbe una copia e **Ripristina** la ripristina. Le copie sono conservate in `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) e nei posti che hai scelto.
- **Log:** l'app mantiene una breve lista dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB, un file più vecchio conservato; Reset lo svuota). Nulla viene inviato. **Esporta i miei log** salva una copia con i dettagli personali rimossi prima (il tuo nome utente, il nome di questo computer, la tua cartella home, indirizzi e-mail e internet, chiavi) e la mostra prima che tu la salvi.
- **Avvia configurazione:** un percorso di passaggi in cui puoi saltare avanti e indietro, le impostazioni di ogni passaggio come grandi card con ciò che hai modificato e **Annulla**, Indietro e Avanti sempre visibili.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in una sola cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (le sue impostazioni, le scansioni salvate, le liste di ricerca di Trova, le tue chiavi AI se ne aggiungi, crittografate, e `logs` con i suoi errori), `Files` (i file che scegli di salvare, a meno che tu non selezioni un'altra cartella) e, se l'app ha bisogno di un programma ausiliario, `bin` (verificato tramite SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenStorage`.
- **Il .exe (o AppImage) può trovarsi in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende dalla sua posizione. Non si
  sposta mai da solo.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una sola volta da `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella file utilizzata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Chiavi e password (le tue chiavi AI, e le password di WebDAV e Backup) sono conservate crittografate:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  keyring di sistema (senza keyring: solo mentre l'app è in esecuzione, quindi dovrai reinserirle la prossima volta).
  Una chiave conservata in testo semplice da una versione precedente viene crittografata al primo tentativo di lettura.
- **L'AI parte su Off e Internet parte spento.** Finché non selezioni un'AI in Impostazioni → AI/Internet, nessun pulsante ✨ viene mostrato in nessuna parte dell'app e nulla viene mai inviato a un'AI.
- **Download:** `aGoldenStorage.exe` (Windows) o `aGoldenStorage.AppImage` (Linux, consenti l'esecuzione con `chmod +x`) da
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Niente da installare.

## Cosa scrive su questo computer

Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Force close** (la copia aperta viene quindi chiusa nel modo normale) e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non ne legge nulla; elimina anche una nota residua all'avvio. Nulla viene inviato online.

- Le sue impostazioni (con l'elenco dei file e delle cartelle che hai scelto di nascondere in Pulisci: i loro percorsi completi, conservati solo qui e non inviati da nessuna parte, nemmeno con **Ask AI**), le scansioni salvate, gli elenchi di ricerca di Trova (`find\`), le tue chiavi AI se ne aggiungi (crittografate) e il suo registro degli errori (`logs\`), nella sua cartella `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). I file che scegli di salvare vengono spostati in
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) a meno che tu non scelga un'altra cartella.
- **I tuoi file, solo quando lo chiedi:** pulizia (Cestino di default) e **Sostituisci con collegamenti fisici** (i dati delle copie selezionate vengono sostituiti).
- **Dividi, solo quando lo chiedi:** le parti e il loro `agsplit.json`, in una cartella `<name>.agsplit` su ogni unità o cartella che selezioni; il file unito, dove scegli tu. Ciò che l'app ricorda al riguardo si trova nella sua cartella `Settings`, solo su questo computer e non inviato da nessuna parte (`split.json`): le cartelle in cui le parti sono state scritte o trovate, le cartelle che hai aggiunto all'elenco, i file divisi che hai nascosto e la cartella in cui ogni parte è stata vista l'ultima volta (in modo che una parte su un'unità non collegata possa essere indicata con il suo posto). **Elimina le parti…** rimuove anche le note di quel set.
- Avvio con Windows (solo se lo attivi): una voce nell'elenco "avvio all'accesso" del tuo account Windows.

## A cosa si connette

- **GitHub**, solo quando premi **Check for updates** (o attivi la verifica automatica): `github.com`, dove punta l'indirizzo della "release più recente" di questa pagina (la versione più recente) e, quando scegli di aggiornare, il link di download diretto del file.
  GitHub non conta nessuno dei due contro il suo limite orario.
- **L'IA che scegli** (Impostazioni → AI/Internet, impostata su Off), solo quando premi **✨ Ask AI** e rispondi di sì al pop-up: il testo mostrato al suo interno, con la tua chiave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Other service:** l'indirizzo che hai digitato; **On this PC (Ollama):** `127.0.0.1:11434`, che non lascia mai il tuo computer. Nient'altro e mai da solo.
- Un link alla fonte sotto la risposta si apre nel tuo browser solo quando lo clicchi.
- **WebDAV / Nextcloud**, solo se hai attivato il Backup con un posto WebDAV e Internet è attivo: la copia di backup, all'indirizzo che hai digitato.
- **La scheda e la barra di aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra di aGoldenHub in basso nell'app** (disattivata all'inizio) aggiunge una barra che le attraversa. Entrambe sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

## Programmi che avvia

Nessuno script, e Windows PowerShell solo per **Force close** dopo il tuo **Sì** (vedi Pop-up e finestre di comando). Su Windows: `agsread.exe` per ogni scansione (il lettore dell'app, copiato dall'app in `C:\Users\<you>\aGolden\aGoldenStorage\bin` e verificato tramite SHA-256 prima di ogni avvio, compilato da
`desktop/helper/AgsRead.cs` con il compilatore C# incluso in Windows: legge solo le dimensioni dei file, senza finestra;
con **Veloce** e diritti di amministratore apre l'unità in sola lettura per leggere la sua tabella dei file) e quando la scheda Dividi elenca le unità (`agsread.exe drives`: lettera, nome, dimensione, spazio libero e file system di ogni unità; nulla sulle unità viene aperto), `net.exe session` una volta (l'app viene eseguita come amministratore?), `reg.exe query`
(sola lettura, per Rimanenze), entrambi senza finestra, e, solo quando scegli di aggiornare, una finestra di comando visibile
("Aggiornamento di aGoldenStorage", annunciata prima da un pop-up nell'app) che attende la chiusura dell'app, sostituisce il nuovo .exe con quello vecchio e lo avvia. Su Linux: `df` (le unità) e `flatpak list` (per Rimanenze).

## Rimozione in corso

> ⚠️ **Reset the app** and **Uninstall** non possono essere annullati: eliminano le tue scansioni salvate, le liste di ricerca di Find e le sue impostazioni, insieme alle tue chiavi AI e al suo registro degli errori. **I file che hai salvato restano** a meno che non spunti la casella qui sotto, e lo stesso vale per le copie di Backup (`Backups`, e i posti che hai scelto): eliminale tu stesso se vuoi che vengano rimossi.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegato finché non lo apri). Premi un pulsante 3 volte, poi l'app
chiede ancora una volta e mostra esattamente cosa viene eliminato e cosa resta; non succede nulla a meno che tu non dica Sì.

- **Reset the app** svuota la cartella `Settings` e la riapre.
- **Uninstall** rimuove le cartelle `Settings` e `bin`, i suoi collegamenti e, a partire da Windows (Linux: all'accesso), ti indica
  dove si trova il file .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti eliminalo tu).
  **I file che hai salvato restano**, a meno che non spunti **Elimina anche i miei file salvati (N file, X MB)** (non spuntato inizialmente). Una cartella che
  hai scelto tu resta sempre. La cartella dell'app viene rimossa solo se non contiene più nulla.

**Manualmente:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenStorage.exe` ovunque l'abbia posizionato, quindi `C:\Users\<you>\aGolden\aGoldenStorage`
(la sua cartella `Files` contiene ciò che hai salvato: conservalo se lo desideri). Se hai attivato *Avvio con Windows*, disattivalo prima.

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenStorage.AppImage`, quindi `~/aGolden/aGoldenStorage`. Se hai attivato *Avvia quando accedo*,
disattivalo prima (oppure elimina il relativo file in `~/.config/autostart`). Una chiave conservata nel keyring di sistema rimarrà lì finché non la rimuovi
con l'app del keyring del tuo desktop.

## Finestre pop-up e finestre di comando

Ogni domanda e messaggio è un pop-up dell'app, con il suo aspetto. Una finestra di comando viene mostrata solo in due casi, e un
pop-up in-app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiornamento forzato**, o
**Installa subito quando premo Cerca aggiornamenti**: il prompt dei comandi di Windows attende che l'app si chiuda, mette la
nuova versione al posto del vecchio .exe, riapre l'app e si chiude da solo) e per **Reimposta l'app** / **Disinstalla**
nella Zona di pericolo (completa il lavoro una volta che l'app si è chiusa).

**Chiusura forzata** (offerta quando si apre una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, un pop-up lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito nient'altro. **No** lascia tutto com'è.

La domanda **Uscire …?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e Impostazioni la riattiva. Nessun altro pop-up ha una casella del genere; la Zona di pericolo e qualsiasi operazione che sposta o elimina file chiede ogni volta.

## Verificalo tu stesso

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release viene generata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e collega alla build esatta.
- **Attestazioni firmate:** GitHub firma un registro che indica quale build ha creato ciascun file. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 and VirusTotal:** ogni release elenca l'SHA-256 di ciascun file e collega la sua scansione su VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha un indirizzo a cui inviare log o report.

## Costruiscilo tu stesso

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Licenza

MIT, consulta [LICENSE](LICENSE). Un progetto amatoriale, fornito così com'è, senza garanzie.
