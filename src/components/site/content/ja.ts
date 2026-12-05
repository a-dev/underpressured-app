export const layout = {
  skipLink: "本文へ移動",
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
  text: "リンクが古いか、アドレスが間違っている可能性があります。ホームに戻ると、Underpressuredの紹介とベンチマーク結果を読めます。",
  navLabel: "ページが見つかりません",
  home: "Underpressuredのホームへ戻る",
  support: "サポートに連絡",
} as const;
