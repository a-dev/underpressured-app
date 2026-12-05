import { siteConfig } from "../../../shared/config/site";

export const links = {
  appStore: siteConfig.urls.appStore,
  githubRelease: siteConfig.urls.githubReleases,
  source: siteConfig.urls.githubRepo,
  changelog: siteConfig.urls.changelog,
} as const;

export const meta = {
  title: "Underpressured：Mac用の画像一括圧縮アプリ",
  description:
    "Underpressuredは無料のオープンソースMacアプリです。フォルダ内の画像をまとめて圧縮、変換、サイズ変更できます。アカウント登録、アップロード、サブスクリプションは不要です。",
  socialTitle: "Underpressured：Macで画像を圧縮、変換、サイズ変更",
  socialDescription:
    "Macで画像を1枚から、フォルダごとまとめて圧縮、変換、サイズ変更できます。Underpressuredは無料でオープンソースです。",
} as const;

export const hero = {
  titleLines: ["まとめて", "圧縮"],
  lead: "Underpressuredは、Mac上のフォルダ1つ分の画像を一度に軽くします。圧縮、JPEGやPNGへの変換、サイズ変更を行い、ファイルごとの削減量を表示します。",
  promise: "アカウント登録なし、アップロードなし、サブスクリプションなし。",
  appStoreAlt: "Mac App Storeからダウンロード",
  github: "GitHubからダウンロード",
  meta: [siteConfig.processorRequirements, "macOS 27以降", "8言語に対応"],
  whatsNew: {
    text: `バージョン${siteConfig.currentVersion}の新機能 →`,
    href: "#whats-new",
  },
  stickers: { free: "無料", new: "新機能：ファイルリストにプレビュー" },
  shot: {
    name: "05-finished",
    alt: "一括処理を終えたUnderpressuredのウインドウ。写真のリストが並び、各行にプレビュー、処理前と処理後のサイズ、削減率が表示されている。フッターには19枚の画像で32 MB削減と表示されている。",
  },
} as const;

export const moves = {
  title: "3ステップ",
  lead: "たいていの一括処理は、3ステップと数秒で終わります。",
  steps: [
    {
      title: "プリセットを選ぶ",
      text: "バランス JPEG、Web、小サイズ、スクリーンショット PNG、または自作のプリセットから選びます。⌘1、⌘2のように番号のショートカットで切り替えられます。",
      shot: {
        name: "02-preset-web",
        alt: "Webが選択されたプリセットバーと、その下の空のドロップエリア。",
      },
    },
    {
      title: "画像をドロップ",
      text: "ファイルやフォルダをまるごとウインドウにドロップします。隠しファイルと画像以外のファイルは読み飛ばします。",
      shot: {
        name: "04-processing",
        alt: "処理中の一括処理。19枚中11枚が完了し、完了した行には削減量が表示されている。",
      },
    },
    {
      title: "結果を確かめる",
      text: "各行にプレビュー、新しいサイズ、削減率が表示されます。プリセットは選択されたまま残るので、次回は2ステップで済みます。",
      shot: {
        name: "05-finished",
        alt: "完了した一括処理。すべての行にプレビュー、新しいサイズ、削減率が表示されている。",
      },
    },
  ],
} as const;

export const formats = {
  titleLines: ["入力：ほぼ何でも", "出力：JPEGかPNG"],
  lead: "よく使われる7つの形式を受け付け、JPEGかPNGで書き出します。どちらもあらゆるブラウザ、アプリ、CMSで開ける形式です。JPEGとPNGは元の形式のまま保存することもできます。",
  inputLabel: "入力",
  outputLabel: "出力",
  inputs: [
    { name: "JPEG", keepsFormat: true },
    { name: "PNG", keepsFormat: true },
    { name: "HEIC", keepsFormat: false },
    { name: "WebP", keepsFormat: false },
    { name: "TIFF", keepsFormat: false },
    { name: "AVIF", keepsFormat: false },
    { name: "JPEG XL", keepsFormat: false },
  ],
  actions: ["圧縮", "変換", "サイズ変更"],
  outputs: [
    {
      name: "JPEG",
      codec: "jpegli",
      text: "写真向け。プリセットの画質でプログレッシブ形式に書き出します。ロスレスモードでは、ピクセルに手を加えずにJPEGを書き直します。",
      stat: "−11%",
      statText: "同じ見た目の画質で比べた、Apple ImageIOとのサイズ差",
    },
    {
      name: "PNG",
      codec: "quantizr · oxipng",
      text: "スクリーンショットや図版向け。非可逆モードでは、設定した画質の下限を守ったまま、より少ない色数のパレットを選びます。ロスレスモードではすべてのピクセルを保ちます。",
      stat: "28%",
      statText: "ロスレスで小さくなるスクリーンショットの割合。ピクセルは変わらない",
    },
  ],
  unsupported: "非対応：GIF、RAW、アニメーション画像、複数ページTIFF。",
  measured: { text: "計測方法 →", href: "/benchmarks" },
} as const;

