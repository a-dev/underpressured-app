import { siteConfig } from "../../../shared/config/site";

export const links = {
  appStore: siteConfig.urls.appStore,
  githubRelease: siteConfig.urls.githubReleases,
  source: siteConfig.urls.githubRepo,
  changelog: siteConfig.urls.changelog,
} as const;

export const meta = {
  title: "Underpressured: compressão de imagens em lote para Mac",
  description:
    "O Underpressured é um app para Mac gratuito e de código aberto. Comprima, converta e redimensione uma pasta inteira de imagens de uma vez. Sem conta, sem upload, sem assinatura.",
  socialTitle: "Underpressured: comprime, converte e redimensiona imagens no Mac",
  socialDescription:
    "Comprima, converta e redimensione uma imagem ou uma pasta inteira no seu Mac. O Underpressured é gratuito e de código aberto.",
} as const;

export const hero = {
  titleLines: ["Encolha", "todas"],
  lead: "O Underpressured encolhe uma pasta inteira de imagens no seu Mac de uma vez só. Ele comprime, converte para JPEG ou PNG e redimensiona. No fim, mostra quanto cada arquivo economizou.",
  promise: "Sem conta, sem upload, sem assinatura.",
  appStoreAlt: "Baixar na Mac App Store",
  github: "Baixar do GitHub",
  meta: [siteConfig.processorRequirements, "macOS 27 ou posterior", "8 idiomas"],
  whatsNew: {
    text: `Novidades da versão ${siteConfig.currentVersion} →`,
    href: "#whats-new",
  },
  stickers: {
    free: "Grátis",
    new: "NOVO: pré-visualizações na lista de arquivos",
  },
  shot: {
    name: "05-finished",
    alt: "A janela do Underpressured depois de um lote: uma lista de fotos, cada uma com pré-visualização, tamanho antigo e novo e a porcentagem economizada. O rodapé mostra 19 imagens e 32 MB economizados.",
  },
} as const;

export const moves = {
  title: "Três passos",
  lead: "A maioria dos lotes leva três passos e alguns segundos.",
  steps: [
    {
      title: "Escolha uma predefinição",
      text: "JPEG equilibrado, Web, Pequena, Capturas de tela PNG ou uma sua. Troque entre elas com ⌘1, ⌘2 e assim por diante.",
      shot: {
        name: "02-preset-web",
        alt: "A barra de predefinições com Web selecionada, acima de uma área vazia para soltar arquivos.",
      },
    },
    {
      title: "Arraste as imagens",
      text: "Solte arquivos ou pastas inteiras na janela. O app ignora arquivos ocultos e tudo o que não for imagem.",
      shot: {
        name: "04-processing",
        alt: "Um lote em andamento: 11 de 19 imagens prontas, e cada linha concluída mostra quanto economizou.",
      },
    },
    {
      title: "Confira o resultado",
      text: "Cada linha mostra uma pré-visualização, o novo tamanho e a porcentagem economizada. Sua predefinição continua selecionada, então da próxima vez são só dois passos.",
      shot: {
        name: "05-finished",
        alt: "O lote concluído: cada linha mostra uma pré-visualização, o novo tamanho e a porcentagem economizada.",
      },
    },
  ],
} as const;

export const formats = {
  titleLines: ["Entra: quase tudo", "Sai: JPEG ou PNG"],
  lead: "Solte qualquer um de sete formatos comuns e receba JPEG ou PNG, que qualquer navegador, app ou CMS abre. Arquivos JPEG e PNG também podem manter o formato.",
  inputLabel: "Você solta",
  outputLabel: "Você recebe",
  inputs: [
    { name: "JPEG", keepsFormat: true },
    { name: "PNG", keepsFormat: true },
    { name: "HEIC", keepsFormat: false },
    { name: "WebP", keepsFormat: false },
    { name: "TIFF", keepsFormat: false },
    { name: "AVIF", keepsFormat: false },
    { name: "JPEG XL", keepsFormat: false },
  ],
  actions: ["comprime", "converte", "redimensiona"],
  outputs: [
    {
      name: "JPEG",
      codec: "jpegli",
      text: "Para fotos. Codificação progressiva na qualidade da predefinição. O modo sem perdas regrava um JPEG sem mexer nos pixels.",
      stat: "−11%",
      statText: "menor que o Apple ImageIO com a mesma qualidade visual",
    },
    {
      name: "PNG",
      codec: "quantizr · oxipng",
      text: "Para capturas de tela e gráficos. O modo com perdas escolhe uma paleta menor sem cair abaixo do seu piso de qualidade. O modo sem perdas mantém cada pixel.",
      stat: "28%",
      statText: "a menos nas capturas de tela sem perdas, pixels intactos",
    },
  ],
  unsupported: "Não compatível: GIF, RAW, imagens animadas, TIFF de várias páginas.",
  measured: { text: "Como medimos →", href: "/benchmarks" },
} as const;

