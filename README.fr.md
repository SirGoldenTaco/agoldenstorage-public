<!-- source-sha256: 71e22a0f5650334f99efc9d7a32890c92309572da4ddb90dad40e0cedb1a1081 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

Ce qui occupe de l'espace sur vos lecteurs, comment le nettoyer, et comment répartir un gros fichier sur plusieurs lecteurs. Pour Windows et Linux. Tout reste sur votre ordinateur : rien n'est envoyé nulle part.

> [!WARNING]
> **Utilisé de la mauvaise manière, cela peut supprimer des fichiers dont vous avez besoin ou endommager un programme.** Le nettoyage envoie les fichiers vers la Corbeille (Linux : la Corbeille) par défaut, mais **Supprimer définitivement** et **Remplacer par des liens symboliques** l'évitent, Windows supprime définitivement ce que la Corbeille ne peut pas accepter (fichiers sur une clé USB ou un lecteur réseau, ou trop volumineux pour elle), et en tant qu'administrateur, il peut nettoyer les dossiers de Windows eux-mêmes. aGoldenStorage ne coche jamais quoi que ce soit pour vous. Lisez ce qu'est chaque élément et dans quelle mesure il est sûr de le supprimer avant de nettoyer, décochez tout ce dont vous n'êtes pas sûr, et conservez une sauvegarde des fichiers que vous ne pouvez pas perdre.

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sonner un peu raides. Corrections bienvenues (ouvrez un issue).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Language** permet de la modifier à tout moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte se trouve dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Nettoyer → Gros et anciens (un dossier fictif, rien de coché)"></a><br><b>Nettoyer → Gros et anciens (un dossier fictif, rien de coché)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Paramètres (tout désactivé)"></a><br><b>Paramètres (tout désactivé)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Espace (Détaillé, un dossier fictif)"></a><br><b>Espace (Détaillé, un dossier fictif)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Diviser → quoi diviser (rien de sélectionné pour l'instant)"></a><br><b>Diviser → quoi diviser (rien de sélectionné pour l'instant)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application créée à partir de ce code, prises en mode aperçu. Les chemins et fichiers affichés sont fictifs (`C:\Users\You\…`).</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un court **Start setup** parcourt chaque paramètre, un écran à la fois. Rien ne change à moins que vous ne le modifiiez ; **Skip the start setup** laisse tout en l'état, et Paramètres → Start setup → **Run the start setup again** l'affiche à nouveau. **Ask before quitting** (Paramètres, désactivé) fait en sorte que X et Quit demandent d'abord confirmation.

## Espace

Choisissez un lecteur (ou **Analyser un dossier…**, ou **Analyser tous les lecteurs**) et appuyez sur **Analyser**. Dans une fenêtre large, l'écran comporte trois parties : à gauche, les lecteurs sous forme de cartes avec une barre (un clic affiche son analyse enregistrée, ou l'analyse), le lecteur en un coup d'œil, ses plus grands dossiers et les analyses conservées ; au centre, une rangée d'outils au-dessus de l'arborescence des dossiers ; à droite, la carte, avec les plus grands fichiers et les types de fichiers en dessous. **Masquer la carte** replie la carte dans une bande avec **Afficher la carte**, et les plus grands fichiers et les types de fichiers peuvent chacun être masqués (les boutons **Afficher** dans la ligne du bas, et Paramètres → Vue d'espace). Deux vues (le commutateur **Basique / Détaillé**, également dans Paramètres) :

