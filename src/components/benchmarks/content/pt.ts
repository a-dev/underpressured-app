import type { Table } from "../../../shared/types/table";
import type { Section } from "./types";

export const meta = {
  title: "Benchmarks de compressão de imagens do Underpressured",
  description:
    "Tamanhos de arquivo, notas de qualidade e tempos do Underpressured ao comprimir e redimensionar imagens, com o método dos testes e seus limites.",
  socialTitle: "Como o processamento de imagens do Underpressured se sai",
  socialDescription:
    "Compare os resultados de compressão JPEG e PNG, redimensionamento em luz linear e processamento em lote. Veja como os testes funcionam e onde os resultados se aplicam.",
} as const;

export const page = {
  title: "Benchmarks",
  navLabel: "Tópicos dos benchmarks",
  overview: { id: "overview", title: "Visão geral" },
  setup: { id: "setup", title: "Configuração dos testes" },
  method: { id: "method", title: "Método e limites" },
  resultLabel: "Resultado",
  unpublished:
    "Os scripts dos benchmarks, as imagens de origem e os resultados completos ainda não são públicos.",
  related:
    "O [comparativo com outros compressores de imagem para Mac](/compare) analisa preço, formatos e privacidade.",
} as const;

export const intro =
  "Estes testes comparam os métodos de processamento de imagens do Underpressured. Eles medem tamanho de arquivo, qualidade e tempo de processamento numa única máquina e num único conjunto de 40 imagens, então seus resultados podem ser diferentes. O [SSIMULACRA2] e o [Butteraugli] dão uma nota a cada saída em comparação com o arquivo de origem.";

export const stats = [
  {
    value: "−11%",
    label: "no tamanho dos JPEGs em relação ao [ImageIO], com a mesma qualidade",
  },
  {
    value: "4,45 s",
    label: "para o Underpressured redimensionar e codificar 100 fotos de 12 MP",
  },
  {
    value: "28%",
    label: "a menos nas capturas de tela, sem alterar nenhum pixel",
  },
  {
    value: "+10",
    label: "pontos de SSIMULACRA2 quando o redimensionamento usa luz linear em vez do espaço gama",
  },
] as const;

export const setup = [
  {
    term: "Máquina",
    text: "Apple M2 (4 núcleos de desempenho + 4 de eficiência), 16 GB, macOS 27.",
  },
  {
    term: "Imagens",
    text: "40 arquivos com licenças abertas do Wikimedia Commons. O conjunto tem 20 fotos de 12 a 50 MP, 10 capturas de tela de interfaces, 5 PNGs com transparência e 5 casos extremos, como escala de cinza de 16 bits.",
  },
  {
    term: "SSIMULACRA2",
    text: "Mede o quanto a saída se parece com a origem. Quanto maior, melhor, e 100 significa idêntica. A partir de 90, não dá para ver diferença com zoom de 100%.",
  },
  {
    term: "Butteraugli",
    text: "Mede o quanto a saída difere da origem. Quanto menor, melhor.",
  },
] as const;

