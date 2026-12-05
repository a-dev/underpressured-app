import { siteConfig } from "../../../shared/config/site";
import type { Table } from "../../../shared/types/table";
import type { Faq, Tool } from "./types";

export const lastChecked = {
  iso: "2026-11-19",
  label: "2026年11月19日",
} as const;

export const title = "Macの画像圧縮アプリ、どれを選ぶ？";

export const meta = {
  title: "MacのImageOptim代替アプリを比較",
  description:
    "ImageOptim、Clop、Zipic、iMazing Converter、Squooshなどを、価格、対応形式、プライバシー、使い勝手で比べます。Underpressuredを選ばないほうがいい場面も紹介します。",
  socialTitle: title,
  socialDescription:
    "Underpressuredとほかの10個のMac向け画像ツールを並べて比較。価格、対応形式、プライバシー、ほかのアプリを選ぶべき場面をまとめました。",
} as const;

export const page = {
  breadcrumb: "比較",
  navLabel: "比較の項目",
  overview: { id: "overview", title: "概要" },
  features: { id: "features", title: "機能一覧" },
  choice: { id: "choice", title: "選択肢" },
  fit: { id: "fit", title: "Underpressuredが向いている人" },
  limits: { id: "limits", title: "ほかのアプリのほうが合う場面" },
  faq: { id: "questions", title: "よくある質問" },
  try: { id: "try", title: "自分のフォルダで試す" },
} as const;

export const intro = [
  "このページでは、Macで画像を小さくする10個のツールを比べています。ImageOptim、Clop、Zipic、Squooshなどです。それぞれ、得意なこと、注意点、価格をまとめました。Underpressuredは私が作っているアプリですが、ほかのアプリのほうが合う場面もはっきり書いています。",
] as const;

export const note = {
  disclosure:
    "Underpressuredを作っているのは私です。掲載や除外のためにお金を受け取ったことはありません。ほかのアプリについての情報は、そのアプリの公式サイト（説明の末尾にリンクがあります）と私自身の使用経験にもとづいています。",
  checkedLabel: "最終確認日",
  checkedFollowUp:
    "価格は変わることがあるので、購入前に各サイトで確認してください。間違いを見つけたら[お知らせください](/support)。修正します。",
} as const;

export const appLabels = {
  goodAt: "得意なこと",
  keepInMind: "注意点",
} as const;

export const underpressuredLink = {
  text: "ベンチマーク：テスト環境、数値、限界",
  href: "/benchmarks",
} as const;

