import { siteConfig } from "../../../shared/config/site";
import type { Table } from "../../../shared/types/table";
import type { Faq, Tool } from "./types";

export const lastChecked = {
  iso: "2026-11-19",
  label: "19 de novembro de 2026",
} as const;

export const title = "Qual compressor de imagens usar no Mac?";

export const meta = {
  title: "Alternativas ao ImageOptim para Mac, comparadas",
  description:
    "ImageOptim, Clop, Zipic, iMazing Converter, Squoosh e outros, comparados em preço, formatos, privacidade e fluxo de trabalho. Inclui quando não usar o Underpressured.",
  socialTitle: title,
  socialDescription:
    "O Underpressured e outras dez ferramentas de imagem para Mac lado a lado: preço, formatos, privacidade e quando escolher uma das outras.",
} as const;

export const page = {
  breadcrumb: "Comparativo",
  navLabel: "Tópicos do comparativo",
  overview: { id: "overview", title: "Visão geral" },
  features: { id: "features", title: "Lista de recursos" },
  choice: { id: "choice", title: "Sua escolha" },
  fit: { id: "fit", title: "Para quem é o Underpressured" },
  limits: { id: "limits", title: "Quando outro app é melhor" },
  faq: { id: "questions", title: "Perguntas" },
  try: { id: "try", title: "Teste com uma pasta sua" },
} as const;

export const intro = [
  "Esta página compara dez ferramentas que reduzem imagens no Mac, entre elas ImageOptim, Clop, Zipic e Squoosh. Cada item diz no que o app é bom, o que observar e quanto custa. O Underpressured é o app que eu faço, e a página também diz quando outro app serve melhor para você.",
] as const;

export const note = {
  disclosure:
    "Eu faço o Underpressured. Ninguém pagou para aparecer ou ficar de fora. Cada informação sobre outro app vem do site do próprio app (link no fim da descrição) e da minha experiência.",
  checkedLabel: "Última verificação",
  checkedFollowUp:
    "Preços mudam, então confira cada site antes de comprar. Se encontrar um erro, [me avise](/support) que eu corrijo.",
} as const;

export const appLabels = {
  goodAt: "Bom em",
  keepInMind: "Fique atento",
} as const;

export const underpressuredLink = {
  text: "Benchmarks: configuração, números e limites",
  href: "/benchmarks",
} as const;

export const table: Table = {
  caption: "Compressores de imagem para Mac num relance",
  columns: [
    "App",
    "Preço",
    "Código aberto",
    "Roda em",
    "Lote",
    "Grava",
    "Redimensiona",
    "Automação",
  ],
  rows: [
    [
      "Underpressured",
      "Grátis",
      "Sim, MIT",
      "Mac, Apple silicon, macOS 27+",
      "Sim",
      "JPEG, PNG",
      "Sim",
      "Nenhuma",
    ],
    [
      "ImageOptim",
      "Grátis",
      "Sim, GPL",
      "Mac, macOS 11+",
      "Sim",
      "Mesmo formato da entrada",
      "Não",
      "CLI, Serviços do Finder",
    ],
    [
      "iMazing Converter",
      "Grátis",
      "Não",
      "Mac, Windows",
      "Sim",
      "JPEG, PNG a partir de HEIC",
      "Sim",
      "Nenhuma",
    ],
    [
      "Clop",
      "Versão grátis, Pro €15 uma vez",
      "Não",
      "Mac, macOS 14+",
      "Sim",
      "Vários, incl. WebP, AVIF, JXL",
      "Sim",
      "Área de transferência, pastas monitoradas",
    ],
    [
      "Zipic",
      "25 por dia grátis, US$ 29,99 uma vez",
      "Não",
      "Mac, macOS 13+; Windows em beta",
      "Sim",
      "Vários, incl. WebP, AVIF, JXL",
      "Sim",
      "Pastas monitoradas, Atalhos, CLI",
    ],
    [
      "Compresto",
      "A partir de US$ 49 uma vez",
      "Não",
      "Mac, macOS 13+",
      "Sim",
      "Imagens, vídeo, PDF",
      "Não informado",
      "Pastas monitoradas",
    ],
    [
      "JPEGmini",
      "50 por dia grátis, Pro US$ 59 uma vez",
      "Não",
      "Mac, Windows",
      "Sim",
      "JPEG, HEIC",
      "Pro",
      "Pastas monitoradas, plugins",
    ],
    [
      "TinyPNG",
      "20 imagens grátis, depois assinatura",
      "Não",
      "Web, envia os arquivos",
      "20 por vez",
      "Vários, incl. WebP, AVIF, JXL",
      "Só na API",
      "API, plugins",
    ],
    [
      "Squoosh",
      "Grátis",
      "Sim, Apache 2.0",
      "Qualquer navegador, local",
      "Não",
      "Vários, incl. WebP, AVIF",
      "Sim",
      "Nenhuma",
    ],
    [
      "XnConvert",
      "Grátis para uso pessoal, €15 para empresas",
      "Não",
      "Mac, Windows, Linux",
      "Sim",
      "Cerca de 70 formatos",
      "Sim",
      "Pastas monitoradas",
    ],
    [
      "Converter Imagem do Finder",
      "Grátis, já vem no Mac",
      "Não",
      "Mac, macOS 12+",
      "Sim",
      "JPEG, PNG, HEIF",
      "Pequeno, médio, grande",
      "Atalhos, Automator",
    ],
  ],
  pickRow: 0,
};

