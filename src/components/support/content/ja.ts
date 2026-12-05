import { siteConfig } from "../../../shared/config/site";

export const meta = {
  title: "Underpressuredのサポートと不具合の報告",
  description: `Underpressuredのサポートページです。不具合の報告や改善の提案は、サポートフォームか${siteConfig.supportEmail}宛てのメールで送ってください。`,
  socialTitle: "Underpressuredのサポート",
  socialDescription:
    "フォームかメールでUnderpressuredのサポートに連絡できます。不具合の内容や改善の提案を送ってください。",
} as const;

export const page = {
  title: "Underpressuredのサポート",
  lead: "思ったとおりに動かない、あるいはアプリを良くするアイデアがある。そんなときは下のフォームから送るか、次のアドレスにメールしてください：",
  email: {
    text: siteConfig.supportEmail,
    href: siteConfig.supportMailto,
  },
  sections: [
    {
      id: "support-include",
      title: "書いてほしいこと",
      text: "何をしようとして、何が起きて、本来はどうなるはずだったか。macOSとUnderpressuredのバージョン、画像の形式、使ったプリセットや設定もあわせて教えてください。エラーメッセージが出たなら、文面はそのままコピーしてもらえると助かります。情報がそろっているほど、こちらで早く再現できます。",
    },
    {
      id: "support-samples",
      title: "サンプル画像",
      text: "サンプル画像があると問題が伝わりやすいときは、フォームではなくメールに添付してください。共有して差し支えない画像だけを選び、個人情報は先に取り除いておくようお願いします。",
    },
  ],
  form: {
    nameLabel: "名前",
    emailLabel: "メールアドレス",
    emailHint: "返信を受け取りたいメールアドレスを入力してください。",
    messageLabel: "メッセージ",
    messageHint:
      "問題や提案の内容を書いてください。わかる範囲で、アプリとmacOSのバージョン、画像の形式、プリセットや設定も添えてください。",
    requiredNote: "すべての項目が必須です。",
    submit: "メッセージを送信",
    notice:
      "このフォームは、名前、メールアドレス、メッセージをWeb3Forms経由でUnderpressuredのサポートに送ります。パスワードなどの機密情報は書かないでください。",
    noScript: "JavaScriptが無効な場合、送信するとフォームサービスのページに移動します。",
    status: {
      sendingButton: "送信中",
      sending: "メッセージを送信しています。",
      submitted: "メッセージを送信しました。",
      uncertain: `フォームサービスがメッセージを受け付けたかどうか確認できませんでした。もう一度送るか、${siteConfig.supportEmail}宛てにメールしてください。`,
      rejected: `フォームサービスがメッセージを受け付けませんでした。もう一度送るか、${siteConfig.supportEmail}宛てにメールしてください。`,
    },
  },
} as const;
