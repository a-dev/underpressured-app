export const layout = {
  skipLink: "Pular para o conteúdo",
  socialImageAlt:
    'Ícone do app Underpressured com o texto em inglês "Compress, convert, and resize images on Mac. Process a folder of images together."',
} as const;

export const header = {
  languageLabel: "Idioma",
} as const;

export const footer = {
  label: "Rodapé",
  links: [
    { href: "/help", label: "Ajuda", hint: "Guias e respostas" },
    { href: "/compare", label: "Comparativo", hint: "Frente a outros apps" },
    { href: "/benchmarks", label: "Benchmarks", hint: "Velocidade e tamanho" },
    {
      href: "/support",
      label: "Suporte",
      hint: "Escreva para o desenvolvedor",
    },
    { href: "/privacy", label: "Privacidade", hint: "O que fica no seu Mac" },
  ],
  license: "Licença MIT, 2026",
  builtBy: "feito por",
} as const;

export const notFound = {
  title: "Underpressured, página não encontrada",
  heading: "Esta página não existe.",
  text: "O link pode estar desatualizado ou o endereço pode estar errado. Volte à página inicial para ler sobre o Underpressured e os benchmarks.",
  navLabel: "Página não encontrada",
  home: "Voltar ao Underpressured",
  support: "Falar com o suporte",
} as const;
