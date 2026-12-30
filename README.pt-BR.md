<!-- source-sha256: 71e22a0f5650334f99efc9d7a32890c92309572da4ddb90dad40e0cedb1a1081 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

O que ocupa espaço nos seus drives, como limpá-lo e como dividir um arquivo grande entre vários drives. Para Windows e Linux. Tudo fica no seu computador: nada é enviado para lugar nenhum.

> [!WARNING]
> **Usado da maneira errada, isso pode excluir arquivos de que você precisa ou quebrar um programa.** A limpeza envia arquivos para a Lixeira (Linux: a Lixeira) por padrão, mas **Remover permanentemente** e **Substituir com links rígidos** pulam essa etapa, o Windows exclui permanentemente o que a Lixeira não consegue aceitar (arquivos em um pendrive ou em uma unidade de rede, ou grandes demais para ela) e, como administrador, pode limpar as próprias pastas do Windows. O aGoldenStorage nunca marca nada por você. Leia o que cada item é e quão seguro é removê-lo antes de limpar, desmarque qualquer coisa sobre a qual não tiver certeza e mantenha um backup dos arquivos que não pode perder.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos, exceto o English, foram traduzidos com um modelo de IA local e depois
verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Limpar → Grandes e antigos (pasta fictícia, nada marcado)"></a><br><b>Limpar → Grandes e antigos (pasta fictícia, nada marcado)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Configurações (tudo desligado)"></a><br><b>Configurações (tudo desligado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Espaço (Detalhado, uma pasta fictícia)"></a><br><b>Espaço (Detalhado, uma pasta fictícia)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Dividir → o que dividir (nada selecionado ainda)"></a><br><b>Dividir → o que dividir (nada selecionado ainda)</b></td></tr>
</table>

<sub>Os capturas de tela são a própria interface do aplicativo criada a partir deste código, tiradas em um modo de pré-visualização. Os caminhos e arquivos exibidos são fictícios (`C:\Users\You\…`).</sub>

## Primeiro início

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Iniciar configuração** percorre cada configuração, uma tela de cada vez. Nada muda a menos que você mude; **Pular a configuração inicial** deixa tudo como está, e Configurações → Iniciar configuração → **Executar a configuração inicial novamente** mostra novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## Espaço

Escolha uma unidade (ou **Analisar uma pasta…**, ou **Analisar todas as unidades**) e pressione **Analisar**. Em uma janela larga, a tela tem três partes: à esquerda, as unidades como cartões com uma barra (um clique mostra sua análise salva, ou a analisa), a unidade de relance, suas maiores pastas e as análises mantidas; no meio, uma linha de ferramentas sobre a árvore de pastas; à direita, o mapa, com os maiores arquivos e os tipos de arquivos abaixo dele. **Ocultar mapa** recolhe o mapa em uma faixa com **Mostrar mapa**, e os maiores arquivos e tipos de arquivos podem ser ocultados individualmente (os botões **Mostrar** na linha inferior, e Configurações → Visualização de espaço). Duas visualizações (a alternância **Básico / Detalhado**, também em Configurações):

- **Básico:** um mapa da pasta em que você está (cada caixa com o tamanho do espaço que ela ocupa) e uma lista do que há nela, do maior para o menor. O caminho da pasta acima do mapa é uma fileira de botões (a pasta em que você está em dourado): cada um volta um nível para cima.
- **Detalhado** (disposto como o WizTree): uma árvore de pastas com % do pai, tamanho, tamanho alocado, itens, arquivos, pastas e
  última alteração; uma visão de arquivos dos 20.000 maiores arquivos (com uma caixa de filtro); cada extensão com sua proporção; e o mapa
  de tudo, com os arquivos coloridos por extensão. Clique com o botão direito em qualquer item: Abrir, Mostrar na pasta, Copiar caminho, Analisar apenas esta
  pasta, Remover….
- **Cada unidade e pasta que você analisa é mantida** (sua última análise, comprimida, na própria pasta de configurações do aGoldenStorage neste
  computador), para que apareça novamente sem precisar analisar: **Analisado:** no topo lista-as, um clique mostra uma. Elas só são
  esquecidas em Configurações → **Análises salvas** (nada na página Espaço remove uma): **Esquecer** ao lado de uma (pressione
  duas vezes), ou **Esquecê-las** para todas. **Essas análises salvas contêm os caminhos completos e os nomes
  dos seus arquivos e pastas. Elas nunca saem deste computador** e nada mais as lê.
- Windows: as unidades são listadas por letra (C:, D:…) sem seus nomes. Algumas pastas que pertencem ao próprio Windows são
  excluídas de uma análise de unidade (Lixeira, System Volume Information, restos de atualização); pastas que não podem ser lidas são contadas
  no final. Para ler essas também, feche o aGoldenStorage, clique com o botão direito nele e escolha **Executar como administrador** (o Windows pergunta
  primeiro). O aplicativo nunca pede direitos de administrador por conta própria.
- **Espaço no disco:** Alocado e **Diferença** mostram o espaço real de cada arquivo no disco: arquivos comprimidos (mostrados em
  azul) ocupam menos que seu tamanho, arquivos esparsos apenas suas partes preenchidas, os arquivos menores nenhum (eles são mantidos dentro
  da tabela de arquivos da unidade) e todos os outros arquivos o resto de seu último cluster. Após uma análise, a linha inferior diz o que
  a compressão economiza e quanto é ocupado além dos tamanhos dos arquivos. No Windows, isso vem do próprio leitor do aplicativo
  (`agsread.exe`, veja **Programas que ele inicia**). **Configurações → Lendo as unidades:** **Normal** (qualquer usuário, o padrão)
  ou **Rápido** (lê diretamente a tabela de arquivos de uma unidade NTFS inteira, como o WizTree; apenas quando o aplicativo é executado como administrador,
  caso contrário, da maneira normal).
- **Tamanhos** são arredondados para baixo da maneira como as Propriedades do Windows os mostram (352.878 bytes: 344 KB); passe o mouse sobre um para ver seus bytes exatos. **Colunas:** arraste a borda direita de um título de coluna para torná-la mais larga ou mais estreita (mantida neste computador; clique duas vezes
  na borda para a largura usual); colunas largas rolam horizontalmente com seus títulos.

## Encontrar

- **Todo nome de arquivo e pasta nos drives que você escolher,** pesquisado conforme você digita (como o Everything). Pressione **Criar a lista** para um drive: o app lê seus nomes uma vez (ou uma análise de Espaço faz isso, se você ativar *As análises de espaço também criam a lista de busca*, desativado). As listas são mantidas compactadas na própria pasta de configurações do app; **Manter as listas de busca atualizadas** (desativado) as refaz automaticamente. **Essas listas contêm os caminhos completos e os nomes dos seus arquivos:** eles nunca saem deste computador. **Redefinir o app** (Zona de perigo) os apaga junto com a pasta de configurações.
- **Pesquisar palavras:** palavras exatas, `-palavra` para excluir, `a|b`, `*` e `?`, `ext:`, `size:`, `alloc:`, `path:`, `pasta:` / `arquivo:`, `case:`, `regex:` e mais. Filtros por tipo e colunas ordenáveis.
- **Teclas:** Ctrl+F vai para a caixa; Enter abre o arquivo, Ctrl+Enter o mostra em sua pasta, Ctrl+C copia seu caminho.
- **Enquanto uma lista é criada,** uma linha mostra o drive, quantos nomes até agora, o tempo e **Parar**; depois ela diz como foi (concluído, parado ou por que falhou). ✕ a oculta.

## Limpar

**Quão seguro é cada item:** cada local de lixo e cada arquivo em Grandes e antigos e Duplicatas exibe uma das quatro palavras, a mesma em todos os lugares: **Seguro**, **Geralmente seguro**, **Cuidado** ou **Não, a menos que você saiba**, e uma linha **Depois:** (o que acontece após removê-lo). Os locais de lixo são rotulados pelo que são; os arquivos pelo seu tipo e onde estão (um instalador em Downloads é *Geralmente seguro*; imagens, vídeos, documentos, arquivos compactados e imagens de disco são *Cuidado*; arquivos de programa, dados de um jogo, arquivos `.dll` / `.sys` e qualquer coisa em Windows, Program Files ou ProgramData é *Não, a menos que você saiba*). Esses rótulos são embutidos: funcionam offline e nunca marcam ou desmarcam nada.

**✨ Perguntar à IA (opcional, IA começa em Off):** apenas quando você escolher uma IA em **Configurações → AI/Internet → Who answers ✨** (**Claude** com sua própria chave, **OpenRouter** com sua própria chave, **Outro serviço**: um endereço e chave compatíveis com OpenAI que você digita, ou **Neste PC (Ollama)**, onde nada sai do seu computador), um botão **✨ Perguntar à IA** aparece em cada item. Ao pressioná-lo, primeiro é exibida uma janela pop-up com **exatamente** o que será enviado e para qual IA, e nada é enviado até você dizer sim. O que é enviado: o tipo de item, seu tamanho e contagem de arquivos, e uma pasta reduzida (sua pasta de usuário se torna `%USERPROFILE%` ou `~`; apenas nomes de pastas bem conhecidos são mantidos, qualquer outra coisa se torna `…`). Seu nome de usuário, nomes de pastas próprios e nomes de arquivos nunca são enviados. A IA responde o que é (Claude também pode pesquisar na web, até 3 pesquisas), qual programa o cria, quão seguro é, o que acontece depois e o que fazer primeiro, com as páginas que usou como links que abrem no seu navegador. A resposta é apenas um conselho: nada é marcado ou removido por ela. Com Claude, OpenRouter ou outro serviço pago, cada resposta (e cada pesquisa na web) custa um pouco na sua própria conta lá; Neste PC (Ollama) não custa nada.

**Tenha cuidado aqui.** Cada tipo tem seu próprio risco, por exemplo:
- **Lixo:** os programas recriam esses itens por conta própria, mas a primeira inicialização após uma limpeza pode ser mais lenta (caches, caches de shaders), e alguns programas podem precisar recarregar coisas. Limpar o cache de um navegador normalmente mantém você conectado (os cookies não são removidos); limpar o cache de um aplicativo de chat (Discord, Slack, Teams) faz com que ele baixe as imagens e os arquivos novamente conforme você rola a tela (feche-o primeiro).
- **Restos:** uma pasta pode parecer não utilizada e ainda pertencer a algo: um programa portátil, os saves de um jogo, um programa instalado sem uma entrada de desinstalação. Use **Look inside** primeiro.
- **Grandes e antigos:** um arquivo antigo ainda pode ser um que você precisa (uma imagem de disco, um instalador que você não pode baixar novamente, um vídeo que você nunca fez backup).
- **Duplicatas:** um programa pode precisar de sua própria cópia de um arquivo em sua própria pasta. Remova duplicatas entre seus próprios arquivos (imagens, vídeos, downloads), não dentro de pastas de programas ou jogos.
- **Substituir com links rígidos:** os dados próprios das cópias marcadas são substituídos, não enviados para a Lixeira. Um programa que depois altera um nome altera todos os nomes. Apenas para arquivos que nunca mudam.
- **Remover permanentemente** (desligado) ignora a Lixeira: nada pode ser recuperado depois disso.

**Nada é removido sem sua lista de arquivos, e nada em uma lista é marcado até você marcá-lo.** Os arquivos removidos vão
para a Lixeira (Linux: a Lixeira), a menos que você ative **Configurações → Remover permanentemente** (desligado). O próprio Windows remove
permanentemente um arquivo que não pode colocar na Lixeira (em um pendrive ou em uma unidade de rede, ou maior do que a Lixeira pode
guardar); o aGoldenStorage não decide isso.

- **Lixo:** caches e restos que os programas recriam sozinhos, cada um com seu tamanho: arquivos temporários (apenas os
  intocados por um dia), downloads do Windows Update, Delivery Optimization, despejos de falha e relatórios de erro, o despejo
  de memória completo, o cache de miniaturas, caches de shaders de gráficos (NVIDIA, AMD, Intel, DirectX), caches do Brave, Chrome e Edge,
  caches do Firefox e Vivaldi, caches do Discord, Slack e Teams, caches do VS Code, caches de download de desenvolvedores (npm,
  pip, Yarn), restos de download e caches de shaders do Steam, caches web do Steam e do Epic Games Launcher, restos do
  instalador de driver da NVIDIA, logs antigos de configuração do Windows (Linux: o cache de miniaturas, ~/.cache, o cache do npm, restos do
  Steam e caches de shaders). Marcar um local
  abre a lista de todos os arquivos que ele contém, todos desmarcados: marque os que deseja remover (**Marcar todos** e uma caixa de busca ajudam).
  Arquivos temporários do Windows, downloads do Windows Update, Delivery Optimization, o despejo de memória completo, restos do
  instalador de driver da NVIDIA e logs antigos de configuração do Windows precisam de direitos de
  administrador (veja acima); sem eles, são listados, mas não podem ser limpos. A própria Lixeira / Lixo não está na lista:
  esvazie-a do Windows ou do seu gerenciador de arquivos.
- **Restos:** pastas deixadas para trás por coisas que não estão mais instaladas: pastas de jogos do Steam, caches de shaders, dados do Proton
  (salvamentos podem estar dentro!), downloads inacabados e itens da Workshop de jogos que sumiram; no Windows, pastas em
  AppData, ProgramData e Program Files que não correspondem a nenhum programa instalado, aplicativo da Microsoft Store ou entrada do menu Iniciar. Uma
  pasta usada nos últimos 30 dias é deixada de fora, a menos que você ative isso: sua própria data e o arquivo mais novo até três
  níveis dentro dela são ambos verificados, porque uma pasta de dados pode parecer ter anos, mas seus arquivos mudam todos os dias (o
  mesmo vale para uma pasta de jogo do Steam da qual o Steam não tem registro). Nunca listadas: uma pasta com arquivos recentes dentro, a pasta de um aplicativo da Microsoft Store,
  uma pasta de jogo em uso, uma pasta de onde um programa em execução ou um serviço é executado, e as bibliotecas de jogos da Epic, GOG, Ubisoft, EA e Xbox.
  A busca roda em segundo plano com seu progresso exibido (a janela permanece utilizável) e **Parar** a encerra. **Olhe para dentro** antes de remover uma: nada é marcado para você.
  No Windows, encontrar programas instalados lê a lista de desinstalação e a lista de aplicativos da Store no registro (`reg query`, somente leitura).
- **Grandes e antigos:** os grandes arquivos do último scan, por tamanho e por quanto tempo desde que mudaram, mais instaladores antigos,
  imagens de disco e arquivos compactados em Downloads. Nada marcado.
- **Duplicatas:** arquivos com exatamente o mesmo conteúdo (mesmo tamanho, depois os mesmos primeiros 64 KB, depois o mesmo arquivo inteiro),
  em uma pasta que você escolhe. Apenas arquivos de 1 MB ou mais são comparados (a tela diz isso; **Configurações → Duplicatas**
  altera isso, até 100 KB). **Manter o mais novo** ou **Manter o mais antigo** marca todos, exceto um de cada, quando você pressiona; nunca
  permite que você remova todas as cópias. Links rígidos (um arquivo sob mais de um nome) não são contados como cópias: cada arquivo
  é listado uma vez, e um que tem outros nomes diz que removê-lo não libera nada.
  **Substituir com links rígidos** (Windows e Linux, ao lado de **Remover os selecionados**) faz cada cópia marcada virar outro nome
  da cópia mantida em seu grupo: um arquivo no disco sob cada nome, cada nome em seu local. Ele pergunta primeiro e
  avisa: **apenas para arquivos que são lidos e nunca alterados** (instaladores, imagens, vídeos, música, arquivos compactados): uma alteração
  feita através de um nome aparece sob todos os nomes, e um programa que salva escrevendo um novo arquivo os divide em cópias
  novamente; não para documentos que você edita, salvamentos de jogos, configurações ou bancos de dados. Cada um é verificado novamente primeiro (ainda um arquivo simples,
  byte a byte o mesmo); os próprios dados da cópia marcada são substituídos (não movidos para a Lixeira / Lixo) e ela assume
  as datas da cópia mantida. Apenas no mesmo drive que a cópia mantida, e em drives que podem (NTFS, drives Linux).
  **✦ Recomendar links rígidos** marca as cópias que são boas para isso e escreve o porquê em cada grupo. Recomendado: grupos
  onde cada cópia é um arquivo que é somente lido (vídeos, imagens, música, arquivos compactados, instaladores, imagens de disco, PDFs e
  e-books, fontes) e no mesmo drive. Deixado sozinho, com o motivo exibido: qualquer coisa em uma pasta do Windows ou de programa, dados de jogo
  e de programa (uma atualização pode alterá-lo no local, o que alteraria todas as cópias), cópias em drives diferentes, e
  qualquer coisa que possa ser editada. Ele mantém a cópia que já tem mais nomes, depois a mais antiga. Ele apenas marca:
  nada é substituído até você pressionar **Substituir com links rígidos** e dizer sim.
- **Ocultar** (Restos, Grandes e antigos, Duplicatas): **Ocultar** em uma linha a deixa de fora das listas a partir de agora, e **Ocultar
  tudo: Seguro / Geralmente seguro / Cuidado / Não a menos que você saiba** deixa de fora todos os arquivos com esse rótulo (pressione novamente para
  mostrá-los). **Ocultos (n)** lista o que você ocultou um a um, com uma busca, **Mostrar novamente** e **Mostrar todos novamente**. Nada
  é ocultado até você fazer isso, e ocultar não altera nada no disco.

Não está no aGoldenStorage: limpeza do registro, remoção de aplicativos pré-instalados, pontos de Restauração do Sistema, Windows.old, o arquivo de paginação
e o arquivo de hibernação. Ele não toca em nenhum desses.

## Dividir

Divide um arquivo grande, ou uma pasta inteira, em partes que podem ficar em vários drives, e junta tudo de novo depois.
A aba vai passo a passo: **o que dividir**, **tamanho da parte**, **onde as partes ficam**, e então divide. Nada é enviado para lugar nenhum.

- **Tamanho da parte**: 4 GB (pouco menos do que uma pen drive USB ou cartão de memória FAT32 pode armazenar), 25 GB, **Preencher cada unidade** (uma parte tão grande quanto o espaço livre de cada unidade marcada permitir), um número de partes iguais, ou o seu próprio tamanho (a partir de 1 MB).
- **Onde as partes vão**: marque unidades, ou adicione pastas. **Por espaço livre** preenche a primeira e continua com a próxima, **Uniformemente** alterna, **Manualmente** permite digitar quantas partes cada uma recebe. Uma faixa amarela na barra de cada unidade mostra o espaço que as partes vão ocupar; 64 MB são sempre deixados livres. Nada é marcado para você.
- **O que é escrito**: em cada unidade, uma pasta `<name>.agsplit` com as partes daquela unidade (`<name>.001`, `<name>.002`…) e um pequeno `agsplit.json` descrevendo o conjunto inteiro: seu nome, tamanho e verificação SHA-256, e o nome do arquivo, tamanho e verificação SHA-256 de cada parte. Apenas nomes: não há pasta, unidade ou nome de usuário nele, então as partes podem ser entregues a outra pessoa como estão. As partes são fatias simples: colocadas uma após a outra na ordem, são o arquivo novamente, então podem ser juntadas sem este aplicativo (`copy /b` no Windows, `cat` no Linux). Uma pasta é cortada como um fluxo padrão `.tar` (nunca escrito no disco); links dentro dela são deixados de fora.
- **Seus arquivos divididos**: o aplicativo lembra onde escreveu as partes e procura lá sozinho; **Procurar em todas as unidades novamente** também procura em todas as unidades (pastas nomeadas `….agsplit`, até duas pastas de profundidade). Uma unidade que não está conectada aparece como partes faltando, com o local onde cada uma foi vista pela última vez neste computador. Caixa de pesquisa; ✕ oculta uma da lista (nada é apagado).
- **Juntar**: cada parte é lida e comparada com sua verificação primeiro; uma parte faltante ou danificada é nomeada, com seu local, antes de qualquer coisa ser escrita. O resultado é comparado com a verificação do original, e nunca é sobrescrito algo que já esteja lá. **Verificar as partes** faz a leitura sem juntar. **Juntar…** aceita qualquer parte ou `agsplit.json` que você aponte.
- **Opções** (todas desligadas até você ligá-las; também em Configurações → Dividir): **Releia as partes após escrevê-las**, **Mover o original para a Lixeira quando terminar** (Linux: a Lixeira; apenas após todas as partes serem lidas de volta e conferidas, caso contrário o original nunca é tocado), **Abrir a pasta das partes quando terminar**.
- Parar uma divisão remove as partes escritas até agora. **Apagar as partes…** pergunta primeiro.
- Ainda não disponível: uma senha, tornando-o menor primeiro, uma parte de reparo, e mover partes entre unidades a partir do aplicativo.

## O que funciona apenas como administrador

Tudo funciona sem privilégios de administrador. Como administrador (feche o aGoldenStorage, clique com o botão direito e escolha **Executar como administrador**, ou a chave **Executar como administrador** do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) no seu cartão), o aGoldenStorage também pode:

