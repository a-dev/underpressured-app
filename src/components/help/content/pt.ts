import { siteConfig } from "../../../shared/config/site";
import type { Section } from "./types";

export const meta = {
  title: "Ajuda do Underpressured: predefinições, formatos e para onde vão os arquivos",
  description:
    "Como usar o Underpressured no Mac: predefinições, Substituir originais e Exportar cópias, formatos compatíveis, resultados, ajustes, atalhos e o que cada mensagem significa.",
  socialTitle: "Ajuda do Underpressured",
  socialDescription:
    "Saiba como o Underpressured comprime, converte e redimensiona imagens no seu Mac, e o que fazer quando uma imagem é pulada ou falha.",
} as const;

export const intro = {
  title: "Ajuda do Underpressured",
  whatsNew: {
    text: `Novidades da versão ${siteConfig.currentVersion} →`,
    href: "/#whats-new",
  },
  navLabel: "Tópicos da ajuda",
  pendingScreenshot: "Captura de tela em breve:",
} as const;

export const sections: readonly Section[] = [
  {
    id: "how-it-works",
    title: "Como funciona",
    blocks: [
      {
        type: "p",
        text: "Escolha uma predefinição, decida para onde vão os resultados e solte imagens ou pastas na janela. O Underpressured percorre as pastas, pula o que não consegue ler e processa várias imagens ao mesmo tempo dentro de um limite fixo de memória. Você pode continuar soltando arquivos enquanto ele trabalha.",
      },
      {
        type: "shot",
        name: "04-processing",
        alt: "A janela do Underpressured durante um lote. JPEG equilibrado e Exportar cópias estão selecionados, e cada foto concluída mostra o tamanho antigo, o novo e a porcentagem economizada. O rodapé mostra 11 de 19 e 13,8 MB economizados.",
      },
      { type: "p", text: "Há várias formas de adicionar imagens:" },
      {
        type: "list",
        items: [
          "Solte arquivos ou pastas na janela ou no ícone do app no Dock.",
          "Clique na janela vazia ou escolha Arquivo > Abrir… (<kbd>⌘O</kbd>).",
          "No Finder, clique numa imagem com a tecla Control pressionada e escolha Abrir com > Underpressured.",
        ],
      },
      {
        type: "p",
        text: "Cada vez que você solta algo, nasce um lote. O lote guarda a predefinição e o destino selecionados naquela hora. Então dá para soltar uma pasta com Web, trocar para Pequena e soltar a próxima enquanto a primeira ainda está rodando.",
      },
      {
        type: "p",
        text: 'Dentro de uma pasta que você soltou, o app pula arquivos ocultos, links simbólicos e pacotes como os de apps. Também pula arquivos que não são imagens e os conta no resumo. Um arquivo oculto que você solta sozinho é processado. Se um arquivo já estiver aguardando ou em processamento, a segunda cópia é pulada com a mensagem "Já está na fila".',
      },
      {
        type: "p",
        text: "Enquanto as imagens são processadas, o app impede que o Mac entre em repouso por inatividade.",
      },
      { type: "h3", text: "Cancelar e sair" },
      {
        type: "p",
        text: "Clique em Cancelar no rodapé ou pressione <kbd>⌘.</kbd> para parar a fila inteira, incluindo a leitura de uma pasta em andamento. As imagens já prontas mantêm os resultados. Uma imagem que está sendo salva termina de ser salva. O app apaga os arquivos temporários que ficaram pela metade.",
      },
      {
        type: "p",
        text: "Fechar a janela encerra o app. Se ainda houver imagens em processamento, o app pergunta antes. <kbd>Return</kbd> escolhe Cancelar e sair, e <kbd>Esc</kbd> mantém o app rodando.",
      },
    ],
  },
  {
    id: "presets",
    title: "Predefinições",
    blocks: [
      {
        type: "p",
        text: "Uma predefinição é um conjunto de ajustes de processamento com nome. As etiquetas no topo da janela são suas predefinições, e a azul é a ativa. Cada predefinição guarda estes ajustes:",
      },
      {
        type: "list",
        items: [
          "Formato de saída. Original mantém JPEG como JPEG e PNG como PNG. JPEG e PNG convertem todas as imagens para esse formato.",
          "Qualidade, de 0 a 100. Qualidade mais alta mantém mais detalhes, e qualidade mais baixa gera arquivos menores.",
          "Sem perdas, que ignora a Qualidade e mantém os dados da imagem intactos quando o formato permite.",
          "Uma regra de redimensionamento que limita a largura, a altura ou o lado maior.",
          "Manter metadados, que mantém os dados EXIF, GPS, IPTC e XMP. Sem essa opção, o app os remove.",
        ],
      },
      {
        type: "p",
        text: "O destino não faz parte da predefinição. Você o define uma vez na barra abaixo das predefinições, como explica [Para onde vão os arquivos](#where-files-go).",
      },
      {
        type: "shot",
        name: "03-preset-popover",
        alt: "O editor da predefinição Capturas de tela PNG: nome, Formato de saída em PNG, controle de Qualidade em 70, caixa Sem perdas, Regra de redimensionamento em Nenhum, Manter metadados marcado e os botões Duplicar e Apagar.",
      },
      { type: "h3", text: "Predefinições iniciais" },
      {
        type: "p",
        text: "O app vem com quatro predefinições, e JPEG equilibrado fica ativa na primeira vez que você o abre.",
      },
      {
        type: "table",
        table: {
          caption: "Predefinições iniciais",
          columns: ["Predefinição", "Qualidade", "Lado maior", "Saída", "Metadados"],
          rows: [
            ["JPEG equilibrado", "80", "Sem limite", "JPEG", "Removidos"],
            ["Web", "80", "2048 px", "Original", "Removidos"],
            ["Pequena", "60", "1080 px", "Original", "Removidos"],
            ["Capturas de tela PNG", "70", "Sem limite", "PNG", "Mantidos"],
          ],
        },
      },
      {
        type: "p",
        text: "Web e Pequena usam Original, então só aceitam arquivos JPEG e PNG. Para HEIC, WebP e outros formatos, use JPEG equilibrado ou Capturas de tela PNG, ou mude o formato de saída de uma predefinição para JPEG ou PNG.",
      },
      { type: "h3", text: "Editar e organizar predefinições" },
      {
        type: "list",
        items: [
          "Clique numa predefinição para ativá-la. Clique de novo na predefinição ativa, ou escolha Predefinições > Editar predefinição ativa…, para abrir o editor. As mudanças valem na hora.",
          "Clique em <kbd>+</kbd> para copiar a predefinição ativa. A cópia vira a ativa, então você pode renomeá-la e mudar os ajustes.",
          "Use Duplicar e Apagar na parte de baixo do editor.",
          "Arraste uma predefinição para outra posição ou escolha Mover para cima ou Mover para baixo no menu de contexto dela ou no menu Predefinições.",
          "Pressione <kbd>⌘1</kbd> a <kbd>⌘9</kbd> para trocar para uma das nove primeiras predefinições.",
        ],
      },
      {
        type: "p",
        text: "Você pode ter até 20 predefinições, e duas podem ter o mesmo nome. O app sempre mantém pelo menos uma. Editar uma predefinição não muda as imagens que já estão na fila.",
      },
      {
        type: "p",
        text: "Desfazer (<kbd>⌘Z</kbd>) e Refazer (<kbd>⇧⌘Z</kbd>) valem para qualquer mudança nas predefinições: adicionar, duplicar, apagar, mover e editar um ajuste. Arrastar o controle de Qualidade uma vez conta como um passo. O histórico dura até você encerrar o app.",
      },
      {
        type: "p",
        text: "Para voltar às quatro iniciais, abra Ajustes > Geral e clique em Redefinir predefinições…. Isso remove as predefinições que você criou e não pode ser desfeito.",
      },
      { type: "h3", text: "Redimensionamento" },
      {
        type: "p",
        text: "Escolha Largura máxima, Altura máxima ou Lado maior máximo e informe um limite em pixels. As imagens mantêm a proporção e nunca aumentam, então uma imagem pequena passa com o tamanho que tem. A linha mostra as dimensões antigas e as novas.",
      },
      { type: "h3", text: "O que o Sem perdas faz" },
      {
        type: "list",
        items: [
          "Um PNG mantém cada pixel. Só o arquivo fica menor.",
          "Um JPEG que não é redimensionado é regravado sem ser decodificado, então os dados da imagem ficam exatamente iguais.",
          "Um JPEG redimensionado, ou uma imagem convertida para JPEG, não tem como ficar exatamente igual. O app salva sem perda visual de qualidade e avisa isso na linha.",
          "JPEG não tem transparência, então as áreas transparentes continuam ficando brancas.",
        ],
      },
    ],
  },
  {
    id: "where-files-go",
    title: "Para onde vão os arquivos",
    blocks: [
      {
        type: "p",
        text: "A barra abaixo das predefinições alterna entre Substituir originais e Exportar cópias. A mudança vale para as próximas imagens que você adicionar, não para as que já estão na fila.",
      },
      {
        type: "shot",
        name: "09-replace-originals",
        alt: "Substituir originais está selecionado na barra abaixo das predefinições, e a caixa Mover original para o Lixo está ativada.",
      },
      { type: "h3", text: "Substituir originais" },
      {
        type: "p",
        text: 'A imagem comprimida é salva no lugar da original, com o mesmo nome. Ative Mover original para o Lixo se quiser guardar os originais no Lixo em vez de sobrescrevê-los. Alguns discos de rede e discos externos não têm Lixo. Nesses discos, a imagem falha com a mensagem "Não há Lixo neste volume" e o original fica onde está.',
      },
      {
        type: "p",
        text: "Quando uma predefinição converte o formato, o app salva `foto.jpg` ao lado de `foto.heic` e depois remove `foto.heic` ou o move para o Lixo.",
      },
      { type: "h3", text: "Exportar cópias" },
      {
        type: "p",
        text: "Os originais ficam como estão, e os resultados vão para uma pasta de exportação que você escolhe. Quando você solta uma pasta, as subpastas são mantidas dentro da pasta de exportação. Arquivos adicionados avulsos vão direto para a raiz da pasta de exportação. O app não percorre a pasta de exportação, mesmo que ela esteja dentro de uma pasta que você soltou.",
      },
      {
        type: "p",
        text: 'O botão de pasta ao lado de Exportar cópias abre um menu com Escolher outra pasta…, Mostrar no Finder e Esquecer pasta. Esquecer pasta volta para Substituir originais. Se a pasta de exportação estiver num disco desconectado, as imagens falham com a mensagem "Pasta de exportação indisponível". Reconecte o disco ou escolha outra pasta.',
      },
      {
        type: "shot",
        name: "11-export-folder-menu",
        alt: "A janela do Underpressured com JPEG equilibrado e Exportar cópias selecionados. O menu Pasta de exportação: Optimized está aberto e mostra Escolher outra pasta…, Mostrar no Finder e Esquecer pasta.",
      },
      {
        type: "p",
        text: "Se a pasta de exportação já tiver um arquivo com o mesmo nome, o novo arquivo ganha um número, como em `foto-2.jpg`. O app só sobrescreve um arquivo inalterado que ele mesmo exportou antes, nunca outro arquivo seu.",
      },
      {
        type: "p",
        text: "Uma imagem que já está no menor tamanho possível é copiada sem alterações para a pasta de exportação, para que a pasta fique completa. Arquivos não compatíveis não são copiados.",
      },
      { type: "h3", text: "Como os arquivos são salvos" },
      {
        type: "p",
        text: 'O app grava cada resultado primeiro num arquivo temporário. Logo antes de salvar, ele confere se o original mudou desde o início do processamento. Se outro app editou o original nesse meio-tempo, a imagem falha com a mensagem "O arquivo mudou durante o processamento" e os dois arquivos ficam como estavam. Os arquivos salvos mantêm as datas, as etiquetas do Finder e as permissões do original.',
      },
      { type: "h3", text: "Acesso a pastas na versão da Mac App Store" },
      {
        type: "p",
        text: 'A versão da Mac App Store roda no sandbox do macOS. Quando você solta um único arquivo, o macOS deixa o app alterar esse arquivo, mas não criar arquivos novos na pasta dele. Uma conversão como HEIC para JPEG cria um arquivo novo, então o app primeiro pede acesso à pasta. Clique em Conceder acesso. Se você cancelar, as conversões nessa pasta falham com a mensagem "Sem permissão para acessar este arquivo ou pasta".',
      },
      {
        type: "p",
        text: "O app não pede acesso quando você solta uma pasta inteira, quando usa Exportar cópias ou quando o formato não muda. Ele pede acesso à pasta de exportação uma única vez, se não conseguir gravar na pasta que você usava antes, por exemplo depois de trocar a versão do GitHub pela da App Store.",
      },
      {
        type: "shot",
        name: "12-grant-access",
        alt: "Um painel de pastas com o texto \"Para salvar as imagens convertidas ao lado dos originais, o Underpressured precisa de acesso a 'Trip photos'.\" Ele mostra três arquivos HEIC na pasta Trip photos e os botões Cancelar e Conceder acesso.",
      },
    ],
  },
  {
    id: "formats",
    title: "Formatos e codecs",
    blocks: [
      {
        type: "p",
        text: "O Underpressured lê sete formatos e salva em JPEG ou PNG. A saída depende do formato de saída da predefinição:",
      },
      {
        type: "table",
        table: {
          caption: "Formato de saída por formato de entrada",
          columns: ["Você solta", "Original", "JPEG", "PNG"],
          rows: [
            ["JPEG", "JPEG", "JPEG", "PNG"],
            ["PNG", "PNG", "JPEG, áreas transparentes ficam brancas", "PNG"],
            [
              "HEIC, WebP, TIFF, AVIF, JPEG XL",
              "Pulada, com uma dica para converter",
              "JPEG",
              "PNG",
            ],
          ],
        },
      },
      {
        type: "p",
        text: 'Com Original, uma imagem HEIC ou WebP é pulada com uma mensagem como "Ainda não é possível salvar no formato HEIC. Escolha JPEG ou PNG para converter a imagem". Escolha uma predefinição que salve JPEG ou PNG e solte a imagem de novo.',
      },
      {
        type: "shot",
        name: "13-conversion-hint",
        alt: "A lista de arquivos com a predefinição Web, que mantém o formato original. Três fotos HEIC aparecem como Pulada, cada uma com a dica de escolher JPEG ou PNG para converter.",
      },
      {
        type: "p",
        text: "GIF, arquivos RAW de câmera, imagens animadas e TIFFs de várias páginas não são compatíveis. Eles aparecem como pulados, com o motivo na linha.",
      },
      {
        type: "p",
        text: "Um arquivo convertido ganha a extensão `.jpg` ou `.png`. Com Original, a extensão continua a mesma, então `IMG_0042.JPG` mantém as letras maiúsculas.",
      },
      { type: "h3", text: "Codecs" },
      {
        type: "list",
        items: [
          "Os arquivos JPEG são salvos com o [jpegli], um codificador JPEG do Google. Ele grava JPEGs progressivos na qualidade da predefinição.",
          'O PNG com perdas usa o quantizr para reduzir o número de cores. O app só fica com a versão reduzida se ela ficar acima da qualidade mínima definida pela Qualidade. Se não ficar, o PNG mantém todas as cores e a linha mostra "todas as cores mantidas". Com Qualidade 98 ou mais, a saída PNG é sem perdas.',
          "O PNG sem perdas usa o [oxipng], que deixa o arquivo menor sem mudar nenhum pixel.",
          "O redimensionamento usa o vImage da Apple com um filtro Lanczos em luz linear.",
        ],
      },
      {
        type: "p",
        text: "A [página de benchmarks](/benchmarks) compara esses codecs com o ImageIO da Apple em fotos e capturas de tela reais.",
      },
      { type: "h3", text: "Cor e metadados" },
      {
        type: "p",
        text: 'O app mantém o perfil de cor de cada imagem. Quando recodifica uma imagem CMYK, converte para sRGB. Só o PNG sem perdas mantém 16 bits por canal de cor. Os mapas de ganho HDR são removidos, e a linha mostra "HDR removido".',
      },
      {
        type: "p",
        text: "As fotos ficam na orientação certa, mantendo ou não os metadados. Quando o app altera os pixels, ele gira a imagem de acordo com a orientação registrada pela câmera.",
      },
    ],
  },
  {
    id: "results",
    title: "Resultados e pré-visualizações",
    blocks: [
      {
        type: "p",
        text: "Cada linha mostra uma pré-visualização, o nome e a pasta do arquivo, o tamanho antes e depois e a variação em porcentagem. A maioria das linhas mostra um número negativo, que é a parte do tamanho original que você economizou. Um número positivo quer dizer que o arquivo aumentou, o que pode acontecer quando você converte ou redimensiona.",
      },
      {
        type: "shot",
        name: "07-missing-output",
        alt: "Resultados de uma pasta de fotos de viagem. Cada linha tem uma miniatura, o tamanho antes e depois e a porcentagem economizada. Uma linha tem um ícone de informação cinza porque o arquivo dela foi movido.",
      },
      {
        type: "p",
        text: "Até a pré-visualização ficar pronta, o espaço no início da linha mostra o status:",
      },
      {
        type: "table",
        table: {
          caption: "Ícones de status das linhas",
          columns: ["Ícone", "Significado"],
          rows: [
            ["Relógio", "Aguardando"],
            ["Indicador girando", "Processando"],
            ["Miniatura", "Otimizada"],
            ["Miniatura apagada", "Pulada, já otimizada com estes ajustes"],
            ["Círculo cinza", "Pulada por outro motivo, ou cancelada"],
            ["Alerta laranja", "Falha. O motivo aparece no lado direito da linha."],
            [
              "Ícone de informação cinza",
              "O arquivo salvo foi movido ou apagado depois do processamento.",
            ],
          ],
        },
      },
      {
        type: "p",
        text: "Para desativar as pré-visualizações, abra Ajustes > Geral e desative Mostrar pré-visualizações na lista de arquivos.",
      },
      { type: "h3", text: "Resumo e filtros" },
      {
        type: "p",
        text: "Quando a fila termina, o rodapé mostra o número de imagens e o espaço total economizado. Clique em Otimizadas, Puladas, Com falha ou Canceladas para ver só essas linhas.",
      },
      {
        type: "shot",
        name: "08-filter-failed",
        alt: "A lista de arquivos filtrada para arquivos com falha. Uma linha, damaged.jpg, mostra um alerta laranja e o motivo da falha.",
      },
      { type: "h3", text: "Abrir, Quick Look e Mostrar no Finder" },
      {
        type: "list",
        items: [
          "Pressione <kbd>Espaço</kbd> para ver os arquivos selecionados no Quick Look. As setas percorrem a lista enquanto o Quick Look está aberto.",
          "Pressione <kbd>Return</kbd> ou clique duas vezes para abrir os arquivos.",
          "Clique numa linha com a tecla Control pressionada e escolha Mostrar no Finder.",
        ],
      },
      {
        type: "p",
        text: "Esses comandos usam o arquivo comprimido. Numa imagem pulada, usam a cópia exportada ou o original. Clique com <kbd>⌘</kbd> ou <kbd>⇧</kbd> pressionado para selecionar várias linhas.",
      },
      { type: "h3", text: "Já está ideal e já está otimizada" },
      {
        type: "p",
        text: 'Se o arquivo comprimido não ficar menor e o formato e as dimensões não mudarem, o app mantém o original e marca a linha como "Já está ideal".',
      },
      {
        type: "p",
        text: 'Cada arquivo que o app salva recebe uma marca de otimização com os ajustes usados. Se você soltar o mesmo arquivo com os mesmos ajustes, o app pula o arquivo com a mensagem "Já está otimizada com estas configurações". Se o arquivo mudou desde então, ou se você trocar os ajustes, ele é processado de novo.',
      },
      { type: "h3", text: "Limpar" },
      {
        type: "p",
        text: "Limpar esvazia a lista quando nada está sendo processado. Não altera nenhum arquivo e não pode ser desfeito.",
      },
    ],
  },
  {
    id: "settings",
    title: "Ajustes",
    blocks: [
      {
        type: "p",
        text: "Escolha Underpressured > Ajustes… ou pressione <kbd>⌘,</kbd>.",
      },
      {
        type: "shot",
        name: "10-settings-general",
        alt: "Ajustes, aba Geral: uma nota sobre o Idioma, três opções de Notificações e a opção Mostrar pré-visualizações na lista de arquivos.",
      },
      { type: "h3", text: "Geral" },
      {
        type: "list",
        items: [
          "Notificar quando o processamento terminar envia uma notificação quando tudo o que você adicionou fica pronto. Na primeira vez, o macOS pede permissão. Se as notificações estiverem bloqueadas, o app mostra um botão que abre os Ajustes do Sistema.",
          "Notificar somente quando o Underpressured estiver em segundo plano vem ativado. Desative para receber notificações mesmo com o app em primeiro plano.",
          "Fazer o ícone do Dock saltar quando o processamento terminar vem desativado. O ícone salta uma vez, e só com o app em segundo plano. Funciona com as notificações ativadas ou não.",
          "Mostrar pré-visualizações na lista de arquivos vem ativado.",
          "Redefinir predefinições… substitui todas as predefinições pelas quatro iniciais.",
        ],
      },
      {
        type: "p",
        text: "Chega uma notificação por execução. Uma execução dura até tudo o que você adicionou ficar pronto, então soltar vários lotes em seguida gera uma única notificação. A versão do GitHub também tem uma seção Atualizações nesta aba.",
      },
      { type: "h3", text: "Suporte" },
      {
        type: "p",
        text: "A aba Suporte tem links para este site, o e-mail de suporte, as issues no GitHub, as contribuições com traduções e a Política de privacidade.",
      },
      {
        type: "shot",
        name: "14-settings-support",
        alt: "Ajustes, aba Suporte. Em Obter ajuda: Documentação (underpressured.app), E-mail (support@underpressured.app), Relatar um problema no GitHub…, uma nota sobre traduções com Contribuir com uma tradução… e Política de Privacidade.",
      },
    ],
  },
  {
    id: "privacy-and-updates",
    title: "Privacidade e atualizações",
    blocks: [
      {
        type: "p",
        text: "O Underpressured processa todas as imagens no seu Mac. Ele não envia imagens, não pede conta e não coleta analytics. Os detalhes estão na [Política de privacidade](/privacy).",
      },
      { type: "h3", text: "Mac App Store ou GitHub" },
      {
        type: "p",
        text: "As duas versões têm os mesmos recursos. A versão da Mac App Store roda no sandbox, por isso às vezes pede acesso a pastas, e se atualiza pela App Store. A versão do GitHub se atualiza sozinha.",
      },
      {
        type: "p",
        text: "Na primeira vez que você abre a versão da Mac App Store, ela puxa as predefinições e os ajustes da versão do GitHub. Depois disso, a versão do GitHub volta aos ajustes padrão. Escolha a pasta de exportação mais uma vez na versão da Mac App Store para que ela possa gravar lá.",
      },
      { type: "h3", text: "Atualizações na versão do GitHub" },
      {
        type: "p",
        text: "O app só busca atualizações se você permitir a busca automática ou quando você escolhe Underpressured > Buscar atualizações…. Ele lê um feed no GitHub Pages e baixa do GitHub Releases. Sempre pergunta antes de instalar. Se houver imagens em processamento, espera a fila terminar para instalar e reiniciar.",
      },
      {
        type: "shot",
        name: "15-settings-updates",
        alt: "Ajustes, aba Geral na versão do GitHub, rolada até o fim. Abaixo de Lista de arquivos e Presets, a seção Atualizações tem a opção Buscar atualizações automaticamente ativada e um botão Buscar atualizações….",
      },
    ],
  },
  {
    id: "languages",
    title: "Idiomas",
    blocks: [
      {
        type: "p",
        text: "O Underpressured está disponível em inglês, espanhol, português do Brasil, alemão, francês, árabe, japonês e chinês simplificado. Ele usa o idioma do seu Mac e, se não houver tradução, usa inglês.",
      },
      { type: "p", text: "Para usar outro idioma só no Underpressured:" },
      {
        type: "list",
        items: [
          "Abra o menu Apple > Ajustes do Sistema > Geral > Idioma e Região.",
          "Em Aplicativos, clique em <kbd>+</kbd> e escolha o Underpressured e um idioma.",
          "Se o idioma não mudar na hora, encerre e abra o Underpressured de novo.",
        ],
      },
      {
        type: "p",
        text: "O app não tem um ajuste de idioma próprio. Ajustes > Geral mostra qual idioma o macOS escolheu. Os nomes das predefinições iniciais seguem o idioma, mas as predefinições que você criou ou renomeou mantêm os nomes.",
      },
      {
        type: "p",
        text: "As traduções foram feitas com ferramentas de IA e ainda não passaram por revisão de falantes nativos. Se uma palavra parecer errada, abra Ajustes > Suporte e clique em Contribuir com uma tradução….",
      },
    ],
  },
  {
    id: "shortcuts",
    title: "Atalhos de teclado",
    blocks: [
      {
        type: "table",
        table: {
          caption: "Atalhos de teclado",
          columns: ["Atalho", "Ação"],
          rows: [
            ["<kbd>⌘O</kbd>", "Escolher arquivos ou pastas"],
            ["<kbd>⌘1</kbd> a <kbd>⌘9</kbd>", "Trocar para uma das nove primeiras predefinições"],
            ["<kbd>⌘Z</kbd>", "Desfazer uma mudança na predefinição"],
            ["<kbd>⇧⌘Z</kbd>", "Refazer uma mudança na predefinição"],
            ["<kbd>⌘.</kbd>", "Cancelar a fila"],
            ["<kbd>Espaço</kbd>", "Ver os arquivos selecionados no Quick Look"],
            ["<kbd>Return</kbd>", "Abrir os arquivos selecionados"],
            ["<kbd>↑</kbd> <kbd>↓</kbd>", "Percorrer a lista de arquivos"],
            ["<kbd>⌘,</kbd>", "Abrir os Ajustes"],
            ["<kbd>⌘?</kbd>", "Abrir a Ajuda do Underpressured"],
          ],
        },
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Solução de problemas",
    blocks: [
      {
        type: "p",
        text: "Quando uma imagem é pulada ou falha, a linha diz o motivo. Filtre a lista por Puladas ou Com falha para ver só essas linhas.",
      },
      {
        type: "table",
        table: {
          caption: "Mensagens e o que fazer",
          cellWrap: "wrap",
          columns: ["Mensagem", "O que fazer"],
          rows: [
            [
              "Já está na fila",
              "O mesmo arquivo já está aguardando ou em processamento. Não precisa fazer nada.",
            ],
            [
              "Já está ideal",
              "Não deu para gerar um arquivo menor com esses ajustes, então o original fica. Tente uma qualidade mais baixa ou uma regra de redimensionamento.",
            ],
            [
              "Já está otimizada com estas configurações",
              "O Underpressured já salvou este arquivo antes com os mesmos ajustes. Mude a predefinição para processá-lo de novo.",
            ],
            [
              "Ainda não é possível salvar no formato HEIC. Escolha JPEG ou PNG para converter a imagem",
              "A predefinição usa Original. Escolha uma predefinição que salve JPEG ou PNG.",
            ],
            [
              "Não compatível: GIF",
              "GIF, RAW, imagens animadas e TIFFs de várias páginas não são compatíveis.",
            ],
            [
              "Não foi possível ler esta imagem",
              "O macOS não consegue decodificar o arquivo. Ele pode estar danificado. Tente abri-lo no Pré-Visualização.",
            ],
            [
              "O arquivo mudou durante o processamento",
              "Outro app alterou o original. Solte o arquivo de novo quando esse app terminar.",
            ],
            [
              "O arquivo ou a pasta não existe mais",
              "O arquivo foi movido ou apagado antes de ser processado.",
            ],
            [
              "Pasta de exportação indisponível",
              "A pasta de exportação sumiu ou o disco dela está desconectado. Reconecte o disco ou escolha outra pasta.",
            ],
            [
              "Sem permissão para acessar este arquivo ou pasta",
              "Na versão da Mac App Store, solte a pasta em vez do arquivo ou clique em Conceder acesso quando o app pedir. Fora isso, confira as permissões do arquivo no Finder.",
            ],
            [
              "Não há Lixo neste volume",
              "Este disco não tem Lixo. Desative Mover original para o Lixo ou use Exportar cópias.",
            ],
            [
              "Espaço em disco insuficiente",
              "Libere espaço no disco de destino e solte os arquivos de novo.",
            ],
            [
              "A saída foi salva, mas não foi possível remover o original",
              "O arquivo convertido foi salvo, mas o original continua lá. Apague o arquivo manualmente.",
            ],
            [
              "Não foi possível manter a qualidade JPEG sem perdas",
              "Tente de novo. Se continuar acontecendo, desative Sem perdas.",
            ],
            [
              "Não foi possível codificar esta imagem (erro do codec)",
              "Tente de novo. Se continuar acontecendo, mande a imagem para o suporte.",
            ],
          ],
        },
      },
      { type: "h3", text: "Um arquivo aumentou" },
      {
        type: "p",
        text: "O app só mantém o original automaticamente quando o formato e as dimensões não mudam. Uma conversão, por exemplo de um PNG pequeno para JPEG ou de HEIC para PNG, pode gerar um arquivo maior, e aí a linha mostra uma porcentagem positiva. Tente o outro formato de saída ou use Exportar cópias para que o original fique.",
      },
      { type: "h3", text: "Alguns arquivos não apareceram" },
      {
        type: "p",
        text: 'Arquivos que não são imagens, arquivos ocultos e links simbólicos dentro de uma pasta que você soltou ficam de fora de propósito. O resumo conta os arquivos ignorados. Se o app não conseguiu abrir algo que você soltou, o rodapé mostra "Não foi possível ler alguns caminhos". Clique na mensagem para ver quais caminhos e por quê.',
      },
      { type: "h3", text: "Ainda com problemas" },
      {
        type: "p",
        text: `Escreva para [${siteConfig.supportEmail}](${siteConfig.supportMailto}), use o [formulário de suporte](/support) ou [abra uma issue no GitHub](${siteConfig.urls.githubIssues}). Informe as versões do macOS e do app, a predefinição e a mensagem exata.`,
      },
    ],
  },
];