- **Basique :** une carte du dossier dans lequel vous êtes (chaque case est aussi grande que l'espace qu'elle occupe) et une liste de son contenu, du plus grand au plus petit. Le chemin du dossier au-dessus de la carte est une rangée de boutons (le dossier actuel en or) : chacun remonte d'un niveau.
- **Détaillé** (disposé comme WizTree) : un arborescence des dossiers avec le % du parent, la taille, la taille allouée, les éléments, les fichiers, les dossiers et la dernière modification ; une vue des fichiers des 20 000 plus grands (avec une boîte de filtre) ; chaque extension avec sa part ; et la carte de tout, les fichiers colorés par extension. Clic droit sur n'importe quoi : Ouvrir, Afficher dans le dossier, Copier le chemin, Analyser uniquement ce dossier, Supprimer…
- **Chaque lecteur et dossier analysé est conservé** (sa dernière analyse, compressée, dans le dossier de paramètres propre à aGoldenStorage sur cet ordinateur), afin qu'il s'affiche à nouveau sans analyse : **Analysé :** en haut les liste, un clic en affiche un. Ils ne sont oubliés que dans Paramètres → **Analyses sauvegardées** (rien sur la page Espace ne les supprime) : **Les oublier** à côté d'un (appuyez deux fois), ou **Les oublier** pour tous. **Ces analyses sauvegardées contiennent les chemins complets et les noms de vos fichiers et dossiers. Ils ne quittent jamais cet ordinateur** et rien d'autre ne les lit.
- Windows : les lecteurs sont listés par lettre (C:, D:…) sans leurs noms. Quelques dossiers qui appartiennent à Windows lui-même sont exclus d'une analyse de lecteur (Corbeille, System Volume Information, restes de mises à jour) ; les dossiers qu'il ne peut pas lire sont comptés à la fin. Pour les lire aussi, fermez aGoldenStorage, faites un clic droit dessus et choisissez **Exécuter en tant qu'administrateur** (Windows demande d'abord). L'application ne demande jamais elle-même les droits d'administrateur.
- **Espace sur le disque :** Alloué et **Différence** montrent l'espace réel occupé par chaque fichier sur le disque : les fichiers compressés (affichés en bleu) occupent moins que leur taille, les fichiers creux seulement leurs parties remplies, les plus petits fichiers rien (ils sont conservés dans la table des fichiers du lecteur), et tous les autres fichiers le reste de leur dernier cluster. Après une analyse, la ligne du bas indique ce que la compression économise et combien est pris au-delà des tailles des fichiers. Sur Windows, cela provient du lecteur propre à l'application (`agsread.exe`, voir **Programmes qu'elle lance**). **Paramètres → Lecture des lecteurs :** **Normal** (tout utilisateur, par défaut) ou **Rapide** (lit directement la table des fichiers d'un lecteur NTFS entier, comme WizTree ; uniquement lorsque l'application s'exécute en tant qu'administrateur, sinon la méthode normale).
- **Tailles** sont arrondies à la manière dont les Propriétés de Windows les affichent (352 878 octets : 344 Ko) ; survolez-en un pour ses octets exacts. **Colonnes :** faites glisser le bord droit d'un titre de colonne pour l'élargir ou le rétrécir (conservé sur cet ordinateur ; double-cliquez sur le bord pour la largeur habituelle) ; les colonnes larges défilent horizontalement avec leurs titres.

## Rechercher

- **Chaque nom de fichier et de dossier sur les lecteurs que vous choisissez,** recherché à mesure que vous tapez (comme Everything). Appuyez sur **Créer la liste** pour un lecteur : l'application lit ses noms une fois (ou une analyse d'espace le fait, si vous activez *Les analyses d'espace créent également la liste de recherche*, désactivé). Les listes sont conservées compressées dans le dossier de paramètres propre à l'application ; **Garder les listes de recherche à jour** (désactivé) les recrée automatiquement. **Ces listes contiennent les chemins complets et les noms de vos fichiers :** ils ne quittent jamais cet ordinateur. **Réinitialiser l'application** (Zone de danger) les supprime avec son dossier de paramètres.
- **Rechercher des mots :** mots exacts, `-mot` pour exclure, `a|b`, `*` et `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` et plus. Filtres par type et colonnes triables.
- **Touches :** Ctrl+F se déplace vers la boîte ; Entrée ouvre le fichier, Ctrl+Entrée l'affiche dans son dossier, Ctrl+C copie son chemin.
- **Pendant qu'une liste est créée,** une ligne affiche le lecteur, le nombre de noms jusqu'à présent, l'heure et **Arrêter** ; puis elle indique comment cela s'est passé (terminé, arrêté, ou pourquoi cela a échoué). ✕ le masque.

## Nettoyer

**Comment chaque élément est-il sûr :** chaque emplacement inutile et chaque fichier dans Gros et anciens et Doublons affiche l'un des quatre mots suivants, identiques partout : **Sûr**, **Généralement sûr**, **Prudence** ou **À éviter sauf si vous savez ce que vous faites**, ainsi qu'une ligne **Après :** (ce qui se passe après sa suppression). Les emplacements inutiles sont étiquetés selon leur nature ; les fichiers selon leur type et leur emplacement (un installateur dans Téléchargements est *Généralement sûr* ; les images, vidéos, documents, archives et images disque sont *Prudence* ; les fichiers de programme, les données d'un jeu, les fichiers `.dll` / `.sys` et tout ce qui se trouve dans Windows, Program Files ou ProgramData est *À éviter sauf si vous savez ce que vous faites*). Ces étiquettes sont intégrées : elles fonctionnent hors ligne et ne cochent jamais quoi que ce soit.

**✨ Demander à l'IA (facultatif, l'IA démarre sur Désactivé) :** uniquement lorsque vous choisissez une IA dans **Paramètres → IA/Internet → Qui répond ✨** (**Claude** avec votre propre clé, **OpenRouter** avec votre propre clé, **Autre service** : une adresse et une clé compatibles OpenAI que vous saisissez, ou **Sur cet ordinateur (Ollama)**, où rien ne quitte votre ordinateur), un bouton **✨ Demander à l'IA** s'affiche sur chaque élément. En l'appuyant, une fenêtre pop-up s'affiche d'abord indiquant **exactement** ce qui sera envoyé et à quelle IA, et rien n'est envoyé tant que vous ne dites pas oui. Ce qui est envoyé : le type d'élément, sa taille et le nombre de fichiers, ainsi qu'un dossier réduit (votre dossier utilisateur devient `%USERPROFILE%` ou `~` ; seuls les noms de dossiers bien connus sont conservés, tout le reste devient `…`). Votre nom d'utilisateur, les noms de vos propres dossiers et les noms de fichiers ne sont jamais envoyés. L'IA répond à ce que c'est (Claude peut également effectuer des recherches sur le web, jusqu'à 3 recherches), quel programme le crée, à quel point c'est sûr, ce qui se passe après et quoi faire en premier, avec les pages utilisées en tant que liens qui s'ouvrent dans votre navigateur. La réponse est un conseil uniquement : rien n'est coché ou supprimé par elle. Avec Claude, OpenRouter ou un autre service payant, chaque réponse (et chaque recherche web) coûte un peu sur votre propre compte là-bas ; Sur cet ordinateur (Ollama) ne coûte rien.

