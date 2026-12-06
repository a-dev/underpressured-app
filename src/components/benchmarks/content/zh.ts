import type { Table } from "../../../shared/types/table";
import type { Section } from "./types";

export const meta = {
  title: "Underpressured 图像压缩基准测试",
  description:
    "比较 Underpressured 的图像压缩和缩放效果。查看文件大小、质量分数和处理时间，以及测试环境和局限。",
  socialTitle: "Underpressured 的图像处理表现如何",
  socialDescription:
    "比较 JPEG 和 PNG 压缩、线性光缩放和批量处理的结果。了解测试方法，以及结果适用的范围。",
} as const;

export const page = {
  title: "基准测试",
  navLabel: "基准测试主题",
  overview: { id: "overview", title: "概览" },
  setup: { id: "setup", title: "测试环境" },
  method: { id: "method", title: "方法与局限" },
  resultLabel: "结果",
  unpublished: "基准测试脚本、源图像和完整结果尚未公开。",
  related:
    "[Underpressured 与其他 Mac 图像压缩工具的对比](/compare)列出了价格、格式和隐私方面的差异。",
} as const;

export const intro =
  "这些测试比较 Underpressured 中的图像处理方法。测试在一台机器上用一组 40 张图像测量文件大小、质量和处理时间，所以你的结果可能不同。[SSIMULACRA2] 和 [Butteraugli] 会把每个输出与其源文件对比打分。";

export const stats = [
  { value: "−11%", label: "质量相同时，JPEG 文件比 [ImageIO] 小" },
  {
    value: "4.45 秒",
    label: "Underpressured 缩放并编码 100 张 1200 万像素照片所用的时间",
  },
  { value: "28%", label: "屏幕截图缩小的比例，每个像素都不变" },
  {
    value: "+10",
    label: "在线性光而非伽马空间中缩放时，SSIMULACRA2 提高的分数",
  },
] as const;

export const setup = [
  {
    term: "机器",
    text: "Apple M2（4 个性能核心 + 4 个能效核心），16 GB，macOS 27。",
  },
  {
    term: "图像",
    text: "40 个来自 Wikimedia Commons 的开放许可文件，包括 20 张 1200 万到 5000 万像素的照片、10 张界面屏幕截图、5 个带透明度的 PNG，以及 5 个边界用例，例如 16 位灰度图。",
  },
  {
    term: "SSIMULACRA2",
    text: "衡量输出与源文件看起来有多相似。分数越高越好，100 表示完全相同。达到 90 及以上时，按 1:1 比例查看看不出差别。",
  },
  {
    term: "Butteraugli",
    text: "衡量输出与源文件看起来有多不同。分数越低越好。",
  },
] as const;