- **Leitura rápida das unidades** (Configurações → Lendo as unidades → Rápido): a tabela de arquivos de uma unidade NTFS inteira é lida diretamente (uma unidade inteira em segundos).
- **Limpar** os arquivos temporários do Windows, os downloads do Windows Update, o cache da Otimização de Entrega, o despejo de memória completo (`MEMORY.DMP`), os restos do instalador de driver da NVIDIA e os logs de configuração antigos do Windows.
- **Ler as pastas que apenas administradores podem abrir**, para que o Espaço também as contabilize.

## Configurações

Todos os interruptores começam desligados: As análises de espaço também criam a lista de busca, Manter as listas de busca atualizadas, Remover permanentemente, mostrar restos usados nos últimos 30 dias, Minimizar e Fechar para a bandeja do sistema, Iniciar com o Windows (Linux: Iniciar quando eu fizer login), Perguntar antes de sair, Verificar atualizações quando o app abrir e Instalar imediatamente quando eu pressionar Verificar atualizações. O tema segue a configuração de claro ou escuro do seu sistema até você escolher uma. **Lendo as unidades** é **Normal** (Rápido funciona apenas como administrador). **Configurações → AI/Internet:** **Internet** começa desligado (enquanto estiver desligado, nada no app vai para a internet, exceto verificações de atualização, que têm seus próprios interruptores) e **Quem responde ✨** começa em **Desligado** (nenhum botão ✨ em lugar nenhum, nada é enviado para uma IA). **Backup** está desligado. Os logs são mantidos apenas neste computador.

