import { siteConfig } from "../../../shared/config/site";

export const meta = {
  title: "Suporte e relatos de bugs do Underpressured",
  description: `Peça ajuda com o Underpressured. Mande uma mensagem pelo formulário de suporte ou escreva para ${siteConfig.supportEmail} para relatar um problema ou sugerir uma melhoria.`,
  socialTitle: "Ajuda com o Underpressured",
  socialDescription:
    "Fale com o suporte do Underpressured pelo formulário ou por e-mail. Descreva um problema ou sugira uma melhoria.",
} as const;

export const page = {
  title: "Ajuda com o Underpressured",
  lead: "Alguma coisa não funcionou como você esperava, ou tem uma ideia para melhorar o app? Escreva pelo formulário abaixo ou mande um e-mail para",
  email: {
    text: siteConfig.supportEmail,
    href: siteConfig.supportMailto,
  },
  sections: [
    {
      id: "support-include",
      title: "O que incluir",
      text: "Conte o que você tentou fazer, o que aconteceu e o que esperava que acontecesse. Informe as versões do macOS e do Underpressured, o formato da imagem e a predefinição ou os ajustes que usou. Se apareceu uma mensagem de erro, copie o texto exato. Com esses dados a gente consegue reproduzir o problema mais rápido.",
    },
    {
      id: "support-samples",
      title: "Imagens de exemplo",
      text: "Se uma imagem de exemplo ajudar a mostrar o problema, anexe-a a um e-mail em vez de usar o formulário. Mande só imagens que você tem permissão para compartilhar e tire delas qualquer informação privada antes.",
    },
  ],
  form: {
    nameLabel: "Nome",
    emailLabel: "Endereço de e-mail",
    emailHint: "Informe o e-mail em que você quer receber a resposta.",
    messageLabel: "Mensagem",
    messageHint:
      "Descreva o problema ou a sugestão. Se souber, inclua a versão do app, a versão do macOS, o formato da imagem e a predefinição ou os ajustes.",
    requiredNote: "Todos os campos são obrigatórios.",
    submit: "Enviar mensagem",
    notice:
      "Este formulário envia seu nome, e-mail e mensagem ao suporte do Underpressured pelo Web3Forms. Não inclua senhas nem outras informações sensíveis.",
    noScript: "Sem JavaScript, enviar o formulário leva você ao site do serviço de formulários.",
    status: {
      sendingButton: "Enviando mensagem",
      sending: "Enviando sua mensagem.",
      submitted: "Sua mensagem foi enviada.",
      uncertain: `Não sabemos se o serviço de formulários aceitou sua mensagem. Tente de novo ou escreva para ${siteConfig.supportEmail}.`,
      rejected: `O serviço de formulários não aceitou sua mensagem. Tente de novo ou escreva para ${siteConfig.supportEmail}.`,
    },
  },
} as const;
