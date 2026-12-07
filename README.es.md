<!-- source-sha256: 0308ee229c378500cc8beb5359d12441d3aab3ee83c81d5c2ab97375f8e8ced0 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenStorage

Qué ocupa espacio en tus discos, cómo limpiarlo y cómo dividir un archivo grande en varios discos. Para Windows y Linux. Todo permanece en tu computadora: nada
se envía a ninguna parte.

> [!WARNING]
> **Si se usa incorrectamente, esto puede eliminar archivos que necesitas o dañar un programa.** La limpieza envía los archivos a la Papelera de reciclaje (Linux: la Papelera) por defecto, pero **Eliminar definitivamente** y **Reemplazar con enlaces duros** la omiten. Windows elimina definitivamente lo que la Papelera de reciclaje no puede aceptar (archivos en una unidad USB o una unidad de red, o que son demasiado grandes para ella), y como administrador puede limpiar las propias carpetas de Windows. aGoldenStorage nunca marca nada por ti. Lee qué es cada elemento y qué tan seguro es eliminarlo antes de limpiar, desmarca cualquier cosa que no estés seguro y mantén una copia de seguridad de los archivos que no puedes perder.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en
cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Todo el texto está en la app misma (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Limpiar → Elementos innecesarios (sin nada marcado)"><br><b>Limpiar → Elementos innecesarios (sin nada marcado)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Ajustes (todo desactivado)"><br><b>Ajustes (todo desactivado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Espacio (Detallado, una carpeta inventada)"><br><b>Espacio (Detallado, una carpeta inventada)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Dividir → adónde van las partes (unidades inventadas)"></a><br><b>Dividir → adónde van las partes (unidades inventadas)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la app creada a partir de este código, tomadas en modo de vista previa. Las rutas y los archivos mostrados son inventados (`C:\Users\You\…`).</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), un breve **Start setup** (Configuración inicial) revisará cada configuración, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Skip the start setup** (Omitir la configuración inicial) deja todo como está, y Settings → Start setup → **Run the start setup again** (Ejecutar la configuración inicial de nuevo) lo muestra de nuevo. **Ask before quitting** (Preguntar antes de salir) (Settings, desactivado) hace que la X y Salir pregunten primero.

## Espacio

Elige una unidad (o **Escanear una carpeta…**) y pulsa **Escanear**. Dos vistas (el interruptor **Básico / Detallado**, también en Configuración):

- **Básico:** un mapa de la carpeta en la que te encuentras (cada cuadro del tamaño de la habitación que ocupa) y una lista de su contenido, de mayor a menor.
- **Detallado** (presentado como WizTree): un árbol de carpetas con % del padre, tamaño, tamaño asignado, elementos, archivos, carpetas y última modificación; una vista de archivo de los 20.000 archivos más grandes (con una caja de filtro); cada extensión con su proporción; y el mapa de todo, con los archivos coloreados por extensión. Haz clic derecho en cualquier elemento: Abrir, Mostrar en la carpeta, Copiar ruta, Analizar solo esta carpeta, Eliminar….
- **Cada unidad y carpeta que escaneas se guarda** (su última exploración, comprimida, en la carpeta de configuración de aGoldenStorage en este ordenador), para que se muestre de nuevo sin escanear: **Escaneados:** en la parte superior los enumera, un clic muestra uno. Solo se olvidan en Configuración → **Escaneos guardados** (nada en la página de Espacio elimina uno): **Olvidar** junto a uno (presiona dos veces), o **Olvidarlos** para todos. **Estos escaneos guardados contienen las rutas y nombres completos de tus archivos y carpetas. Nunca abandonan este ordenador** y nada más los lee.
- Windows: las unidades se enumeran por letra (C:, D:…) sin sus nombres. Algunas carpetas que pertenecen al propio Windows se omiten de un escaneo de unidad (Papelera de reciclaje, Información del volumen del sistema, restos de actualizaciones); las carpetas que no puede leer se cuentan al final. Para leer también esas, cierra aGoldenStorage, haz clic derecho sobre él y elige **Ejecutar como administrador** (Windows pregunta primero). La aplicación nunca solicita derechos de administrador por sí sola.
- **Espacio en el disco:** Asignado y **Diferencia** muestran el espacio real en el disco que ocupa cada archivo: los archivos comprimidos (mostrados en azul) ocupan menos que su tamaño, los archivos dispersos solo sus partes rellenadas, los archivos más pequeños ninguno (se guardan dentro de la tabla de archivos de la unidad) y cualquier otro archivo el resto de su último clúster. Después de un escaneo, la línea inferior indica cuánto ahorra la compresión y cuánto se ocupa más allá del tamaño de los archivos. En Windows esto proviene de su propio lector (`agsread.exe`, ver **Programas que inicia**). **Configuración → Lectura de las unidades:** **Normal** (cualquier usuario, el predeterminado) o **Rápida** (lee directamente la tabla de archivos de una unidad NTFS completa, como WizTree; solo cuando la aplicación se ejecuta como administrador, de lo contrario, la forma normal).
- Los **Tamaños** se redondean hacia abajo de la misma manera que muestra las Propiedades de Windows (352.878 bytes: 344 KB); pasa el cursor sobre uno para ver sus bytes exactos. **Columnas:** arrastra el borde derecho del título de una columna para hacerla más ancha o más estrecha (se guarda en este ordenador; haz doble clic en el borde para el ancho habitual); las columnas anchas se desplazan horizontalmente con sus títulos.

## Find

- **Cada nombre de archivo y carpeta en las unidades que elijas,** buscado a medida que escribes (como Everything). Pulsa **Crear la lista** para una unidad: la app lee sus nombres una vez (o un escaneo de Espacio lo hace, si activas *Los escaneos de Espacio también crean la lista de búsqueda*, desactivado). Las listas se mantienen comprimidas en la carpeta de configuración de la app; **Mantener las listas de búsqueda actualizadas** (desactivado) las vuelve a crear por sí sola. **Estas listas contienen las rutas y los nombres completos de tus archivos:** nunca abandonan este ordenador. **Restablecer la app** (Zona de peligro) las elimina con su carpeta de configuración.
- **Palabras de búsqueda:** palabras exactas, `-palabra` para excluir, `a|b`, `*` y `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` y más. Filtros de tipo y columnas ordenables.
- **Teclas:** Ctrl+F salta al cuadro; Enter abre el archivo, Ctrl+Enter lo muestra en su carpeta, Ctrl+C copia su ruta.
- **Mientras se crea una lista,** una línea muestra la unidad, cuántos nombres hasta ahora, la hora y **Detener**; luego indica cómo fue (completado, detenido o por qué falló). ✕ lo oculta.

## Clean up

**Qué tan seguro es cada elemento:** cada lugar de basura y cada archivo en Grandes y antiguos y Duplicados muestra una de cuatro palabras, la misma en todas partes: **Seguro**, **Normalmente seguro**, **Precaución** o **No a menos que sepas**, y una línea de **Después:** (qué sucede después de eliminarlo). Los lugares de basura se etiquetan por lo que son; los archivos por su tipo y dónde están (un instalador en Descargas es *Normalmente seguro*; imágenes, vídeos, documentos, archivos y imágenes de disco son *Precaución*; archivos de programa, datos de un juego, archivos `.dll` / `.sys` y cualquier cosa en Windows, Program Files o ProgramData es *No a menos que sepas*). Estas etiquetas están integradas: funcionan sin conexión y nunca marcan ni desmarcan nada.

**✨ Preguntar a Claude (opcional, desactivado):** solo cuando hayas introducido tu propia clave API de Claude en **Configuración → Claude**, aparece un botón **Preguntar a Claude** en cada elemento. Al presionarlo, primero se muestra un pop-up con **exactamente** lo que se enviará, y nada se envía hasta que presiones **Enviar a Claude**. Lo que se envía: el tipo de elemento, su tamaño y recuento de archivos, y una carpeta recortada (tu carpeta de usuario se convierte en `%USERPROFILE%` o `~`; solo se conservan los nombres de carpeta bien conocidos, cualquier otra cosa se convierte en `…`). Tu nombre de usuario, los nombres de tus carpetas y los nombres de los archivos nunca se envían. Claude puede buscar en la web (hasta 3 búsquedas) y responder qué es, qué programa lo crea, qué tan seguro es, qué sucede después y qué hacer primero, con las páginas que utilizó como enlaces que se abren en tu navegador. La respuesta es solo un consejo: nada se marca ni se elimina por ella. Cada respuesta y cada búsqueda web cuestan un poco en tu propia cuenta de Anthropic.

**Ten cuidado aquí.** Cada tipo tiene su propio riesgo, por ejemplo:
- **Basura:** los programas reconstruyen estos por sí mismos, pero el primer inicio después de una limpieza puede ser más lento (cachés, cachés de shaders), y algunos programas pueden necesitar volver a cargar cosas. Borrar la caché de un navegador normalmente te mantiene conectado (las cookies no se eliminan); borrar la caché de una aplicación de chat (Discord, Slack, Teams) hace que vuelva a descargar imágenes y archivos a medida que desplazas (ciérrala primero).
- **Restos:** una carpeta puede parecer sin usar y aún pertenecer a algo: un programa portátil, las partidas guardadas de un juego, un programa instalado sin una entrada de desinstalación. Usa **Inspeccionar** primero.
- **Grande y antiguo:** un archivo antiguo aún puede ser uno que necesites (una imagen de disco, un instalador que no puedas volver a descargar, un video que nunca hayas respaldado).
- **Duplicados:** un programa puede necesitar su propia copia de un archivo en su propia carpeta. Elimina los duplicados entre tus propios archivos (imágenes, videos, descargas), no dentro de las carpetas de programas o juegos.
- **Reemplazar con enlaces duros:** los datos de las copias marcadas se reemplazan, no se envían a la Papelera de reciclaje. Un programa que más tarde cambie un nombre cambia todos los nombres. Solo para archivos que nunca cambien.
- **Eliminar definitivamente** (desactivado) omite la Papelera de reciclaje: nada se puede recuperar después de eso.

**Nada se elimina sin su lista de archivos, y nada en una lista se marca hasta que lo marques.** Los archivos eliminados van
a la Papelera de reciclaje (Linux: la Papelera), a menos que actives **Configuración → Eliminar definitivamente** (desactivado). Windows en sí mismo elimina
definitivamente un archivo que no puede poner en la Papelera de reciclaje (en una memoria USB o una unidad de red, o que es más grande de lo que la Papelera de reciclaje puede
contener); aGoldenStorage no decide eso.

- **Basura:** cachés y restos que los programas reconstruyen por sí mismos, cada uno con su tamaño: archivos temporales (solo los que no se han tocado en un día), descargas de Windows Update, Optimización de entrega, volcados de memoria y informes de errores, el volcado completo de memoria, la caché de miniaturas, cachés de shaders gráficos (NVIDIA, AMD, Intel, DirectX), cachés de Brave, Chrome y Edge, cachés de Firefox y Vivaldi, cachés de Discord, Slack y Teams, cachés de VS Code, cachés de descargas de desarrolladores (npm, pip, Yarn), restos de descargas y cachés de shaders de Steam, cachés web de Steam y el Lanzador de Epic Games, restos del instalador de controladores NVIDIA, registros antiguos de configuración de Windows (Linux: la caché de miniaturas, ~/.cache, la caché de npm, restos y cachés de shaders de Steam). Marcar un lugar
  abre la lista de cada archivo que contiene, todos sin marcar: marca los que quieres eliminar (**Marcar todos** y una caja de búsqueda ayudan).
  Los archivos temporales de Windows, las descargas de Windows Update, Optimización de entrega, el volcado completo de memoria, los restos del instalador de controladores NVIDIA y los registros antiguos de configuración de Windows necesitan
  derechos de administrador (ver arriba); sin ellos, se enumeran pero no se pueden limpiar. La Papelera de reciclaje / Papelera en sí no está en la lista:
  vacíala desde Windows o tu gestor de archivos.
- **Restos:** carpetas que quedan atrás de cosas que ya no están instaladas: carpetas de juegos de Steam, cachés de shaders, datos de Proton (¡puede que haya partidas guardadas dentro!), descargas incompletas y elementos de Workshop de juegos que ya no existen; en Windows, carpetas en
  AppData, ProgramData y Program Files que no coinciden con ningún programa instalado o entrada del menú Inicio (las carpetas modificadas en los últimos 30 días se dejan fuera a menos que actives esa opción). **Mira dentro** antes de eliminar una: no hay nada marcado por ti.
  En Windows, encontrar programas instalados lee la lista de desinstalación en el registro (`reg query`, de solo lectura).
- **Grande y antiguo:** los archivos grandes del último escaneo, por tamaño y por tiempo transcurrido desde la última modificación, además de instaladores antiguos,
  imágenes de disco y archivos en Descargas. Nada marcado.
- **Duplicados:** archivos con exactamente el mismo contenido (mismo tamaño, luego los mismos primeros 64 KB, luego todo el archivo),
  en una carpeta que elijas. Solo se comparan los archivos de 1 MB o más (la pantalla lo indica; **Configuración → Duplicados**
  lo cambia, hasta 100 KB). **Mantener el más reciente** o **Mantener el más antiguo** marca todos menos uno de cada uno cuando lo presionas; nunca te permite eliminar todas las copias. Los enlaces duros (un archivo bajo más de un nombre) no se cuentan como copias: cada archivo
  se enumera una vez, y uno que tiene otros nombres indica que eliminarlo no libera nada.
  **Reemplazar con enlaces duros** (Windows y Linux, junto a **Eliminar los seleccionados**) hace que cada copia marcada sea otro nombre
  de la copia conservada en su grupo: un archivo en el disco bajo todos los nombres, cada nombre en su lugar. Pregunta primero y
  advierte: **solo para archivos que se leen y nunca se modifican** (instaladores, imágenes, vídeos, música, archivos): una modificación
  realizada a través de un nombre se muestra en todos los nombres, y un programa que guarda escribiendo un archivo nuevo los divide en copias
  nuevamente; no para documentos que editas, partidas guardadas, configuraciones o bases de datos. Cada uno se vuelve a comprobar primero (sigue siendo un archivo plano,
  byte a byte el mismo); los datos de la copia marcada se reemplazan (no se mueven a la Papelera de reciclaje / Papelera) y toma las fechas de la
  copia conservada. Solo en la misma unidad que la copia conservada, y en unidades que puedan (NTFS, unidades Linux).
  **✦ Recomendar enlaces duros** marca las copias que son buenas para esto y escribe por qué en cada grupo. Recomendado: grupos
  donde cada copia es un archivo que solo se lee (vídeos, imágenes, música, archivos, instaladores, imágenes de disco, PDFs y
  libros electrónicos) y en la misma unidad. Dejado solo, con la razón mostrada: cualquier cosa en una carpeta de Windows o de programa, datos del juego
  y del programa (una actualización puede cambiarlo en su lugar, lo que cambiaría todas las copias), copias en diferentes unidades y
  cualquier cosa que pueda ser editada. Mantiene la copia que ya tiene más nombres, luego la más antigua. Solo marca:
  nada se reemplaza hasta que presionas **Reemplazar con enlaces duros** y dices que sí.
- **Ocultar** (Restos, Grande y antiguo, Duplicados): **Ocultar** en una fila lo excluye de las listas a partir de ahora, y **Ocultar
  todo: Seguro / Generalmente seguro / Con cuidado / No a menos que sepas** excluye todos los archivos con esa etiqueta (presiona de nuevo para
  mostrarlos). **Ocultos (n)** enumera lo que ocultaste uno por uno, con una búsqueda, **Mostrar de nuevo** y **Mostrar todo de nuevo**. Nada
  está oculto hasta que lo hagas, y ocultar no cambia nada en el disco.

No está en aGoldenStorage: limpieza del registro, eliminación de aplicaciones preinstaladas, puntos de restauración del sistema, Windows.old, el archivo de paginación y el archivo de hibernación. No los toca en absoluto.

## Split

Corta un archivo grande, o una carpeta entera, en partes que pueden caber en varias unidades, y las vuelve a unir más tarde.
La pestaña guía paso a paso: **qué dividir**, **tamaño de las partes**, **dónde guardar las partes**, y luego divide. Nada se envía a ningún sitio.

- **Tamaño de las partes**: 4 GB (ligeramente por debajo de lo que puede contener una memoria USB o tarjeta de memoria FAT32), 25 GB, **Llenar cada unidad** (una parte tan grande como lo permita el espacio libre de cada unidad marcada), un número de partes iguales, o tu propio tamaño (desde 1 MB).
- **Dónde van las partes**: marca unidades, o añade carpetas. **Por espacio libre** llena la primera y continúa con la siguiente, **Uniformemente** se turnan, **Manualmente** te permite escribir cuántas partes recibe cada una. Una barra amarilla en cada unidad muestra el espacio que ocuparán las partes; siempre se deja libre 64 MB. Nada está marcado por ti.
- **Qué se escribe**: en cada unidad, una carpeta `<name>.agsplit` con las partes de esa unidad (`<name>.001`, `<name>.002`…) y un pequeño `agsplit.json` que describe todo el conjunto: su nombre, tamaño y suma de comprobación SHA-256, y el nombre de archivo, tamaño y suma de comprobación SHA-256 de cada parte. Solo nombres: no hay carpeta, unidad ni nombre de usuario en él, por lo que las partes se pueden dar a otra persona tal cual. Las partes son rebanadas simples: puestas de extremo a extremo en orden, el archivo vuelve a ser el mismo, por lo que se pueden unir sin esta aplicación (`copy /b` en Windows, `cat` en Linux). Una carpeta se corta como una secuencia `.tar` estándar (nunca se escribe en el disco); los enlaces dentro de ella se omiten.
- **Tus archivos divididos**: la aplicación recuerda dónde escribió las partes y las busca por sí sola; **Buscar en todas las unidades de nuevo** también busca en cada unidad (carpetas llamadas `….agsplit`, hasta dos carpetas de profundidad). Una unidad que no está conectada aparece como partes faltantes, con dónde se vio cada una por última vez en este ordenador. Caja de búsqueda; ✕ la oculta de la lista (nada se elimina).
- **Unir**: cada parte se lee y se compara con su suma de comprobación primero; una parte faltante o dañada se nombra, con su posición, antes de que se escriba algo. El resultado se compara con la suma de comprobación del original y nunca se sobrescribe algo que ya está ahí. **Comprobar las partes** realiza la lectura sin unir. **Unir…** toma cualquier parte o `agsplit.json` que le indiques.
- **Opciones** (todas desactivadas hasta que las actives; también en Configuración → Dividir): **Leer las partes de nuevo después de escribirlas**, **Mover el original a la Papelera al finalizar** (Linux: la Papelera; solo después de que se haya leído y comprobado cada parte, de lo contrario el original nunca se toca), **Abrir la carpeta de las partes al finalizar**.
- Detener una división elimina las partes escritas hasta el momento. **Eliminar las partes…** pregunta primero.
- Aún no está implementado: una contraseña, reducir el tamaño primero, una parte de reparación y mover partes entre unidades desde la aplicación.

## Qué funciona solo como administrador

Todo funciona sin derechos de administrador. Como administrador (cierra aGoldenStorage, haz clic derecho sobre él y elige **Ejecutar como administrador**, o el interruptor **Ejecutar como administrador** de [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) en su tarjeta), aGoldenStorage también puede:

- **Lectura rápida de unidades** (Configuración → Lectura de las unidades → Rápida): se lee directamente la tabla de archivos de toda una unidad NTFS (toda una unidad en segundos).
- **Limpiar** los archivos temporales de Windows, las descargas de Windows Update, la caché de Optimización de entrega, el volcado de memoria completo (`MEMORY.DMP`), los restos del instalador de controladores NVIDIA y los registros de configuración antiguos de Windows.
- **Leer las carpetas que solo los administradores pueden abrir**, para que Space también las cuente.

## Configuración

Cada interruptor comienza activado: Space también incluye la lista de búsqueda en los análisis, Mantener las listas de búsqueda actualizadas, Eliminar definitivamente, mostrar los restos utilizados en los últimos 30 días, Minimizar y Cerrar a la bandeja del sistema, Iniciar con Windows (Linux: Iniciar cuando inicie sesión), Preguntar antes de salir, Buscar actualizaciones cuando se abra la aplicación e Instalar inmediatamente cuando presione Buscar actualizaciones. El tema sigue la configuración de luz u oscuridad de tu sistema hasta que elijas uno. **Lectura de las unidades** es **Normal** (Rápida solo funciona como administrador). **Configuración → Claude** está vacío: sin clave, sin Preguntar a Claude, nada se envía.

Configuración → **Carpeta de esta aplicación** muestra dónde está la aplicación, con **Abrir**.

## Donde guarda las cosas

- **Windows:** todo lo que la app guarda está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (su configuración, escaneos guardados, listas de búsqueda de Find, tu clave API de Claude si añades una), `Files` (archivos que eliges guardar, a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (verificada con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenStorage`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo).
- **Las claves (tu clave API de Claude) se guardan encriptadas:** en Windows con la propia protección de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin anillo de claves: solo mientras la app se ejecuta, por lo que tendrás que volver a introducirla la próxima vez).
  Una clave de una versión anterior que se guardaba en texto plano se encripta la primera vez que se lee.
- **La IA permanece oculta hasta que la quieras.** Configuración → **Mostrar funciones de IA** comienza desactivada: hasta que la actives, nada relacionado con la IA aparece en ninguna parte de la app, cada configuración de IA está desactivada y nada se envía nunca a una IA.
- **Descarga:** `aGoldenStorage.exe` (Windows) o `aGoldenStorage.AppImage` (Linux, permite su ejecución con `chmod +x`) desde
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), o instálala desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nada que instalar.

## Lo que escribe en este ordenador

Mientras la app se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Cerrar forzadamente** (la copia abierta se cierra entonces de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (aparece en primer plano). La app borra la nota y no lee nada de ella; también borra uno sobrante al iniciarse. Nada se envía en línea.

- Sus ajustes (con la lista de archivos y carpetas que elegiste ocultar en Limpiar: sus rutas completas, guardadas solo aquí y enviadas a ninguna parte, ni siquiera con **Preguntar a Claude**), escaneos guardados, listas de búsqueda de Buscar (`find\`) y tu clave API de Claude si añades una (cifrada), en su carpeta `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Los archivos que elijas guardar se guardan en
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) a menos que elijas otra carpeta.
- **Tus archivos, solo cuando lo pides:** limpieza (Papelera de reciclaje por defecto) y **Reemplazar con enlaces duros** (los datos de las copias marcadas se reemplazan).
- **Dividir, solo cuando lo pides:** las partes y su `agsplit.json`, en una carpeta `<name>.agsplit` en cada unidad o carpeta que hayas marcado; el archivo unido, donde elijas. Lo que la app recuerda de ellos está en su carpeta `Settings`, en este ordenador únicamente y enviado a ninguna parte (`split.json`): las carpetas donde se escribieron o encontraron las partes, las carpetas que añadiste a la lista, los archivos divididos que ocultaste y la carpeta donde se vio por última vez cada parte (para que una parte en una unidad que no está conectada pueda nombrarse con su lugar). **Eliminar las partes…** también elimina las notas de ese conjunto.
- Iniciar con Windows (solo si lo activas): una entrada en la lista de "ejecutar al iniciar sesión" de tu cuenta de Windows.

## A qué se conecta

- **GitHub**, solo cuando pulses **Buscar actualizaciones** (o actives la comprobación automática): `github.com`, donde apunta la dirección de la "última versión" de esta página (la versión más reciente) y, cuando eliges actualizar, el enlace de descarga directa del archivo. GitHub no cuenta ninguna de las dos dentro de su límite horario.
- **Anthropic** (`api.anthropic.com`), solo si has añadido tu propia clave API de Claude y pulsas **Preguntar a Claude**, luego **Enviar a Claude**: el texto que se muestra en la ventana emergente, con tu clave. Nada más, y nunca por sí solo.
- Un enlace de origen debajo de la respuesta de Claude se abre en tu navegador solo cuando haces clic en él.
- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada por defecto) añade una barra que recorre todas ellas. Ambos son enlaces directos: no se carga ni se envía nada hasta que hagas clic en uno.

## Programas que inicia

No script, y Windows PowerShell solo para **Forzar el cierre** después de tu **Sí** (ver Ventanas emergentes y ventanas de comando). En Windows: `agsread.exe` para cada escaneo (el lector propio de la app, copiado de la app a `C:\Users\<you>\aGolden\aGoldenStorage\bin` y verificado contra su SHA-256 antes de cada inicio, construido a partir de
`desktop/helper/AgsRead.cs` con el compilador C# que viene con Windows: solo lee el tamaño de los archivos, sin ventana;
con **Rápido** y privilegios de administrador, abre la unidad en modo de solo lectura para leer su tabla de archivos) y cuando la pestaña Dividir enumera las unidades (`agsread.exe drives`: letra, nombre, tamaño, espacio libre y sistema de archivos de cada unidad; no se abre nada en las unidades), `net.exe session` una vez (¿se está ejecutando la app como administrador?), `reg.exe query`
(solo lectura, para Restos), ambos sin ventana y, solo cuando elijas actualizar, una ventana de comando visible
("Actualizando aGoldenStorage", anunciado primero por una ventana emergente dentro de la app) que espera a que la app se cierre, coloca el nuevo .exe en lugar del antiguo y lo inicia. En Linux: `df` (las unidades) y `flatpak list` (para Restos).

## Removing it

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran tus escaneos guardados, las listas de búsqueda de Find y su configuración, junto con tu clave API de Claude. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Pulsa un botón 3 veces, luego la app
te pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los archivos que guardaste permanecen**, a menos que marques **También eliminar mis archivos guardados (N archivos, X MB)** (desmarcada por defecto). Una carpeta que
  elegiste tú siempre permanece. La carpeta de la app solo se elimina si no queda nada en ella.

**Manualmente:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenStorage.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenStorage`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Iniciar con Windows*, desactívala primero.

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenStorage.AppImage`, luego `~/aGolden/aGoldenStorage`. Si activaste *Iniciar al iniciar sesión*,
desactívala primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu llavero del sistema permanece allí hasta que la elimines
con la app de llavero de tu escritorio.

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo se muestra en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Comprobar actualizaciones**: el símbolo del sistema propio de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra a sí mismo), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Cerrar forzadamente** (ofrecido al abrir una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana emergente lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir de…?** (mostrada cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración la vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **The code:** todo el código que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Built by GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Signed attestations:** GitHub firma un registro de qué build creó cada archivo. Con el [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.

## Compílalo tú mismo

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Qué ha cambiado

Ver [CHANGELOG.md](CHANGELOG.md).

## Licencia

MIT, ver [LICENSE](LICENSE). Un proyecto personal, proporcionado tal cual, sin garantía.
