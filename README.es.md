<!-- source-sha256: 71e22a0f5650334f99efc9d7a32890c92309572da4ddb90dad40e0cedb1a1081 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

Qué ocupa espacio en tus unidades, cómo limpiarlo y cómo dividir un archivo grande en varias unidades. Para Windows y Linux. Todo permanece en tu computadora: nada
se envía a ningún lugar.

> [!WARNING]
> **Usado de la manera incorrecta, esto puede eliminar archivos que necesitas o romper un programa.** La limpieza envía los archivos a la Papelera de reciclaje (Linux: la Papelera) de forma predeterminada, pero **Eliminar definitivamente** y **Reemplazar con enlaces duros** la omiten, Windows elimina definitivamente lo que la Papelera de reciclaje no puede aceptar (archivos en una memoria USB o una unidad de red, o demasiado grandes para ella), y como administrador puede limpiar las propias carpetas de Windows. aGoldenStorage nunca marca nada por ti. Lee qué es cada elemento y qué tan seguro es eliminarlo antes de limpiar, desmarca cualquier cosa de la que no estés seguro y mantén una copia de seguridad de los archivos que no puedes perder.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto English fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en English o leerse un poco rígidas. Se aceptan correcciones (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, y en inglés en caso contrario. **Configuración → Idioma** lo cambia en cualquier momento: un menú que puedes plegar, con un cuadro de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia app (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Limpieza → Grande y antiguo (una carpeta inventada, nada marcado)"></a><br><b>Limpieza → Grande y antiguo (una carpeta inventada, nada marcado)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Configuración (todo desactivado)"></a><br><b>Configuración (todo desactivado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Espacio (Detallado, una carpeta ficticia)"></a><br><b>Espacio (Detallado, una carpeta ficticia)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Dividir → qué dividir (aún no se ha seleccionado nada)"></a><br><b>Dividir → qué dividir (aún no se ha seleccionado nada)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código, tomadas en un modo de vista previa. Las rutas y archivos mostrados son ficticios (`C:\Users\You\…`).</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), una breve **Configuración inicial** recorre cada ajuste, una pantalla a la vez. Nada cambia a menos que lo cambies; **Omitir la configuración inicial** deja todo como está, y Configuración → Configuración inicial → **Volver a ejecutar la configuración inicial** la muestra de nuevo. **Preguntar antes de salir** (Configuración, desactivado) hace que la X y Salir pregunten primero.

## Espacio

Elige una unidad (o **Analizar una carpeta…**, o **Analizar todas las unidades**) y pulsa **Analizar**. En una ventana ancha, la pantalla tiene tres partes: a la izquierda, las unidades como tarjetas con una barra (un clic muestra su análisis guardado, o lo analiza), la unidad de un vistazo, sus carpetas más grandes y los análisis guardados; en el centro, una fila de herramientas sobre el árbol de carpetas; a la derecha, el mapa, con los archivos más grandes y los tipos de archivos debajo. **Ocultar mapa** pliega el mapa en una franja con **Mostrar mapa**, y los archivos más grandes y los tipos de archivos pueden ocultarse por separado (los botones **Mostrar** en la línea inferior, y Configuración → Vista de espacio). Dos vistas (el conmutador **Básico / Detallado**, también en Configuración):

- **Básico:** un mapa de la carpeta en la que te encuentras (cada caja tan grande como el espacio que ocupa) y una lista de su contenido, del más grande al más pequeño. La ruta de la carpeta sobre el mapa es una fila de botones (la carpeta actual en dorado): cada uno sube un nivel.
- **Detallado** (diseñado como WizTree): un árbol de carpetas con % del padre, tamaño, tamaño asignado, elementos, archivos, carpetas y
  último cambio; una vista de archivos de los 20.000 archivos más grandes (con una caja de filtro); cada extensión con su proporción; y el mapa
  de todo, con los archivos coloreados por extensión. Clic derecho en cualquier elemento: Abrir, Mostrar en la carpeta, Copiar ruta, Analizar solo esta
  carpeta, Quitar….
- **Cada unidad y carpeta que analizas se conserva** (su último análisis, comprimido, en la propia carpeta de configuración de aGoldenStorage en
  este equipo), por lo que se muestra de nuevo sin necesidad de analizar: **Analizado:** en la parte superior los lista, un clic muestra uno. Solo se
  olvidan en Configuración → **Análisis guardados** (nada en la página Espacio elimina uno): **Olvidar** junto a uno (púlsalo
  dos veces), o **Olvidarlas** para todos. **Estos análisis guardados contienen las rutas completas y los nombres de
  tus archivos y carpetas. Nunca salen de este equipo** y nada más los lee.
- Windows: las unidades se listan por letra (C:, D:…) sin sus nombres. Algunas carpetas que pertenecen al propio Windows se
  excluyen del análisis de una unidad (Papelera de reciclaje, System Volume Information, restos de actualizaciones); las carpetas que no puede leer se cuentan
  al final. Para leerlas también, cierra aGoldenStorage, haz clic derecho sobre él y elige **Ejecutar como administrador** (Windows lo pide
  primero). La aplicación nunca solicita permisos de administrador por sí misma.
- **Espacio en el disco:** Asignado y **Diferencia** muestran el espacio real que ocupa cada archivo en el disco: los archivos comprimidos (mostrados en
  azul) ocupan menos que su tamaño, los archivos dispersos solo sus partes rellenas, los archivos más pequeños ninguno (se guardan dentro
  de la tabla de archivos de la unidad) y todos los demás archivos el resto de su último clúster. Después de un análisis, la línea inferior indica qué
  ahorra la compresión y cuánto se ocupa más allá de los tamaños de los archivos. En Windows esto proviene del propio lector de la aplicación
  (`agsread.exe`, ver **Programas que inicia**). **Configuración → Leyendo las unidades:** **Normal** (cualquier usuario, el predeterminado)
  o **Rápido** (lee directamente la tabla de archivos de toda una unidad NTFS, como WizTree; solo cuando la aplicación se ejecuta como administrador,
  de lo contrario de la forma normal).
- **Tamaños** se redondean hacia abajo de la forma en que las Propiedades de Windows los muestran (352.878 bytes: 344 KB); pasa el cursor sobre uno para ver sus bytes exactos. **Columnas:** arrastra el borde derecho de un título de columna para hacerla más ancha o más estrecha (se conserva en este equipo; doble clic
  en el borde para el ancho habitual); las columnas anchas se desplazan horizontalmente con sus títulos.

## Buscar

- **Todos los nombres de archivos y carpetas en las unidades que elijas,** se buscan mientras escribes (como Everything). Pulsa **Make the list** para una unidad: la app lee sus nombres una vez (o un análisis de Espacio lo hace, si activas *Los análisis de espacio también crean la lista de búsqueda*, desactivado). Las listas se mantienen comprimidas en la propia carpeta de configuración de la app; **Keep the search lists up to date** (desactivado) las regenera por sí solo. **Estas listas contienen las rutas completas y los nombres de tus archivos:** nunca salen de este equipo. **Reset the app** (Zona de peligro) las elimina junto con su carpeta de configuración.
- **Buscar palabras:** palabras exactas, `-word` para excluir, `a|b`, `*` y `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` y más. Filtros por tipo y columnas ordenables.
- **Teclas:** Ctrl+F salta al cuadro; Enter abre el archivo, Ctrl+Enter lo muestra en su carpeta, Ctrl+C copia su ruta.
- **Mientras se crea una lista,** una línea muestra la unidad, cuántos nombres hasta ahora, el tiempo y **Detener**; luego indica cómo fue (completado, detenido o por qué falló). ✕ lo oculta.

## Limpieza

**Qué tan seguro es cada elemento:** cada lugar de basura y cada archivo en Grande y antiguo y Duplicados muestra una de cuatro palabras, las mismas en todas partes: **Seguro**, **Normalmente seguro**, **Con cuidado** o **No a menos que sepas**, y una línea **Después:** (lo que sucede después de eliminarlo). Los lugares de basura se etiquetan según lo que son; los archivos según su tipo y ubicación (un instalador en Descargas es *Normalmente seguro*; las imágenes, videos, documentos, archivos comprimidos e imágenes de disco son *Con cuidado*; los archivos de programa, los datos de un juego, los archivos `.dll` / `.sys` y cualquier cosa en Windows, Program Files o ProgramData es *No a menos que sepas*). Estas etiquetas están integradas: funcionan sin conexión y nunca marcan o desmarcan nada.

**✨ Preguntar a la IA (opcional, la IA comienza en Off):** solo cuando eliges una IA en **Configuración → AI/Internet → Who answers ✨** (**Claude** con tu propia clave, **OpenRouter** con tu propia clave, **Other service**: una dirección y clave compatibles con OpenAI que tú escribes, o **On this PC (Ollama)**, donde nada sale de tu computadora), aparece un botón **✨ Ask AI** en cada elemento. Al presionarlo, primero se muestra una ventana emergente con **exactamente** lo que se enviará y a qué IA, y nada se envía hasta que tú digas que sí. Lo que se envía: el tipo de elemento, su tamaño y número de archivos, y una carpeta reducida (tu carpeta de usuario se convierte en `%USERPROFILE%` o `~`; solo se conservan los nombres de carpetas bien conocidos, todo lo demás se convierte en `…`). Tu nombre de usuario, los nombres de tus propias carpetas y los nombres de archivo nunca se envían. La IA responde qué es (Claude también puede buscar en la web, hasta 3 búsquedas), qué programa lo crea, qué tan seguro es, qué sucede después y qué hacer primero, con las páginas que utilizó como enlaces que se abren en tu navegador. La respuesta es solo un consejo: nada se marca ni se elimina por ella. Con Claude, OpenRouter u otro servicio de pago, cada respuesta (y cada búsqueda web) cuesta un poco en tu propia cuenta allí; On this PC (Ollama) no cuesta nada.

**Ten cuidado aquí.** Cada tipo tiene su propio riesgo, por ejemplo:
- **Basura:** los programas reconstruyen estos elementos por sí mismos, pero el primer inicio después de una limpieza puede ser más lento (cachés, cachés de shaders), y algunos programas pueden necesitar volver a cargar cosas. Vaciar la caché de un navegador normalmente mantiene tu sesión iniciada (las cookies no se eliminan); vaciar la caché de una aplicación de chat (Discord, Slack, Teams) hace que vuelva a descargar imágenes y archivos a medida que haces scroll (ciérrala primero).
- **Restos:** una carpeta puede parecer sin uso y aun así pertenecer a algo: un programa portable, las guardadas de un juego, un programa instalado sin una entrada de desinstalación. Usa **Look inside** primero.
- **Grande y antiguo:** un archivo antiguo aún puede ser uno que necesites (una imagen de disco, un instalador que no puedes volver a descargar, un video que nunca respaldaste).
- **Duplicados:** un programa puede necesitar su propia copia de un archivo en su propia carpeta. Elimina duplicados entre tus propios archivos (imágenes, videos, descargas), no dentro de carpetas de programas o juegos.
- **Reemplazar con enlaces duros:** los datos propios de las copas marcadas se reemplazan, no se envían a la Papelera de reciclaje. Un programa que más tarde cambie un nombre cambia todos los nombres. Solo para archivos que nunca cambian.
- **Eliminar definitivamente** (desactivado) omite la Papelera de reciclaje: nada puede recuperarse después de eso.

**Nada se elimina sin su lista de archivos, y nada en una lista se marca hasta que lo marques tú.** Los archivos eliminados van
a la Papelera de reciclaje (Linux: la Papelera), a menos que actives **Configuración → Eliminar definitivamente** (desactivado). Windows mismo elimina
definitivamente un archivo que no puede poner en la Papelera de reciclaje (en un stick USB o en una unidad de red, o más grande de lo que la Papelera de reciclaje puede
contener); aGoldenStorage no decide eso.

- **Basura:** cachés y restos que los programas reconstruyen por sí mismos, cada uno con su tamaño: archivos temporales (solo los que no se han tocado en un día), descargas de Windows Update, Optimización de entrega, volcados de errores y informes de error, el volcado completo de memoria, la caché de miniaturas, las cachés de shaders de gráficos (NVIDIA, AMD, Intel, DirectX), las cachés de Brave, Chrome y Edge, las cachés de Firefox y Vivaldi, las cachés de Discord, Slack y Teams, las cachés de VS Code, las cachés de descargas de desarrolladores (npm, pip, Yarn), los restos de descargas y las cachés de shaders de Steam, las cachés web de Steam y del Epic Games Launcher, los restos del instalador de controladores de NVIDIA, los antiguos registros de configuración de Windows (Linux: la caché de miniaturas, ~/.cache, la caché de npm, los restos y las cachés de shaders de Steam). Marcar un lugar
  abre la lista de cada archivo que contiene, todos sin marcar: marca los que quieras eliminar (**Marcar todo** y una caja de búsqueda ayudan).
  Los archivos temporales de Windows, las descargas de Windows Update, la Optimización de entrega, el volcado completo de memoria, los restos del instalador de controladores de NVIDIA y los antiguos registros de configuración de Windows requieren derechos de administrador
  (ver arriba); sin ellos, se listan pero no se pueden limpiar. La Papelera de reciclaje / Basura en sí misma no está en la lista:
  vacíala desde Windows o tu gestor de archivos.
- **Restos:** carpetas dejadas atrás por cosas que ya no están instaladas: carpetas de juegos de Steam, cachés de shaders, datos de Proton
  (¡los guardados pueden estar dentro!), descargas incompletas y elementos de la Workshop de juegos que ya no existen; en Windows, carpetas en
  AppData, ProgramData y Program Files que no coinciden con ningún programa instalado, aplicación de Microsoft Store o entrada del menú Inicio. Una
  carpeta usada en los últimos 30 días se omite a menos que lo actives: se examinan tanto su propia fecha como el archivo más nuevo hasta tres
  niveles dentro de ella, porque una carpeta de datos puede parecer tener años mientras sus archivos cambian cada día (lo
  mismo ocurre con una carpeta de juego de Steam de la que Steam no tiene registro). Nunca se listan: una carpeta con archivos recientes dentro, la carpeta de una aplicación de Microsoft Store,
  una carpeta de juego en uso, una carpeta desde la que se ejecuta un programa o servicio en ejecución, y las bibliotecas de juegos de Epic, GOG, Ubisoft, EA y Xbox.
  La búsqueda se ejecuta en segundo plano mostrando su progreso (la ventana sigue siendo utilizable) y **Detener** la finaliza. **Mirar dentro** antes de eliminar una: nada se marca por ti.
  En Windows, encontrar programas instalados lee la lista de desinstalación y la lista de aplicaciones de la Tienda en el registro (`reg query`, solo lectura).
- **Grande y antiguo:** los archivos grandes del último escaneo, por tamaño y por cuánto tiempo ha pasado desde que cambiaron, más instaladores antiguos,
  imágenes de disco y archivos en Descargas. Nada marcado.
- **Duplicados:** archivos con exactamente el mismo contenido (mismo tamaño, luego los mismos primeros 64 KB, luego el mismo archivo completo),
  en una carpeta que elijas. Solo se comparan archivos de 1 MB o más (la pantalla lo indica; **Configuración → Duplicados**
  lo cambia, hasta 100 KB). **Mantener el más nuevo** o **Mantener el más antiguo** marca todos menos uno de cada grupo al presionarlo; nunca
  permite eliminar todas las copias. Los enlaces duros (un archivo bajo más de un nombre) no se cuentan como copias: cada archivo
  se lista una vez, y uno que tiene otros nombres indica que eliminarlo no libera nada.
  **Reemplazar con enlaces duros** (Windows y Linux, junto a **Eliminar los seleccionados**) hace que cada copia marcada sea otro nombre
  de la copia mantenida en su grupo: un archivo en el disco bajo cada nombre, cada nombre en su lugar. Pregunta primero y
  advierte: **solo para archivos que se leen y nunca cambian** (instaladores, imágenes, videos, música, archivos): un cambio
  hecho a través de un nombre se muestra bajo cada nombre, y un programa que guarda escribiendo un archivo nuevo los divide en copias
  de nuevo; no para documentos que editas, guardados de juegos, configuraciones o bases de datos. Cada uno se vuelve a verificar primero (sigue siendo un archivo plano,
  byte a byte igual); los datos propios de la copia marcada se reemplazan (no se mueven a la Papelera de reciclaje / Basura) y toma
  las fechas de la copia mantenida. Solo en la misma unidad que la copia mantenida, y en unidades que lo permitan (NTFS, unidades de Linux).
  **✦ Recomendar enlaces duros** marca las copias que son adecuadas para esto y escribe por qué en cada grupo. Recomendados: grupos
  donde cada copia es un archivo que solo se lee (videos, imágenes, música, archivos, instaladores, imágenes de disco, PDFs y
  libros electrónicos, fuentes) y en la misma unidad. Dejados solos, con la razón mostrada: cualquier cosa en una carpeta de Windows o de programa, datos de juego
  y de programa (una actualización puede cambiarlo en el lugar, lo que cambiaría cada copia), copias en unidades diferentes, y
  cualquier cosa que pueda ser editada. Mantiene la copia que ya tiene más nombres, luego la más antigua. Solo marca:
  nada se reemplaza hasta que presiones **Reemplazar con enlaces duros** y digas sí.
- **Ocultar** (Restos, Grande y antiguo, Duplicados): **Ocultar** en una fila la excluye de las listas a partir de ahora, y **Ocultar
  todo: Seguro / Generalmente seguro / Con cuidado / No a menos que sepas** excluye cada archivo con esa etiqueta (presiona de nuevo para
  mostrarlos). **Ocultos (n)** lista lo que ocultaste uno por uno, con una búsqueda, **Mostrar de nuevo** y **Mostrar todo de nuevo**. Nada
  se oculta hasta que lo hagas, y ocultar no cambia nada en el disco.

No está en aGoldenStorage: limpieza del registro, eliminación de aplicaciones preinstaladas, puntos de restauración del sistema, Windows.old, el archivo de paginación
y el archivo de hibernación. No toca ninguno de esos.

## Dividir

Divide un archivo grande, o una carpeta completa, en partes que pueden ubicarse en varios discos, y luego las vuelve a unir.
La pestaña avanza paso a paso: **qué dividir**, **tamaño de la parte**, **dónde van las partes**, y luego divide. Nada se envía a ningún lugar.

- **Tamaño de la parte**: 4 GB (justo por debajo de lo que puede contener una unidad USB o tarjeta de memoria FAT32), 25 GB, **Llenar cada unidad** (una parte tan grande como permita el espacio libre de cada unidad marcada), un número de partes iguales, o tu propio tamaño (desde 1 MB).
- **Dónde van las partes**: marca unidades, o añade carpetas. **Por espacio libre** llena la primera y continúa con la siguiente, **Uniformemente** alterna, **A mano** te deja escribir cuántas partes recibe cada una. Una franja amarilla en la barra de cada unidad muestra el espacio que ocuparán las partes; siempre se deja libre 64 MB. Nada está marcado por defecto.
- **Lo que se escribe**: en cada unidad, una carpeta `<name>.agsplit` con las partes de esa unidad (`<name>.001`, `<name>.002`…) y un pequeño `agsplit.json` que describe el conjunto completo: su nombre, tamaño y suma de verificación SHA-256, y el nombre del archivo, tamaño y suma de verificación SHA-256 de cada parte. Solo nombres: no contiene carpeta, unidad ni nombre de usuario, por lo que las partes pueden entregarse a otra persona tal cual. Las partes son rebanadas simples: colocadas una tras otra en orden son el archivo de nuevo, por lo que pueden unirse sin esta aplicación (`copy /b` en Windows, `cat` en Linux). Una carpeta se corta como un flujo estándar `.tar` (nunca se escribe en el disco); los enlaces dentro de ella se omiten.
- **Tus archivos divididos**: la aplicación recuerda dónde escribió las partes y busca allí por sí misma; **Buscar de nuevo en todas las unidades** también busca en cada unidad (carpetas llamadas `….agsplit`, hasta dos niveles de profundidad). Una unidad que no esté conectada se muestra como partes faltantes, con el lugar donde se vieron por última vez en este equipo. Caja de búsqueda; ✕ oculta una de la lista (no se borra nada).
- **Unir**: cada parte se lee y se compara primero con su suma de verificación; una parte faltante o dañada se nombra, con su lugar, antes de escribir nada. El resultado se compara con la suma de verificación del original, y nunca se sobrescribe algo que ya esté ahí. **Verificar las partes** realiza la lectura sin unir. **Unir…** toma cualquier parte o `agsplit.json` que apuntes.
- **Opciones** (todas desactivadas hasta que las actives; también en Configuración → Dividir): **Vuelve a leer las partes después de escribirlas**, **Mover el original a la Papelera de reciclaje al finalizar** (Linux: la Papelera; solo después de que cada parte fue leída y coincida, de lo contrario el original nunca se toca), **Abrir la carpeta de las partes al finalizar**.
- Detener una división elimina las partes escritas hasta ese momento. **Borrar las partes…** pregunta primero.
- Aún no disponible: una contraseña, hacerlo más pequeño primero, una parte de reparación, y mover partes entre unidades desde la aplicación.

## Qué funciona solo como administrador

Todo funciona sin permisos de administrador. Como administrador (cierra aGoldenStorage, haz clic derecho y elige **Ejecutar como administrador**, o el interruptor **Ejecutar como administrador** de [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) en su tarjeta), aGoldenStorage también puede:

- **Lectura rápida de unidades** (Configuración → Leyendo las unidades → Rápido): la tabla de archivos de toda una unidad NTFS se lee directamente (una unidad completa en segundos).
- **Limpiar** los archivos temporales de Windows, las descargas de Windows Update, la caché de Optimización de entrega, el volcado de memoria completo (`MEMORY.DMP`), los restos del instalador de controladores de NVIDIA y los registros de configuración antiguos de Windows.
- **Leer las carpetas que solo los administradores pueden abrir**, para que Espacio también las cuente.

## Configuración

Todos los interruptores están desactivados por defecto: Los análisis de espacio también crean la lista de búsqueda, Mantener las listas de búsqueda actualizadas, Eliminar definitivamente, mostrar restos usados en los últimos 30 días, Minimizar y Cerrar a la bandeja del sistema, Iniciar con Windows (Linux: Iniciar cuando me conecto), Preguntar antes de salir, Buscar actualizaciones al abrir la app e Instalar de inmediato cuando presiono Buscar actualizaciones. El tema sigue la configuración de claro u oscuro de tu sistema hasta que elijas uno. **Leyendo las unidades** es **Normal** (Rápido solo funciona como administrador). **Configuración → AI/Internet:** **Internet** está desactivado (mientras está desactivado, nada en la app se conecta a internet, excepto las comprobaciones de actualización, que tienen sus propios interruptores) y **Quién responde ✨** comienza en **Desactivado** (no hay ningún botón ✨ en ninguna parte, nada se envía nunca a una IA). **Copia de seguridad** está desactivado. Los registros se conservan solo en este equipo.

- **En una ventana ancha**, cada grupo es una tarjeta, en 2 o 3 columnas, con una búsqueda en la parte superior (también encuentra coincidencias cercanas), y Actualizaciones y la Zona de peligro a lo largo de la parte inferior. **Dónde está la app** muestra el .exe (AppImage) con **Mostrar** y **Mover…** (Iniciar con Windows y los accesos directos lo siguen).
- **Copia de seguridad (opcional, desactivado):** el icono de guardar junto a Configuración. Una copia de la configuración de la app (tus claves solo en una copia bloqueada con una contraseña) se envía a los lugares que elijas: **una carpeta** (las carpetas de OneDrive, Google Drive o Dropbox también funcionan), **una memoria USB** (se copia cuando está conectada) o **WebDAV / Nextcloud** (solo mientras Internet está activado), cada cambio, una vez al día o solo cuando presiones. **Bloquear con una contraseña** cifra la copia (AES-256-GCM, clave derivada de tu contraseña con scrypt); **Comparar** muestra qué cambiaría una copia y **Restaurar** la recupera. Las copias se conservan en `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) y en los lugares que elegiste.
- **Registros:** la app mantiene una lista breve de sus propios errores solo en este equipo (`Settings\logs\errors.txt`, máximo 512 KB, se conserva un archivo anterior; Reiniciar lo vacía). No se envía nada. **Exportar mis registros** guarda una copia con los detalles personales eliminados primero (tu nombre de usuario, el nombre de este equipo, tu carpeta de inicio, direcciones de correo electrónico e internet, claves) y la muestra antes de que la guardes.
- **Iniciar configuración:** un recorrido de pasos por los que puedes saltar, la configuración de cada paso como tarjetas grandes con lo que cambiaste y **Deshacer**, Atrás y Siguiente siempre a la vista.
- **Pantallas táctiles:** desliza a la izquierda o a la derecha para cambiar de pestañas.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una sola carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (sus ajustes, escaneos guardados, listas de búsqueda de Buscar, tus claves de IA si añades alguna, cifradas, y `logs` con sus propios errores), `Files` (archivos que eliges guardar, a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenStorage`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  la carpeta antigua se elimina solo después de que se verifique la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue usándose (nada se mueve por sí solo).
- **Las claves y contraseñas (tus claves de IA, y las contraseñas de WebDAV y Backup) se mantienen cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  almacén de claves del sistema (sin almacén de claves: solo mientras la app está en ejecución, por lo que la vuelves a introducir la próxima vez).
  Una que una versión anterior guardaba en texto plano se cifra la primera vez que se lee.
- **La IA comienza en Off y el Internet comienza apagado.** Hasta que elijas una IA en Configuración → AI/Internet, ningún botón ✨ aparece en ninguna parte de la app y nada se envía nunca a una IA.
- **Descarga:** `aGoldenStorage.exe` (Windows) o `aGoldenStorage.AppImage` (Linux, permítelo ejecutarse con `chmod +x`) de
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), o instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nada que instalar.

## Qué escribe en este equipo

Mientras la aplicación se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o por una segunda copia de esta aplicación cuando eliges su **Force close** (la copia abierta luego se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la aplicación allí mientras ya está abierta (pasa al frente). La aplicación borra la nota y no lee nada de ella; también borra una nota residual al iniciar. Nada se envía a internet.

- Sus ajustes (con la lista de archivos y carpetas que elegiste ocultar en Limpieza: sus rutas completas, guardadas solo aquí y enviadas a ningún lugar, ni siquiera con **Ask AI**), escaneos guardados, listas de búsqueda de Buscar (`find\`), tus claves de IA si agregas alguna (cifradas) y su registro de errores (`logs\`), en su carpeta `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Los archivos que eliges guardar van a
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) a menos que elijas otra carpeta.
- **Tus archivos, solo cuando lo pidas:** limpieza (Papelera de reciclaje por defecto) y **Reemplazar con enlaces duros** (los datos de las copias marcadas son reemplazados).
- **Dividir, solo cuando lo pidas:** las partes y su `agsplit.json`, en una carpeta `<name>.agsplit` en cada unidad o carpeta que marques; el archivo unido, donde elijas. Lo que la aplicación recuerda sobre ellos está en su carpeta `Settings`, solo en este equipo y enviado a ningún lugar (`split.json`): las carpetas donde se escribieron o encontraron las partes, las carpetas que agregaste a la lista, los archivos divididos que ocultaste y la carpeta donde se vio por última vez cada parte (para que una parte en una unidad que no está conectada pueda nombrarse con su lugar). **Borrar las partes…** elimina también las notas de ese conjunto.
- Iniciar con Windows (solo si lo activas): una entrada en la lista "ejecutar al iniciar sesión" de tu cuenta de Windows.

## A qué se conecta

- **GitHub**, solo cuando presionas **Check for updates** (o activas la comprobación automática): `github.com`, donde apunta la dirección de la "última versión" de esta página (la versión más reciente) y, cuando eliges actualizar, el enlace de descarga directa del archivo.
  GitHub no cuenta ninguna de las dos contra su límite horario.
- **La IA que elijas** (Configuración → AI/Internet, empieza en Off), solo cuando presionas **✨ Ask AI** y dices sí a la ventana emergente: el texto mostrado en ella, con tu clave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Other service:** la dirección que escribiste; **On this PC (Ollama):** `127.0.0.1:11434`, que nunca sale de tu ordenador. Nada más, y nunca por sí solo.
- Un enlace de fuente bajo la respuesta se abre en tu navegador solo cuando haces clic en él.
- **WebDAV / Nextcloud**, solo si activaste la copia de seguridad con un lugar WebDAV y hay Internet: la copia de seguridad, a la dirección que escribiste.
- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (desactivado al principio) añade una barra que recorre todas. Ambas son
  enlaces simples: no se carga ni se envía nada hasta que hagas clic en uno.

## Programas que inicia

Sin script, y Windows PowerShell solo para **Forzar cierre** después de tu **Sí** (ver Ventanas emergentes y ventanas de comandos). En Windows: `agsread.exe` para cada escaneo (el lector propio de la app, copiado de la app a `C:\Users\<you>\aGolden\aGoldenStorage\bin` y verificado contra su SHA-256 antes de cada inicio, compilado desde
`desktop/helper/AgsRead.cs` con el compilador de C# que viene con Windows: solo lee los tamaños de los archivos, sin una ventana;
con **Rápido** y derechos de administrador abre la unidad en solo lectura para leer su tabla de archivos) y cuando la pestaña Dividir lista las unidades (`agsread.exe drives`: la letra, el nombre, el tamaño, el espacio libre y el sistema de archivos de cada unidad; no se abre nada en las unidades), `net.exe session` una vez (¿la app se ejecuta como administrador?), `reg.exe query`
(en solo lectura, para Restos), ambos sin una ventana, y, solo cuando eliges actualizar, una ventana de comandos visible
("Actualizando aGoldenStorage", anunciada primero por una ventana emergente dentro de la app) que espera a que la app se cierre, coloca el nuevo .exe en lugar del antiguo y lo inicia. En Linux: `df` (las unidades) y `flatpak list` (para Restos).

## Eliminando

> ⚠️ **Reset the app** y **Uninstall** no se pueden deshacer: eliminan tus escaneos guardados, las listas de búsqueda de Find y su Configuración, junto con tus claves de IA y su registro de errores. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo, y también lo hacen las copias de Backup (`Backups`, y los lugares que elegiste): elimínalas tú mismo si quieres que desaparezcan.

**Desde la app:** Configuración → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, y luego la app
pregunta una vez más y muestra exactamente qué se va y qué permanece; no sucede nada a menos que digas Sí.

- **Reset the app** vacía su carpeta `Settings` y la abre de nuevo.
- **Uninstall** elimina su `Settings` y `bin`, sus accesos directos y el inicio con Windows (Linux: al iniciar sesión), y luego te dice
  dónde está el .exe (se elimina también solo cuando está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los archivos que guardaste permanecen**, a menos que marques **Also delete my saved files (N files, X MB)** (desmarcado al principio). Una carpeta que
  elegiste tú mismo siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.

**A mano:**

**Windows:** Ciérrala (también desde la bandeja) y elimina `aGoldenStorage.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenStorage`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Start with Windows*, desactívalo primero.

**Linux:** Ciérrala (también desde la bandeja) y elimina `aGoldenStorage.AppImage`, luego `~/aGolden/aGoldenStorage`. Si activaste *Start when I sign in*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu keyring del sistema permanece allí hasta que la elimines
con la app de keyring de tu escritorio.

## Ventanas emergentes y de comandos

Cada pregunta y mensaje es un pop-up propio de la app, con su propio aspecto. Una ventana de comandos solo aparece en dos casos, y un pop-up dentro de la app lo indica primero, explicando qué hace: mientras se instala una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar de inmediato al pulsar Buscar actualizaciones**: el propio símbolo del sistema de Windows espera a que la app se cierre, coloca la nueva versión en lugar del antiguo .exe, vuelve a abrir la app y se cierra por sí mismo), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Forzar cierre** (se ofrece al abrir una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana emergente lo indica y pregunta primero. Solo tras **Sí**, la aplicación inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo tal como está.

La pregunta **¿Salir …?** (que se muestra cuando **Preguntar antes de salir** está activado) tiene una casilla **No volver a preguntar**: si se marca y se pulsa **Salir**, **Preguntar antes de salir** se desactiva, y Configuración lo vuelve a activar. Ningún otro emergente tiene una casilla así; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada versión se crea mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada versión nombra el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 and VirusTotal:** cada versión lista el SHA-256 de cada archivo y enlaza su análisis de VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.

## Constrúyelo tú mismo

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## Qué ha cambiado

Ver [CHANGELOG.md](CHANGELOG.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Licencia

MIT, ver [LICENSE](LICENSE). Un proyecto de ocio, proporcionado tal cual, sin garantía.
