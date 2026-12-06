export const layout = {
  skipLink: "跳到正文",
  lastUpdated: "最后更新：{date}",
  socialImageAlt:
    "Underpressured 应用图标，配有英文文字“Compress, convert, and resize images on Mac. Process a folder of images together.”",
} as const;

export const header = {
  languageLabel: "语言",
} as const;

export const footer = {
  label: "页脚",
  links: [
    { href: "/help", label: "帮助", hint: "使用指南和常见问题" },
    { href: "/compare", label: "比较", hint: "和其他应用的区别" },
    { href: "/benchmarks", label: "基准测试", hint: "速度和体积测试结果" },
    { href: "/support", label: "支持", hint: "联系开发者" },
    { href: "/privacy", label: "隐私", hint: "哪些内容留在你的 Mac 上" },
  ],
  license: "MIT 许可证，2026",
  builtBy: "开发者：",
} as const;

export const notFound = {
  title: "Underpressured，找不到页面",
  heading: "找不到这个页面。",
  text: "链接可能已过期，或者地址有误。返回首页可以了解 Underpressured 及其基准测试结果。",
  navLabel: "找不到页面",
  home: "返回 Underpressured 首页",
  support: "联系支持",
} as const;
