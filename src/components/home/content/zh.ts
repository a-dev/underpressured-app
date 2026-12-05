import { siteConfig } from "../../../shared/config/site";

export const links = {
  appStore: siteConfig.urls.appStore,
  githubRelease: siteConfig.urls.githubReleases,
  source: siteConfig.urls.githubRepo,
  changelog: siteConfig.urls.changelog,
} as const;

export const meta = {
  title: "Underpressured：Mac 上的图像批量压缩工具",
  description:
    "Underpressured 是一款免费开源的 Mac 应用，可以一次压缩、转换和缩放整个文件夹的图像。无需账户，不上传文件，也没有订阅。",
  socialTitle: "Underpressured：在 Mac 上压缩、转换和缩放图像",
  socialDescription:
    "在 Mac 上压缩、转换和缩放一张图像或整个文件夹的图像。Underpressured 免费且开源。",
} as const;

export const hero = {
  titleLines: ["统统", "压缩"],
  lead: "Underpressured 一次就能缩小 Mac 上整个文件夹的图像。它负责压缩、转换为 JPEG 或 PNG、调整尺寸，然后列出每个文件节省了多少空间。",
  promise: "无需账户，不上传文件，没有订阅。",
  appStoreAlt: "在 Mac App Store 下载",
  github: "从 GitHub 下载",
  meta: [siteConfig.processorRequirements, "macOS 27 或更高版本", "8 种语言"],
  whatsNew: {
    text: `${siteConfig.currentVersion} 版新功能 →`,
    href: "#whats-new",
  },
  stickers: { free: "免费", new: "新功能：文件列表中显示预览" },
  shot: {
    name: "05-finished",
    alt: "批量处理完成后的 Underpressured 窗口：一列照片，每行显示预览、处理前后的大小和节省的百分比。底栏显示 19 张图像，节省 32 MB。",
  },
} as const;

export const moves = {
  title: "三步搞定",
  lead: "大多数批量处理只需三步，几秒钟就能完成。",
  steps: [
    {
      title: "选择预设",
      text: "均衡 JPEG、网页、小尺寸、屏幕截图 PNG，或者你自己创建的预设。用 ⌘1、⌘2 等快捷键切换。",
      shot: {
        name: "02-preset-web",
        alt: "预设栏中选中了“网页”，下方是空的拖放区域。",
      },
    },
    {
      title: "拖入图像",
      text: "把文件或整个文件夹拖到窗口里。应用会跳过隐藏文件和非图像文件。",
      shot: {
        name: "04-processing",
        alt: "处理中的批次：19 张图像已完成 11 张，每个完成的行都显示节省的空间。",
      },
    },
    {
      title: "查看结果",
      text: "每行显示预览、新的大小和节省的百分比。预设会保持选中，所以下次只需两步。",
      shot: {
        name: "05-finished",
        alt: "完成的批量处理：每行都显示预览、新的大小和节省的百分比。",
      },
    },
  ],
} as const;

export const formats = {
  titleLines: ["输入：几乎都行", "输出：JPEG 或 PNG"],
  lead: "拖入七种常见格式中的任意一种，得到 JPEG 或 PNG，所有浏览器、应用和 CMS 都能打开。JPEG 和 PNG 文件也可以保留原格式。",
  inputLabel: "拖入",
  outputLabel: "得到",
  inputs: [
    { name: "JPEG", keepsFormat: true },
    { name: "PNG", keepsFormat: true },
    { name: "HEIC", keepsFormat: false },
    { name: "WebP", keepsFormat: false },
    { name: "TIFF", keepsFormat: false },
    { name: "AVIF", keepsFormat: false },
    { name: "JPEG XL", keepsFormat: false },
  ],
  actions: ["压缩", "转换", "缩放"],
  outputs: [
    {
      name: "JPEG",
      codec: "jpegli",
      text: "适合照片。按预设的质量写出渐进式 JPEG。无损模式会重写 JPEG，但不改动任何像素。",
      stat: "−11%",
      statText: "视觉质量相同时，比 Apple ImageIO 小",
    },
    {
      name: "PNG",
      codec: "quantizr · oxipng",
      text: "适合屏幕截图和图形。有损模式会选用更小的调色板，但不会低于你设定的质量下限。无损模式保留每一个像素。",
      stat: "28%",
      statText: "无损模式下屏幕截图缩小的比例，像素不变",
    },
  ],
  unsupported: "不支持：GIF、RAW、动画图像、多页 TIFF。",
  measured: { text: "测试方法 →", href: "/benchmarks" },
} as const;