export const tools: readonly Tool[] = [
  {
    id: "imageoptim",
    name: "ImageOptim",
    url: "https://imageoptim.com/mac",
    icon: "/images/compare/imageoptim.png",
    summary:
      "O ImageOptim é provavelmente o otimizador de imagens mais conhecido do Mac. É gratuito, de código aberto (GPL) e existe há muitos anos. Você solta as imagens nele e ele as recomprime no lugar com um conjunto de ferramentas conhecidas: MozJPEG, pngquant, Zopfli, Pngcrush, SVGO e outras. Por padrão ele trabalha sem perdas, e a compressão com perdas é um ajuste.",
    good: [
      "Otimização sem perdas de JPEG, PNG, GIF e SVG.",
      "Tem muitos ajustes para PNG. Pela minha experiência, se você topa gastar tempo testando, dá para deixar os PNGs praticamente no menor tamanho possível.",
      "Gratuito e sem limites.",
      "Uma ferramenta de linha de comando, um menu nos Serviços do Finder e integração com o Sketch.",
      "Roda no macOS 11 ou posterior, inclusive em Macs Intel.",
    ],
    mind: [
      "Mantém cada arquivo no formato atual, então não redimensiona nem converte.",
      "Grava por cima dos originais, e não há predefinições salvas.",
    ],
  },
  {
    id: "imazing-converter",
    name: "iMazing Converter",
    url: "https://imazing.com/converter",
    icon: "/images/compare/imazing-converter.png",
    summary:
      "Um conversor gratuito dos criadores do iMazing. Ele converte fotos de iPhone em HEIC e vídeos em HEVC para formatos que outros apps e outras pessoas conseguem abrir.",
    good: [
      "HEIC para JPEG ou PNG, e vídeo HEVC para MP4 H.264.",
      "Ajustes de qualidade e resolução, opção de manter ou remover o EXIF e perfis de cor de gama ampla.",
      "Disponível para Mac e Windows.",
    ],
    mind: ["Converte os formatos da Apple, mas não comprime um JPEG ou PNG que você já tem."],
  },
  {
    id: "clop",
    name: "Clop",
    url: "https://lowtechguys.com/clop/",
    icon: "/images/compare/clop.png",
    summary:
      "Um utilitário para Mac que comprime arquivos enquanto você copia e arrasta. Copie uma imagem e o Clop a comprime direto na área de transferência, então você cola um arquivo menor. Arraste arquivos para a área de soltar dele, que você pode chamar junto ao cursor, para comprimir ou converter. Ele também trabalha com vídeo e PDF, e tudo roda localmente.",
    good: [
      "A compressão na área de transferência e a área de arrastar e soltar, as duas bem pensadas.",
      "Pastas monitoradas para tarefas que você configura e esquece.",
      "Compressão de vídeo e PDF, e saída em WebP, AVIF e JPEG XL.",
      "Pipelines e áreas com predefinições para tarefas repetidas, além de atalhos de teclado para redimensionar.",
      "Tem uma versão gratuita, e o Pro custa €15 uma única vez.",
    ],
    mind: [
      "A versão gratuita aceita até 5 arquivos soltos por vez. Pela tabela de preços, o modo em lote é só do Pro, assim como a otimização automática da área de transferência.",
      "O app tem código fechado, embora os codificadores que ele usa sejam abertos.",
      "Gosto de várias ideias dele. Para mim, porém, os painéis e as opções pedem mais atenção do que quero dar a uma tarefa rápida. É questão de gosto, então teste a versão gratuita e decida.",
    ],
  },
  {
    id: "zipic",
    name: "Zipic",
    url: "https://zipic.app/",
    icon: "/images/compare/zipic.png",
    summary:
      "Um compressor para Mac bem acabado, com uma lista longa de recursos e várias formas de automação.",
    good: [
      "Muitos formatos: JPEG, PNG, WebP, HEIC, AVIF, JPEG XL, TIFF, GIF, SVG, PDF e outros.",
      "Pastas monitoradas, Atalhos da Apple, uma extensão para o Raycast, uma CLI e integração com o Finder.",
      "Funciona offline no macOS 13+, em Intel e Apple silicon. Uma versão para Windows está em beta.",
    ],
    mind: [
      "A versão gratuita permite 25 compressões por dia com formatos básicos, e o uso ilimitado custa US$ 29,99 uma única vez para 2 dispositivos.",
    ],
  },
  {
    id: "compresto",
    name: "Compresto",
    url: "https://compresto.app/",
    icon: "/images/compare/compresto.png",
    summary:
      "Um app pago para Mac que comprime vídeo, imagens, GIFs e PDFs num lugar só. Também está no Setapp.",
    good: [
      "Um app para muitos tipos de arquivo, útil se você comprime vídeo com a mesma frequência que imagens.",
      "Pastas monitoradas e processamento local com aceleração do Apple silicon, no macOS 13+.",
    ],
    mind: [
      "As licenças vitalícias começam em US$ 49 para um Mac, e também existe assinatura.",
      "Se você só trabalha com imagens, vai pagar por recursos de vídeo que não vai usar.",
    ],
  },
  {
    id: "jpegmini",
    name: "JPEGmini",
    url: "https://www.jpegmini.com/",
    icon: "/images/compare/jpegmini.png",
    summary:
      "Um otimizador de fotos comercial que existe há bastante tempo e é popular entre fotógrafos.",
    good: [
      "Otimização de JPEG e HEIC que tenta manter a aparência das fotos.",
      "Plugins para Lightroom, Photoshop e Capture One nos planos mais caros.",
      "Automações com pastas monitoradas.",
    ],
    mind: [
      "O Pro custa US$ 59 uma única vez, e plugins e automações custam mais. A versão gratuita permite 50 imagens por dia depois de um período de teste.",
      "Só trabalha com fotos, então não aceita PNG.",
    ],
  },
  {
    id: "tinypng",
    name: "TinyPNG",
    url: "https://tinypng.com/",
    icon: "/images/compare/tinypng.png",
    summary:
      "Provavelmente o compressor online mais conhecido. Também tem uma API e plugins para WordPress e Figma.",
    good: [
      "Não precisa instalar nada, então funciona em qualquer computador.",
      "Boa compressão PNG com perdas, e saída em AVIF, WebP, JPEG XL, PNG, JPEG e SVG.",
      "A API serve para sites que processam uploads automaticamente.",
    ],
    mind: [
      "Suas imagens vão para os servidores do TinyPNG, e o site diz que as guarda por até 48 horas.",
      "A ferramenta web gratuita aceita 20 imagens por vez, de até 5 MB cada, e acima disso, só com assinatura.",
    ],
  },
  {
    id: "squoosh",
    name: "Squoosh",
    url: "https://squoosh.app/",
    icon: "/images/compare/squoosh.png",
    summary:
      "Um app web gratuito e de código aberto (Apache 2.0) do Google Chrome Labs. Ele roda no navegador e não manda sua imagem para um servidor, mas o site usa o Google Analytics para dados básicos de visita.",
    good: [
      "Ajustar uma imagem a olho, com um controle que mostra o original e o resultado lado a lado.",
      "Formatos modernos como AVIF e WebP, em qualquer sistema operacional.",
    ],
    mind: ["Trabalha com uma imagem por vez, porque o app web não tem modo em lote."],
  },
  {
    id: "xnconvert",
    name: "XnConvert",
    url: "https://www.xnview.com/en/xnconvert/",
    icon: "/images/compare/xnconvert.png",
    summary: "Um conversor em lote para Windows, macOS e Linux dos criadores do XnView.",
    good: [
      "Lê mais de 500 formatos e grava cerca de 70.",
      "Mais de 80 ações em lote: redimensionar, cortar, girar, cor, marca d'água, metadados, pastas monitoradas.",
      "Roda no Windows, no macOS e no Linux.",
    ],
    mind: [
      "É gratuito para uso pessoal e educacional, e empresas precisam de licença (€15 por usuário).",
      "A interface é carregada e não parece de um app de Mac, e a compressão é só uma ação entre muitas.",
    ],
  },
  {
    id: "finder",
    name: "Finder e Pré-Visualização",
    url: "https://www.macrumors.com/how-to/convert-images-macos-finder/",
    icon: "/images/compare/finder.png",
    summary:
      "Talvez você nem precise de outro app. Desde o macOS 12 Monterey, o Finder tem a ação rápida Converter Imagem. Selecione as imagens, clique com o botão direito e escolha Ações Rápidas > Converter Imagem. Escolha JPEG, PNG ou HEIF, um tamanho (pequeno, médio, grande ou tamanho real) e se quer manter os metadados. O Pré-Visualização exporta uma imagem por vez com um controle de qualidade.",
    good: [
      "Gratuito e já instalado no macOS 12 ou posterior.",
      "Dá conta de alguns arquivos de vez em quando, e o Pré-Visualização exporta imagens avulsas há muito mais tempo.",
    ],
    mind: [
      "Poucos controles: o Converter Imagem não tem tamanho exato em pixels nem ajuste de qualidade.",
      "Nada fica salvo entre um uso e outro, e os codificadores padrão da Apple não são ajustados para gerar os menores arquivos.",
    ],
  },
];