export const table: Table = {
  caption: "Macの画像圧縮アプリの早見表",
  columns: [
    "アプリ",
    "価格",
    "オープンソース",
    "動作環境",
    "一括処理",
    "出力形式",
    "サイズ変更",
    "自動化",
  ],
  rows: [
    [
      "Underpressured",
      "無料",
      "はい、MIT",
      "Mac、Appleシリコン、macOS 27以降",
      "対応",
      "JPEG、PNG",
      "対応",
      "なし",
    ],
    [
      "ImageOptim",
      "無料",
      "はい、GPL",
      "Mac、macOS 11以降",
      "対応",
      "入力と同じ形式",
      "非対応",
      "CLI、Finderのサービス",
    ],
    [
      "iMazing Converter",
      "無料",
      "いいえ",
      "Mac、Windows",
      "対応",
      "HEICからJPEG、PNG",
      "対応",
      "なし",
    ],
    [
      "Clop",
      "無料版あり、Proは買い切り15ユーロ",
      "いいえ",
      "Mac、macOS 14以降",
      "対応",
      "多数（WebP、AVIF、JXLを含む）",
      "対応",
      "クリップボード、監視フォルダ",
    ],
    [
      "Zipic",
      "1日25回まで無料、買い切り29.99ドル",
      "いいえ",
      "Mac、macOS 13以降、Windowsはベータ版",
      "対応",
      "多数（WebP、AVIF、JXLを含む）",
      "対応",
      "監視フォルダ、ショートカット、CLI",
    ],
    [
      "Compresto",
      "買い切り49ドルから",
      "いいえ",
      "Mac、macOS 13以降",
      "対応",
      "画像、動画、PDF",
      "記載なし",
      "監視フォルダ",
    ],
    [
      "JPEGmini",
      "1日50枚まで無料、Proは買い切り59ドル",
      "いいえ",
      "Mac、Windows",
      "対応",
      "JPEG、HEIC",
      "Proのみ",
      "監視フォルダ、プラグイン",
    ],
    [
      "TinyPNG",
      "20枚まで無料、以降はサブスクリプション",
      "いいえ",
      "Web、ファイルをアップロード",
      "一度に20枚",
      "多数（WebP、AVIF、JXLを含む）",
      "APIのみ",
      "API、プラグイン",
    ],
    [
      "Squoosh",
      "無料",
      "はい、Apache 2.0",
      "任意のブラウザ、ローカル処理",
      "非対応",
      "多数（WebP、AVIFを含む）",
      "対応",
      "なし",
    ],
    [
      "XnConvert",
      "個人利用は無料、商用は15ユーロ",
      "いいえ",
      "Mac、Windows、Linux",
      "対応",
      "約70形式",
      "対応",
      "監視フォルダ",
    ],
    [
      "Finderの「イメージを変換」",
      "無料、標準搭載",
      "いいえ",
      "Mac、macOS 12以降",
      "対応",
      "JPEG、PNG、HEIF",
      "小、中、大",
      "ショートカット、Automator",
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
      "ImageOptimは、Mac向けの画像最適化アプリとしておそらく最も有名です。無料のオープンソース（GPL）で、長年使われてきました。画像をドロップすると、MozJPEG、pngquant、Zopfli、Pngcrush、SVGOなどの定番ツールでその場で再圧縮します。デフォルトはロスレスで、非可逆圧縮は設定で切り替えます。",
    good: [
      "JPEG、PNG、GIF、SVGのロスレス最適化。",
      "PNGの設定が豊富です。私の経験では、時間をかけて設定を試せば、PNGをほぼ限界まで小さくできます。",
      "無料で、制限もありません。",
      "コマンドラインツール、Finderのサービスメニュー、Sketchとの連携があります。",
      "macOS 11以降で動作し、IntelのMacにも対応しています。",
    ],
    mind: [
      "ファイルの形式はそのままなので、サイズ変更や形式変換はできません。",
      "オリジナルに上書きし、プリセットの保存もできません。",
    ],
  },
  {
    id: "imazing-converter",
    name: "iMazing Converter",
    url: "https://imazing.com/converter",
    icon: "/images/compare/imazing-converter.png",
    summary:
      "iMazingの開発元による無料の変換アプリです。iPhoneで撮ったHEICの写真やHEVCの動画を、ほかのアプリや相手が開ける形式に変換します。",
    good: [
      "HEICからJPEGやPNGへ、HEVCの動画からH.264のMP4へ変換できます。",
      "画質と解像度の設定、EXIFを残すか削除するかの選択、広色域のカラープロファイルに対応しています。",
      "MacとWindowsで使えます。",
    ],
    mind: ["Appleの形式を変換するアプリなので、手元のJPEGやPNGを圧縮することはできません。"],
  },
  {
    id: "clop",
    name: "Clop",
    url: "https://lowtechguys.com/clop/",
    icon: "/images/compare/clop.png",
    summary:
      "コピーやドラッグのついでにファイルを圧縮するMacユーティリティです。画像をコピーするとクリップボード上でそのまま圧縮されるので、ペーストするのは小さくなったファイルです。カーソル位置に呼び出せるドロップゾーンにファイルをドラッグすれば、圧縮や変換ができます。動画やPDFも扱え、処理はすべてローカルで行います。",
    good: [
      "クリップボードでの圧縮とドラッグ&ドロップのゾーン。どちらもよく考えられています。",
      "監視フォルダで、設定したら放っておける処理を組めます。",
      "動画とPDFの圧縮、WebP、AVIF、JPEG XLでの出力に対応しています。",
      "繰り返しの作業向けにパイプラインとプリセットゾーンがあり、サイズ変更のキーボードショートカットもあります。",
      "無料版があり、Proは買い切りで15ユーロです。",
    ],
    mind: [
      "価格表によると、無料版で一度にドロップできるのは5ファイルまでです。一括モードとクリップボードの自動最適化はPro限定です。",
      "アプリ自体はクローズドソースです。ただし、使っているエンコーダはオープンソースです。",
      "いくつかのアイデアは気に入っています。ただ私には、ちょっとした作業にしてはパネルやオプションに気を取られすぎると感じました。好みの問題なので、無料版を試して自分で判断してください。",
    ],
  },
  {
    id: "zipic",
    name: "Zipic",
    url: "https://zipic.app/",
    icon: "/images/compare/zipic.png",
    summary: "作り込まれたMac向けの圧縮アプリで、機能が多く、自動化の手段も豊富です。",
    good: [
      "対応形式が多く、JPEG、PNG、WebP、HEIC、AVIF、JPEG XL、TIFF、GIF、SVG、PDFなどを扱えます。",
      "監視フォルダ、Appleのショートカット、Raycast拡張、CLI、Finderとの連携があります。",
      "macOS 13以降でオフライン動作し、IntelとAppleシリコンの両方に対応しています。Windows版はベータ版です。",
    ],
    mind: [
      "無料版は基本的な形式で1日25回まで圧縮でき、無制限に使うには2台分で買い切り29.99ドルかかります。",
    ],
  },
  {
    id: "compresto",
    name: "Compresto",
    url: "https://compresto.app/",
    icon: "/images/compare/compresto.png",
    summary:
      "動画、画像、GIF、PDFを1つのアプリで圧縮できる有料のMacアプリです。Setappでも提供されています。",
    good: [
      "1つのアプリで多くのファイル形式を扱えます。画像と同じくらい動画も圧縮するなら便利です。",
      "macOS 13以降で、監視フォルダと、Appleシリコンで高速化したローカル処理に対応しています。",
    ],
    mind: [
      "買い切りライセンスはMac 1台で49ドルから。サブスクリプションもあります。",
      "画像しか扱わないなら、使わない動画機能にもお金を払うことになります。",
    ],
  },
  {
    id: "jpegmini",
    name: "JPEGmini",
    url: "https://www.jpegmini.com/",
    icon: "/images/compare/jpegmini.png",
    summary: "写真家に人気の、歴史ある商用の写真最適化アプリです。",
    good: [
      "写真の見た目を保つことを目指した、JPEGとHEICの最適化。",
      "上位プランでは、Lightroom、Photoshop、Capture One用のプラグインがあります。",
      "監視フォルダによる自動化。",
    ],
    mind: [
      "Proは買い切り59ドルで、プラグインと自動化は別料金です。無料版は試用期間のあと1日50枚までです。",
      "写真専用なので、PNGには対応していません。",
    ],
  },
  {
    id: "tinypng",
    name: "TinyPNG",
    url: "https://tinypng.com/",
    icon: "/images/compare/tinypng.png",
    summary:
      "おそらく最も有名なオンライン圧縮サービスです。APIと、WordPressやFigma用のプラグインもあります。",
    good: [
      "インストール不要なので、どのコンピュータでも使えます。",
      "PNGの非可逆圧縮の質が高く、AVIF、WebP、JPEG XL、PNG、JPEG、SVGで出力できます。",
      "APIは、アップロードされた画像を自動で処理するサイトに向いています。",
    ],
    mind: [
      "画像はTinyPNGのサーバにアップロードされます。サイトの説明では、最大48時間保管されます。",
      "無料のWebツールは一度に20枚、1枚5 MBまでです。それを超えるとサブスクリプションが必要です。",
    ],
  },
  {
    id: "squoosh",
    name: "Squoosh",
    url: "https://squoosh.app/",
    icon: "/images/compare/squoosh.png",
    summary:
      "Google Chrome Labsによる無料のオープンソース（Apache 2.0）Webアプリです。ブラウザ内で動き、画像をサーバに送りません。ただし、サイトでは基本的なアクセス情報の取得にGoogleアナリティクスを使っています。",
    good: [
      "元画像と結果を並べて見られるスライダで、1枚の画像を目で見ながら調整できます。",
      "AVIFやWebPなどの新しい形式に、どのOSでも対応しています。",
    ],
    mind: ["Webアプリには一括モードがないため、一度に扱えるのは1枚だけです。"],
  },
  {
    id: "xnconvert",
    name: "XnConvert",
    url: "https://www.xnview.com/en/xnconvert/",
    icon: "/images/compare/xnconvert.png",
    summary: "XnViewの開発元による、Windows、macOS、Linux向けの一括変換アプリです。",
    good: [
      "500以上の形式を読み込み、約70の形式で書き出せます。",
      "サイズ変更、切り抜き、回転、色調整、透かし、メタデータ、監視フォルダなど、80以上の一括処理アクションがあります。",
      "Windows、macOS、Linuxで動作します。",
    ],
    mind: [
      "個人利用と教育利用は無料で、企業ではライセンスが必要です（1席15ユーロ）。",
      "画面は情報が詰まっていてMacアプリらしさがなく、圧縮は数あるアクションの1つにすぎません。",
    ],
  },
  {
    id: "finder",
    name: "Finderとプレビュー",
    url: "https://www.macrumors.com/how-to/convert-images-macos-finder/",
    icon: "/images/compare/finder.png",
    summary:
      "そもそも別のアプリはいらないかもしれません。macOS 12 Monterey以降、Finderには「イメージを変換」というクイックアクションがあります。画像を選んで右クリックし、「クイックアクション」から「イメージを変換」を選びます。形式はJPEG、PNG、HEIFから、サイズは小、中、大、実際のサイズから選べ、メタデータを残すかどうかも指定できます。プレビューでは、画質スライダを使って画像を1枚ずつ書き出せます。",
    good: [
      "無料で、macOS 12以降なら最初から入っています。",
      "たまに数ファイルを変換するなら十分です。プレビューの1枚ずつの書き出しは、ずっと前から使えます。",
    ],
    mind: [
      "設定項目は少なめです。「イメージを変換」ではピクセル数の指定も画質の設定もできません。",
      "設定は次回に引き継がれず、Apple標準のエンコーダはファイルを最小にするようには調整されていません。",
    ],
  },
];

export const underpressured = {
  id: "underpressured",
  name: "Underpressured",
  icon: "/icon-192.png",
  summary:
    "画像をまとめて小さくする、無料のオープンソース（MIT）Macアプリです。プリセットと保存先を選び、ファイルやフォルダをドロップするだけです。",
  good: [
    "ウインドウは1つ、選ぶ項目も少ないシンプルな画面です。最初の一括処理の前に覚えることはありません。",
    "プリセットには、形式、画質、サイズの上限、メタデータの設定をまとめて保存します。4つが最初から入っていて、最大20個まで保存でき、⌘1〜⌘9で切り替えられます。",
    "オリジナルの扱いは自分で選べます。置き換える、ゴミ箱に移す、そのまま残してサブフォルダ構成ごと別のフォルダにコピーを書き出す、のいずれかです。名前が重複したら番号を付けるので、思わぬ上書きは起きません。",
    "結果はまず一時ファイルに書き込み、保存したファイルには元の日付、Finderのタグ、アクセス権を引き継ぎます。",
    "JPEGはjpegli、非可逆のPNGはquantizr、ロスレスのPNGはoxipngでエンコードし、サイズ変更はリニアライトのLanczosで行います。",
    "HEIC、WebP、AVIF、TIFF、JPEG XLを読み込んでJPEGかPNGで書き出すので、iPhoneの写真の変換にも使えます。",
    "結果がオリジナルより大きくなる場合はオリジナルを残し、最適化済みのファイルは次回からスキップします。",
    "制限、アカウント、アクセス解析はなく、処理はすべてMac上で行います。",
  ],
  mind: [
    "Appleシリコン搭載でmacOS 27以降のMacが必要です。上で紹介したアプリの多くは、古いシステムやIntelのMacでも動きます。",
    "書き出せるのは今のところJPEGとPNGだけです。",
    "GIF、SVG、RAW、アニメーション画像、動画、PDFは扱えません。",
    "監視フォルダ、クリップボードの自動化、コマンドラインツール、ショートカットのアクションはありません。",
    "まだ新しいアプリです。足りない機能があれば、サポートページから要望を送ってください。追加を検討します。",
  ],
} as const;

export const fit =
  "Underpressuredは、できるだけ少ない判断でフォルダ内の画像を小さくするために作りました。写真やスクリーンショットを何度も処理し、毎回同じ結果がほしい人向けです。設定を一度プリセットとして保存したら、あとはフォルダをドロップするだけ。サイズ変更、形式変換、圧縮を1回で済ませ、コピーを書き出すときはフォルダ構成を保ち、ファイルを大きくすることはありません。無料のオープンソースで、何もアップロードしません。";

export const limits: readonly string[] = [
  "**MacがIntelチップ搭載、またはmacOS 26以前の場合。**Underpressuredは動きませんが、ImageOptim、Clop、Zipic、XnConvertなら動きます。",
  "**WebP、AVIF、HEICで書き出したい場合。**Underpressuredは今のところJPEGとPNGしか書き出せません。Clop、Zipic、Squoosh、TinyPNGを検討してください。",
  "**コピーやドラッグのついでに画像を圧縮したい場合。**Clopはまさにそのためのアプリです。",
  "**動画、GIF、SVG、PDFを扱う場合。**Clop、Compresto、Zipicが対応しています。ImageOptimもGIFとSVGを扱えます。",
  "**LightroomやPhotoshopで写真を編集し、書き出し時に最適化したい場合。**JPEGminiに両方のプラグインがあります。",
  "**iPhoneの写真を数枚変換したいだけの場合。**Finderの「イメージを変換」アクションがすでにMacに入っています。",
];

export const faq: readonly Faq[] = [
  {
    question: "MacでImageOptimの代わりになる無料アプリは？",
    answer:
      "macOS 27を搭載したAppleシリコンのMacなら、UnderpressuredがImageOptimと同じく無料のオープンソースで、サイズ変更、形式変換、プリセットの保存も備えています。古いMacやIntelのMacなら、今でもImageOptimが無料の選択肢として一番です。画像が1枚だけなら、どのブラウザでも使えるSquooshがあります。",
  },
  {
    question: "UnderpressuredはImageOptimの代わりになりますか？",
    answer:
      "最近のAppleシリコン搭載MacでJPEGとPNGを扱うなら、なります。GIFとSVGの処理や古いMacでの利用には、引き続きImageOptimが向いています。",
  },
  {
    question: "Underpressuredはほかのアプリより圧縮率が高いですか？",
    answer:
      "画像と設定によります。私のベンチマークでは、UnderpressuredのエンコーダをAppleのエンコーダやpngquantと比べています。ほかのアプリと同じ条件で比べるテストはまだしていないので、そうは言い切れません。[ベンチマークを読む](/benchmarks)。",
  },
  {
    question: "Macで何もインストールせずに画像を圧縮できますか？",
    answer:
      "できます。Finderの「イメージを変換」クイックアクションで画像の縮小と変換ができ、プレビューでは画質スライダを使って1枚ずつ書き出せます。ブラウザなら、Squooshはローカルで処理し、TinyPNGはファイルを自社のサーバにアップロードします。",
  },
  {
    question: "ファイルを外に出さないMacの画像圧縮アプリは？",
    answer:
      "Underpressured、ImageOptim、Clop、Zipic、Compresto、XnConvert、Finderは、どれも画像をMac上で処理します。Squooshはアップロードせずにブラウザ内で動きます。TinyPNGは画像を自社のサーバにアップロードします。",
  },
  {
    question: "Underpressuredはなぜ無料なのですか？",
    answer: "MITライセンスのオープンソースプロジェクトだからです。有料プランはありません。",
  },
];

export const outro =
  "まだ迷うなら、同じフォルダのコピーを2つのアプリで処理して、結果を比べてみてください。Underpressuredはファイルごとのサイズの変化を表示します。";

export const tryDownload = `Underpressuredは[Mac App Store](${siteConfig.urls.appStore})か[GitHubのリリースページ](${siteConfig.urls.githubReleases})から入手できます。もし作業に合わなくても、このページが合うアプリを見つける手助けになればうれしいです。`;