export const bands = [
  {
    id: "presets",
    title: "和上次一样",
    text: "预设保存输出格式、质量、无损模式、缩放规则，以及是否保留元数据。最多可创建 20 个，拖动即可排序，任何修改都能用 ⌘Z 撤销。",
    bullets: [
      "按宽度、高度或长边缩放。图像绝不会被放大。",
      "无损模式保留 PNG 的每个像素和 JPEG 的每个系数。",
      "可以保留或去除 EXIF、GPS、IPTC 和 XMP。",
    ],
    shot: {
      name: "03-preset-popover",
      alt: "屏幕截图 PNG 的预设编辑器：输出格式、质量滑块、无损开关、缩放规则和“保留元数据”复选框。",
    },
  },
  {
    id: "destination",
    title: "替换、移到废纸篓，或两者都留",
    text: "可以覆盖原文件、把原文件移到废纸篓，或者保留原文件并把副本存到导出文件夹。拖入的文件夹在导出文件夹里保持原有的目录结构。",
    bullets: [
      "每个文件先保存为临时副本，保存成功后才替换，所以保存失败时原文件完好无损。",
      "日期、Finder 标签和权限都会保留。",
      "如果文件名已被占用，新文件会加上编号，例如 photo-2.jpg。应用绝不会覆盖无关的文件。",
    ],
    shot: {
      name: "09-replace-originals",
      alt: "已选择“替换原文件”，并开启了“将原文件移到废纸篓”选项。",
    },
  },
  {
    id: "results",
    title: "结果一目了然",
    text: "文件列表显示每张优化后图像的预览、新的大小和节省的百分比。可以用 Quick Look 查看、直接打开，或在 Finder 中显示。",
    bullets: [
      "如果输出文件被移动或删除，对应的行会提示你。",
      "可以只筛选失败或跳过的文件，并用直白的话说明原因。",
      "耗时较长的批量处理在后台完成时，会发送通知或弹跳 Dock 图标。",
    ],
    shot: {
      name: "07-missing-output",
      alt: "旅行照片文件夹的处理结果：每行显示预览、处理前后的大小和节省的百分比。",
    },
    extraShot: {
      name: "08-filter-failed",
      alt: "筛选出失败文件的列表：damaged.jpg 及其失败原因。",
    },
  },
] as const;

export const privacy = {
  title: "照片不出家门",
  text: "所有处理都在你的 Mac 上完成。Underpressured 不上传图像，不收集个人数据，也不需要账户。源代码公开在 GitHub 上，你可以自己查证。",
  links: [
    { text: "隐私政策 →", href: "/privacy" },
    { text: "源代码 →", href: links.source },
  ],
} as const;

export const whatsNew = {
  id: "whats-new",
  title: `${siteConfig.currentVersion} 版新功能`,
  items: [
    "文件列表中显示每张优化后图像的预览",
    "可选在批量处理完成时弹跳 Dock 图标",
    "如有需要，应用位于前台时也会发送通知",
    "点按“取消”会立即停止扫描文件夹",
    "大尺寸 PNG 的有损压缩不会超出内存预算",
  ],
  link: { text: "完整更新日志 →", href: links.changelog },
} as const;

export const faq = {
  title: "常见问题",
  items: [
    {
      question: "照片会变难看吗？",
      answer: "使用初始设置时，按 1:1 比例查看应该看不出差别。无损模式完全不改动像素。",
    },
    {
      question: "会上传我的图像吗？",
      answer: "不会。所有处理都在你的 Mac 上完成，应用也不需要账户。",
    },
    {
      question: "App Store 版还是 GitHub 版？",
      answer: "是同一个应用。App Store 版在沙盒中运行，通过 App Store 更新。GitHub 版会自行更新。",
    },
    {
      question: "需要什么样的 Mac？",
      answer: `搭载 ${siteConfig.processorRequirements}、运行 macOS 27 或更高版本的 Mac。`,
    },
    {
      question: "它和 ImageOptim 或 Clop 有什么区别？",
      answer: "[比较页面](/compare)介绍了价格、格式、隐私，以及什么情况下选别的应用更合适。",
    },
    {
      question: "真的免费吗？",
      answer: "是的。免费开源，没有广告，也没有应用内购买。",
    },
  ],
} as const;

export const outro = {
  before: "就这些。",
  word: "他妈的",
  wordHint: "已模糊的词，点按可切换显示",
  after: "简单。装上就能用。",
} as const;
