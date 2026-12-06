export const layout = {
  skipLink: "本文へ移動",
  lastUpdated: "最終更新日：{date}",
  socialImageAlt:
    "Underpressuredのアプリアイコンと英語の文字「Compress, convert, and resize images on Mac. Process a folder of images together.」",
} as const;

export const header = {
  languageLabel: "言語",
} as const;

export const footer = {
  label: "フッター",
  links: [
    { href: "/help", label: "ヘルプ", hint: "使い方とよくある質問" },
    { href: "/compare", label: "比較", hint: "ほかのアプリとの違い" },
    {
      href: "/benchmarks",
      label: "ベンチマーク",
      hint: "速度とサイズの計測結果",
    },
    { href: "/support", label: "サポート", hint: "開発者に連絡する" },
    { href: "/privacy", label: "プライバシー", hint: "Macの外に出ないもの" },
  ],
  license: "MITライセンス、2026",
  builtBy: "開発：",
} as const;

export const notFound = {
  title: "Underpressured、ページが見つかりません",
  heading: "このページは見つかりません。",
  text: "リンクが古いか、アドレスが間違っているかもしれません。ホームから、Underpressuredの紹介やベンチマーク結果を見られます。",
  navLabel: "ページが見つかりません",
  home: "Underpressuredのホームへ戻る",
  support: "サポートに連絡",
} as const;