**Soyez prudent ici.** Chaque type comporte son propre risque, par exemple :
- **Inutile :** les programmes reconstruisent ces éléments d'eux-mêmes, mais le premier démarrage après un nettoyage peut être plus lent (caches, caches de shaders), et certains programmes peuvent devoir recharger des éléments. Vider le cache d'un navigateur vous garde normalement connecté (les cookies ne sont pas supprimés) ; vider le cache d'une application de messagerie (Discord, Slack, Teams) la fait à nouveau télécharger les images et les fichiers au fur et à mesure que vous faites défiler (fermez-la d'abord).
- **Restes :** un dossier peut sembler inutilisé tout en appartenant encore à quelque chose : un programme portable, les sauvegardes d'un jeu, un programme installé sans entrée de désinstallation. Utilisez d'abord **Look inside**.
- **Gros et anciens :** un ancien fichier peut toujours être un fichier dont vous avez besoin (une image disque, un installateur que vous ne pouvez plus télécharger, une vidéo que vous n'avez jamais sauvegardée).
- **Doublons :** un programme peut avoir besoin de sa propre copie d'un fichier dans son propre dossier. Supprimez les doublons parmi vos propres fichiers (images, vidéos, téléchargements), pas à l'intérieur des dossiers de programmes ou de jeux.
- **Remplacer par des liens symboliques :** les données propres aux copies cochées sont remplacées, et non envoyées à la Corbeille. Un programme qui modifie ensuite un nom modifie tous les noms. Uniquement pour les fichiers qui ne changent jamais.
- **Supprimer définitivement** (désactivé) contourne la Corbeille : rien ne peut être récupéré après cela.

**Rien n'est supprimé sans sa liste de fichiers, et rien dans une liste n'est coché tant que vous ne le cochez pas.** Les fichiers supprimés vont
dans la Corbeille (Linux : la Corbeille), à moins d'activer **Paramètres → Supprimer définitivement** (désactivé). Windows lui-même supprime
définitivement un fichier qu'il ne peut pas mettre dans la Corbeille (sur une clé USB ou un lecteur réseau, ou plus grand que ce que la Corbeille peut
contenir) ; aGoldenStorage ne prend pas cette décision.

