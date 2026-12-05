import { referenceLinks } from "../../../shared/config/links";
import { siteConfig } from "../../../shared/config/site";
import type { PrivacySection } from "./types";

export const meta = {
  title: "Política de Privacidade do Underpressured",
  description:
    "O Underpressured não coleta dados pessoais. As imagens ficam no seu Mac. Veja como o app lida com arquivos, atualizações, relatórios de falhas e e-mails de suporte.",
} as const;

export const page = {
  title: "Política de Privacidade",
  updated: {
    iso: "2026-10-29",
    label: "Última atualização: 29 de outubro de 2026",
  },
  intro:
    "O Underpressured é um app para Mac que comprime, redimensiona e converte imagens. Esta política vale para as duas versões do app: a da Mac App Store e a que você baixa do GitHub ou instala com o Homebrew. Ela também cobre as mensagens que você manda ao suporte.",
} as const;

export const sections: readonly PrivacySection[] = [
  {
    id: "the-short-version",
    title: "Resumo",
    paragraphs: [
      "O Underpressured não coleta dados pessoais. Suas imagens nunca saem do seu Mac. O app não tem analytics, anúncios, rastreamento nem conta.",
    ],
  },
  {
    id: "your-images-and-files",
    title: "Suas imagens e arquivos",
    paragraphs: [
      "Todo o processamento das imagens acontece no seu Mac. O app nunca envia imagens, nomes de arquivos, nomes de pastas nem metadados de imagens.",
      "O app só abre os arquivos e pastas que você entrega a ele: arrastando-os para a janela ou para o ícone no Dock, escolhendo-os no painel Abrir ou usando Abrir com no Finder. Ele grava os resultados só ao lado desses arquivos ou numa pasta de exportação que você escolher.",
      "Se uma predefinição estiver com **Manter metadados** ativado, os arquivos de saída mantêm metadados como EXIF, localização GPS, IPTC e XMP. Desative a opção para remover esses metadados, incluindo a localização, dos arquivos que o app grava. Isso faz diferença quando você publica imagens.",
    ],
  },
  {
    id: "data-stored-on-your-mac",
    title: "Dados guardados no seu Mac",
    paragraphs: [
      "O app guarda nas preferências locais as suas predefinições, o destino escolhido, a pasta de exportação selecionada e sua preferência de atualização. Esses dados ficam no seu Mac. Apagar o app e as preferências dele remove tudo.",
    ],
  },
  {
    id: "notifications",
    title: "Notificações",
    paragraphs: [
      "Se você permitir notificações, o app mostra uma notificação local quando um lote termina em segundo plano. A notificação é criada no seu Mac e não passa por nenhum servidor.",
    ],
  },
  {
    id: "network-connections",
    title: "Conexões de rede",
    paragraphs: [
      "**Versão da Mac App Store:** o app não faz nenhuma conexão de rede. As atualizações chegam pela Mac App Store.",
      `**Versão do GitHub e do Homebrew:** o app só se conecta à internet para buscar atualizações, e só se você ativar a busca automática ou escolher **Buscar atualizações…** por conta própria. A busca baixa um arquivo do GitHub Pages (\`a-dev.github.io\`). Se você instalar uma atualização, o app a baixa do GitHub Releases. Essas requisições levam o nome e a versão do app e a versão do macOS no cabeçalho padrão da requisição. O app não envia mais nenhuma informação sobre você, seu Mac ou seus arquivos. O GitHub recebe seu endereço IP em qualquer requisição web. Veja a [Declaração de Privacidade do GitHub](${referenceLinks["GitHub Privacy Statement"]}).`,
    ],
  },
  {
    id: "crash-reports",
    title: "Relatórios de falhas",
    paragraphs: [
      "O app não tem um sistema próprio de relatórios de falhas. Se você ativou **Compartilhar com Desenvolvedores de Apps** no macOS (Ajustes do Sistema > Privacidade e Segurança > Análise e Melhorias), a Apple pode compartilhar relatórios de falhas conosco. Antes disso, a Apple remove as informações que identificam você. Esse ajuste fica sob seu controle no macOS.",
    ],
  },
  {
    id: "email-and-support",
    title: "E-mail e suporte",
    paragraphs: [
      `Se você mandar um e-mail, usar o formulário de suporte ou abrir uma issue no GitHub, recebemos o que você enviar, como seu e-mail, nome e mensagem. Usamos isso só para responder e para melhorar o app. Não vendemos nem repassamos para ninguém. O formulário de suporte encaminha sua mensagem pelo [Web3Forms](${referenceLinks["Web3Forms Privacy"]}), que a entrega por e-mail. Você pode pedir a qualquer momento que apaguemos suas mensagens. As issues do GitHub são públicas e seguem os termos do GitHub.`,
    ],
  },
  {
    id: "children",
    title: "Crianças",
    paragraphs: ["O app não coleta dados de ninguém, crianças incluídas."],
  },
  {
    id: "your-rights",
    title: "Seus direitos",
    paragraphs: [
      `Como o app não coleta dados pessoais, não temos dados sobre você, a não ser as mensagens que você mandou ao suporte. Dependendo de onde você mora (por exemplo, pela LGPD no Brasil, pelo GDPR na UE e no Reino Unido ou pela CCPA na Califórnia), você pode pedir para ver ou apagar esses dados. Escreva para [${siteConfig.supportEmail}](${siteConfig.supportMailto}).`,
    ],
  },
  {
    id: "changes",
    title: "Mudanças",
    paragraphs: [
      "Se esta política mudar, atualizamos esta página e a data no topo. Mudanças na forma como o app lida com dados também vão aparecer nas notas de versão.",
    ],
  },
  {
    id: "creator",
    title: "Autor",
    paragraphs: ["O Underpressured é feito por [a-dev]."],
  },
];
