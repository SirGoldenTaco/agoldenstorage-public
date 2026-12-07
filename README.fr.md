<!-- source-sha256: 0308ee229c378500cc8beb5359d12441d3aab3ee83c81d5c2ab97375f8e8ced0 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenStorage

Ce qui prend de la place sur vos disques, le nettoyage et la division d'un gros fichier sur plusieurs disques. Pour Windows et Linux. Tout reste sur votre ordinateur : rien n'est envoyé ailleurs.

> [!WARNING]
> **Si utilisé de manière incorrecte, cela peut supprimer des fichiers dont vous avez besoin ou endommager un programme.** Le nettoyage envoie les fichiers à la Corbeille (Linux : la Poubelle) par défaut, mais **Supprimer définitivement** et **Remplacer par des liens durs** la contournent. Windows supprime définitivement ce que la Corbeille ne peut pas prendre (fichiers sur une clé USB ou un lecteur réseau, ou trop volumineux pour elle), et en tant qu'administrateur, il peut nettoyer les propres dossiers de Windows. aGoldenStorage ne coche jamais quoi que ce soit pour vous. Lisez ce que chaque élément est et sa sécurité avant de nettoyer, décochez tout ce dont vous n'êtes pas sûr, et conservez une sauvegarde des fichiers que vous ne pouvez pas perdre.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : Anglais, Français, Espagnol, Allemand, Portugais (Brésil), Italien, Néerlandais, Polonais, Russe,
Ukrainien, Turc, Japonais, Coréen, Chinois simplifié et Chinois traditionnel. Tous sauf l'anglais ont été traduits avec un modèle d'IA local puis vérifiés : quelques lignes peuvent rester en anglais ou sonner un peu artificiellement. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle l'a, en anglais sinon. **Settings → Language** permet de la modifier à tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue écrite dans sa propre dénomination. Chaque texte est contenu dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Nettoyer → Éléments indésirables (rien n'est coché)"></a><br><b>Nettoyer → Éléments indésirables (rien n'est coché)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Paramètres (tout désactivé)"></a><br><b>Paramètres (tout désactivé)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Espace (Détaillé, un dossier inventé)"></a><br><b>Espace (Détaillé, un dossier inventé)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Diviser → où vont les parties (lecteurs inventés)"></a><br><b>Diviser → où vont les parties (lecteurs inventés)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application, générées à partir de ce code, prises en mode prévisualisation. Les chemins et fichiers affichés sont fictifs (`C:\Users\You\…`).</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un bref **Assistant de configuration initiale** passe en revue chaque paramètre, écran par écran. Rien ne change à moins que vous ne le modifiiez ; **Ignorer l'assistant de configuration initiale** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) fait que le bouton Fermer et Quitter demandent une confirmation.

## Space