- **Inutile :** les caches et les restes que les programmes reconstruisent d'eux-mêmes, chacun avec sa taille : fichiers temporaires (uniquement ceux
  non modifiés depuis un jour), téléchargements de Windows Update, Optimisation de la livraison, vidages de mémoire et rapports d'erreur, le vidage
  mémoire complet, le cache des vignettes, les caches de shaders graphiques (NVIDIA, AMD, Intel, DirectX), les caches de Brave, Chrome et Edge,
  les caches de Firefox et Vivaldi, les caches de Discord, Slack et Teams, les caches de VS Code, les caches de téléchargement des développeurs (npm,
  pip, Yarn), les restes de téléchargement et les caches de shaders de Steam, les caches web de Steam et de l'Epic Games Launcher, les restes de
  l'installateur de pilotes NVIDIA, les anciens journaux d'installation de Windows (Linux : le cache des vignettes, ~/.cache, le cache de npm, les
  restes et les caches de shaders de Steam). Cocher un
  emplacement ouvre la liste de tous les fichiers qu'il contient, tous décochés : cochez ceux à supprimer (**Tout cocher** et une boîte de recherche aident).
  Les fichiers temporaires de Windows, les téléchargements de Windows Update, l'Optimisation de la livraison, le vidage mémoire complet, les restes de
  l'installateur de pilotes NVIDIA et les anciens journaux d'installation de Windows nécessitent des droits
  d'administrateur (voir ci-dessus) ; sans eux, ils sont listés mais ne peuvent pas être nettoyés. La Corbeille / Poubelle elle-même n'est pas dans la liste :
  videz-la depuis Windows ou votre gestionnaire de fichiers.
- **Restes :** dossiers laissés derrière par des choses qui ne sont plus installées : dossiers de jeux Steam, caches de shaders, données Proton
  (les sauvegardes peuvent être à l'intérieur !), téléchargements inachevés et éléments de l'Atelier de jeux disparus ; sur Windows, dossiers dans
  AppData, ProgramData et Program Files qui ne correspondent à aucun programme installé, application du Microsoft Store ou entrée du menu Démarrer. Un
  dossier utilisé au cours des 30 derniers jours est exclu à moins que vous activiez cette option : sa propre date et le fichier le plus récent jusqu'à trois
  niveaux à l'intérieur sont tous deux examinés, car un dossier de données peut paraître vieux de plusieurs années alors que ses fichiers changent chaque jour (la
  même chose s'applique à un dossier de jeu Steam dont Steam n'a pas de trace). Jamais listés : un dossier contenant des fichiers récents, le dossier d'une application du Microsoft Store,
  un dossier de jeu en cours d'utilisation, un dossier à partir duquel un programme en cours d'exécution ou un service s'exécute, et les bibliothèques de jeux d'Epic, GOG, Ubisoft, EA et Xbox.
  La recherche s'exécute en arrière-plan avec son affichage de progression (la fenêtre reste utilisable) et **Arrêter** la termine. **Regarder à l'intérieur** avant d'en supprimer un : rien n'est coché pour vous.
  Sur Windows, la détection des programmes installés lit la liste de désinstallation et la liste des applications du Store dans le registre (`reg query`, lecture seule).
- **Gros et anciens :** les gros fichiers de la dernière analyse, par taille et par temps écoulé depuis leur dernière modification, plus les anciens installateurs,
  images disque et archives dans Téléchargements. Rien n'est coché.
