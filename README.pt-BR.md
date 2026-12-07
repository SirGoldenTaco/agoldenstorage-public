<!-- source-sha256: 0308ee229c378500cc8beb5359d12441d3aab3ee83c81d5c2ab97375f8e8ced0 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenStorage

O que ocupa espaço nos seus discos, limpando-o e dividindo um arquivo grande em vários discos. Para Windows e Linux. Tudo permanece no seu computador: nada
é enviado a lugar algum.

> [!WARNING]
> **Se usado incorretamente, isso pode excluir arquivos que você precisa ou danificar um programa.** A limpeza envia arquivos para a Lixeira (Linux: o Lixo) por padrão, mas **Remover permanentemente** e **Substituir por links rígidos** ignoram isso. O Windows exclui permanentemente o que a Lixeira não consegue aceitar (arquivos em um pendrive ou unidade de rede, ou muito grandes para ela) e, como administrador, pode limpar as próprias pastas do Windows. aGoldenStorage nunca marca nada para você. Leia o que cada item é e o quão seguro é removê-lo antes de limpar, desmarque qualquer coisa que você não tenha certeza e mantenha um backup de arquivos que você não pode perder.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos exceto o English foram traduzidos com um modelo de IA local e depois verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo se ele tiver, em English caso contrário. **Configurações → Idioma** o altera a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Limpar → Lixo (nenhum item selecionado)"><br><b>Limpar → Lixo (nenhum item selecionado)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Configurações (tudo desativado)"><br><b>Configurações (tudo desativado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Espaço (Detalhado, uma pasta inventada)"><br><b>Espaço (Detalhado, uma pasta inventada)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Dividir → para onde vão as partes (unidades inventadas)"></a><br><b>Dividir → para onde vão as partes (unidades inventadas)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do app criada a partir deste código, tiradas em modo de visualização. Os caminhos e arquivos mostrados são inventados (`C:\Users\You\…`).</sub>

## Primeiro início

Na primeira vez que você abrir o (aGolden app) (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela por vez. Nada muda a menos que você altere; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## Espaço

Escolha uma unidade (ou **Escanear uma pasta…**) e pressione **Escanear**. Duas visualizações (o botão **Básico / Detalhado**, também em Configurações):

- **Básico:** um mapa da pasta em que você está (cada caixa do tamanho do espaço que ocupa) e uma lista do que há nela, do maior para o menor.
- **Detalhado** (disposto como o WizTree): uma árvore de pastas com % do pai, tamanho, tamanho alocado, itens, arquivos, pastas e última modificação; uma visualização de arquivo dos 20.000 arquivos maiores (com uma caixa de filtro); cada extensão com sua participação; e o mapa de tudo, arquivos coloridos por extensão. Clique com o botão direito em qualquer coisa: Abrir, Mostrar na pasta, Copiar caminho, Analisar apenas esta pasta, Remover….
- **Cada unidade e pasta que você analisa é mantida** (sua última análise, compactada, na pasta de configurações do aGoldenStorage neste computador), para que apareça novamente sem analisar: **Analisados:** no topo lista-os, um clique mostra um. Eles são esquecidos apenas em Configurações → **Análises salvas** (nada na página Espaço remove um): **Esquecer** ao lado de um (pressione duas vezes), ou **Esquecer todos** para todos. **Essas análises salvas contêm os caminhos e nomes completos de seus arquivos e pastas. Elas nunca saem deste computador** e nada mais as lê.
- Windows: as unidades são listadas por letra (C:, D:…) sem seus nomes. Algumas pastas que pertencem ao próprio Windows são omitidas de uma análise de unidade (Lixeira, Informações de Volume do Sistema, restos de atualização); as pastas que não pode ler são contadas no final. Para lê-las também, feche o aGoldenStorage, clique com o botão direito nele e escolha **Executar como administrador** (o Windows pergunta primeiro). O aplicativo nunca solicita direitos de administrador por conta própria.
- **Espaço no disco:** Alocado e **Diferença** mostram o espaço real de cada arquivo no disco: arquivos compactados (mostrados em azul) ocupam menos que seu tamanho, arquivos esparsos apenas suas partes preenchidas, os menores nenhum (são mantidos dentro da tabela de arquivos da unidade) e todos os outros o restante de seu último cluster. Após uma análise, a linha inferior indica quanto a compactação economiza e quanto é ocupado além do tamanho dos arquivos. No Windows, isso vem do próprio leitor do aplicativo (`agsread.exe`, veja **Programas que inicia**). **Configurações → Lendo as unidades:** **Normal** (qualquer usuário, o padrão) ou **Rápido** (lê diretamente a tabela de arquivos de uma unidade NTFS inteira, como o WizTree; apenas quando o aplicativo é executado como administrador, caso contrário, o modo normal).
- **Tamanhos** são arredondados para baixo da mesma forma que as Propriedades do Windows mostram (352.878 bytes: 344 KB); passe o mouse sobre um para ver seus bytes exatos. **Colunas:** arraste a borda direita do título de uma coluna para torná-la mais larga ou mais estreita (mantido neste computador; clique duas vezes na borda para a largura usual); colunas largas rolam horizontalmente com seus títulos.

## Find

- **Todos os nomes de arquivos e pastas nas unidades que você escolher,** pesquisados enquanto você digita (como o Everything). Pressione **Criar a lista** para uma unidade: o app lê seus nomes uma vez (ou uma varredura Space faz isso, se você ativar *Varreduras Space também criam a lista de pesquisa*, desativado). As listas são mantidas compactadas na própria pasta de configurações do app; **Manter as listas de pesquisa atualizadas** (desativado) as recria automaticamente. **Essas listas armazenam os caminhos completos e os nomes dos seus arquivos:** elas nunca saem deste computador. **Redefinir o app** (Zona de perigo) as exclui com sua pasta de configurações.
- **Palavras-chave de pesquisa:** palavras exatas, `-palavra` para excluir, `a|b`, `*` e `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` e mais. Filtros de tipo e colunas classificáveis.
- **Teclas:** Ctrl+F pula para a caixa; Enter abre o arquivo, Ctrl+Enter mostra-o em sua pasta, Ctrl+C copia seu caminho.
- **Enquanto uma lista é criada,** uma linha mostra a unidade, quantas entradas até agora, a hora e **Parar**; então, informa como foi (concluído, interrompido ou por que falhou). ✕ oculta-o.

## Clean up

**Quão seguro cada item é:** cada local de lixo e cada arquivo em Grandes e antigos e Duplicatas mostra uma das quatro palavras, a mesma em todos os lugares: **Seguro**, **Geralmente seguro**, **Cuidado** ou **Não a menos que você saiba**, e uma linha **Após:** (o que acontece após removê-lo). Locais de lixo são rotulados pelo que são; arquivos por seu tipo e onde estão (um instalador em Downloads é *Geralmente seguro*; imagens, vídeos, documentos, arquivos e imagens de disco são *Cuidado*; arquivos de programa, dados de um jogo, arquivos `.dll` / `.sys` e qualquer coisa em Windows, Program Files ou ProgramData é *Não a menos que você saiba*). Esses rótulos são integrados: eles funcionam offline e nunca marcam ou desmarcam nada.

**✨ Pergunte ao Claude (opcional, desativado):** apenas quando você inserir sua própria chave de API do Claude em **Configurações → Claude**, um botão **Pergunte ao Claude** aparece em cada item. Pressioná-lo primeiro exibe um pop-up com **exatamente** o que será enviado, e nada é enviado até que você pressione **Enviar para o Claude**. O que é enviado: o tipo de item, seu tamanho e contagem de arquivos, e uma pasta resumida (sua pasta de usuário se torna `%USERPROFILE%` ou `~`; apenas nomes de pastas bem conhecidos são mantidos, qualquer outra coisa se torna `…`). Seu nome de usuário, nomes de pastas seus e nomes de arquivos nunca são enviados. O Claude pode pesquisar na web (até 3 pesquisas) e responder o que é, qual programa o criou, o quão seguro é, o que acontece depois e o que fazer primeiro, com as páginas usadas como links que abrem em seu navegador. A resposta é apenas um conselho: nada é marcado ou removido por ele. Cada resposta e cada pesquisa na web custam um pouco em sua própria conta Anthropic.

**Tenha cuidado aqui.** Cada tipo tem seu próprio risco, por exemplo:
- **Lixo:** programas reconstroem isso sozinhos, mas a primeira inicialização após a limpeza pode ser mais lenta (caches, caches de shader), e alguns programas podem precisar carregar coisas novamente. Limpar o cache de um navegador normalmente mantém você conectado (os cookies não são removidos); limpar o cache de um aplicativo de bate-papo (Discord, Slack, Teams) faz com que ele baixe imagens e arquivos novamente à medida que você rola (feche-o primeiro).
- **Restos:** uma pasta pode parecer não utilizada e ainda pertencer a algo: um programa portátil, salvamentos de um jogo, um programa instalado sem uma entrada de desinstalação. Use **Olhar dentro** primeiro.
- **Grande e antigo:** um arquivo antigo ainda pode ser um que você precise (uma imagem de disco, um instalador que você não pode baixar novamente, um vídeo que você nunca fez backup).
- **Duplicatas:** um programa pode precisar de sua própria cópia de um arquivo em sua própria pasta. Remova duplicatas entre seus próprios arquivos (imagens, vídeos, downloads), não dentro de pastas de programas ou jogos.
- **Substituir por links rígidos:** os dados das cópias marcadas são substituídos, não enviados para a Lixeira. Um programa que mais tarde alterar um nome altera todos os nomes. Apenas para arquivos que nunca mudam.
- **Remover definitivamente** (desativado) ignora a Lixeira: nada pode ser recuperado depois disso.

**Nada é removido sem sua lista de arquivos, e nada em uma lista é marcado até que você o marque.** Arquivos removidos vão
para a Lixeira (Linux: o Lixo), a menos que você ative **Configurações → Remover permanentemente** (desativado). O Windows em si exclui
permanentemente um arquivo que não consegue colocar na Lixeira (em um pen drive ou unidade de rede, ou maior que a Lixeira pode
armazenar); aGoldenStorage não decide isso.

- **Lixo:** caches e restos que os programas recriam por conta própria, cada um com seu tamanho: arquivos temporários (apenas os que não são tocados há um dia), downloads do Windows Update, Otimização de Entrega, despejos de memória e relatórios de erro, o despejo completo da memória, o cache de miniaturas, caches de shader gráfico (NVIDIA, AMD, Intel, DirectX), caches do Brave, Chrome e Edge, caches do Firefox e Vivaldi, caches do Discord, Slack e Teams, caches do VS Code, caches de download de desenvolvedores (npm, pip, Yarn), restos de download e caches de shader do Steam, caches web do Steam e do Epic Games Launcher, restos do instalador do driver NVIDIA, logs antigos de configuração do Windows (Linux: o cache de miniaturas, ~/.cache, cache do npm, restos do Steam e caches de shader). Marcar um local
  abre a lista de todos os arquivos que ele contém, todos desmarcados: marque aqueles que deseja remover (**Marcar todos** e uma caixa de pesquisa ajudam).
  Arquivos temporários do Windows, downloads do Windows Update, Otimização de Entrega, o despejo completo da memória, restos do instalador do driver NVIDIA e logs antigos de configuração do Windows precisam de direitos de administrador
  (veja acima); sem eles, são listados, mas não podem ser limpos. A Lixeira / Cesto de Lixo em si não está na lista:
  esvazie-a pelo Windows ou seu gerenciador de arquivos.
- **Restos:** pastas deixadas para trás por coisas que não estão mais instaladas: pastas de jogos do Steam, caches de shader, dados do Proton (os salvamentos podem estar dentro!), downloads inacabados e itens da Oficina de jogos que desapareceram; no Windows, pastas em
  AppData, ProgramData e Program Files que não correspondem a nenhum programa instalado ou entrada do Menu Iniciar (pastas alteradas nos últimos 30 dias são deixadas de fora, a menos que você ative isso). **Examine o interior** antes de remover um: nada é marcado para você.
  No Windows, encontrar programas instalados lê a lista de desinstalação no registro (`reg query`, somente leitura).
- **Grande e antigo:** os arquivos grandes da última varredura, por tamanho e por quanto tempo se passou desde a última modificação, mais instaladores antigos, imagens de disco e arquivos em Downloads. Nada marcado.
- **Duplicatas:** arquivos com o mesmo conteúdo exato (mesmo tamanho, depois os mesmos primeiros 64 KB, depois o arquivo inteiro),
  em uma pasta que você escolhe. Apenas arquivos de 1 MB ou mais são comparados (a tela diz isso; **Configurações → Duplicatas**
  altera isso, até 100 KB). **Manter o mais recente** ou **Manter o mais antigo** marca todos, exceto um de cada, quando você pressiona; nunca permite remover todas as cópias. Links rígidos (um arquivo sob mais de um nome) não são contados como cópias: cada arquivo
  é listado uma vez, e um que tem outros nomes diz que removê-lo não libera nada.
  **Substituir por links rígidos** (Windows e Linux, ao lado de **Remover os escolhidos**) faz com que cada cópia marcada se torne outro nome
  da cópia mantida em seu grupo: um arquivo no disco sob todos os nomes, cada nome em seu lugar. Pergunta primeiro e
  avisa: **apenas para arquivos que são lidos e nunca alterados** (instaladores, imagens, vídeos, músicas, arquivos): uma alteração
  feita por meio de um nome aparece em todos os nomes, e um programa que salva escrevendo um novo arquivo os divide em cópias
  novamente; não para documentos que você edita, salvamentos de jogos, configurações ou bancos de dados. Cada um é verificado novamente (ainda um arquivo simples,
  byte a byte igual); os dados da cópia marcada são substituídos (não movidos para a Lixeira / Cesto de Lixo) e assume as datas da cópia mantida. Apenas na mesma unidade da cópia mantida e em unidades que podem (NTFS, unidades Linux).
  **✦ Recomendar links rígidos** marca as cópias que são adequadas para isso e escreve o porquê em cada grupo. Recomendado: grupos
  onde cada cópia é um arquivo que é apenas lido (vídeos, imagens, músicas, arquivos, instaladores, imagens de disco, PDFs e
  e-books, fontes) e na mesma unidade. Deixado sozinho, com o motivo mostrado: qualquer coisa em uma pasta do Windows ou do programa, dados do jogo
  e do programa (uma atualização pode alterá-lo no local, o que alteraria todas as cópias), cópias em unidades diferentes e
  qualquer coisa que possa ser editada. Mantém a cópia que já tem o maior número de nomes, depois a mais antiga. Só marca:
  nada é substituído até que você pressione **Substituir por links rígidos** e diga sim.
- **Ocultar** (Restos, Grande e antigo, Duplicatas): **Ocultar** em uma linha a exclui das listas a partir de agora, e **Ocultar
  tudo: Seguro / Geralmente seguro / Cauteloso / Não a menos que você saiba** exclui todos os arquivos com essa etiqueta (pressione novamente para
  mostrá-los). **Ocultos (n)** lista o que você ocultou um por um, com uma pesquisa, **Mostrar novamente** e **Mostrar tudo novamente**. Nada
  é oculto até que você faça isso, e ocultar não altera nada no disco.

Não está em aGoldenStorage: limpeza de registro, remoção de aplicativos pré-instalados, pontos de restauração do sistema, Windows.old, o arquivo de paginação e o arquivo de hibernação. Ele não toca em nenhum deles.

## Split

Divide um arquivo grande, ou uma pasta inteira, em partes que podem ser armazenadas em várias unidades, e as recombina posteriormente.
A aba guia o processo passo a passo: **o que dividir**, **tamanho das partes**, **onde salvar as partes**, e então divide. Nada é enviado a lugar algum.

- **Tamanho das partes**: 4 GB (pouco abaixo do que uma chave USB ou cartão de memória FAT32 pode armazenar), 25 GB, **Preencha cada unidade** (uma parte tão grande quanto o espaço livre disponível de cada unidade marcada), um número de partes iguais ou seu próprio tamanho (a partir de 1 MB).
- **Para onde as partes vão**: marque as unidades ou adicione pastas. **Por espaço livre** preenche a primeira e continua com a próxima, **Uniformemente** alterna, **Manualmente** permite que você digite quantas partes cada uma recebe. Uma barra amarela em cada unidade mostra o espaço que as partes ocuparão; 64 MB são sempre deixados livres. Nenhuma unidade é marcada para você.
- **O que é escrito**: em cada unidade, uma pasta `<name>.agsplit` com as partes dessa unidade (`<name>.001`, `<name>.002`…) e um pequeno `agsplit.json` descrevendo todo o conjunto: seu nome, tamanho e checksum SHA-256, e o nome do arquivo, tamanho e checksum SHA-256 de cada parte. Apenas nomes: nenhuma pasta, unidade ou nome de usuário está nele, para que as partes possam ser dadas a outra pessoa como estão. As partes são fatias simples: colocadas de ponta a ponta em ordem, o arquivo é reconstruído, podendo ser juntadas sem este aplicativo (`copy /b` no Windows, `cat` no Linux). Uma pasta é cortada como um fluxo `.tar` padrão (nunca escrito no disco); links dentro dela são omitidos.
- **Seus arquivos divididos**: o aplicativo lembra onde escreveu as partes e procura lá sozinho; **Procure em todas as unidades novamente** também procura em todas as unidades (pastas nomeadas `….agsplit`, até duas pastas de profundidade). Uma unidade que não está conectada mostra as partes ausentes, com onde cada uma foi vista pela última vez neste computador. Caixa de pesquisa; ✕ oculta uma da lista (nada é excluído).
- **Juntar**: cada parte é lida e comparada com seu checksum primeiro; uma parte ausente ou danificada é identificada, com sua posição, antes que qualquer coisa seja escrita. O resultado é comparado com o checksum original e nunca sobrescreve algo que já está lá. **Verificar as partes** faz a leitura sem juntar. **Juntar…** aceita qualquer parte ou `agsplit.json` que você apontar.
- **Opções** (todas desativadas até que você as ative; também em Configurações → Dividir): **Ler as partes novamente após escrevê-las**, **Mover o original para a Lixeira quando terminar** (Linux: a Lixeira; apenas após cada parte ter sido lida e correspondida, caso contrário, o original nunca é tocado), **Abrir a pasta das partes quando terminar**.
- Interromper uma divisão remove as partes escritas até o momento. **Excluir as partes…** pergunta primeiro.
- Ainda não implementado: uma senha, compactar primeiro, uma parte de reparo e mover partes entre unidades a partir do aplicativo.

## O que funciona apenas como administrador

Tudo funciona sem direitos de administrador. Como administrador (feche aGoldenStorage, clique com o botão direito nele e escolha **Executar como administrador**, ou o botão **Executar como administrador** do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) no seu cartão), aGoldenStorage também pode:

- **Leitura rápida do disco** (Configurações → Lendo os discos → Rápido): a tabela de arquivos de um disco NTFS inteiro é lida diretamente (um disco inteiro em segundos).
- **Limpar** arquivos temporários do Windows, downloads do Windows Update, o cache de Otimização de Entrega, o despejo completo de memória (`MEMORY.DMP`), restos do instalador do driver NVIDIA e os logs antigos de configuração do Windows.
- **Ler as pastas que apenas administradores podem abrir**, para que o Space as conte também.

## Configurações

Cada opção começa ativada: Space também inclui a lista de pesquisa, Manter as listas de pesquisa atualizadas, Remover definitivamente, mostrar restos usados nos últimos 30 dias, Minimizar e Fechar para a bandeja do sistema, Iniciar com o Windows (Linux: Iniciar quando eu fizer login), Perguntar antes de sair, Verificar atualizações quando o aplicativo abrir e Instalar imediatamente quando eu pressionar Verificar atualizações. O tema segue a configuração clara ou escura do seu sistema até que você escolha um. **Lendo os discos** está em **Normal** (Rápido funciona apenas como administrador). **Configurações → Claude** está vazio: sem chave, sem Perguntar ao Claude, nada enviado.

Configurações → **Pasta deste aplicativo** mostra onde o aplicativo está, com **Abrir**.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (suas configurações, scans salvos, listas de pesquisa do Find, sua chave de API do Claude se você adicionar uma), `Files` (arquivos que você escolhe salvar, a menos que escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenStorage`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves (sua chave de API do Claude) são mantidas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  keyring do sistema (sem um keyring: apenas enquanto o app está em execução, então você a insere novamente na próxima vez).
  Uma chave de uma versão anterior mantida em texto simples é criptografada na primeira vez que é lida.
- **A IA permanece fora de vista até que você queira.** Configurações → **Mostrar recursos de IA** começa desativado: até que você o ative, nada sobre IA aparece em lugar algum no app, cada configuração de IA está desativada e nada é enviado para uma IA.
- **Download:** `aGoldenStorage.exe` (Windows) ou `aGoldenStorage.AppImage` (Linux, permita que ele seja executado com `chmod +x`) de
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), ou instale-o de [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nada para instalar.

## O que ele escreve neste computador

Enquanto o app está rodando, ele verifica cerca de duas vezes por segundo por dois pequenos arquivos de nota em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Forçar o fechamento** (a cópia aberta então fecha da maneira normal), e `raise.txt`, deixado por aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a nota e não lê nada dela; ele também exclui um arquivo restante quando inicia. Nada é enviado online.

- Suas configurações (com a lista de arquivos e pastas que você escolheu ocultar em Limpar: seus caminhos completos, mantidos apenas aqui e enviados a lugar nenhum, nem mesmo com **Pergunte ao Claude**), scans salvos, listas de pesquisa do Find (`find\`) e sua chave de API do Claude se você adicionar uma (criptografada), em sua pasta `Settings`
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Arquivos que você escolhe salvar vão para
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) a menos que você escolha outra pasta.
- **Seus arquivos, somente quando você pedir:** limpeza (Lixeira por padrão) e **Substituir por links rígidos** (os dados das cópias marcadas são substituídos).
- **Dividir, somente quando você pedir:** as partes e seu `agsplit.json`, em uma pasta `<name>.agsplit` em cada unidade ou pasta que você marcou; o arquivo unido, onde você escolher. O que o app lembra sobre eles está em sua pasta `Settings`, neste computador apenas e enviado a lugar nenhum (`split.json`): as pastas onde as partes foram escritas ou encontradas, as pastas que você adicionou à lista, os arquivos divididos que você ocultou e a pasta onde cada parte foi vista pela última vez (para que uma parte em uma unidade que não está conectada possa ser nomeada com seu local). **Excluir as partes…** remove as anotações desse conjunto também.
- Iniciar com Windows (somente se você ativar): uma entrada na lista de "executar na inicialização" da sua conta Windows.

## O que ele se conecta

- **GitHub**, apenas quando você pressiona **Verificar atualizações** (ou ativa a verificação automática): `github.com`, onde o endereço de "última versão" desta página aponta (a versão mais recente) e, quando você escolhe atualizar, o link de download direto do arquivo. O GitHub não conta nenhum dos dois para seu limite de uso por hora.
- **Anthropic** (`api.anthropic.com`), somente se você adicionou sua própria chave de API Claude e pressiona **Perguntar ao Claude**, depois **Enviar para Claude**: o texto mostrado na janela pop-up, com sua chave. Nada mais, e nunca sozinho.
- Um link de origem abaixo da resposta do Claude abre no seu navegador apenas quando você clica nele.
- **O cartão e a barra aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra aGoldenHub na parte inferior do aplicativo** (desativado por padrão) adiciona uma barra que passa por eles. Ambos são links simples: nada é carregado ou enviado até que você clique em um.

## Programas que ele inicia

No script, e apenas Windows PowerShell para **Forçar o fechamento** após seu **Sim** (veja Pop-ups e janelas de comando). No Windows: `agsread.exe` para cada leitura (o leitor próprio do app, copiado do app para `C:\Users\<you>\aGolden\aGoldenStorage\bin` e verificado com seu SHA-256 antes de cada inicialização, construído a partir de
`desktop/helper/AgsRead.cs` com o compilador C# que vem com o Windows: ele apenas lê o tamanho dos arquivos, sem uma janela;
com **Rápido** e direitos de administrador, ele abre a unidade somente leitura para ler sua tabela de arquivos) e quando a aba Dividir lista as unidades (`agsread.exe drives`: a letra, nome, tamanho, espaço livre e sistema de arquivos de cada unidade; nada nas unidades é aberto), `net.exe session` uma vez (o app está rodando como administrador?), `reg.exe query`
(somente leitura, para Restos), ambos sem uma janela e, apenas quando você escolher atualizar, uma janela de comando visível
("Atualizando aGoldenStorage", anunciado primeiro por um pop-up no app) que espera o app fechar, coloca o novo .exe no lugar do antigo e o inicia. No Linux: `df` (as unidades) e `flatpak list` (para Restos).

## Removendo

> ⚠️ **Restaurar o app** e **Desinstalar** não podem ser desfeitos: eles excluem suas análises salvas, listas de pesquisa do Find e suas configurações, incluindo sua chave de API do Claude. **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo.

**No app:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Restaurar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e o início com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Arquivos que você salvou permanecem**, a menos que você marque **Excluir também meus arquivos salvos (N arquivos, X MB)** (desmarcado por padrão). Uma pasta que
  você escolheu permanece sempre. A pasta do app só é excluída se não houver nada nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenStorage.exe` onde quer que você o tenha colocado, então `C:\Users\<you>\aGolden\aGoldenStorage`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenStorage.AppImage`, então `~/aGolden/aGoldenStorage`. Se você ativou *Iniciar ao fazer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida no seu gerenciador de chaves do sistema permanece lá até que você a remova
com o app de gerenciamento de chaves da sua área de trabalho.

## Pop-ups e janelas de comando

Toda pergunta e mensagem é uma pop-up própria do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e uma pop-up interna avisa antes, explicando o que faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows aguarda o fechamento do app, coloca a nova versão no lugar do .exe antigo, abre o app novamente e se fecha), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app for fechado).

**Forçar fechamento** (oferecido ao abrir uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, uma pop-up informa isso e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fechar essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (exibida quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar essa caixa e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhuma outra pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam a cada vez.

## Verificando por si mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada lançamento nomeia o commit e vincula ao build exato.
- **Atestações assinadas:** O GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a sua análise no VirusTotal (aproximadamente 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.

## Compile você mesmo

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md).

## Licença

MIT, veja [LICENSE](LICENSE). Um projeto pessoal, fornecido como está, sem garantia.
