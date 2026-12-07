<!-- source-sha256: 0308ee229c378500cc8beb5359d12441d3aab3ee83c81d5c2ab97375f8e8ced0 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenStorage

Quanto spazio occupano i tuoi dischi, come ripulirli e come suddividere un file di grandi dimensioni su più unità. Per Windows e Linux. Tutto rimane sul tuo computer: nulla viene inviato da nessuna parte.

> [!WARNING]
> **Se utilizzato in modo errato, questo può eliminare file di cui hai bisogno o compromettere un programma.** La pulizia invia i file nel Cestino (Linux: nel Cestino) per impostazione predefinita, ma **Rimuovi definitivamente** e **Sostituisci con collegamenti hard** lo saltano, Windows elimina definitivamente ciò che il Cestino non può accettare (file su una chiavetta USB o un'unità di rete, o troppo grandi per esso) e come amministratore può pulire le cartelle di Windows. aGoldenStorage non seleziona mai nulla per te. Leggi cosa è ogni elemento e quanto è sicuro rimuoverlo prima di pulire, deseleziona qualsiasi cosa di cui non sei sicuro e conserva una copia di backup dei file che non puoi perdere.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero rimanere in inglese o risultare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in
qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno dell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Pulisci → Elementi inutili (nessuna casella selezionata)"><br><b>Pulisci → Elementi inutili (nessuna casella selezionata)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato)"><br><b>Impostazioni (tutto disattivato)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Spazio (Dettagliato, una cartella inventata)"><br><b>Spazio (Dettagliato, una cartella inventata)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Dividi → dove vanno le parti (unità inventate)"></a><br><b>Dividi → dove vanno le parti (unità inventate)</b></td></tr>
</table>

<sub>Gli screenshot sono l'interfaccia dell'app, generata da questo codice, acquisita in modalità di anteprima. I percorsi e i file mostrati sono inventati (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto invariato e Impostazioni → Configurazione iniziale → **Esegui nuovamente la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che la X e Uscita chiedano conferma prima di chiudere.

## Spazio

Scegli un'unità (o **Scansiona una cartella…**) e premi **Scansiona**. Due visualizzazioni (l'interruttore **Base / Dettagliata**, anche nelle Impostazioni):

- **Base:** una mappa della cartella in cui ti trovi (ogni riquadro grande quanto lo spazio che occupa) e un elenco del suo contenuto, dal più grande al più piccolo.
- **Dettagliato** (disposto come WizTree): un albero di cartelle con la % del genitore, dimensione, dimensione allocata, elementi, file, cartelle e ultima modifica; una vista dei 20.000 file più grandi (con una casella di filtro); ogni estensione con la sua quota; e la mappa di tutto, con i file colorati per estensione. Clic destro su qualsiasi elemento: Apri, Mostra nella cartella, Copia percorso, Scansiona solo questa cartella, Rimuovi….
- **Ogni disco e cartella che scansiona viene conservato** (la sua ultima scansione, compressa, nella cartella delle impostazioni di aGoldenStorage su questo computer), quindi viene mostrato di nuovo senza essere scansionato: **Scansionati:** in alto elenca quelli salvati, un clic mostra uno. Vengono dimenticati solo in Impostazioni → **Scansioni salvate** (nulla nella pagina Spazio ne rimuove uno): **Dimentica** accanto a uno (premi due volte), o **Dimenticali tutti** per tutti. **Queste scansioni salvate contengono i percorsi e i nomi completi dei tuoi file e delle tue cartelle. Non lasciano mai questo computer** e nessun altro li legge.
- Windows: i dischi sono elencati per lettera (C:, D:…) senza i loro nomi. Alcune cartelle che appartengono a Windows stesso sono escluse dalla scansione di un disco (Cestino, Informazioni sul volume di sistema, residui di aggiornamento); le cartelle che non può leggere vengono conteggiate alla fine. Per leggerle anche quelle, chiudi aGoldenStorage, fai clic destro su di esso e scegli **Esegui come amministratore** (Windows chiede prima). L'app non richiede mai i diritti di amministratore da sola.
- **Spazio su disco:** Allocato e **Differenza** mostrano lo spazio reale su disco occupato da ogni file: i file compressi (mostrati in blu) occupano meno della loro dimensione, i file sparsi solo le parti riempite, i file più piccoli nessuno (sono conservati all'interno della tabella dei file del disco) e ogni altro file il resto del suo ultimo cluster. Dopo una scansione, l'ultima riga indica quanto risparmia la compressione e quanto viene occupato oltre le dimensioni dei file. Su Windows questo proviene dal lettore interno dell'app (`agsread.exe`, vedi **Programmi che avvia**). **Impostazioni → Lettura dei dischi:** **Normale** (qualsiasi utente, predefinito) o **Veloce** (legge direttamente la tabella dei file di un intero disco NTFS, come WizTree; solo quando l'app viene eseguita come amministratore, altrimenti nel modo normale).
- Le **dimensioni** sono arrotondate per difetto come mostra Proprietà di Windows (352.878 byte: 344 KB); passa il mouse sopra uno per visualizzare i byte esatti. **Colonne:** trascina il bordo destro del titolo di una colonna per renderla più larga o più stretta (conservata su questo computer; fai doppio clic sul bordo per la larghezza predefinita); le colonne larghe scorrono lateralmente con i loro titoli.

## Find

- **Ogni nome di file e cartella sui dischi che scegli,** cercato mentre digiti (come Everything). Premi **Crea la lista** per un disco: l'app ne legge i nomi una volta (o una scansione Space lo fa, se attivi *Le scansioni Space creano anche la lista di ricerca*, disattivato). Le liste sono mantenute compresse nella cartella delle impostazioni dell'app; **Mantieni le liste di ricerca aggiornate** (disattivato) le ricrea da solo. **Queste liste contengono i percorsi completi e i nomi dei tuoi file:** non lasciano mai questo computer. **Ripristina l'app** (Zona pericolosa) le elimina con la sua cartella delle impostazioni.
- **Parole chiave:** parole esatte, `-parola` per escludere, `a|b`, `*` e `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` e altro. Filtri per tipo e colonne ordinabili.
- **Tasti:** Ctrl+F salta alla casella; Invio apre il file, Ctrl+Invio lo mostra nella sua cartella, Ctrl+C copia il suo percorso.
- **Mentre una lista viene creata,** una riga mostra il disco, quanti nomi finora, l'ora e **Stop**; poi indica come è andata (completata, interrotta o perché è fallita). ✕ la nasconde.

## Clean up

**Quanto è sicuro ogni elemento:** ogni posizione di elementi inutili e ogni file in Grandi e vecchi e Duplicati mostra una delle quattro parole, ovunque: **Sicuro**, **Di solito sicuro**, **Attento** o **Non a meno che tu non sappia**, e una riga **Dopo:** (cosa succede dopo averlo rimosso). Le posizioni di elementi inutili sono etichettate in base a cosa sono; i file per tipo e dove si trovano (un installer in Download è *Di solito sicuro*; immagini, video, documenti, archivi e immagini disco sono *Attento*; file di programma, i dati di un gioco, file `.dll` / `.sys` e qualsiasi cosa in Windows, Program Files o ProgramData è *Non a meno che tu non sappia*). Queste etichette sono integrate: funzionano offline e non spuntano o deselezionano mai nulla.

**✨ Chiedi a Claude (opzionale, disattivata):** solo quando hai inserito la tua chiave API di Claude in **Impostazioni → Claude**, appare un pulsante **Chiedi a Claude** su ogni elemento. Premendolo, viene prima visualizzato un pop-up con **esattamente** cosa verrà inviato, e nulla viene inviato finché non premi **Invia a Claude**. Vengono inviati: il tipo di elemento, le dimensioni e il numero di file, e una cartella ridotta (la tua cartella utente diventa `%USERPROFILE%` o `~`; solo i nomi di cartelle noti vengono mantenuti, tutto il resto diventa `…`). Il tuo nome utente, i nomi delle cartelle di tua proprietà e i nomi dei file non vengono mai inviati. Claude potrebbe effettuare ricerche sul web (fino a 3 ricerche) e rispondere a cosa si tratta, quale programma lo crea, quanto è sicuro, cosa succede dopo e cosa fare per prima, con le pagine utilizzate come link che si aprono nel tuo browser. La risposta è solo un consiglio: nulla viene selezionato o rimosso da esso. Ogni risposta e ogni ricerca sul web comportano un piccolo costo sul tuo account Anthropic.

**Fai attenzione qui.** Ogni tipo ha il suo rischio, ad esempio:
- **Spazzatura:** i programmi ricostruiscono questi da soli, ma il primo avvio dopo una pulizia può essere più lento (cache, cache shader), e alcuni programmi potrebbero dover ricaricare le cose. Cancellare la cache di un browser normalmente ti mantiene connesso (i cookie non vengono rimossi); cancellare la cache di un'app di chat (Discord, Slack, Teams) la fa scaricare di nuovo immagini e file mentre scorri (chiudila prima).
- **Residui:** una cartella può sembrare inutilizzata e appartenere comunque a qualcosa: un programma portatile, i salvataggi di un gioco, un programma installato senza una voce di disinstallazione. Usa **Esamina all'interno** prima.
- **Grandi e vecchi:** un file vecchio può comunque essere uno di cui hai bisogno (un'immagine disco, un programma di installazione che non puoi scaricare di nuovo, un video che non hai mai salvato).
- **Duplicati:** un programma potrebbe aver bisogno di una propria copia di un file nella propria cartella. Rimuovi i duplicati tra i tuoi file (immagini, video, download), non all'interno delle cartelle di programmi o giochi.
- **Sostituisci con collegamenti hard:** i dati delle copie selezionate vengono sostituiti, non inviati al Cestino. Un programma che in seguito cambia un nome cambia tutti i nomi. Solo per i file che non cambiano mai.
- **Rimuovi definitivamente** (disattivata) salta il Cestino: nulla può essere recuperato dopo.

**Niente viene rimosso senza il suo elenco di file, e niente in un elenco è selezionato finché non lo selezioni tu.** I file rimossi vanno
nel Cestino (Linux: nel Cestino), a meno che tu non attivi **Settings → Remove for good** (disattivato). Windows stesso elimina
definitivamente un file che non può inserire nel Cestino (su una chiavetta USB o un'unità di rete, o più grande di quanto il Cestino possa
contenere); aGoldenStorage non decide questo.

- **Junk:** cache e residui che i programmi ricostruiscono da soli, ognuno con le sue dimensioni: file temporanei (solo quelli
  inattivati da un giorno), download di Windows Update, Ottimizzazione Consegna, dump di memoria di crash e report di errore, il dump completo della memoria, la cache delle miniature, cache shader grafici (NVIDIA, AMD, Intel, DirectX), cache di Brave, Chrome ed Edge,
  cache di Firefox e Vivaldi, cache di Discord, Slack e Teams, cache di VS Code, cache di download per sviluppatori (npm,
  pip, Yarn), residui di download e cache shader di Steam, cache web di Steam e dell'Epic Games Launcher, residui dell'installazione del driver NVIDIA, vecchi log di installazione di Windows (Linux: la cache delle miniature, ~/.cache, cache di npm, residui e
  cache shader di Steam). Selezionare un elemento
  apre l'elenco di tutti i file che contiene, tutti non selezionati: selezionare quelli da rimuovere (**Seleziona tutto** e una casella di ricerca aiutano).
  I file temporanei di Windows, i download di Windows Update, Ottimizzazione Consegna, il dump completo della memoria, i residui dell'installazione del driver NVIDIA e i vecchi log di installazione di Windows richiedono diritti di amministratore
  (vedi sopra); senza di essi vengono elencati ma non possono essere puliti. Il Cestino / Trash non è presente nell'elenco:
  svuotalo da Windows o dal tuo file manager.
- **Residui:** cartelle lasciate indietro da elementi che non sono più installati: cartelle di giochi Steam, cache shader, dati di Proton (i salvataggi potrebbero essere all'interno!), download incompleti ed elementi Workshop di giochi che non ci sono più; su Windows, cartelle in
  AppData, ProgramData e Program Files che non corrispondono a nessun programma installato o voce del menu Start (le cartelle modificate negli ultimi 30 giorni vengono escluse a meno che tu non lo attivi). **Esamina all'interno** prima di rimuoverne una: nulla è selezionato per te.
  Su Windows, la ricerca di programmi installati legge l'elenco di disinstallazione nel registro di sistema (`reg query`, in sola lettura).
- **Grandi e vecchi:** i file di grandi dimensioni dall'ultima scansione, per dimensione e da quanto tempo sono stati modificati, più vecchi programmi di installazione,
  immagini disco e archivi in Download. Nulla è selezionato.
- **Duplicati:** file con lo stesso contenuto esatto (stessa dimensione, poi gli stessi primi 64 KB, poi l'intero file),
  in una cartella che scegli. Vengono confrontati solo i file di 1 MB o più (lo schermo lo indica; **Impostazioni → Duplicati**
  lo modifica, fino a 100 KB). **Mantieni il più recente** o **Mantieni il più vecchio** deseleziona tutti tranne uno di ogni gruppo quando lo premi; non ti permette mai di rimuovere ogni copia. I collegamenti fisici (un file con più di un nome) non vengono conteggiati come copie: ogni file
  è elencato una sola volta e uno che ha altri nomi indica che rimuoverlo non libera spazio.
  **Sostituisci con collegamenti fisici** (Windows e Linux, accanto a **Rimuovi quelli selezionati**) rende ogni copia selezionata un altro nome
  della copia mantenuta nel suo gruppo: un file su disco con ogni nome, ogni nome al suo posto. Chiede prima e
  avverte: **solo per file che vengono letti e mai modificati** (programmi di installazione, immagini, video, musica, archivi): una modifica
  apportata tramite un nome si riflette su tutti i nomi e un programma che salva scrivendo un nuovo file li divide di nuovo in copie; non per documenti che modifichi, salvataggi di giochi, impostazioni o database. Ognuno viene ricontrollato (ancora un file semplice,
  byte per byte identico); i dati della copia selezionata vengono sostituiti (non spostati nel Cestino / Trash) e assume le date della copia mantenuta. Solo sullo stesso disco della copia mantenuta e su dischi che possono (NTFS, dischi Linux).
  **✦ Consiglia collegamenti fisici** seleziona le copie adatte a questo e spiega il motivo per ogni gruppo. Consigliato: gruppi
  dove ogni copia è un file che viene solo letto (video, immagini, musica, archivi, programmi di installazione, immagini disco, PDF e
  e-book, font) e sullo stesso disco. Lasciato solo, con il motivo mostrato: qualsiasi cosa in una cartella di Windows o di un programma, dati di gioco e di programma (un aggiornamento può modificarlo sul posto, il che cambierebbe ogni copia), copie su dischi diversi e
  tutto ciò che potrebbe essere modificato. Mantiene la copia che ha già il maggior numero di nomi, quindi la più vecchia. Seleziona solo:
  nulla viene sostituito finché non premi **Sostituisci con collegamenti fisici** e dici di sì.
- **Nascondi** (Residui, Grandi e vecchi, Duplicati): **Nascondi** su una riga lo esclude dalle liste da ora in poi e **Nascondi
  tutto: Sicuro / Generalmente sicuro / Attento / Non a meno che tu non sappia** esclude ogni file con quell'etichetta (premi di nuovo per
  mostrarli). **Nascosti (n)** elenca ciò che hai nascosto uno per uno, con una ricerca, **Mostra di nuovo** e **Mostra tutto di nuovo**. Nulla
  è nascosto finché non lo fai tu e nascondere non cambia nulla sul disco.

Non in aGoldenStorage: pulizia del registro di sistema, rimozione delle app preinstallate, punti di ripristino del sistema, cartella Windows.old, il file di paging e il file di ibernazione. Non li tocca.

## Split

Taglia un file di grandi dimensioni, o un'intera cartella, in parti che possono essere salvate su diversi supporti, e le ricompone in seguito.
La scheda procede passo dopo passo: **cosa dividere**, **dimensione delle parti**, **dove salvare le parti**, quindi divide. Nessun dato viene inviato da nessuna parte.

- **Dimensione delle parti**: 4 GB (poco meno di quanto possa contenere una chiavetta USB o una scheda di memoria FAT32), 25 GB, **Riempi ogni unità** (una parte grande quanto lo spazio libero disponibile sull'unità selezionata), un numero di parti uguali, oppure una dimensione personalizzata (da 1 MB).
- **Dove vanno le parti**: seleziona le unità, oppure aggiungi delle cartelle. **In base allo spazio libero** riempie la prima e prosegue con la successiva, **In modo uniforme** alterna tra le unità, **Manualmente** ti permette di specificare quante parti per ciascuna unità. Una barra gialla su ogni unità mostra lo spazio che le parti occuperanno; vengono sempre lasciati liberi 64 MB. Nessuna unità è selezionata di default.
- **Cosa viene scritto**: su ogni unità, una cartella `<name>.agsplit` con le parti dell'unità (`<name>.001`, `<name>.002`…) e un piccolo file `agsplit.json` che descrive l'intero set: il suo nome, la dimensione e la checksum SHA-256, e il nome, la dimensione e la checksum SHA-256 di ogni parte. Solo i nomi: nessuna cartella, unità o nome utente è incluso, quindi le parti possono essere date a qualcun altro così come sono. Le parti sono semplici fette: messe insieme in ordine, ricostituiscono il file originale, quindi possono essere unite senza questa app (`copy /b` su Windows, `cat` su Linux). Una cartella viene trattata come un singolo stream `.tar` (mai scritto su disco); i link al suo interno vengono esclusi.
- **I tuoi file divisi**: l'app ricorda dove ha scritto le parti e le cerca automaticamente; **Cerca di nuovo su tutte le unità** cerca anche su ogni unità (cartelle chiamate `….agsplit`, fino a due livelli di profondità). Un'unità non collegata viene visualizzata come parti mancanti, con l'ultima posizione in cui è stata rilevata su questo computer. Casella di ricerca; ✕ nasconde una voce dall'elenco (nessun dato viene eliminato).
- **Unisci**: ogni parte viene letta e confrontata con la sua checksum prima di qualsiasi scrittura. Una parte mancante o danneggiata viene segnalata, con la sua posizione, prima di procedere. Il risultato viene confrontato con la checksum dell'originale e non sovrascrive mai qualcosa che è già presente. **Verifica le parti** esegue la lettura senza unire. **Unisci…** accetta qualsiasi parte o file `agsplit.json` che gli indichi.
- **Opzioni** (tutte disattivate finché non le attivi; anche in Impostazioni → Dividi): **Rileggi le parti dopo averle scritte**, **Sposta l'originale nel Cestino al termine** (Linux: il Cestino; solo dopo che ogni parte è stata letta e verificata, altrimenti l'originale non viene toccato), **Apri la cartella delle parti al termine**.
- Interrompere una divisione rimuove le parti scritte finora. **Elimina le parti…** chiede conferma.
- Non ancora implementato: una password, la compressione preliminare, una parte di riparazione e lo spostamento delle parti tra le unità dall'app.

## Cosa funziona solo come amministratore

Tutto funziona senza diritti di amministratore. Come amministratore (chiudere aGoldenStorage, fare clic destro e scegliere **Esegui come amministratore**, oppure l'interruttore **Esegui come amministratore** di [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) sulla sua scheda), aGoldenStorage può anche:

- **Lettura rapida dei dischi** (Impostazioni → Lettura dei dischi → Veloce): l'intera tabella dei file di un disco NTFS viene letta direttamente (un intero disco in pochi secondi).
- **Pulire** i file temporanei di Windows, i download di Windows Update, la cache di Delivery Optimization, il dump completo della memoria (`MEMORY.DMP`), i residui dell'installazione dei driver NVIDIA e i vecchi log di installazione di Windows.
- **Leggere le cartelle che solo gli amministratori possono aprire**, in modo che Space le conti.

## Impostazioni

Ogni interruttore si avvia con: Space include anche la lista di ricerca, Mantieni aggiornate le liste di ricerca, Rimuovi definitivamente, mostra i residui utilizzati negli ultimi 30 giorni, Minimizza e chiudi nella system tray, Avvia con Windows (Linux: Avvia quando effettuo l'accesso), Chiedi prima di uscire, Controlla aggiornamenti all'apertura dell'app e Installa subito quando premo Controlla aggiornamenti. Il tema segue l'impostazione chiara o scura del tuo sistema finché non ne scegli uno. **Lettura dei dischi** è **Normale** (Veloce funziona solo come amministratore). **Impostazioni → Claude** è vuoto: nessuna chiave, nessuna richiesta a Claude, nulla viene inviato.

Impostazioni → **Cartella di questa app** mostra dove si trova l'app, con **Apri**.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (le sue impostazioni, scansioni salvate, liste di ricerca di Find, la tua chiave API di Claude se ne aggiungi una), `Files` (i file che scegli di salvare, a meno che tu non scelga un'altra cartella) e, se l'app necessita di un programma di supporto, `bin` (verificato con il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenStorage`.
- **L' .exe (o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella Files utilizzata da una versione precedente che contiene ancora
  file continua ad essere utilizzata (nulla si sposta da solo).
- **Le chiavi (la tua chiave API di Claude) vengono salvate in forma crittografata:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo durante l'esecuzione dell'app, quindi dovrai reinserirla la prossima volta).
  Una chiave in testo semplice da una versione precedente viene crittografata la prima volta che viene letta.
- **L'AI rimane nascosta finché non la vuoi.** Impostazioni → **Mostra funzionalità AI** è disattivata per impostazione predefinita: finché non la attivi, nulla relativo all'AI viene visualizzato da nessuna parte nell'app, ogni impostazione AI è disattivata e nulla viene mai inviato a un'AI.
- **Download:** `aGoldenStorage.exe` (Windows) o `aGoldenStorage.AppImage` (Linux, consenti l'esecuzione con `chmod +x`) da
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Niente da installare.

## Cosa scrive su questo computer

Mentre l'app è in esecuzione, controlla circa due volte al secondo la presenza di due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Force close** (la copia aperta si chiude quindi normalmente), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (si porta in primo piano). L'app elimina la nota e non legge nulla al suo interno; elimina anche eventuali file residui all'avvio. Nulla viene inviato online.

- Le sue impostazioni (con l'elenco dei file e delle cartelle che hai scelto di nascondere in Clean up: i loro percorsi completi, conservati solo qui e inviati da nessuna parte, nemmeno con **Ask Claude**), scansioni salvate, liste di ricerca di Find (`find\`) e la tua chiave API di Claude se ne aggiungi una (crittografata), nella sua cartella `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). I file che scegli di salvare vanno a
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) a meno che tu non scelga un'altra cartella.
- **I tuoi file, solo quando lo richiedi:** pulizia (Cestino per impostazione predefinita) e **Replace with hard links** (i dati delle copie selezionate vengono sostituiti).
- **Split, solo quando lo richiedi:** le parti e il loro `agsplit.json`, in una cartella `<name>.agsplit` su ogni unità o cartella che hai selezionato; il file unito, dove scegli tu. Ciò che l'app ricorda al riguardo è nella sua cartella `Settings`, su questo computer solo e inviato da nessuna parte (`split.json`): le cartelle in cui sono state scritte o trovate le parti, le cartelle che hai aggiunto all'elenco, i file split che hai nascosto e la cartella in cui è stata vista l'ultima parte (in modo che una parte su un'unità non collegata possa essere nominata con il suo posto). **Delete the parts…** rimuove anche le note di quel set.
- Avvio con Windows (solo se lo attivi): una voce nell'elenco "esegui all'avvio" del tuo account Windows.

## A cosa si connette

- **GitHub**, solo quando premi **Verifica aggiornamenti** (o attivi il controllo automatico): `github.com`, dove punta l'indirizzo della "release più recente" di questa pagina (la versione più recente) e, quando scegli di aggiornare, il link di download diretto del file. GitHub non conta nessuno dei due ai fini del limite orario.
- **Anthropic** (`api.anthropic.com`), solo se hai aggiunto la tua chiave API di Claude e premi **Chiedi a Claude**, poi **Invia a Claude**: il testo mostrato nella finestra pop-up, con la tua chiave. Nient'altro, e mai da solo.
- Un link sorgente sotto la risposta di Claude si apre nel tuo browser solo quando ci clicchi sopra.
- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app aGolden pubbliche, con un link a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambi sono link semplici: nulla viene caricato o inviato finché non ne clicchi uno.

## Programmi che avvia

No script, e solo Windows PowerShell per **Force close** dopo la tua **Yes** (vedi Pop-up e finestre di comando). Su Windows: `agsread.exe` per ogni scansione (il lettore dell'app, copiato dall'app in `C:\Users\<you>\aGolden\aGoldenStorage\bin` e verificato rispetto al suo SHA-256 prima di ogni avvio, compilato da
`desktop/helper/AgsRead.cs` con il compilatore C# fornito con Windows: legge solo le dimensioni dei file, senza finestra;
con **Fast** e privilegi di amministratore apre l'unità in sola lettura per leggere la sua tabella dei file) e quando la scheda Split elenca le unità (`agsread.exe drives`: lettera, nome, dimensione, spazio libero e file system di ogni unità; nulla sulle unità viene aperto), `net.exe session` una volta (l'app viene eseguita come amministratore?), `reg.exe query`
(solo lettura, per Leftovers), entrambi senza finestra e, solo quando scegli di aggiornare, una finestra di comando visibile
("Aggiornamento aGoldenStorage", annunciato prima da un pop-up in-app) che attende la chiusura dell'app, sostituisce il vecchio .exe con il nuovo e lo avvia. Su Linux: `df` (le unità) e `flatpak list` (per Leftovers).

## Removing it

> ⚠️ **Reset the app** e **Disinstalla** non possono essere annullati: cancellano le scansioni salvate, le liste di ricerca di Find e le sue impostazioni, insieme alla tua chiave API di Claude. **I file che hai salvato rimangono** a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
ti chiede ancora una volta e mostra esattamente cosa va e cosa rimane; nulla accade a meno che tu non dica Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e all'avvio con Windows (Linux: all'accesso), quindi ti
  indica dove si trova il .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti eliminalo tu stesso).
  **I file che hai salvato rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata inizialmente). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app viene eliminata solo se non è rimasto nulla al suo interno.

**Manualmente:**

**Windows:** Chiudilo (anche dalla barra di sistema) ed elimina `aGoldenStorage.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenStorage`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima.

**Linux:** Chiudilo (anche dalla barra di sistema) ed elimina `aGoldenStorage.AppImage`, quindi `~/aGolden/aGoldenStorage`. Se hai attivato *Avvia all'accesso*,
disattivala prima (o elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi
con l'app portachiavi del tuo desktop.

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiorna forzatamente**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua richiesta) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verificalo tu stesso

- **The code:** tutto il codice su cui si basa l'app è presente in questo repository (`desktop/` e `web/`).
- **Built by GitHub:** ogni release è creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e fornisce un collegamento al build specifico.
- **Signed attestations:** GitHub firma un record di quale build ha generato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'hash SHA-256 di ogni file e fornisce un collegamento alla scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.

## Compilalo tu stesso

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md).

## Licenza

MIT, consulta [LICENSE](LICENSE). Un progetto personale, fornito così com'è, senza garanzie.