export const underpressured = {
  id: "underpressured",
  name: "Underpressured",
  icon: "/icon-192.png",
  summary:
    "Um app para Mac gratuito e de código aberto (MIT) que reduz um lote de imagens. Você escolhe uma predefinição, decide para onde vão os resultados e solta arquivos ou pastas.",
  good: [
    "A interface é simples, com uma janela e poucas escolhas, então não há nada para aprender antes do primeiro lote.",
    "As predefinições guardam formato, qualidade, limite de tamanho e metadados. Quatro já vêm no app, e você pode ter até 20 e trocar entre elas com ⌘1 a ⌘9.",
    "Você escolhe o que acontece com os originais: substituir, mover para o Lixo ou deixar como estão e exportar cópias para outra pasta, com as mesmas subpastas. Nomes repetidos ganham um sufixo, então nada é sobrescrito sem você esperar.",
    "Cada resultado vai primeiro para um arquivo temporário, e os arquivos salvos mantêm as datas originais, as etiquetas do Finder e as permissões.",
    "Codifica JPEG com jpegli, PNG com perdas com quantizr e PNG sem perdas com oxipng, e redimensiona com Lanczos em luz linear.",
    "Lê HEIC, WebP, AVIF, TIFF e JPEG XL e grava JPEG ou PNG, então também converte fotos de iPhone.",
    "Se o resultado ficar maior que o original, o original fica, e arquivos que ele já otimizou são pulados na próxima vez.",
    "Não tem limites, contas nem analytics, e tudo roda no seu Mac.",
  ],
  mind: [
    "Precisa de um Mac com Apple silicon e macOS 27 ou posterior. A maioria dos apps acima roda em sistemas mais antigos e em Macs Intel.",
    "Por enquanto, só grava JPEG e PNG.",
    "Não trabalha com GIF, SVG, RAW, imagens animadas, vídeo nem PDF.",
    "Não tem pastas monitoradas, automação da área de transferência, ferramenta de linha de comando nem ações para o Atalhos.",
    "É um app novo. Se precisar de mais coisas, mande sua opinião pela página de Suporte que eu tento incluir.",
  ],
} as const;