export const bands = [
  {
    id: "presets",
    title: "いつもの設定で",
    text: "プリセットには、出力形式、画質、ロスレスモード、サイズ変更ルール、メタデータを残すかどうかを保存します。最大20個まで作れて、ドラッグで並べ替えられます。編集は⌘Zで取り消せます。",
    bullets: [
      "幅、高さ、長辺のいずれかでサイズを変更します。元より大きくすることはありません。",
      "ロスレスモードでは、PNGのピクセルもJPEGの係数も1つ残らず保ちます。",
      "EXIF、GPS、IPTC、XMPは残すか削除するかを選べます。",
    ],
    shot: {
      name: "03-preset-popover",
      alt: "スクリーンショット PNGのプリセットエディタ。出力形式、画質スライダ、ロスレスのスイッチ、サイズ変更ルール、「メタデータを保持」チェックボックスがある。",
    },
  },
  {
    id: "destination",
    title: "置き換えるか、ゴミ箱か、両方残すか",
    text: "オリジナルを上書きするか、ゴミ箱に移すか、手を付けずに書き出し先フォルダへコピーを保存するかを選べます。フォルダをドロップした場合は、書き出し先でもフォルダ構成をそのまま保ちます。",
    bullets: [
      "各ファイルはまず一時コピーに保存し、保存に成功したときだけ差し替えます。保存に失敗してもオリジナルは無傷です。",
      "日付、Finderのタグ、アクセス権は引き継がれます。",
      "同じ名前のファイルがある場合は、photo-2.jpgのように新しいファイルに番号を付けます。無関係なファイルを上書きすることはありません。",
    ],
    shot: {
      name: "09-replace-originals",
      alt: "「オリジナルを置き換える」が選択され、「オリジナルをゴミ箱に移動」がオンになっている。",
    },
  },
  {
    id: "results",
    title: "結果がひと目でわかる",
    text: "ファイルリストには、最適化した画像ごとにプレビュー、新しいサイズ、削減率が並びます。そこからQuick Lookで確認したり、開いたり、Finderで表示したりできます。",
    bullets: [
      "出力ファイルが移動または削除されると、その行に表示されます。",
      "失敗したファイルやスキップしたファイルだけに絞り込み、理由をわかりやすい言葉で確認できます。",
      "時間のかかる一括処理がバックグラウンドで終わると、通知かDockアイコンの弾みで知らせます。",
    ],
    shot: {
      name: "07-missing-output",
      alt: "旅行写真のフォルダの結果。各行にプレビュー、処理前と処理後のサイズ、削減率が表示されている。",
    },
    extraShot: {
      name: "08-filter-failed",
      alt: "失敗したファイルで絞り込んだリスト。damaged.jpgと、失敗した理由が表示されている。",
    },
  },
] as const;

export const privacy = {
  title: "写真は手元に",
  text: "処理はすべてMac上で行います。Underpressuredは画像をアップロードせず、個人データも収集せず、アカウントも必要ありません。ソースコードはGitHubで公開しているので、言葉だけを信じてもらう必要はありません。",
  links: [
    { text: "プライバシーポリシー →", href: "/privacy" },
    { text: "ソースコード →", href: links.source },
  ],
} as const;

export const whatsNew = {
  id: "whats-new",
  title: `バージョン${siteConfig.currentVersion}の新機能`,
  items: [
    "ファイルリストで、最適化したすべての画像をプレビュー",
    "一括処理が終わったときにDockアイコンを弾ませるオプション",
    "希望すれば、アプリが前面にあるときも通知",
    "キャンセルでフォルダの読み込みをすぐに停止",
    "大きなPNGの非可逆圧縮でも、メモリの上限を超えない",
  ],
  link: { text: "変更履歴のすべて →", href: links.changelog },
} as const;

export const faq = {
  title: "よくある質問",
  items: [
    {
      question: "写真の画質は落ちますか？",
      answer:
        "初期設定のままなら、等倍表示で違いはわからないはずです。ロスレスモードではピクセルを一切変えません。",
    },
    {
      question: "画像はアップロードされますか？",
      answer: "いいえ。処理はすべてMac上で行い、アカウントも必要ありません。",
    },
    {
      question: "App Store版とGitHub版の違いは？",
      answer:
        "中身は同じアプリです。App Store版はサンドボックス内で動き、App Storeからアップデートします。GitHub版は自分でアップデートします。",
    },
    {
      question: "どのMacで使えますか？",
      answer: `${siteConfig.processorRequirements}を搭載し、macOS 27以降を実行しているMacで使えます。`,
    },
    {
      question: "ImageOptimやClopとの違いは？",
      answer:
        "[比較ページ](/compare)で、価格、対応形式、プライバシー、ほかのアプリを選んだほうがいい場面をまとめています。",
    },
    {
      question: "本当に無料ですか？",
      answer: "はい。無料のオープンソースで、広告もアプリ内課金もありません。",
    },
  ],
} as const;

export const outro = {
  before: "以上です。",
  word: "クソ",
  wordHint: "ぼかした言葉。クリックで表示を切り替え",
  after: "簡単。ちゃんと動きます。",
} as const;