export const bands = [
  {
    id: "presets",
    title: "Igual da última vez",
    text: "Uma predefinição guarda o formato de saída, a qualidade, o modo sem perdas, uma regra de redimensionamento e se os metadados ficam. Crie até 20, arraste para reordenar e desfaça qualquer edição com ⌘Z.",
    bullets: [
      "Redimensione pela largura, pela altura ou pelo lado maior. As imagens nunca aumentam.",
      "O modo sem perdas mantém cada pixel do PNG e cada coeficiente do JPEG.",
      "Mantenha ou remova EXIF, GPS, IPTC e XMP.",
    ],
    shot: {
      name: "03-preset-popover",
      alt: "O editor da predefinição Capturas de tela PNG: formato de saída, controle de qualidade, opção Sem perdas, regra de redimensionamento e a caixa Manter metadados.",
    },
  },
  {
    id: "destination",
    title: "Substituir, mandar para o Lixo ou manter os dois",
    text: "Sobrescreva os originais, mande-os para o Lixo ou deixe-os como estão e salve cópias numa pasta de exportação. Pastas que você soltar mantêm a estrutura lá dentro.",
    bullets: [
      "O app salva cada arquivo primeiro numa cópia temporária e só troca pelo original quando a gravação dá certo. Se ela falhar, o original fica intacto.",
      "Datas, etiquetas do Finder e permissões são mantidas.",
      "Se o nome já existir, o arquivo novo ganha um número, como foto-2.jpg. O app nunca sobrescreve um arquivo que não tem nada a ver.",
    ],
    shot: {
      name: "09-replace-originals",
      alt: "Substituir originais está selecionado, com a opção Mover original para o Lixo ativada.",
    },
  },
  {
    id: "results",
    title: "Veja o que você ganhou",
    text: "A lista de arquivos mostra uma pré-visualização de cada imagem otimizada, o novo tamanho e a porcentagem economizada. Abra no Quick Look, abra o arquivo ou mostre-o no Finder.",
    bullets: [
      "Se um arquivo de saída foi movido ou apagado, a linha avisa.",
      "Filtre os arquivos com falha ou pulados e leia o motivo em linguagem simples.",
      "Receba uma notificação ou veja o ícone saltar no Dock quando um lote longo termina em segundo plano.",
    ],
    shot: {
      name: "07-missing-output",
      alt: "Resultados de uma pasta de fotos de viagem: cada linha mostra uma pré-visualização, o tamanho antes e depois e a porcentagem economizada.",
    },
    extraShot: {
      name: "08-filter-failed",
      alt: "A lista filtrada para arquivos com falha: damaged.jpg, com o motivo da falha.",
    },
  },
] as const;

export const privacy = {
  title: "Suas fotos não saem de casa",
  text: "Tudo roda no seu Mac. O Underpressured não envia imagens nem coleta dados pessoais, e não pede conta. O código-fonte está no GitHub, então você não precisa acreditar só na nossa palavra.",
  links: [
    { text: "Política de Privacidade →", href: "/privacy" },
    { text: "Código-fonte →", href: links.source },
  ],
} as const;

export const whatsNew = {
  id: "whats-new",
  title: `Novidades da versão ${siteConfig.currentVersion}`,
  items: [
    "Pré-visualização de cada imagem otimizada na lista de arquivos",
    "O ícone do Dock pode saltar quando um lote termina, se você quiser",
    "Notificações mesmo com o app em primeiro plano, se você preferir",
    "Cancelar interrompe na hora a leitura de uma pasta",
    "PNGs grandes com perdas ficam dentro do limite de memória",
  ],
  link: { text: "Histórico completo de mudanças →", href: links.changelog },
} as const;

export const faq = {
  title: "Perguntas frequentes",
  items: [
    {
      question: "Minhas fotos vão ficar piores?",
      answer:
        "Com as predefinições iniciais, você não deve notar diferença com zoom de 100%. O modo sem perdas não altera nenhum pixel.",
    },
    {
      question: "O app envia minhas imagens para algum lugar?",
      answer: "Não. Tudo acontece no seu Mac, e o app não pede conta.",
    },
    {
      question: "App Store ou GitHub?",
      answer:
        "É o mesmo app. A versão da App Store roda no sandbox e se atualiza pela App Store. A versão do GitHub se atualiza sozinha.",
    },
    {
      question: "Que Mac eu preciso ter?",
      answer: `Um Mac com ${siteConfig.processorRequirements} e macOS 27 ou posterior.`,
    },
    {
      question: "Qual a diferença para o ImageOptim ou o Clop?",
      answer:
        "A [página de comparação](/compare) fala de preço, formatos e privacidade, e diz quando outro app é a melhor escolha.",
    },
    {
      question: "É grátis mesmo?",
      answer: "É. Gratuito e de código aberto, sem anúncios e sem compras dentro do app.",
    },
  ],
} as const;

export const outro = {
  before: "É isso. Fácil pra ",
  word: "caralho",
  wordHint: "palavra borrada, clique para mostrar ou esconder",
  after: ". Funciona e pronto.",
} as const;