export const sections: readonly Section[] = [
  {
    id: "jpeg",
    label: "JPEG",
    title: "jpegli 对比 Apple ImageIO",
    lead: "对每张照片，每个编码器都会寻找仍能达到目标 SSIMULACRA2 分数的最低质量值，然后比较文件大小。",
    verdict: "质量相同时，[jpegli] 的文件小 11% 到 14%。在 90 分时，文件不到 ImageIO 的一半。",
    chart: {
      title: "同分时 jpegli 文件大小占 ImageIO 的比例",
      note: "每个文件的中位数。ImageIO 为 100%。",
      max: 100,
      bars: [
        { label: "70 分", value: 86.2, display: "86%", pick: true },
        { label: "80 分", value: 89.0, display: "89%", pick: true },
        { label: "90 分", value: 44.7, display: "45%", pick: true },
      ],
    },
    table: {
      caption:
        "20 张照片中每个文件的中位数。“大小”列为 jpegli 与 ImageIO 文件大小的比值。成对数值为 jpegli / ImageIO。",
      columns: ["目标", "文件数", "大小", "质量", "Butteraugli"],
      rows: [
        ["70", "20", "0.862", "57.5 / 41", "3.17 / 3.85"],
        ["80", "20", "0.890", "84.5 / 59", "2.08 / 2.44"],
        ["90", "9（两者均达标）", "0.447", "98 / 100", "—"],
      ],
    },
    notes: [
      "在 90 分时，即使质量设为 100，ImageIO 在 20 张照片中仍有 11 张未达标。jpegli 有 7 张未达标。",
      "在相同的 SSIMULACRA2 分数下，jpegli 的 Butteraugli 距离也更低。所以文件更小并不是某一个指标造成的假象。",
      "两者的质量刻度不同。在 SSIMULACRA2 80 分时，jpegli 质量 85 的效果与 ImageIO 质量 59 大致相同。",
    ],
  },
  {
    id: "png-lossy",
    label: "PNG，有损",
    title: "quantizr 对比 pngquant",
    lead: "两个量化器都在 10 张屏幕截图和 5 个带透明度的 PNG 上运行。每次运行使用 16、32、64、128 或 256 色的调色板，以及 0、0.5 或 1 的抖动级别，再用 [oxipng] 优化每个输出。每个文件取达到目标分数的最小输出作为结果。",
    verdict:
      "在两者都达标的文件上，[quantizr] 在 80 分和 85 分时文件小 11% 到 13%。quantizr 的许可证也更宽松。",
    chart: {
      title: "quantizr 文件大小占 [pngquant] 的比例",
      note: "两个量化器均达标文件的中位数。pngquant 为 100%。",
      max: 110,
      bars: [
        { label: "80 分", value: 87.3, display: "87% · 11 个文件", pick: true },
        { label: "85 分", value: 88.8, display: "89% · 6 个文件", pick: true },
        {
          label: "90 分",
          value: 102.0,
          display: "102% · 2 个文件",
          pick: true,
        },
      ],
    },
    table: {
      caption: "quantizr 按调色板大小和抖动级别的 SSIMULACRA2 中位数",
      columns: ["颜色数", "抖动 0", "抖动 0.5", "抖动 1"],
      rows: [
        ["16", "22", "26", "32"],
        ["32", "47", "51", "57"],
        ["64", "63", "70", "74"],
        ["128", "76", "79", "80"],
        ["256", "83", "85", "85"],
      ],
    },
    notes: [
      "固定的调色板大小行不通。同样是 64 色，分数在 33 到 80 以上不等，视图像而定。",
      "应用会从小到大尝试调色板，保留第一个能达到同质量 jpegli 分数的调色板。如果没有调色板达到该分数，或文件没有变小，图像就保留全彩。",
      "使用“网页”预设的默认质量时，10 张屏幕截图中有 4 张保留全彩。文字和界面渐变需要超过 256 种颜色。",
      "pngquant 使用 GPL-3 许可证。它只用于比较，不是应用的一部分。",
    ],
  },
  {
    id: "png-lossless",
    label: "PNG，无损",
    title: "oxipng 压缩级别",
    lead: "oxipng 在不改变像素的情况下重新压缩 PNG。级别越高，尝试的压缩策略越多。逐像素检查发现，每个输出都与源文件完全相同。",
    verdict: "级别 2 用 17.6 秒节省 28.4%。级别 max 节省 29.9%，但需要 209.5 秒。",
    chart: {
      title: "在单核上优化 10 张屏幕截图所需的时间",
      note: "9.5 MB 屏幕截图的总秒数。",
      max: 210,
      bars: [
        {
          label: "-o 2",
          value: 17.6,
          display: "17.6 秒 · 节省 28.4%",
          pick: true,
        },
        { label: "-o 4", value: 32.8, display: "32.8 秒 · 节省 29.7%" },
        { label: "-o max", value: 209.5, display: "209.5 秒 · 节省 29.9%" },
      ],
    },
    table: {
      caption: "屏幕截图，10 个文件，9.5 MB",
      columns: ["级别", "节省中位数", "总节省", "毫秒中位数（全部核心）", "毫秒中位数（单核）"],
      rows: [
        ["-o 2（默认）", "33.8%", "28.4%", "1,269", "1,544"],
        ["-o 4", "35.8%", "29.7%", "2,376", "3,094"],
        ["-o max", "36.4%", "29.9%", "5,738", "20,082"],
      ],
      pickRow: 0,
    },
    notes: [
      "[Zopfli] 比级别 max 多节省约 3%，但每个 1 MB 的文件需要 40 到 85 秒。应用不提供这个选项。",
      "应用会同时处理多张图像，所以单核时间才是关键数字。在级别 2 下，典型文件需要 1.5 到 3.7 秒。",
      "一个 37 MB 的 16 位灰度文件在每个级别都只缩小 0.5%。对这个文件来说，更高的级别只会增加耗时。",
    ],
  },
  {
    id: "resize",
    label: "缩放",
    title: "在线性光中缩放",
    lead: "测试比较了在 macOS 上缩小图像的四种方式：线性光中的 [vImage]、伽马空间中的 vImage、ImageIO 缩略图和 [Core Graphics]。目标尺寸为长边 2048 px 和 1280 px。参照为手写的线性光 Lanczos-4 滤波器。",
    verdict: "线性光中的 vImage Lanczos 在每张图像上都得分最高。",
    chart: {
      title: "与参照相比的 SSIMULACRA2，照片缩放至 2048 px",
      note: "20 张照片的中位数。分数越高越好。",
      max: 100,
      bars: [
        { label: "vImage，线性光", value: 92.88, display: "92.9", pick: true },
        { label: "vImage，伽马空间", value: 82.14, display: "82.1" },
        { label: "ImageIO 缩略图", value: 70.29, display: "70.3" },
        { label: "Core Graphics", value: 68.77, display: "68.8" },
      ],
    },
    table: {
      caption: "SSIMULACRA2 中位数（括号内为最低分），以及每张照片的毫秒中位数",
      columns: ["方法", "照片 2048", "照片 1280", "屏幕截图 1280", "照片毫秒，2048"],
      rows: [
        ["vImage，线性光", "92.9 (91.6)", "93.9 (90.7)", "90.8 (87.6)", "169"],
        ["vImage，伽马空间", "82.1 (71.8)", "77.4 (63.2)", "61.7 (18.9)", "98"],
        ["ImageIO 缩略图", "70.3 (46.5)", "65.4 (34.7)", "53.8 (12.8)", "66"],
        ["Core Graphics", "68.8 (56.4)", "63.2 (47.9)", "54.5 (14.7)", "112"],
      ],
      pickRow: 0,
    },
    notes: [
      "缩放经过伽马编码的像素，会让文字、树叶和高光等细节变暗或变亮。缩小的幅度越大，误差越大。",
      "线性光每张照片多花 60 到 70 毫秒。对于 5000 万像素的照片，峰值内存为 1.3 GB，伽马空间为 602 MB。",
    ],
  },
  {
    id: "speed",
    label: "速度",
    title: "100 张照片，从头到尾",
    lead: "Underpressured 解码了 100 张约 1200 万像素的照片，每次处理四张。它在线性光中把每张照片缩放到 2048 px，用 jpegli 以质量 80 编码，然后写入磁盘。",
    verdict: "Underpressured 在 M2 上用时 4.45 秒。目标是在基础款 M1 上不超过 30 秒。",
    chart: {
      title: "每张照片各阶段的时间中位数",
      note: "单位为毫秒，同时处理四张照片。",
      max: 100,
      bars: [
        { label: "解码", value: 31.8, display: "31.8 毫秒" },
        { label: "缩放", value: 95.0, display: "95.0 毫秒" },
        { label: "编码", value: 21.3, display: "21.3 毫秒" },
        { label: "写入", value: 0.5, display: "0.5 毫秒" },
      ],
    },
    table: {
      caption: "整批 100 张照片的实际耗时",
      columns: ["运行", "秒"],
      rows: [
        ["1", "4.359"],
        ["2", "4.452"],
        ["3", "4.492"],
        ["中位数", "4.452"],
      ],
      pickRow: 3,
    },
    notes: [
      "相当于每秒约 22 张照片。峰值内存约为 0.8 GB。",
      "在基础款 M1 上，同一批照片估计需要 5.3 秒。如果内存带宽带来的拖慢超出预期，估计为 6.7 秒。两者都不到 30 秒目标的四分之一。",
      "队列不是瓶颈。调度 10,000 个项目只需 89 毫秒。",
    ],
  },
];

export const tools = {
  caption: "固定版本",
  columns: ["工具", "版本", "许可证"],
  rows: [
    ["SSIMULACRA2、Butteraugli", "[libjxl] 0.12.0", "BSD-3"],
    ["jpegli", "提交 031a007", "BSD-3"],
    ["oxipng", "10.2.1", "MIT"],
    ["quantizr", "1.4.3", "MIT 风格"],
    ["pngquant（仅用于比较）", "3.0.3", "GPL-3.0"],
  ],
} as const satisfies Table;

export const caveats = [
  "大多数计时来自单次运行，而且这台机器同时还在跑其他基准测试。10% 以内的差异应视为噪声。各次运行的排名都没有变化。",
  "这些分数衡量的是每个输出与源文件的接近程度，不衡量审美。我也用肉眼检查了 PNG 结果。",
  "所有输入都已在磁盘缓存中。测试没有涵盖 HEIC 或 RAW 解码。",
];
