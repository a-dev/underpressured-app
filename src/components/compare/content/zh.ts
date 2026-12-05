import { siteConfig } from "../../../shared/config/site";
import type { Table } from "../../../shared/types/table";
import type { Faq, Tool } from "./types";

export const lastChecked = {
  iso: "2026-11-19",
  label: "2026 年 11 月 19 日",
} as const;

export const title = "Mac 上该用哪款图像压缩工具？";

export const meta = {
  title: "Mac 上的 ImageOptim 替代品对比",
  description:
    "从价格、格式、隐私和工作流程比较 ImageOptim、Clop、Zipic、iMazing Converter、Squoosh 等工具，也说明什么时候不该用 Underpressured。",
  socialTitle: title,
  socialDescription:
    "Underpressured 与另外十款 Mac 图像工具并排对比：价格、格式、隐私，以及什么时候该选别的应用。",
} as const;

export const page = {
  breadcrumb: "比较",
  navLabel: "比较主题",
  overview: { id: "overview", title: "概览" },
  features: { id: "features", title: "功能列表" },
  choice: { id: "choice", title: "如何选择" },
  fit: { id: "fit", title: "Underpressured 适合谁" },
  limits: { id: "limits", title: "什么时候别的应用更合适" },
  faq: { id: "questions", title: "常见问题" },
  try: { id: "try", title: "用你自己的文件夹试试" },
} as const;

export const intro = [
  "本页比较十款能在 Mac 上缩小图像的工具，包括 ImageOptim、Clop、Zipic 和 Squoosh。每一项都列出了这款应用擅长什么、需要注意什么，以及价格。Underpressured 是我开发的应用，本页也会说明什么时候别的应用更适合你。",
] as const;

export const note = {
  disclosure:
    "Underpressured 是我开发的。没有人付费让我收录或排除某款应用。关于其他应用的所有信息都来自它们自己的网站（链接在每段介绍的末尾）和我的使用经验。",
  checkedLabel: "最后核对",
  checkedFollowUp: "价格会变，购买前请到各网站核对。如果发现错误，请[告诉我](/support)，我会改正。",
} as const;

export const appLabels = {
  goodAt: "擅长",
  keepInMind: "注意",
} as const;

export const underpressuredLink = {
  text: "基准测试：环境、数据和局限",
  href: "/benchmarks",
} as const;