- **Em uma janela larga**, cada grupo é um cartão, em 2 ou 3 colunas, com uma busca no topo (ela também encontra correspondências próximas), e Atualizações e a Zona de Perigo na parte inferior. **Onde o app está** mostra o .exe (AppImage) com **Mostrar** e **Mover…** (Iniciar com o Windows e os atalhos o seguem).
- **Backup (opcional, desligado):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do app (suas chaves apenas em uma cópia bloqueada com senha) vai para os locais que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **uma chave USB** (copiada quando estiver conectada) ou **WebDAV / Nextcloud** (apenas enquanto Internet estiver ligado), a cada alteração, uma vez por dia ou apenas quando você pressionar. **Bloquear com senha** criptografa a cópia (AES-256-GCM, chave a partir da sua senha com scrypt); **Comparar** mostra o que uma cópia alteraria e **Restaurar** a recupera. As cópias são mantidas em `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) e nos locais que você escolheu.
- **Logs:** o app mantém uma lista curta dos próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Reset o esvazia). Nada é enviado. **Exportar meus logs** salva uma cópia com os detalhes pessoais removidos primeiro (seu nome de usuário, o nome deste computador, sua pasta inicial, endereços de e-mail e internet, chaves) e a mostra antes de você salvá-la.
- **Iniciar configuração:** um caminho de etapas pelas quais você pode pular, as configurações de cada etapa como cartões grandes com o que você alterou e **Desfazer**, Voltar e Avançar sempre visíveis.
- **Telas de toque:** deslize para a esquerda ou para a direita para mudar de abas.

## Onde ele guarda as coisas

- **Windows:** tudo que o app mantém está em uma única pasta da sua própria conta do Windows, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (suas configurações, varreduras salvas, listas de busca do Encontrar, suas chaves de IA, se você adicionar alguma, criptografadas, e `logs` com seus próprios erros), `Files` (arquivos que você escolhe salvar, a menos que você escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Apenas sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua.
- **Linux:** o mesmo, em `~/aGolden/aGoldenStorage`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  a pasta antiga é removida apenas após a cópia ser verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves e senhas (suas chaves de IA, e as senhas do WebDAV e do Backup) são mantidas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem um cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez).
  Uma que uma versão anterior mantinha em texto puro é criptografada na primeira vez que é lida.
- **A IA começa em Off e a Internet começa desligada.** Até que você escolha uma IA em Configurações → AI/Internet, nenhum botão ✨ aparece em lugar nenhum do app e nada é enviado para uma IA.
- **Download:** `aGoldenStorage.exe` (Windows) ou `aGoldenStorage.AppImage` (Linux, permita que ele execute com `chmod +x`) de
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), ou instale-o de [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nada para instalar.

## O que ele grava neste computador

Enquanto o app está em execução, ele procura, aproximadamente duas vezes por segundo, por dois pequenos arquivos de anotação na própria pasta `Settings`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe seu **Force close** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado pelo aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app apaga a anotação e não lê nada dela; ele também apaga uma anotação restante quando inicia. Nada vai para a internet.

- Suas configurações (com a lista de arquivos e pastas que você escolheu ocultar em Limpar: seus caminhos completos, mantidos apenas aqui e enviados a lugar nenhum, nem mesmo com **Ask AI**), varreduras salvas, listas de busca do Encontrar (`find\`), suas chaves de IA, se você adicionar alguma (criptografadas) e seu log de erros (`logs\`), na sua pasta `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Os arquivos que você escolhe salvar vão para
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) a menos que você escolha outra pasta.
- **Seus arquivos, apenas quando você pede:** limpeza (Lixeira por padrão) e **Substituir com links rígidos** (os próprios dados das cópias marcadas são substituídos).
- **Dividir, apenas quando você pede:** as partes e seu `agsplit.json`, em uma pasta `<name>.agsplit` em cada unidade ou pasta que você marcou; o arquivo unido, onde você escolher. O que o app lembra sobre eles está na sua pasta `Settings`, apenas neste computador e enviado a lugar nenhum (`split.json`): as pastas onde as partes foram gravadas ou encontradas, as pastas que você adicionou à lista, os arquivos divididos que você ocultou e a pasta onde cada parte foi vista pela última vez (para que uma parte em uma unidade que não está conectada possa ser nomeada com seu local). **Apagar as partes…** remove também as anotações desse conjunto.
- Iniciar com o Windows (apenas se você ativar): uma entrada na lista "executar ao fazer login" da sua conta do Windows.