Choisissez un lecteur (ou **Analyser un dossier…**) et appuyez sur **Analyser**. Deux vues (l'option **Basique / Détaillée**, également dans les Paramètres) :

- **Basique :** un plan du dossier dans lequel vous vous trouvez (chaque case de la taille de l'espace qu'il occupe) et une liste de son contenu, du plus grand au plus petit.
- **Détaillé** (présenté comme WizTree) : un arbre de dossiers avec % du parent, taille, taille allouée, éléments, fichiers, dossiers et dernière modification ; une vue des 20 000 plus gros fichiers (avec une boîte de filtre) ; chaque extension avec sa part ; et le plan de tout, les fichiers colorés par extension. Clic droit sur n'importe quoi : Ouvrir, Afficher dans le dossier, Copier le chemin, Analyser uniquement ce dossier, Supprimer….
- **Chaque lecteur et dossier que vous analysez est conservé** (sa dernière analyse, compressée, dans le dossier des paramètres de aGoldenStorage sur cet ordinateur), afin qu'il s'affiche à nouveau sans analyse : **Scannés :** en haut, ils sont listés, un clic affiche l'un d'eux. Ils ne sont oubliés que dans Paramètres → **Analyses enregistrées** (rien sur la page Espace ne les supprime) : **Oublier** à côté de l'un d'eux (appuyez dessus deux fois), ou **Oublier tous**. **Ces analyses enregistrées contiennent les chemins et noms complets de vos fichiers et dossiers. Ils ne quittent jamais cet ordinateur** et rien d'autre ne les lit.
- Windows : les lecteurs sont listés par lettre (C:, D:…) sans leur nom. Quelques dossiers qui appartiennent à Windows lui-même sont exclus d'une analyse de lecteur (Corbeille, Informations de volume système, restes de mise à jour) ; les dossiers qu'il ne peut pas lire sont comptabilisés à la fin. Pour les lire également, fermez aGoldenStorage, faites un clic droit dessus et choisissez **Exécuter en tant qu'administrateur** (Windows demande d'abord). L'application ne demande jamais de droits d'administrateur par elle-même.
- **Espace sur le disque :** Alloué et **Différence** montrent l'espace réel de chaque fichier sur le disque : les fichiers compressés (affichés en bleu) prennent moins que leur taille, les fichiers clairsemés uniquement leurs parties remplies, les plus petits fichiers aucun (ils sont conservés dans la table de fichiers du lecteur) et tout autre fichier le reste de son dernier cluster. Après une analyse, la ligne du bas indique ce que la compression économise et combien est pris au-delà de la taille des fichiers. Sur Windows, cela provient de son propre lecteur (`agsread.exe`, voir **Programmes qu'il démarre**). **Paramètres → Lecture des lecteurs :** **Normal** (n'importe quel utilisateur, par défaut) ou **Rapide** (lit directement la table de fichiers d'un lecteur NTFS, comme WizTree ; uniquement lorsque l'application s'exécute en tant qu'administrateur, sinon la méthode normale).
- Les **Tailles** sont arrondies à la baisse comme l'indique les Propriétés de Windows (352 878 octets : 344 Ko) ; passez la souris sur l'un d'eux pour connaître ses octets exacts. **Colonnes :** faites glisser le bord droit d'un titre de colonne pour l'agrandir ou le rétrécir (conservé sur cet ordinateur ; double-cliquez sur le bord pour la largeur habituelle) ; les colonnes larges défilent latéralement avec leurs titres.

## Find

- **Chaque nom de fichier et de dossier sur les lecteurs que vous choisissez,** recherché au fur et à mesure que vous tapez (comme Everything). Appuyez sur **Créer la liste** pour un lecteur : l'application lit leurs noms une fois (ou un scan d'espace le fait, si vous activez *Les scans d'espace créent également la liste de recherche*, désactivé). Les listes sont conservées compressées dans le dossier de paramètres de l'application ; **Maintenir les listes de recherche à jour** (désactivé) les recrée automatiquement. **Ces listes contiennent les chemins complets et les noms de vos fichiers :** elles ne quittent jamais cet ordinateur. **Réinitialiser l'application** (Zone dangereuse) les supprime avec son dossier de paramètres.
- **Mots-clés :** mots exacts, `-mot` pour exclure, `a|b`, `*` et `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` et plus encore. Filtres de type et colonnes triables.
- **Touches :** Ctrl+F saute dans la zone ; Entrée ouvre le fichier, Ctrl+Entrée l'affiche dans son dossier, Ctrl+C copie son chemin.
- **Pendant qu'une liste est créée,** une ligne affiche le lecteur, le nombre de noms jusqu'à présent, l'heure et **Arrêter** ; puis elle indique comment cela s'est passé (terminé, arrêté ou pourquoi cela a échoué). ✕ le masque.

## Clean up

**Le niveau de sécurité de chaque élément :** chaque emplacement indésirable et chaque fichier dans Gros et anciens et Duplicatas affiche l'un des quatre mots suivants, le même partout : **Sûr**, **Généralement sûr**, **Prudence** ou **Ne pas supprimer si vous ne savez pas**, ainsi qu'une ligne **Après :** (ce qui se passe après sa suppression). Les emplacements indésirables sont étiquetés en fonction de ce qu'ils sont ; les fichiers par leur type et leur emplacement (un programme d'installation dans Téléchargements est *Généralement sûr* ; les images, vidéos, documents, archives et images disque sont *Prudence* ; les fichiers de programme, les données d'un jeu, les fichiers `.dll` / `.sys` et tout ce qui se trouve dans Windows, Program Files ou ProgramData est *Ne pas supprimer si vous ne savez pas*). Ces étiquettes sont intégrées : elles fonctionnent hors ligne et ne cochent ni ne décochent jamais quoi que ce soit.

**✨ Demander à Claude (facultatif, désactivé) :** si vous avez entré votre propre clé API Claude dans **Paramètres → Claude**, un bouton **Demander à Claude** apparaît sur chaque élément. En appuyant dessus, une fenêtre contextuelle affiche **exactement** ce qui sera envoyé, et rien ne se passe tant que vous n'appuyez pas sur **Envoyer à Claude**. Ce qui est envoyé : le type d'élément, sa taille et le nombre de fichiers, ainsi qu'un dossier réduit (votre dossier utilisateur devient `%USERPROFILE%` ou `~`; seuls les noms de dossiers connus sont conservés, tout le reste devient `…`). Votre nom d'utilisateur, les noms de dossiers personnels et les noms de fichiers ne sont jamais envoyés. Claude peut effectuer des recherches sur le web (jusqu'à 3 recherches) et répondre à ce que c'est, quel programme le crée, sa sécurité, ce qui se passe ensuite et ce qu'il faut faire en premier, avec les pages utilisées comme liens qui s'ouvrent dans votre navigateur. La réponse n'est qu'un conseil : rien n'est coché ou supprimé par celui-ci. Chaque réponse et chaque recherche web coûtent un peu sur votre propre compte Anthropic.

**Soyez prudent ici.** Chaque type comporte son propre risque, par exemple :
- **Indésirables :** les programmes reconstruisent ceux-ci par eux-mêmes, mais le premier démarrage après un nettoyage peut être plus lent (caches, caches de shaders), et certains programmes peuvent avoir besoin de recharger des éléments. Effacer le cache d'un navigateur conserve généralement votre session connectée (les cookies ne sont pas supprimés) ; effacer le cache d'une application de chat (Discord, Slack, Teams) la fait retélécharger les images et les fichiers au fur et à mesure que vous faites défiler (fermez-la d'abord).
- **Restes :** un dossier peut sembler inutilisé et pourtant appartenir à quelque chose : un programme portable, les sauvegardes d'un jeu, un programme installé sans entrée de désinstallation. Utilisez **Examiner l'intérieur** d'abord.
- **Gros et anciens :** un ancien fichier peut encore être celui dont vous avez besoin (une image disque, un programme d'installation que vous ne pouvez plus télécharger, une vidéo que vous n'avez jamais sauvegardée).
- **Doublons :** un programme peut avoir besoin de sa propre copie d'un fichier dans son propre dossier. Supprimez les doublons parmi vos propres fichiers (images, vidéos, téléchargements), et non dans les dossiers des programmes ou des jeux.
- **Remplacer par des liens durs :** les données des copies cochées sont remplacées, et non envoyées à la corbeille. Un programme qui modifie ultérieurement un nom modifie tous les noms. Uniquement pour les fichiers qui ne changent jamais.
- **Supprimer définitivement** (désactivé) contourne la corbeille : rien ne peut être récupéré après cela.

**Rien n'est supprimé sans sa liste de fichiers, et rien dans une liste n'est coché tant que vous ne le cochez pas.** Les fichiers supprimés
vont à la Corbeille (Linux : la Poubelle), à moins que vous n'activiez **Settings → Remove for good** (désactivé). Windows supprime
définitivement un fichier qu'il ne peut pas mettre dans la Corbeille (sur une clé USB ou un lecteur réseau, ou s'il est plus grand que la capacité de la Corbeille) ; aGoldenStorage ne décide pas cela.

- **Junk:** caches et restes que les programmes reconstruisent eux-mêmes, chacun avec sa taille : fichiers temporaires (uniquement ceux
  qui n'ont pas été touchés depuis un jour), téléchargements de Windows Update, Optimisation de la distribution, fichiers de vidage en cas de plantage et rapports d'erreurs, le vidage complet de la mémoire, le cache des miniatures, les caches de shaders graphiques (NVIDIA, AMD, Intel, DirectX), les caches de Brave, Chrome et Edge, les caches de Firefox et Vivaldi, les caches de Discord, Slack et Teams, les caches de VS Code, les caches de téléchargement des développeurs (npm,
  pip, Yarn), les restes de téléchargement et les caches de shaders de Steam, les caches web de Steam et du lanceur Epic Games, les restes de l'installateur des pilotes NVIDIA, les anciens journaux d'installation de Windows (Linux : le cache des miniatures, ~/.cache, le cache de npm, les restes et les caches de shaders de Steam). Cocher un emplacement
  ouvre la liste de tous les fichiers qu'il contient, tous décochés : cochez ceux à supprimer (**Cocher tout** et une barre de recherche vous aident).
  Les fichiers temporaires de Windows, les téléchargements de Windows Update, l'Optimisation de la distribution, le vidage complet de la mémoire, les restes de l'installateur des pilotes NVIDIA et les anciens journaux d'installation de Windows nécessitent des droits d'administrateur
  (voir ci-dessus) ; sans eux, ils sont répertoriés mais ne peuvent pas être nettoyés. La corbeille/la poubelle elle-même n'est pas dans la liste :
  videz-la depuis Windows ou votre gestionnaire de fichiers.
- **Restes:** dossiers laissés par des éléments qui ne sont plus installés : dossiers de jeux Steam, caches de shaders, données de Proton (les sauvegardes peuvent s'y trouver !), téléchargements incomplets et éléments Workshop de jeux qui ont disparu ; sous Windows, dossiers dans
  AppData, ProgramData et Program Files qui ne correspondent à aucun programme installé ou entrée du menu Démarrer (les dossiers modifiés au cours des 30 derniers jours sont laissés de côté à moins que vous n'activiez cette option). **Regardez à l'intérieur** avant d'en supprimer un : rien n'est coché pour vous.
  Sous Windows, la recherche de programmes installés lit la liste de désinstallation dans le registre (`reg query`, en lecture seule).
- **Gros et anciens:** les gros fichiers de la dernière analyse, par taille et par date de dernière modification, ainsi que les anciens programmes d'installation,
  images disque et archives dans Téléchargements. Rien n'est coché.
- **Doublons:** fichiers avec exactement le même contenu (même taille, puis les mêmes 64 Ko en premier, puis le fichier entier),
  dans un dossier que vous choisissez. Seuls les fichiers de 1 Mo ou plus sont comparés (l'écran l'indique ; **Paramètres → Doublons**
  modifie cela, jusqu'à 100 Ko). **Conserver le plus récent** ou **Conserver le plus ancien** coche tout sauf un de chaque lorsque vous appuyez dessus ; il
  ne vous permet jamais de supprimer chaque copie. Les liens physiques (un fichier sous plus d'un nom) ne sont pas comptés comme des copies : chaque fichier
  est répertorié une fois, et celui qui a d'autres noms indique que sa suppression ne libère rien.
  **Remplacer par des liens physiques** (Windows et Linux, à côté de **Supprimer les éléments sélectionnés**) fait de chaque copie cochée un autre nom
  de la copie conservée dans son groupe : un seul fichier sur le disque sous chaque nom, chaque nom à sa place. Il demande d'abord et
  met en garde : **uniquement pour les fichiers qui sont lus et jamais modifiés** (programmes d'installation, images, vidéos, musique, archives) : une modification
  effectuée via un nom apparaît sous tous les noms, et un programme qui enregistre en écrivant un nouveau fichier les divise à nouveau en copies
  ; pas pour les documents que vous modifiez, les sauvegardes de jeux, les paramètres ou les bases de données. Chacun est vérifié à nouveau (toujours un fichier simple,
  octet par octet identique) ; les données de la copie cochée sont remplacées (pas déplacées vers la corbeille/la poubelle) et elle prend les dates de la copie conservée. Uniquement sur le même disque que la copie conservée, et sur les disques qui le peuvent (NTFS, disques Linux).
  **✦ Recommander les liens physiques** coche les copies qui conviennent à cela et explique pourquoi dans chaque groupe. Recommandé : les groupes
  où chaque copie est un fichier qui est uniquement lu (vidéos, images, musique, archives, programmes d'installation, images disque, PDF et
  livres électroniques) et sur le même disque. Laissé seul, avec la raison affichée : tout ce qui se trouve dans un dossier Windows ou de programme, les données des jeux
  et des programmes (une mise à jour peut le modifier sur place, ce qui modifierait toutes les copies), les copies sur différents disques et
  tout ce qui peut être modifié. Il conserve la copie qui a déjà le plus de noms, puis la plus ancienne. Il ne coche que :
  rien n'est remplacé tant que vous n'appuyez pas sur **Remplacer par des liens physiques** et que vous ne dites pas oui.
- **Masquer** (Restes, Gros et anciens, Doublons) : **Masquer** sur une ligne la supprime des listes à partir de maintenant, et **Masquer tout : Sûr / Généralement sûr / Prudent / Ne pas masquer sauf si vous savez** supprime tous les fichiers avec cette étiquette (appuyez à nouveau pour les afficher). **Masqués (n)** répertorie ce que vous avez masqué un par un, avec une recherche, **Afficher à nouveau** et **Afficher tout à nouveau**. Rien n'est masqué tant que vous ne le faites pas, et le masquage ne modifie rien sur le disque.

Pas dans aGoldenStorage : nettoyage du registre, suppression des applications préinstallées, points de restauration du système, Windows.old, le fichier d'échange
et le fichier d'hibernation. Il ne les touche pas.

## Split

Découpe un fichier volumineux, ou un dossier entier, en parties pouvant être réparties sur plusieurs lecteurs, et les réassemble ultérieurement.
L'onglet procède étape par étape : **ce qu'il faut découper**, **taille des parties**, **où enregistrer les parties**, puis il effectue la découpe. Aucune donnée n'est envoyée ailleurs.

- **Taille des parties** : 4 Go (juste en dessous de la capacité d'une clé USB ou d'une carte mémoire FAT32), 25 Go, **Remplir chaque lecteur** (une partie aussi grande que l'espace libre du lecteur sélectionné le permet), un nombre de parties égales, ou votre propre taille (à partir de 1 Mo).
- **Où vont les parties** : cochez les lecteurs, ou ajoutez des dossiers. **Par espace libre** remplit le premier et continue avec le suivant, **Également** alterne, **Manuellement** vous permet de saisir le nombre de parties pour chacun. Une barre jaune sur chaque lecteur indique l'espace que les parties prendront ; 64 Mo sont toujours laissés libres. Aucun lecteur n'est coché par défaut.
- **Ce qui est écrit** : sur chaque lecteur, un dossier `<name>.agsplit` avec les parties de ce lecteur (`<name>.001`, `<name>.002`…) et un petit fichier `agsplit.json` décrivant l'ensemble : son nom, sa taille et son hachage SHA-256, ainsi que le nom du fichier, la taille et le hachage SHA-256 de chaque partie. Noms uniquement : aucun nom de dossier, de lecteur ou d'utilisateur n'y figure, de sorte que les parties peuvent être données à quelqu'un d'autre telles quelles. Les parties sont des tranches simples : mises bout à bout dans l'ordre, elles reconstituent le fichier, et peuvent donc être jointes sans cette application (`copy /b` sur Windows, `cat` sur Linux). Un dossier est traité comme un flux `.tar` standard (jamais écrit sur le disque) ; les liens à l'intérieur sont ignorés.
- **Vos fichiers divisés** : l'application se souvient de l'endroit où elle a écrit les parties et y cherche automatiquement ; **Rechercher à nouveau sur tous les lecteurs** recherche également sur chaque lecteur (dossiers nommés `….agsplit`, jusqu'à deux niveaux de profondeur). Un lecteur non connecté affiche les parties manquantes, avec l'endroit où chacune a été vue pour la dernière fois sur cet ordinateur. Barre de recherche ; ✕ masque un élément de la liste (rien n'est supprimé).
- **Assembler** : chaque partie est lue et comparée à son hachage en premier lieu ; une partie manquante ou endommagée est identifiée, avec sa position, avant que quoi que ce soit ne soit écrit. Le résultat est comparé au hachage de l'original, et n'est jamais écrit sur quelque chose qui existe déjà. **Vérifier les parties** effectue la lecture sans assembler. **Assembler…** prend n'importe quelle partie ou fichier `agsplit.json` que vous lui indiquez.
- **Options** (toutes désactivées jusqu'à ce que vous les activiez ; également dans Paramètres → Diviser) : **Relire les parties après les avoir écrites**, **Déplacer l'original vers la corbeille une fois terminé** (Linux : la poubelle ; uniquement après que chaque partie ait été relue et correspondue, sinon l'original n'est jamais modifié), **Ouvrir le dossier des parties une fois terminé**.
- L'arrêt d'une division supprime les parties écrites jusqu'à présent. **Supprimer les parties…** demande une confirmation.
- Pas encore implémenté : un mot de passe, une compression préalable, une partie de réparation et le déplacement de parties entre les lecteurs depuis l'application.

## Ce qui fonctionne uniquement en tant qu'administrateur

Tout fonctionne sans droits administrateur. En tant qu'administrateur (fermez aGoldenStorage, faites un clic droit dessus et choisissez **Exécuter en tant qu'administrateur**, ou l'interrupteur **Exécuter en tant qu'administrateur** de [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) sur sa carte), aGoldenStorage peut également :

- **Lecture rapide du disque** (Paramètres → Lecture des disques → Rapide) : la table des fichiers d'un disque NTFS entier est lue directement (un disque entier en quelques secondes).
- **Nettoyer** les fichiers temporaires de Windows, les téléchargements de Windows Update, le cache d'Optimisation de la distribution, le vidage complet de la mémoire (`MEMORY.DMP`), les restes de l'installateur des pilotes NVIDIA et les anciens journaux d'installation de Windows.
- **Lire les dossiers qu'uniquement les administrateurs peuvent ouvrir**, afin que Space les compte également.

## Paramètres

Chaque interrupteur démarre avec : Space inclut également les résultats de la recherche, Conserver les listes de recherche à jour, Supprimer définitivement, afficher les restes utilisés au cours des 30 derniers jours, Minimiser et Fermer dans la barre d'état système, Démarrer avec Windows (Linux : Démarrer lorsque je me connecte), Demander avant de quitter, Vérifier les mises à jour à l'ouverture de l'application et
Installer immédiatement lorsque je clique sur Vérifier les mises à jour. Le thème suit le paramètre clair ou foncé de votre système jusqu'à ce que
vous en choisissiez un. **Lecture des disques** est **Normal** (Rapide ne fonctionne qu'en tant qu'administrateur). **Paramètres → Claude** est vide : aucune clé, aucune demande à Claude, rien n'est envoyé.

Paramètres → **Dossier de cette application** affiche l'emplacement de l'application, avec **Ouvrir**.

## Où il stocke les données

- **Windows:** tout ce que l'application conserve se trouve dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenStorage` :
  `Settings` (ses paramètres, les analyses sauvegardées, les listes de recherche de Find, votre clé API Claude si vous en ajoutez une), `Files` (les fichiers que vous choisissez de sauvegarder, sauf si vous choisissez un autre dossier) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, donc chaque compte
  sur un PC partagé a le sien.
- **Linux:** pareil, dans `~/aGolden/aGoldenStorage`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **Migration depuis une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés (votre clé API Claude) sont conservées chiffrées:** sous Windows avec la protection propre à votre compte (DPAPI), sous Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc la saisir à nouveau la prochaine fois).
  Une clé d'une version antérieure conservée en texte clair est chiffrée la première fois qu'elle est lue.
- **L'IA reste invisible jusqu'à ce que vous le souhaitiez.** Paramètres → **Afficher les fonctionnalités de l'IA** est désactivé par défaut : tant que vous ne l'activez pas, rien concernant l'IA n'apparaît dans l'application, tous les paramètres de l'IA sont désactivés et rien n'est jamais envoyé à une IA.
- **Téléchargement:** `aGoldenStorage.exe` (Windows) ou `aGoldenStorage.AppImage` (Linux, autorisez son exécution avec `chmod +x`) depuis
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Rien à installer.

## Ce qu'il écrit sur cet ordinateur

Pendant que l'appli est en cours d'exécution, elle recherche environ deux fois par seconde deux petits fichiers de note dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'appli, ou par une deuxième copie de cette appli lorsque vous choisissez **Forcer la fermeture** (la copie ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'appli là-bas alors qu'elle est déjà ouverte (elle se place au premier plan). L'appli supprime la note et n'en lit rien ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne.

- Ses paramètres (avec la liste des fichiers et dossiers que vous avez choisis de masquer dans Nettoyer : leurs chemins complets, conservés uniquement ici et envoyés nulle part, même avec **Demander à Claude**), les analyses enregistrées, les listes de recherche de Recherche (`find\`) et votre clé API Claude si vous en ajoutez une (chiffrée), dans son dossier `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Les fichiers que vous choisissez de sauvegarder sont enregistrés dans
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) à moins que vous ne choisissiez un autre dossier.
- **Vos fichiers, uniquement sur demande :** nettoyage (Corbeille par défaut) et **Remplacer par des liens durs** (les données des copies cochées sont remplacées).
- **Diviser, uniquement sur demande :** les parties et leur `agsplit.json`, dans un dossier `<name>.agsplit` sur chaque lecteur ou dossier que vous avez coché ; le fichier joint, où vous le choisissez. Ce que l'appli mémorise à leur sujet se trouve dans son dossier `Settings`, sur cet ordinateur uniquement et envoyé nulle part (`split.json`) : les dossiers où les parties ont été écrites ou trouvées, les dossiers que vous avez ajoutés à la liste, les fichiers divisés que vous avez masqués et le dossier où chaque partie a été vue pour la dernière fois (afin qu'une partie sur un lecteur non branché puisse être nommée avec son emplacement). **Supprimer les parties…** supprime également les notes de cet ensemble.
- Démarrer avec Windows (uniquement si vous l'activez) : une entrée dans la liste « exécuter à la connexion » de votre compte Windows.

## Ce à quoi cela se connecte

- **GitHub**, uniquement lorsque vous appuyez sur **Vérifier les mises à jour** (ou activez la vérification automatique) : `github.com`, où l'adresse du "dernier lancement" de cette page pointe (la dernière version) et, lorsque vous choisissez de mettre à jour, le lien de téléchargement direct du fichier. GitHub ne prend ni l'un ni l'autre en compte dans sa limite horaire.
- **Anthropic** (`api.anthropic.com`), uniquement si vous avez ajouté votre propre clé API Claude et appuyez sur **Demander à Claude**, puis **Envoyer à Claude** : le texte affiché dans la fenêtre contextuelle, avec votre clé. Rien d'autre, et jamais seul.
- Un lien source sous la réponse de Claude s'ouvre dans votre navigateur uniquement lorsque vous cliquez dessus.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications aGolden publiques, avec un lien vers [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui les parcourt. Les deux sont des liens simples : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

## Programmes qu'elle lance

No script, et Windows PowerShell uniquement pour **Forcer la fermeture** après votre **Oui** (voir les fenêtres contextuelles et les fenêtres de commande). Sur Windows : `agsread.exe` pour chaque analyse (le lecteur propre de l'application, copié de l'application vers `C:\Users\<you>\aGolden\aGoldenStorage\bin` et vérifié par son SHA-256 avant chaque démarrage, compilé à partir de
`desktop/helper/AgsRead.cs` avec le compilateur C# fourni avec Windows : il ne lit que la taille des fichiers, sans fenêtre ;
avec **Rapide** et les droits administrateur, il ouvre le lecteur en lecture seule pour lire sa table de fichiers) et lorsque l'onglet Split liste les lecteurs (`agsread.exe drives` : la lettre, le nom, la taille, l'espace libre et le système de fichiers de chaque lecteur ; rien n'est ouvert sur les lecteurs), `net.exe session` une fois (l'application s'exécute-t-elle en tant qu'administrateur ?), `reg.exe query`
(en lecture seule, pour les Restes), tous deux sans fenêtre, et, uniquement lorsque vous choisissez de mettre à jour, une fenêtre de commande visible
("Mise à jour de aGoldenStorage", annoncée au préalable par une fenêtre contextuelle dans l'application) qui attend la fermeture de l'application, place le nouveau .exe à la place de l'ancien et le démarre. Sur Linux : `df` (les lecteurs) et `flatpak list` (pour les Restes).

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment vos analyses enregistrées, les listes de recherche de Find et ses paramètres, ainsi que votre clé API Claude. **Les fichiers que vous avez sauvegardés restent** à moins que vous ne cochiez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous le demande une fois de plus et affiche exactement ce qui va disparaître et ce qui va rester ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les fichiers que vous avez sauvegardés restent**, à moins que vous ne cochiez **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (non coché par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application ne disparaît que s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenStorage.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenStorage`
(son dossier `Files` contient ce que vous avez enregistré : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenStorage.AppImage`, puis `~/aGolden/aGoldenStorage`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine la tâche une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et ferme cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérification par vous-même

- **Le code :** tout ce sur quoi l'application fonctionne se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub (Windows et Linux) ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[interface de ligne de commande GitHub](https://cli.github.com) :

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal correspondante (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application ne possède aucune adresse pour envoyer des logs ou des rapports.

## Compilez-le vous-même

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Ce qui a changé

Consultez le [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, voir [LICENSE](LICENSE). Projet personnel, fourni tel quel, sans garantie.