export const sections: readonly Section[] = [
  {
    id: "jpeg",
    label: "JPEG",
    title: "jpegli vs. Apple ImageIO",
    lead: "Para cada foto, cada codificador procura a menor Qualidade que ainda alcança a nota SSIMULACRA2 desejada. Depois, os tamanhos dos arquivos são comparados.",
    verdict:
      "Com a mesma qualidade, os arquivos do [jpegli] são de 11 a 14% menores. Na nota 90, têm menos da metade do tamanho.",
    chart: {
      title: "Tamanho do arquivo jpegli em relação ao ImageIO, mesma nota",
      note: "Mediana por arquivo. ImageIO = 100%.",
      max: 100,
      bars: [
        { label: "Nota 70", value: 86.2, display: "86%", pick: true },
        { label: "Nota 80", value: 89.0, display: "89%", pick: true },
        { label: "Nota 90", value: 44.7, display: "45%", pick: true },
      ],
    },
    table: {
      caption:
        "Mediana por arquivo em 20 fotos. Tamanho é o tamanho do jpegli dividido pelo do ImageIO. Os pares mostram jpegli / ImageIO.",
      columns: ["Meta", "Arquivos", "Tamanho", "Qualidade", "Butteraugli"],
      rows: [
        ["70", "20", "0,862", "57,5 / 41", "3,17 / 3,85"],
        ["80", "20", "0,890", "84,5 / 59", "2,08 / 2,44"],
        ["90", "9 alcançados pelos dois", "0,447", "98 / 100", "—"],
      ],
    },
    notes: [
      "Na nota 90, o ImageIO não chegou à meta em 11 de 20 fotos, nem com Qualidade 100. O jpegli não chegou em 7.",
      "Com a mesma nota SSIMULACRA2, o jpegli também tem a menor distância Butteraugli. Ou seja, os arquivos menores não são um efeito de uma métrica só.",
      "As duas escalas de Qualidade são diferentes. Em SSIMULACRA2 80, a Qualidade 85 do jpegli dá mais ou menos o mesmo resultado que a Qualidade 59 do ImageIO.",
    ],
  },
  {
    id: "png-lossy",
    label: "PNG com perdas",
    title: "quantizr vs. pngquant",
    lead: "Os dois quantizadores rodaram em 10 capturas de tela e 5 PNGs com transparência. Cada execução usou uma paleta de 16, 32, 64, 128 ou 256 cores e um nível de pontilhamento (dithering) de 0, 0,5 ou 1. Depois, o [oxipng] otimizou cada saída. Para cada arquivo, o resultado é a menor saída que alcançou a meta.",
    verdict:
      "Onde os dois alcançam a meta, os arquivos do [quantizr] são de 11 a 13% menores nas notas 80 e 85. O quantizr também tem uma licença permissiva.",
    chart: {
      title: "Tamanho do arquivo quantizr em relação ao [pngquant]",
      note: "Mediana dos arquivos em que os dois quantizadores alcançaram a meta. pngquant = 100%.",
      max: 110,
      bars: [
        {
          label: "Nota 80",
          value: 87.3,
          display: "87% · 11 arquivos",
          pick: true,
        },
        {
          label: "Nota 85",
          value: 88.8,
          display: "89% · 6 arquivos",
          pick: true,
        },
        {
          label: "Nota 90",
          value: 102.0,
          display: "102% · 2 arquivos",
          pick: true,
        },
      ],
    },
    table: {
      caption: "SSIMULACRA2 mediano do quantizr por tamanho de paleta e pontilhamento",
      columns: ["Cores", "Pontilhamento 0", "Pontilhamento 0,5", "Pontilhamento 1"],
      rows: [
        ["16", "22", "26", "32"],
        ["32", "47", "51", "57"],
        ["64", "63", "70", "74"],
        ["128", "76", "79", "80"],
        ["256", "83", "85", "85"],
      ],
    },
    notes: [
      "Um tamanho de paleta fixo não funciona. Com 64 cores, a nota vai de 33 a mais de 80, dependendo da imagem.",
      "O app testa paletas da menor para a maior. Ele fica com a primeira que alcança a nota que o jpegli tem na mesma Qualidade. Se nenhuma paleta chegar a essa nota, ou se o arquivo não ficar menor, a imagem mantém todas as cores.",
      "Com a Qualidade padrão da predefinição Web, 4 de 10 capturas de tela mantêm todas as cores. Texto e degradês de interface precisam de mais de 256 cores.",
      "O pngquant tem licença GPL-3. Ele foi usado só para comparação e não faz parte do app.",
    ],
  },
  {
    id: "png-lossless",
    label: "PNG sem perdas",
    title: "Níveis de compressão do oxipng",
    lead: "O oxipng comprime um PNG de novo sem mudar os pixels. Níveis mais altos testam mais estratégias de compressão. Uma verificação pixel a pixel mostrou que todas as saídas são idênticas às origens.",
    verdict: "O nível 2 economiza 28,4% em 17,6 s. O nível max economiza 29,9%, mas leva 209,5 s.",
    chart: {
      title: "Tempo para otimizar 10 capturas de tela num único núcleo",
      note: "Total em segundos para 9,5 MB de capturas de tela.",
      max: 210,
      bars: [
        {
          label: "-o 2",
          value: 17.6,
          display: "17,6 s · 28,4% economizados",
          pick: true,
        },
        { label: "-o 4", value: 32.8, display: "32,8 s · 29,7% economizados" },
        {
          label: "-o max",
          value: 209.5,
          display: "209,5 s · 29,9% economizados",
        },
      ],
    },
    table: {
      caption: "Capturas de tela, 10 arquivos, 9,5 MB",
      columns: [
        "Nível",
        "Economia mediana",
        "Economia total",
        "Mediana em ms, todos os núcleos",
        "Mediana em ms, um núcleo",
      ],
      rows: [
        ["-o 2 (padrão)", "33,8%", "28,4%", "1.269", "1.544"],
        ["-o 4", "35,8%", "29,7%", "2.376", "3.094"],
        ["-o max", "36,4%", "29,9%", "5.738", "20.082"],
      ],
      pickRow: 0,
    },
    notes: [
      "O [Zopfli] economiza uns 3% a mais que o nível max, mas leva de 40 a 85 s por arquivo de 1 MB. O app não oferece essa opção.",
      "O app processa várias imagens ao mesmo tempo, então o número que importa é o tempo num único núcleo. No nível 2, um arquivo típico leva de 1,5 a 3,7 s.",
      "Um arquivo em escala de cinza de 16 bits com 37 MB fica 0,5% menor em qualquer nível. Nesse arquivo, níveis mais altos só aumentam o tempo.",
    ],
  },
  {
    id: "resize",
    label: "Redimensionamento",
    title: "Redimensionamento em luz linear",
    lead: "Comparamos quatro formas de reduzir uma imagem no macOS: [vImage] em luz linear, vImage no espaço gama, miniaturas do ImageIO e [Core Graphics]. Os tamanhos-alvo foram 2048 px e 1280 px no lado maior. A referência é um filtro Lanczos-4 escrito à mão que trabalha em luz linear.",
    verdict: "O Lanczos do vImage em luz linear tem a melhor nota em todas as imagens.",
    chart: {
      title: "SSIMULACRA2 em relação à referência, fotos a 2048 px",
      note: "Mediana de 20 fotos. Quanto maior, melhor.",
      max: 100,
      bars: [
        {
          label: "vImage, luz linear",
          value: 92.88,
          display: "92,9",
          pick: true,
        },
        { label: "vImage, espaço gama", value: 82.14, display: "82,1" },
        { label: "Miniatura do ImageIO", value: 70.29, display: "70,3" },
        { label: "Core Graphics", value: 68.77, display: "68,8" },
      ],
    },
    table: {
      caption: "SSIMULACRA2 mediano, com a menor nota entre parênteses, e mediana de ms por foto",
      columns: ["Método", "Fotos 2048", "Fotos 1280", "Capturas 1280", "Foto ms, 2048"],
      rows: [
        ["vImage, luz linear", "92,9 (91,6)", "93,9 (90,7)", "90,8 (87,6)", "169"],
        ["vImage, espaço gama", "82,1 (71,8)", "77,4 (63,2)", "61,7 (18,9)", "98"],
        ["Miniatura do ImageIO", "70,3 (46,5)", "65,4 (34,7)", "53,8 (12,8)", "66"],
        ["Core Graphics", "68,8 (56,4)", "63,2 (47,9)", "54,5 (14,7)", "112"],
      ],
      pickRow: 0,
    },
    notes: [
      "Redimensionar pixels com codificação gama deixa os detalhes finos mais escuros ou mais claros, como texto, folhagem e realces. Quanto mais a imagem encolhe, maior o erro.",
      "A luz linear acrescenta de 60 a 70 ms por foto. Numa foto de 50 MP, o pico de memória é 1,3 GB, contra 602 MB no espaço gama.",
    ],
  },
  {
    id: "speed",
    label: "Velocidade",
    title: "100 fotos, do começo ao fim",
    lead: "O Underpressured decodificou 100 fotos de cerca de 12 MP, quatro de cada vez. Redimensionou cada foto para 2048 px em luz linear, codificou com o jpegli na Qualidade 80 e gravou no disco.",
    verdict: "O Underpressured leva 4,45 s num M2. A meta é 30 s num M1 básico.",
    chart: {
      title: "Tempo mediano por foto em cada etapa",
      note: "Milissegundos, com quatro fotos em processamento ao mesmo tempo.",
      max: 100,
      bars: [
        { label: "Decodificar", value: 31.8, display: "31,8 ms" },
        { label: "Redimensionar", value: 95.0, display: "95,0 ms" },
        { label: "Codificar", value: 21.3, display: "21,3 ms" },
        { label: "Gravar", value: 0.5, display: "0,5 ms" },
      ],
    },
    table: {
      caption: "Tempo total do lote completo de 100 fotos",
      columns: ["Execução", "Segundos"],
      rows: [
        ["1", "4,359"],
        ["2", "4,452"],
        ["3", "4,492"],
        ["Mediana", "4,452"],
      ],
      pickRow: 3,
    },
    notes: [
      "Isso dá cerca de 22 fotos por segundo. O pico de memória fica em torno de 0,8 GB.",
      "Num M1 básico, a estimativa para o mesmo lote é 5,3 s. Se a largura de banda da memória atrasar mais que o esperado, a estimativa sobe para 6,7 s. Os dois valores ficam abaixo de um quarto da meta de 30 s.",
      "A fila não é um gargalo. Ela agenda 10.000 itens em 89 ms.",
    ],
  },
];

export const tools = {
  caption: "Versões fixadas",
  columns: ["Ferramenta", "Versão", "Licença"],
  rows: [
    ["SSIMULACRA2, Butteraugli", "[libjxl] 0.12.0", "BSD-3"],
    ["jpegli", "commit 031a007", "BSD-3"],
    ["oxipng", "10.2.1", "MIT"],
    ["quantizr", "1.4.3", "Estilo MIT"],
    ["pngquant (só para comparação)", "3.0.3", "GPL-3.0"],
  ],
} as const satisfies Table;

export const caveats = [
  "A maioria dos tempos vem de execuções únicas numa máquina que também rodava outros benchmarks. Diferenças abaixo de 10% são ruído. A ordem dos resultados se manteve entre as execuções.",
  "As notas medem o quanto cada saída se aproxima da origem. Elas não medem gosto. Também conferi os resultados de PNG a olho.",
  "Todas as entradas estavam no cache de disco. Os testes não cobriram a decodificação de HEIC nem de RAW.",
];
