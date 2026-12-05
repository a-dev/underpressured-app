import { referenceLinks } from "../../../shared/config/links";
import { siteConfig } from "../../../shared/config/site";
import type { PrivacySection } from "./types";

export const meta = {
  title: "Underpressured 隐私政策",
  description:
    "Underpressured 不收集个人数据，图像只留在你的 Mac 上。了解应用如何处理文件、更新、崩溃报告和支持邮件。",
} as const;

export const page = {
  title: "隐私政策",
  updated: {
    iso: "2026-10-29",
    label: "最后更新：2026 年 10 月 29 日",
  },
  intro:
    "Underpressured 是一款压缩、缩放和转换图像的 Mac 应用。本政策适用于应用的两个版本：Mac App Store 版，以及从 GitHub 下载或通过 Homebrew 安装的版本。本政策也适用于你发给支持的消息。",
} as const;

export const sections: readonly PrivacySection[] = [
  {
    id: "the-short-version",
    title: "简要说明",
    paragraphs: [
      "Underpressured 不收集个人数据。你的图像不会离开你的 Mac。应用没有分析统计、广告、跟踪，也没有账户。",
    ],
  },
  {
    id: "your-images-and-files",
    title: "你的图像和文件",
    paragraphs: [
      "所有图像处理都在你的 Mac 上完成。应用从不上传图像、文件名、文件夹名或图像元数据。",
      "应用只打开你交给它的文件和文件夹：拖到窗口或 Dock 图标上的、在“打开”面板中选择的，或在 Finder 中通过“打开方式”打开的。它只把结果写到这些文件旁边，或写到你选择的导出文件夹。",
      "如果预设开启了**保留元数据**，输出文件会保留 EXIF、GPS 位置、IPTC 和 XMP 等元数据。关闭此选项后，应用写出的文件会去除这些元数据，包括位置信息。公开分享图像时，这一点很重要。",
    ],
  },
  {
    id: "data-stored-on-your-mac",
    title: "存储在你 Mac 上的数据",
    paragraphs: [
      "应用把你的预设、目标位置选择、所选的导出文件夹和更新偏好存储在本地偏好设置中。这些数据留在你的 Mac 上。删除应用及其偏好设置即可清除这些数据。",
    ],
  },
  {
    id: "notifications",
    title: "通知",
    paragraphs: [
      "如果你允许通知，批量处理在后台完成时，应用会显示一条本地通知。通知在你的 Mac 上生成，不经过任何服务器。",
    ],
  },
  {
    id: "network-connections",
    title: "网络连接",
    paragraphs: [
      "**Mac App Store 版**：应用不建立任何网络连接。更新通过 Mac App Store 提供。",
      `**GitHub 和 Homebrew 版**：应用只在检查更新时连接互联网，并且只在你开启自动检查或自己选择**检查更新…**时才会连接。检查更新时，应用会从 GitHub Pages（\`a-dev.github.io\`）下载一个文件。如果你安装更新，应用会从 GitHub Releases 下载更新。这些请求在标准请求头中包含应用名称、应用版本和 macOS 版本。应用不会发送关于你、你的 Mac 或你的文件的任何其他信息。和任何网络请求一样，GitHub 会收到你的 IP 地址。请参阅 [GitHub 隐私声明](${referenceLinks["GitHub Privacy Statement"]})。`,
    ],
  },
  {
    id: "crash-reports",
    title: "崩溃报告",
    paragraphs: [
      "应用没有自己的崩溃报告工具。如果你在 macOS 中开启了**与应用开发者共享**（系统设置 > 隐私与安全性 > 分析与改进），Apple 可能会与我们共享崩溃报告。Apple 会先移除可识别身份的信息。这项设置由你在 macOS 中控制。",
    ],
  },
  {
    id: "email-and-support",
    title: "邮件和支持",
    paragraphs: [
      `如果你给我们发邮件、使用支持表单或在 GitHub 上提交 issue，我们会收到你发送的内容，例如电子邮件地址、姓名和消息。我们只用它来回复你和改进应用，不会出售，也不会与任何人共享。支持表单通过 [Web3Forms](${referenceLinks["Web3Forms Privacy"]}) 把你的消息以邮件形式发给我们。你可以随时要求我们删除你的消息。GitHub issue 是公开的，受 GitHub 条款约束。`,
    ],
  },
  {
    id: "children",
    title: "儿童",
    paragraphs: ["应用不收集任何人的数据，包括儿童。"],
  },
  {
    id: "your-rights",
    title: "你的权利",
    paragraphs: [
      `由于应用不收集个人数据，除了你发给支持的消息，我们不持有关于你的任何数据。根据你所在地区的法律（例如欧盟和英国的 GDPR，或加利福尼亚州的 CCPA），你可以要求查看或删除这些数据。请发送邮件至 [${siteConfig.supportEmail}](${siteConfig.supportMailto})。`,
    ],
  },
  {
    id: "changes",
    title: "政策变更",
    paragraphs: [
      "如果本政策有变更，我们会更新此页面和顶部的日期。影响应用数据处理方式的变更也会写进发布说明。",
    ],
  },
  {
    id: "creator",
    title: "开发者",
    paragraphs: ["Underpressured 由 [a-dev] 开发。"],
  },
];