- **Doublons :** fichiers ayant exactement le même contenu (même taille, puis les mêmes 64 Ko premiers, puis le même fichier entier),
  dans un dossier que vous choisissez. Seuls les fichiers de 1 Mo ou plus sont comparés (l'écran l'indique ; **Paramètres → Doublons**
  le modifie, jusqu'à 100 Ko). **Garder le plus récent** ou **Garder le plus ancien** coche tous sauf un de chaque groupe lorsque vous appuyez dessus ; cela
  ne vous laisse jamais supprimer toutes les copies. Les liens symboliques (un fichier sous plus d'un nom) ne sont pas comptés comme des copies : chaque fichier
  est listé une fois, et celui qui a d'autres noms indique que sa suppression ne libère rien.
  **Remplacer par des liens symboliques** (Windows et Linux, à côté de **Supprimer les éléments sélectionnés**) fait de chaque copie cochée un autre nom
  de la copie conservée dans son groupe : un fichier sur le disque sous chaque nom, chaque nom à son emplacement. Il demande d'abord et
  avertit : **uniquement pour les fichiers qui sont lus et jamais modifiés** (installateurs, images, vidéos, musique, archives) : une modification
  effectuée via un nom apparaît sous chaque nom, et un programme qui enregistre en écrivant un nouveau fichier les divise à nouveau en copies
  ; pas pour les documents que vous éditez, les sauvegardes de jeux, les paramètres ou les bases de données. Chacun est de nouveau vérifié d'abord (toujours un fichier simple,
  identique octet par octet) ; les données de la copie cochée sont remplacées (non déplacées vers la Corbeille / Poubelle) et elle prend les dates
  de la copie conservée. Uniquement sur le même lecteur que la copie conservée, et sur les lecteurs qui le permettent (NTFS, lecteurs Linux).
  **✦ Recommander les liens symboliques** coche les copies qui conviennent à cela et écrit pourquoi sur chaque groupe. Recommandés : les groupes
  où chaque copie est un fichier en lecture seule (vidéos, images, musique, archives, installateurs, images disque, PDF et
  livres électroniques, polices) et sur le même lecteur. Laisser de côté, avec la raison affichée : tout ce qui est dans un dossier Windows ou de programme, les données de jeux
  et de programmes (une mise à jour peut le modifier sur place, ce qui modifierait toutes les copies), les copies sur des lecteurs différents, et
  tout ce qui peut être édité. Il conserve la copie qui a déjà le plus de noms, puis la plus ancienne. Il ne fait que cocher :
  rien n'est remplacé jusqu'à ce que vous appuyiez sur **Remplacer par des liens symboliques** et disiez oui.
- **Masquer** (Restes, Gros et anciens, Doublons) : **Masquer** sur une ligne l'exclut des listes à partir de maintenant, et **Masquer
  tout : Sûr / Généralement sûr / Prudence / Ne pas faire à moins de savoir** exclut tous les fichiers ayant cette étiquette (appuyer à nouveau pour
  les afficher). **Masqués (n)** liste ce que vous avez masqué un par un, avec une recherche, **Afficher à nouveau** et **Tout afficher à nouveau**. Rien
  n'est masqué jusqu'à ce que vous le fassiez, et masquer ne change rien sur le disque.

Non inclus dans aGoldenStorage : nettoyage du registre, suppression des applications préinstallées, points de restauration du système, Windows.old, le fichier d'échange
et le fichier d'hibernation. Il ne touche à aucun de ces éléments.

## Diviser

Découpe un grand fichier, ou un dossier entier, en parties qui peuvent être réparties sur plusieurs lecteurs, puis les reconstitue plus tard.
L'onglet procède étape par étape : **ce qui doit être découpé**, **taille des parties**, **où les parties sont placées**, puis il découpe. Rien n'est envoyé nulle part.

- **Taille de la partie** : 4 Go (juste en dessous de ce qu'une clé USB ou une carte mémoire FAT32 peut contenir), 25 Go, **Remplir chaque lecteur** (une partie aussi grande que la place libre de chaque lecteur coché le permet), un nombre de parties égales, ou votre propre taille (à partir de 1 Mo).
- **Où les parties vont** : cochez des lecteurs, ou ajoutez des dossiers. **Par espace libre** remplit le premier et passe au suivant, **De manière uniforme** alterne, **Manuellement** vous laisse saisir combien de parties chaque lecteur reçoit. Une bande jaune sur la barre de chaque lecteur indique la place que prendront les parties ; 64 Mo sont toujours laissés libres. Rien n'est coché par défaut.
- **Ce qui est écrit** : sur chaque lecteur, un dossier `<name>.agsplit` contenant les parties de ce lecteur (`<name>.001`, `<name>.002`…) et un petit `agsplit.json` décrivant l'ensemble : son nom, sa taille et sa somme de contrôle SHA-256, ainsi que le nom du fichier, la taille et la somme de contrôle SHA-256 de chaque partie. Noms uniquement : aucun dossier, aucun lecteur et aucun nom d'utilisateur n'y figure, de sorte que les parties peuvent être transmises telles quelles à quelqu'un d'autre. Les parties sont des tranches brutes : mises bout à bout dans l'ordre, elles reconstituent le fichier, ce qui permet de les assembler sans cette application (`copy /b` sur Windows, `cat` sur Linux). Un dossier est découpé en un flux `.tar` standard (jamais écrit sur le disque) ; les liens internes sont exclus.
- **Vos fichiers fractionnés** : l'application se souvient de l'endroit où elle a écrit les parties et y regarde d'elle-même ; **Rechercher à nouveau sur tous les lecteurs** regarde également sur chaque lecteur (dossiers nommés `….agsplit`, jusqu'à deux niveaux de profondeur). Un lecteur non branché apparaît comme des parties manquantes, avec l'endroit où chacune a été vue pour la dernière fois sur cet ordinateur. Boîte de recherche ; ✕ masque un élément de la liste (rien n'est supprimé).
- **Assembler** : chaque partie est lue et comparée à sa somme de contrôle d'abord ; une partie manquante ou endommagée est nommée, avec son emplacement, avant que quoi que ce soit soit écrit. Le résultat est comparé à la somme de contrôle de l'original, et n'est jamais écrit par-dessus quelque chose qui est déjà là. **Vérifier les parties** effectue la lecture sans assembler. **Assembler…** prend n'importe quelle partie ou `agsplit.json` que vous désignez.
- **Options** (toutes désactivées jusqu'à ce que vous les activiez ; également dans Paramètres → Diviser) : **Relire les parties après les avoir écrites**, **Déplacer l'original vers la Corbeille une fois terminé** (Linux : la Corbeille ; seulement après que chaque partie a été relue et correspondante, sinon l'original n'est jamais touché), **Ouvrir le dossier des parties une fois terminé**.
- Arrêter un fractionnement supprime les parties écrites jusqu'à présent. **Supprimer les parties…** demande d'abord.
- Pas encore disponible : un mot de passe, le rendre plus petit d'abord, une partie de réparation, et le déplacement de parties entre lecteurs depuis l'application.

## Ce qui ne fonctionne qu'en tant qu'administrateur

Tout fonctionne sans droits d'administrateur. En tant qu'administrateur (fermez aGoldenStorage, cliquez dessus du bouton droit et choisissez **Exécuter en tant qu'administrateur**, ou l'interrupteur **Exécuter en tant qu'administrateur** de [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) sur sa carte), aGoldenStorage peut également :

- **Lecture rapide des lecteurs** (Paramètres → Lecture des lecteurs → Rapide) : la table des fichiers d'un lecteur NTFS entier est lue directement (un lecteur entier en quelques secondes).
- **Nettoyer** les fichiers temporaires de Windows, les téléchargements de Windows Update, le cache d'Optimisation de la livraison, le vidage mémoire complet (`MEMORY.DMP`), les résidus de l'installateur de pilotes NVIDIA et les anciens journaux d'installation de Windows.
- **Lire les dossiers que seuls les administrateurs peuvent ouvrir**, afin que Espace les compte également.

## Paramètres

Chaque interrupteur est désactivé par défaut : Les analyses d'espace créent également la liste de recherche, Garder les listes de recherche à jour, Supprimer définitivement, Afficher les résidus utilisés au cours des 30 derniers jours, Réduire et Fermer dans la barre
des accessoires système, Démarrer avec Windows (Linux : Démarrer quand je me connecte), Demander avant de quitter, Vérifier les mises à jour à l'ouverture de l'application, et
Installer immédiatement quand j'appuie sur Vérifier les mises à jour. Le thème suit le réglage clair ou sombre de votre système jusqu'à ce que
vous en choisissiez un. **Lecture des lecteurs** est **Normal** (Rapide ne fonctionne qu'en tant qu'administrateur). **Paramètres → AI/Internet :** **Internet** est désactivé (tandis qu'il est désactivé, rien dans l'application ne passe en ligne, à l'exception des vérifications de mise à jour, qui ont leurs propres interrupteurs) et **Who answers ✨** démarre sur **Off** (aucun bouton ✨ nulle part, rien n'est jamais envoyé à une IA). **Backup** est désactivé. Les journaux sont conservés uniquement sur cet ordinateur.

- **Sur une fenêtre large**, chaque groupe est une carte, en 2 ou 3 colonnes, avec une recherche en haut (elle trouve aussi les correspondances proches), et Updates et la zone de danger en bas. **Where the app is** affiche le .exe (AppImage) avec **Afficher** et **Move…** (Démarrer avec Windows et les raccourcis le suivent).
- **Backup (facultatif, désactivé) :** l'icône de sauvegarde à côté de Paramètres. Une copie des paramètres de l'application (vos clés uniquement dans une copie verrouillée avec un mot de passe) est envoyée aux emplacements que vous choisissez : **un dossier** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **une clé USB** (copiée quand elle est branchée) ou **WebDAV / Nextcloud** (uniquement quand Internet est activé), à chaque modification, une fois par jour ou uniquement quand vous appuyez. **Lock with a password** chiffre la copie (AES-256-GCM, clé issue de votre mot de passe avec scrypt) ; **Compare** montre ce qu'une copie modifierait et **Bring back** la restaure. Les copies sont conservées dans `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) et dans les emplacements que vous avez choisis.
- **Logs :** l'application conserve une courte liste de ses propres erreurs uniquement sur cet ordinateur (`Settings\logs\errors.txt`, au maximum 512 Ko, un fichier plus ancien conservé ; Reset le vide). Rien n'est envoyé. **Export my logs** enregistre une copie avec les détails personnels retirés d'abord (votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, adresses e-mail et internet, clés) et l'affiche avant que vous ne l'enregistriiez.
- **Start setup :** un chemin d'étapes auquel vous pouvez sauter, les paramètres de chaque étape sous forme de grandes cartes avec ce que vous avez modifié et **Undo**, Back et Next toujours visibles.
- **Écrans tactiles :** balayez vers la gauche ou la droite pour changer d'onglets.

## Où elle range ses fichiers

- **Windows :** tout ce que l'app conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenStorage` :
  `Settings` (ses paramètres, les scans enregistrés, les listes de recherche de Rechercher, vos clés IA si vous en ajoutez, chiffrées, et `logs` avec ses propres erreurs), `Files` (les fichiers que vous choisissez d'enregistrer, sauf si vous choisissez un autre dossier) et, si l'app a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seul votre compte peut l'ouvrir, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** idem, dans `~/aGolden/aGoldenStorage`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se
  déplace jamais tout seul.
- **En provenance d'une version antérieure :** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`) ;
  l'ancien dossier est supprimé uniquement après que la copie a été vérifiée. Un dossier de fichiers utilisé par une version antérieure qui contient
  encore des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés et mots de passe (vos clés IA, ainsi que les mots de passe WebDAV et Sauvegarde) sont conservés chiffrés :** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau de clés : uniquement pendant que l'app s'exécute, donc vous devez le saisir à nouveau la prochaine fois).
  Une clé conservée en texte brut par une version antérieure est chiffrée la première fois qu'elle est lue.
- **L'IA démarre sur Désactivé et Internet est désactivé.** Jusqu'à ce que vous choisissiez une IA dans Paramètres → IA/Internet, aucun bouton ✨ n'apparaît nulle part dans l'app et rien n'est jamais envoyé à une IA.
- **Téléchargement :** `aGoldenStorage.exe` (Windows) ou `aGoldenStorage.AppImage` (Linux, autorisez-le à s'exécuter avec `chmod +x`) depuis
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Rien à installer.

## Ce qu'il écrit sur cet ordinateur

Pendant son exécution, l'application recherche environ deux fois par seconde deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Force close** (la copie ouverte se ferme alors de manière normale), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application là-bas alors qu'elle est déjà ouverte (elle passe au premier plan). L'application supprime la note et n'y lit rien ; elle supprime également une note résiduelle au démarrage. Rien n'est envoyé en ligne.

- Ses paramètres (avec la liste des fichiers et dossiers que vous avez choisi de masquer dans Nettoyer : leurs chemins complets, conservés uniquement ici et nulle part envoyés, pas même avec **Ask AI**), les analyses enregistrées, les listes de recherche de Rechercher (`find\`), vos clés IA si vous en ajoutez (chiffrées) et son journal d'erreurs (`logs\`), dans son dossier `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Les fichiers que vous choisissez d'enregistrer vont dans
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) à moins que vous ne choisissiez un autre dossier.
- **Vos fichiers, uniquement lorsque vous le demandez :** nettoyage (Corbeille par défaut) et **Remplacer par des liens symboliques** (les données des copies cochées sont remplacées).
- **Diviser, uniquement lorsque vous le demandez :** les parties et leur `agsplit.json`, dans un dossier `<name>.agsplit` sur chaque lecteur ou dossier que vous avez coché ; le fichier joint, là où vous le choisissez. Ce que l'application retient à leur sujet se trouve dans son dossier `Settings`, uniquement sur cet ordinateur et nulle part envoyé (`split.json`) : les dossiers où les parties ont été écrites ou trouvées, les dossiers que vous avez ajoutés à la liste, les fichiers divisés que vous avez masqués, et le dossier où chaque partie a été vue pour la dernière fois (afin qu'une partie sur un lecteur non branché puisse être nommée avec son emplacement). **Supprimer les parties…** supprime également les notes de cet ensemble.
- Démarrer avec Windows (uniquement si vous l'activez) : une entrée dans la liste « exécuter à la connexion » de votre compte Windows.

## À quoi elle se connecte

- **GitHub**, uniquement lorsque vous appuyez sur **Check for updates** (ou activez la vérification automatique) : `github.com`, l'adresse du « dernier libellé » de cette page (la dernière version) et, lorsque vous choisissez de mettre à jour, le lien de téléchargement direct du fichier.
  GitHub ne compte l'un ou l'autre contre sa limite horaire.
- **L'IA que vous choisissez** (Paramètres → AI/Internet, démarre sur Off), uniquement lorsque vous appuyez sur **✨ Ask AI** et répondez oui à la fenêtre contextuelle : le texte affiché dedans, avec votre clé. **Claude :** `api.anthropic.com` ; **OpenRouter :** `openrouter.ai` ; **Autre service :** l'adresse que vous avez saisie ; **Sur cet ordinateur (Ollama) :** `127.0.0.1:11434`, qui ne quitte jamais votre ordinateur. Rien d'autre, et jamais de lui-même.
- Un lien source sous la réponse s'ouvre dans votre navigateur uniquement lorsque vous cliquez dessus.
- **WebDAV / Nextcloud**, uniquement si vous avez activé la Sauvegarde avec un emplacement WebDAV et que Internet est activé : la copie de sauvegarde, vers l'adresse que vous avez saisie.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'un des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée au départ) ajoute une barre qui les parcourt. Les deux sont
  des liens simples : rien n'est chargé ou envoyé tant que vous ne cliquez pas sur l'un d'eux.

## Programmes qu'elle lance

Aucun script, et Windows PowerShell uniquement pour **Force close** après votre **Oui** (voir Pop-ups and command windows). Sur Windows : `agsread.exe` pour chaque scan (le lecteur propre à l'application, copié de l'application vers `C:\Users\<you>\aGolden\aGoldenStorage\bin` et vérifié par rapport à son SHA-256 avant chaque démarrage, compilé à partir de
`desktop/helper/AgsRead.cs` avec le compilateur C# fourni avec Windows : il ne lit que les tailles des fichiers, sans fenêtre ;
avec **Rapide** et les droits d'administrateur, il ouvre le lecteur en lecture seule pour lire sa table de fichiers) et lorsque l'onglet Diviser liste les lecteurs (`agsread.exe drives` : la lettre, le nom, la taille, l'espace libre et le système de fichiers de chaque lecteur ; rien sur les lecteurs n'est ouvert), `net.exe session` une fois (l'application s'exécute-t-elle en tant qu'administrateur ?), `reg.exe query`
(en lecture seule, pour Restes), tous deux sans fenêtre, et, uniquement lorsque vous choisissez de mettre à jour, une fenêtre de commande visible
("Updating aGoldenStorage", annoncée d'abord par une fenêtre contextuelle dans l'application) qui attend la fermeture de l'application, place le nouveau .exe à la place de l'ancien et le démarre. Sur Linux : `df` (les lecteurs) et `flatpak list` (pour Restes).

## Suppression…

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment vos scans enregistrés, les listes de recherche de Find et ses Paramètres, ainsi que vos clés IA et son journal d'erreurs. **Les fichiers que vous avez enregistrés restent** sauf si vous cochez la case ci-dessous, et il en va de même pour les copies de Sauvegarde (`Backups`, et les emplacements que vous avez choisis) : supprimez-les vous-même si vous voulez qu'ils disparaissent.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière fois et affiche exactement ce qui part et ce qui reste ; rien ne se passe si vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et le rouvre.
- **Désinstaller** supprime ses `Settings` et `bin`, ses raccourcis et le démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les fichiers que vous avez enregistrés restent**, sauf si vous cochez **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (décoché par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application ne part que s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenStorage.exe` où que vous l'ayez placé, puis `C:\Users\<you>\aGolden\aGoldenStorage`
(son dossier `Files` contient ce que vous avez enregistré : gardez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenStorage.AppImage`, puis `~/aGolden/aGoldenStorage`. Si vous avez activé *Démarrer à ma connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau de clés système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de clés de votre bureau.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Mettre à jour vers v…**, **Mise à jour forcée**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commandes de Windows attend que l'application se ferme, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application est fermée).

**Forcer la fermeture** (proposé lorsque vous ouvrez une deuxième copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Ce n'est qu'après **Oui** que l'application lance Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows des droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout en l'état.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activé) comporte une case **Ne plus demander** : en la cochant et en appuyant sur **Quitter**, **Demander avant de quitter** est désactivé, et Paramètres le réactive. Aucune autre fenêtre contextuelle n'a de telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demande à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce que l'app exécute se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque publication est réalisée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub (Windows et Linux) ; rien n'est téléversé manuellement. Chaque publication indique le commit et renvoie vers la compilation exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle compilation a généré chaque fichier. Avec la [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 and VirusTotal :** chaque version répertorie le SHA-256 de chaque fichier et lie son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journaux :** l'application n'a pas d'adresse à laquelle envoyer des journaux ou des rapports.

## Construisez-le vous-même

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Licence

MIT, voir [LICENSE](LICENSE). Un projet de loisir, fourni en l'état, sans garantie.