export const fit =
  "Criei o Underpressured para reduzir uma pasta de imagens com o mínimo possível de decisões. Ele é para quem processa fotos ou capturas de tela toda hora e quer sempre o mesmo resultado. Salve seus ajustes como predefinição uma vez e depois é só soltar a pasta. Ele redimensiona, converte e comprime numa passada só, mantém a estrutura de pastas quando você exporta cópias e nunca deixa um arquivo maior. É gratuito, de código aberto e não envia nada para lugar nenhum.";

export const limits: readonly string[] = [
  "**Seu Mac tem chip Intel ou usa o macOS 26 ou anterior.** O Underpressured não roda nele, mas o ImageOptim, o Clop, o Zipic e o XnConvert rodam.",
  "**Você precisa de saída em WebP, AVIF ou HEIC.** Por enquanto, o Underpressured só grava JPEG e PNG. Veja o Clop, o Zipic, o Squoosh ou o TinyPNG.",
  "**Você quer comprimir imagens no momento em que copia ou arrasta.** O Clop foi feito em torno disso.",
  "**Você trabalha com vídeo, GIFs, SVG ou PDFs.** O Clop, o Compresto e o Zipic cobrem esses formatos. O ImageOptim lida com GIF e SVG.",
  "**Você edita fotos no Lightroom ou no Photoshop e quer otimizar na exportação.** O JPEGmini tem plugins para os dois.",
  "**Você só precisa converter algumas fotos do iPhone.** A ação Converter Imagem do Finder já está no seu Mac.",
];