export const table: Table = {
  caption: "Mac 图像压缩工具一览",
  columns: ["应用", "价格", "开源", "运行平台", "批量", "输出", "缩放", "自动化"],
  rows: [
    [
      "Underpressured",
      "免费",
      "是，MIT",
      "Mac，Apple 芯片，macOS 27+",
      "是",
      "JPEG、PNG",
      "是",
      "无",
    ],
    [
      "ImageOptim",
      "免费",
      "是，GPL",
      "Mac，macOS 11+",
      "是",
      "与输入格式相同",
      "否",
      "命令行、Finder 服务",
    ],
    ["iMazing Converter", "免费", "否", "Mac、Windows", "是", "从 HEIC 转为 JPEG、PNG", "是", "无"],
    [
      "Clop",
      "有免费版，Pro 一次性 15 欧元",
      "否",
      "Mac，macOS 14+",
      "是",
      "多种，包括 WebP、AVIF、JXL",
      "是",
      "剪贴板、监视文件夹",
    ],
    [
      "Zipic",
      "每天免费 25 次，一次性 29.99 美元",
      "否",
      "Mac，macOS 13+；Windows 测试版",
      "是",
      "多种，包括 WebP、AVIF、JXL",
      "是",
      "监视文件夹、快捷指令、命令行",
    ],
    [
      "Compresto",
      "一次性 49 美元起",
      "否",
      "Mac，macOS 13+",
      "是",
      "图像、视频、PDF",
      "未注明",
      "监视文件夹",
    ],
    [
      "JPEGmini",
      "每天免费 50 张，Pro 一次性 59 美元",
      "否",
      "Mac、Windows",
      "是",
      "JPEG、HEIC",
      "Pro 版",
      "监视文件夹、插件",
    ],
    [
      "TinyPNG",
      "免费 20 张，之后需订阅",
      "否",
      "网页，上传文件",
      "每次 20 张",
      "多种，包括 WebP、AVIF、JXL",
      "仅 API",
      "API、插件",
    ],
    [
      "Squoosh",
      "免费",
      "是，Apache 2.0",
      "任意浏览器，本地处理",
      "否",
      "多种，包括 WebP、AVIF",
      "是",
      "无",
    ],
    [
      "XnConvert",
      "个人免费，商用 15 欧元",
      "否",
      "Mac、Windows、Linux",
      "是",
      "约 70 种格式",
      "是",
      "监视文件夹",
    ],
    [
      "Finder 转换图像",
      "免费，系统自带",
      "否",
      "Mac，macOS 12+",
      "是",
      "JPEG、PNG、HEIF",
      "小、中、大",
      "快捷指令、自动操作",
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
      "ImageOptim 可能是 Mac 上最知名的图像优化工具。它免费开源（GPL），已经存在多年。把图像拖进去，它会用 MozJPEG、pngquant、Zopfli、Pngcrush、SVGO 等知名工具原地重新压缩。它默认无损压缩，有损压缩需要在设置里开启。",
    good: [
      "无损优化 JPEG、PNG、GIF 和 SVG。",
      "PNG 设置很多。根据我的经验，如果你愿意花时间调试，PNG 文件几乎能压到最小。",
      "免费，没有任何限制。",
      "提供命令行工具、Finder 服务菜单和 Sketch 集成。",
      "支持 macOS 11 及更高版本，包括 Intel Mac。",
    ],
    mind: [
      "它保持每个文件的原有格式，所以不能缩放或转换。",
      "它会覆盖原文件，也没有可保存的预设。",
    ],
  },
  {
    id: "imazing-converter",
    name: "iMazing Converter",
    url: "https://imazing.com/converter",
    icon: "/images/compare/imazing-converter.png",
    summary:
      "iMazing 开发商推出的免费转换工具。它把 iPhone 拍摄的 HEIC 照片和 HEVC 视频转换成其他应用和其他人都能打开的格式。",
    good: [
      "HEIC 转 JPEG 或 PNG，HEVC 视频转 H.264 MP4。",
      "可以设置质量和分辨率，选择保留或去除 EXIF，并支持广色域色彩配置文件。",
      "提供 Mac 版和 Windows 版。",
    ],
    mind: ["它只转换 Apple 的格式，不能压缩你已有的 JPEG 或 PNG。"],
  },
  {
    id: "clop",
    name: "Clop",
    url: "https://lowtechguys.com/clop/",
    icon: "/images/compare/clop.png",
    summary:
      "一款在你拷贝和拖动文件时就压缩文件的 Mac 工具。拷贝一张图像，Clop 会直接在剪贴板里压缩它，粘贴出来的就是更小的文件。把文件拖到它的拖放区（可以在光标处唤出），就能压缩或转换。它也能处理视频和 PDF，所有操作都在本地运行。",
    good: [
      "剪贴板压缩和拖放区都设计得很周到。",
      "监视文件夹，设置好就不用再管。",
      "可以压缩视频和 PDF，并输出 WebP、AVIF 和 JPEG XL。",
      "为重复任务提供流水线和预设拖放区，还有缩放用的键盘快捷键。",
      "有免费版，Pro 版一次性 15 欧元。",
    ],
    mind: [
      "根据它的价格表，免费版每次最多处理 5 个拖入的文件。批量模式和自动剪贴板优化都只在 Pro 版提供。",
      "应用本身闭源，但它使用的编码器是开源的。",
      "它的好几个想法我都喜欢。不过对我来说，处理一个简单任务时，它的面板和选项要我花的心思太多了。这是个人口味问题，你可以试试免费版，自己判断。",
    ],
  },
  {
    id: "zipic",
    name: "Zipic",
    url: "https://zipic.app/",
    icon: "/images/compare/zipic.png",
    summary: "一款做工精致的 Mac 压缩工具，功能列表很长，自动化方式也很多。",
    good: [
      "支持多种格式：JPEG、PNG、WebP、HEIC、AVIF、JPEG XL、TIFF、GIF、SVG、PDF 等。",
      "监视文件夹、Apple 快捷指令、Raycast 扩展、命令行工具和 Finder 集成。",
      "可离线运行于 macOS 13+，支持 Intel 和 Apple 芯片。Windows 版正在测试。",
    ],
    mind: [
      "免费版每天可压缩 25 次，只支持基本格式。无限使用需一次性支付 29.99 美元，可用于 2 台设备。",
    ],
  },
  {
    id: "compresto",
    name: "Compresto",
    url: "https://compresto.app/",
    icon: "/images/compare/compresto.png",
    summary: "一款付费 Mac 应用，在一个地方压缩视频、图像、GIF 和 PDF。Setapp 上也有。",
    good: [
      "一个应用处理多种文件类型，如果你压缩视频和压缩图像一样频繁，会很方便。",
      "支持监视文件夹，在 macOS 13+ 上本地处理，并利用 Apple 芯片加速。",
    ],
    mind: [
      "一次性许可证起价 49 美元，可用于一台 Mac，另外也有订阅方案。",
      "如果你只处理图像，就是在为用不到的视频功能付费。",
    ],
  },
  {
    id: "jpegmini",
    name: "JPEGmini",
    url: "https://www.jpegmini.com/",
    icon: "/images/compare/jpegmini.png",
    summary: "一款历史悠久的商业照片优化工具，在摄影师中很受欢迎。",
    good: [
      "优化 JPEG 和 HEIC，尽量让照片看起来不变。",
      "高级版提供 Lightroom、Photoshop 和 Capture One 插件。",
      "监视文件夹自动化。",
    ],
    mind: [
      "Pro 版一次性 59 美元，插件和自动化另外收费。试用期结束后，免费版每天可处理 50 张图像。",
      "它只处理照片，不支持 PNG。",
    ],
  },
  {
    id: "tinypng",
    name: "TinyPNG",
    url: "https://tinypng.com/",
    icon: "/images/compare/tinypng.png",
    summary: "可能是最知名的在线压缩工具，还提供 API，以及 WordPress 和 Figma 插件。",
    good: [
      "无需安装，在任何电脑上都能用。",
      "有损 PNG 压缩效果不错，可输出 AVIF、WebP、JPEG XL、PNG、JPEG 和 SVG。",
      "API 适合自动处理上传图像的网站。",
    ],
    mind: [
      "你的图像会上传到 TinyPNG 的服务器，网站称最多保留 48 小时。",
      "免费网页工具每次处理 20 张图像，每张最大 5 MB，超出部分需要订阅。",
    ],
  },
  {
    id: "squoosh",
    name: "Squoosh",
    url: "https://squoosh.app/",
    icon: "/images/compare/squoosh.png",
    summary:
      "Google Chrome Labs 推出的免费开源（Apache 2.0）网页应用。它在浏览器中运行，不会把图像发送到服务器，不过网站会用 Google Analytics 收集基本的访问数据。",
    good: [
      "通过并排显示原图和结果的滑块，凭肉眼微调单张图像。",
      "在任何操作系统上都能使用 AVIF、WebP 等新格式。",
    ],
    mind: ["网页应用没有批量模式，每次只能处理一张图像。"],
  },
  {
    id: "xnconvert",
    name: "XnConvert",
    url: "https://www.xnview.com/en/xnconvert/",
    icon: "/images/compare/xnconvert.png",
    summary: "XnView 开发商推出的批量转换工具，支持 Windows、macOS 和 Linux。",
    good: [
      "可读取 500 多种格式，写入约 70 种。",
      "80 多种批量操作：缩放、裁剪、旋转、颜色、水印、元数据、监视文件夹。",
      "支持 Windows、macOS 和 Linux。",
    ],
    mind: [
      "个人和教育用途免费，企业需要购买许可证（单个席位 15 欧元）。",
      "界面密集，用起来不像 Mac 应用，而且压缩只是众多操作之一。",
    ],
  },
  {
    id: "finder",
    name: "Finder 和预览",
    url: "https://www.macrumors.com/how-to/convert-images-macos-finder/",
    icon: "/images/compare/finder.png",
    summary:
      "你也许根本不需要另装应用。从 macOS 12 Monterey 开始，Finder 提供“转换图像”快速操作。选中图像，右键点按，选择“快速操作”，再选择“转换图像”。然后选择 JPEG、PNG 或 HEIF，选择尺寸（小、中、大或实际大小），以及是否保留元数据。“预览”可以用质量滑块导出单张图像。",
    good: [
      "免费，macOS 12 及更高版本已经自带。",
      "偶尔处理几个文件足够用，而且“预览”提供单张图像导出的时间要长得多。",
    ],
    mind: [
      "可调选项很少：“转换图像”不能指定精确的像素尺寸，也没有质量设置。",
      "每次运行之间不保存任何设置，而且 Apple 的标准编码器并没有为压出最小的文件而调校。",
    ],
  },
];

export const underpressured = {
  id: "underpressured",
  name: "Underpressured",
  icon: "/icon-192.png",
  summary:
    "一款免费开源（MIT）的 Mac 应用，用来批量缩小图像。选择一个预设，选择结果保存的位置，然后拖入文件或文件夹。",
  good: [
    "界面简单，只有一个窗口和几个选项，第一次批量处理前不需要学习。",
    "预设把格式、质量、尺寸上限和元数据设置保存在一起。内置四个预设，最多可保存 20 个，并用 ⌘1 到 ⌘9 切换。",
    "原文件如何处理由你决定：替换、移到废纸篓，或者保留原文件，把副本导出到另一个文件夹，子文件夹结构不变。重名文件会加上后缀，不会意外覆盖任何文件。",
    "每个结果都先写入临时文件，保存后的文件保留原有的日期、Finder 标签和权限。",
    "它用 jpegli 编码 JPEG，用 quantizr 编码有损 PNG，用 oxipng 编码无损 PNG，并在线性光中用 Lanczos 缩放。",
    "它能读取 HEIC、WebP、AVIF、TIFF 和 JPEG XL，输出 JPEG 或 PNG，所以也能转换 iPhone 照片。",
    "如果结果比原文件还大，就保留原文件。下次会跳过已经优化过的文件。",
    "没有限制、账户或分析统计，所有处理都在你的 Mac 上完成。",
  ],
  mind: [
    "它需要搭载 Apple 芯片、运行 macOS 27 或更高版本的 Mac。上面的大多数应用都能在旧系统和 Intel Mac 上运行。",
    "目前只能输出 JPEG 和 PNG。",
    "不支持 GIF、SVG、RAW、动画图像、视频或 PDF。",
    "没有监视文件夹、剪贴板自动化、命令行工具或快捷指令操作。",
    "这是一款年轻的应用。如果你需要更多功能，请通过支持页面反馈，我会尽量加上。",
  ],
} as const;

export const fit =
  "我开发 Underpressured，是为了用尽可能少的决定缩小一个文件夹的图像。它适合反复处理照片或屏幕截图、每次都想要相同结果的人。先把设置存成预设，之后拖入文件夹即可。它一次完成缩放、转换和压缩，导出副本时保留文件夹结构，也绝不会让文件变大。它免费开源，不上传任何内容。";

export const limits: readonly string[] = [
  "**你的 Mac 使用 Intel 芯片，或运行 macOS 26 及更早版本。** Underpressured 无法在上面运行，但 ImageOptim、Clop、Zipic 和 XnConvert 可以。",
  "**你需要输出 WebP、AVIF 或 HEIC。** Underpressured 目前只输出 JPEG 和 PNG。可以看看 Clop、Zipic、Squoosh 或 TinyPNG。",
  "**你想在拷贝或拖动时就压缩图像。** Clop 就是围绕这个功能设计的。",
  "**你需要处理视频、GIF、SVG 或 PDF。** Clop、Compresto 和 Zipic 支持这些格式。ImageOptim 能处理 GIF 和 SVG。",
  "**你在 Lightroom 或 Photoshop 中编辑照片，想在导出时优化。** JPEGmini 为两者都提供了插件。",
  "**你只需要转换几张 iPhone 照片。** Finder 的“转换图像”操作已经在你的 Mac 上了。",
];

export const faq: readonly Faq[] = [
  {
    question: "Mac 上有什么好用的免费 ImageOptim 替代品？",
    answer:
      "在运行 macOS 27 的 Apple 芯片 Mac 上，Underpressured 和 ImageOptim 一样免费开源，并增加了缩放、格式转换和可保存的预设。在较旧的 Mac 或 Intel Mac 上，ImageOptim 仍是最好的免费选择。如果只有一张图像，Squoosh 在任何浏览器中都能用。",
  },
  {
    question: "Underpressured 能取代 ImageOptim 吗？",
    answer:
      "在较新的 Apple 芯片 Mac 上处理 JPEG 和 PNG，可以。ImageOptim 仍然支持 GIF 和 SVG，也能在旧款 Mac 上运行。",
  },
  {
    question: "Underpressured 的压缩效果比其他应用更好吗？",
    answer:
      "这取决于图像和设置。我的基准测试把 Underpressured 的编码器与 Apple 的编码器和 pngquant 做了比较。我还没有和其他应用做过同条件测试，所以不会这样宣称。[查看基准测试](/benchmarks)。",
  },
  {
    question: "不安装任何软件，能在 Mac 上压缩图像吗？",
    answer:
      "可以。Finder 的“转换图像”快速操作可以缩小和转换图像，“预览”可以用质量滑块导出单张图像。在浏览器里，Squoosh 在本地处理，TinyPNG 则会把文件上传到它的服务器。",
  },
  {
    question: "哪些 Mac 图像压缩工具能保护我的文件隐私？",
    answer:
      "Underpressured、ImageOptim、Clop、Zipic、Compresto、XnConvert 和 Finder 都在你的 Mac 上处理图像。Squoosh 在浏览器中运行，不上传文件。TinyPNG 会把图像上传到它的服务器。",
  },
  {
    question: "Underpressured 为什么免费？",
    answer: "它是一个采用 MIT 许可证的开源项目，没有付费版本。",
  },
];

export const outro =
  "如果还拿不定主意，可以用两款应用分别处理同一文件夹的副本，比较结果。Underpressured 会显示每个文件的大小变化。";

export const tryDownload = `从 [Mac App Store](${siteConfig.urls.appStore}) 或 [GitHub releases](${siteConfig.urls.githubReleases}) 获取 Underpressured。如果它不适合你的工作，希望本页能帮你找到合适的应用。`;