## A que ele se conecta

- **GitHub**, apenas quando você pressiona **Check for updates** (ou ativa a verificação automática): `github.com`, onde o endereço de "newest release" desta página aponta (a versão mais recente) e, quando você escolhe atualizar, o link de download simples do arquivo.
  O GitHub não conta qualquer um contra seu limite horário.
- **A IA que você escolher** (Configurações → AI/Internet, inicia em Off), apenas quando você pressiona **✨ Ask AI** e diz sim ao pop-up: o texto exibido nela, com sua chave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Other service:** o endereço que você digitou; **On this PC (Ollama):** `127.0.0.1:11434`, que nunca sai do seu computador. Nada mais, e nunca por conta própria.
- Um link de fonte abaixo da resposta abre no seu navegador apenas quando você clica nele.
- **WebDAV / Nextcloud**, apenas se você ativou Backup com um local WebDAV e a Internet está ligada: a cópia de backup, para o endereço que você digitou.
- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (desligado no início) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até você clicar em um.

## Programas que ele inicia

Sem script, e Windows PowerShell apenas para **Forçar encerramento** após seu **Sim** (veja Pop-ups e janelas de comando). No Windows: `agsread.exe` para cada varredura (o próprio leitor do aplicativo, copiado do aplicativo para `C:\Users\<you>\aGolden\aGoldenStorage\bin` e verificado contra seu SHA-256 antes de cada inicialização, compilado a partir de
`desktop/helper/AgsRead.cs` com o compilador C# que vem com o Windows: ele apenas lê os tamanhos dos arquivos, sem uma janela;
com **Rápido** e privilégios de administrador, ele abre a unidade somente leitura para ler sua tabela de arquivos) e quando a aba Dividir lista as unidades (`agsread.exe drives`: a letra, o nome, o tamanho, o espaço livre e o sistema de arquivos de cada unidade; nada nas unidades é aberto), `net.exe session` uma vez (o aplicativo está executando como administrador?), `reg.exe query`
(somente leitura, para Restos), ambos sem uma janela, e, apenas quando você escolher atualizar, uma janela de comando visível
("Atualizando aGoldenStorage", anunciada primeiro por um pop-up no aplicativo) que espera o aplicativo fechar, coloca o novo .exe no lugar do antigo e o inicia. No Linux: `df` (as unidades) e `flatpak list` (para Restos).