export const faq: readonly Faq[] = [
  {
    question: "Qual é uma boa alternativa gratuita ao ImageOptim no Mac?",
    answer:
      "Num Mac com Apple silicon e macOS 27, o Underpressured é gratuito e de código aberto como o ImageOptim, e ainda redimensiona, converte formatos e salva predefinições. Num Mac antigo ou com Intel, o ImageOptim continua sendo a melhor opção gratuita. Se você só tem uma imagem, o Squoosh funciona em qualquer navegador.",
  },
  {
    question: "O Underpressured substitui o ImageOptim?",
    answer:
      "Para JPEG e PNG num Mac recente com Apple silicon, sim. O ImageOptim ainda lida com GIF e SVG e roda em Macs mais antigos.",
  },
  {
    question: "O Underpressured comprime melhor que outros apps?",
    answer:
      "Depende das imagens e dos ajustes. Meus benchmarks comparam os codificadores do Underpressured com o codificador da Apple e com o pngquant. Ainda não fiz um teste equivalente contra outros apps, então não afirmo isso. [Veja os benchmarks](/benchmarks).",
  },
  {
    question: "Dá para comprimir imagens no Mac sem instalar nada?",
    answer:
      "Dá. A ação rápida Converter Imagem do Finder reduz e converte imagens, e o Pré-Visualização exporta imagens avulsas com um controle de qualidade. No navegador, o Squoosh funciona localmente e o TinyPNG envia os arquivos para os servidores dele.",
  },
  {
    question: "Quais compressores de imagem para Mac mantêm meus arquivos privados?",
    answer:
      "O Underpressured, o ImageOptim, o Clop, o Zipic, o Compresto, o XnConvert e o Finder processam as imagens no seu Mac. O Squoosh roda no navegador sem enviar nada. O TinyPNG envia as imagens para os servidores dele.",
  },
  {
    question: "Por que o Underpressured é gratuito?",
    answer: "É um projeto de código aberto com licença MIT. Não existem planos pagos.",
  },
];

export const outro =
  "Se ainda estiver em dúvida, rode dois apps em cópias da mesma pasta e compare os resultados. O Underpressured mostra a mudança de tamanho de cada arquivo.";

export const tryDownload = `Baixe o Underpressured na [Mac App Store](${siteConfig.urls.appStore}) ou nos [releases do GitHub](${siteConfig.urls.githubReleases}). Se ele não servir para o seu trabalho, espero que esta página tenha ajudado você a achar o app certo.`;
