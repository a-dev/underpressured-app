import { referenceLinks } from "../../../shared/config/links";
import { siteConfig } from "../../../shared/config/site";
import type { PrivacySection } from "./types";

export const meta = {
  title: "Underpressuredのプライバシーポリシー",
  description:
    "Underpressuredは個人データを収集しません。画像はMacの外に出ません。ファイル、アップデート、クラッシュレポート、サポートメールの扱いを説明します。",
} as const;

export const page = {
  title: "プライバシーポリシー",
  updated: {
    iso: "2026-10-29",
    label: "最終更新日：2026年10月29日",
  },
  intro:
    "Underpressuredは、画像の圧縮、サイズ変更、形式変換を行うMacアプリです。このポリシーは、Mac App Store版と、GitHubからダウンロードするかHomebrewでインストールする版の両方を対象にしています。サポートに送られたメッセージの扱いも含みます。",
} as const;

export const sections: readonly PrivacySection[] = [
  {
    id: "the-short-version",
    title: "要点",
    paragraphs: [
      "Underpressuredは個人データを収集しません。画像がMacの外に出ることはありません。アクセス解析、広告、トラッキング、アカウントはどれもありません。",
    ],
  },
  {
    id: "your-images-and-files",
    title: "画像とファイル",
    paragraphs: [
      "画像の処理はすべてMac上で行います。画像、ファイル名、フォルダ名、画像のメタデータをアップロードすることはありません。",
      "アプリが開くのは、ユーザーが渡したファイルとフォルダだけです。渡し方は、ウインドウやDockアイコンへのドロップ、「開く」パネルでの選択、Finderの「このアプリケーションで開く」のいずれかです。結果を書き込む場所は、元のファイルの隣か、ユーザーが選んだ書き出し先フォルダに限られます。",
      "プリセットで**メタデータを保持**がオンの場合、出力ファイルにはEXIF、GPS位置情報、IPTC、XMPなどのメタデータが残ります。オフにすると、アプリが書き出すファイルから位置情報を含むメタデータを削除します。画像を公開する前に確認してください。",
    ],
  },
  {
    id: "data-stored-on-your-mac",
    title: "Macに保存されるデータ",
    paragraphs: [
      "アプリは、プリセット、保存先の選択、選んだ書き出し先フォルダ、アップデートの設定をローカルの環境設定に保存します。このデータはMacの外に出ません。アプリと環境設定を削除すれば消えます。",
    ],
  },
  {
    id: "notifications",
    title: "通知",
    paragraphs: [
      "通知を許可すると、バックグラウンドで一括処理が終わったときにローカル通知を表示します。通知はMac上で作られ、どのサーバも経由しません。",
    ],
  },
  {
    id: "network-connections",
    title: "ネットワーク接続",
    paragraphs: [
      "**Mac App Store版**はネットワークに一切接続しません。アップデートはMac App Storeから届きます。",
      `**GitHub版とHomebrew版**がインターネットに接続するのは、アップデートを確認するときだけです。それも、自動確認をオンにしたか、自分で**アップデートを確認…**を選んだ場合に限ります。アップデートの確認では、GitHub Pages（\`a-dev.github.io\`）からファイルを1つダウンロードします。アップデートをインストールすると、アプリはGitHub Releasesからダウンロードします。これらのリクエストには、標準のリクエストヘッダとしてアプリ名、アプリのバージョン、macOSのバージョンが含まれます。それ以外に、ユーザー本人、Mac、ファイルに関する情報は送りません。Webリクエストの性質上、GitHubはIPアドレスを受け取ります。詳しくは[GitHubのプライバシーに関する声明](${referenceLinks["GitHub Privacy Statement"]})を参照してください。`,
    ],
  },
  {
    id: "crash-reports",
    title: "クラッシュレポート",
    paragraphs: [
      "アプリ独自のクラッシュレポート機能はありません。macOSで**Appデベロッパと共有**をオンにしている場合（システム設定 > プライバシーとセキュリティ > 解析と改善）、Appleがクラッシュレポートを開発者と共有することがあります。その際、Appleは個人を特定できる情報を先に取り除きます。この設定はmacOS側で管理できます。",
    ],
  },
  {
    id: "email-and-support",
    title: "メールとサポート",
    paragraphs: [
      `メール、サポートフォーム、GitHubのIssueで連絡を受けた場合、メールアドレス、名前、メッセージなど、送られた内容を受け取ります。使い道は返信とアプリの改善だけです。販売することも、誰かと共有することもありません。サポートフォームは[Web3Forms](${referenceLinks["Web3Forms Privacy"]})を通じてメッセージをメールで届けます。メッセージの削除はいつでも依頼できます。GitHubのIssueは公開され、GitHubの利用規約に従います。`,
    ],
  },
  {
    id: "children",
    title: "子どものプライバシー",
    paragraphs: ["アプリは、子どもを含め誰からもデータを収集しません。"],
  },
  {
    id: "your-rights",
    title: "ユーザーの権利",
    paragraphs: [
      `アプリは個人データを収集しないため、サポートに送られたメッセージを除き、ユーザーに関するデータは保有していません。お住まいの地域によっては（EUと英国のGDPR、カリフォルニア州のCCPAなど）、そのデータの開示や削除を求められます。[${siteConfig.supportEmail}](${siteConfig.supportMailto})までメールしてください。`,
    ],
  },
  {
    id: "changes",
    title: "ポリシーの変更",
    paragraphs: [
      "このポリシーを変更した場合は、このページと冒頭の日付を更新します。データの扱いが変わる変更は、リリースノートにも記載します。",
    ],
  },
  {
    id: "creator",
    title: "開発者",
    paragraphs: ["Underpressuredは[a-dev]が開発しています。"],
  },
];