## Removendo

> ⚠️ **Reset the app** and **Uninstall** não podem ser desfeitos: eles apagam seus scans salvos, as listas de busca do Find e suas configurações, incluindo suas chaves de IA e seu log de erros. **Os arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo, assim como as cópias do Backup (`Backups`, e os locais que você escolheu): exclua-os você mesmo se quiser que desapareçam.

**No app:** Configurações → **Danger zone** (vermelho escuro, recolhida até você abrir). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia a pasta `Settings` e a abre novamente.
- **Uninstall** remove as pastas `Settings` e `bin`, seus atalhos e, a partir do Windows (Linux: ao fazer login), informa
  onde o .exe está (ele também é excluído apenas quando está dentro da pasta do aplicativo; caso contrário, exclua-o você mesmo).
  **Os arquivos que você salvou permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu manualmente sempre permanece. A pasta do aplicativo é removida apenas se nada restar nela.

**Manualmente:**

**Windows:** Feche-o (também a partir da bandeja) e exclua `aGoldenStorage.exe` onde você o colocou, depois `C:\Users\<you>\aGolden\aGoldenStorage`
(a pasta `Files` contém o que você salvou: mantenha-a se desejar). Se você ativou *Iniciar com o Windows*, desative-o primeiro.

**Linux:** Feche-o (também a partir da bandeja) e exclua `aGoldenStorage.AppImage`, depois `~/aGolden/aGoldenStorage`. Se você ativou *Iniciar ao fazer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida no seu cofre de chaves do sistema permanecerá lá até que você a remova
com o aplicativo de cofre de chaves do seu desktop.

## Janelas de pop-up e janelas de comando

Cada pergunta e mensagem é um pop-up próprio do aplicativo, com seu próprio visual. Uma janela de comando aparece apenas em dois casos, e um pop-up interno do aplicativo avisa antes, explicando o que ela faz: enquanto uma atualização está sendo instalada (**Atualizar para v…**, **Forçar atualização** ou **Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows espera o aplicativo fechar, coloca a nova versão no lugar do antigo .exe, abre o aplicativo novamente e fecha a si mesmo) e para **Redefinir o aplicativo** / **Desinstalar** na Zona de Perigo (ela finaliza o trabalho depois que o aplicativo tiver fechado).

**Forçar fechamento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver em execução como administrador e o Windows se recusar a fechá-la, um pop-up informa isso e pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para pedir ao Windows permissões de administrador (o Windows mostra sua própria pergunta) e fechar aquela cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) tem uma caixa **Não perguntar novamente**: marcá-la e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhum outro pop-up tem tal caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada lançamento nomeia o commit e faz link para a build exata.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 and VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a varredura do VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de registros:** o aplicativo não possui nenhum endereço para enviar logs ou relatórios.

## Construa você mesmo

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## Licença

MIT, veja [LICENSE](LICENSE). Um projeto de hobby, fornecido como está, sem garantia.
