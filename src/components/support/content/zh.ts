import { siteConfig } from "../../../shared/config/site";

export const meta = {
  title: "Underpressured 支持与问题反馈",
  description: `获取 Underpressured 的帮助。通过支持表单发送消息，或发邮件到 ${siteConfig.supportEmail}，报告问题或提出改进建议。`,
  socialTitle: "获取 Underpressured 的帮助",
  socialDescription: "通过表单或邮件联系 Underpressured 支持，描述问题或提出改进建议。",
} as const;

export const page = {
  title: "获取 Underpressured 的帮助",
  lead: "应用没有按预期工作，或者你有让它变得更好的想法？请通过下面的表单联系我们，或发送邮件至",
  email: {
    text: siteConfig.supportEmail,
    href: siteConfig.supportMailto,
  },
  sections: [
    {
      id: "support-include",
      title: "需要提供的信息",
      text: "请告诉我们你想做什么、实际发生了什么，以及你原本期望的结果。附上 macOS 和 Underpressured 的版本、图像格式，以及使用的预设或设置。如果看到了错误信息，请照原文复制。有了这些信息，我们能更快重现问题。",
    },
    {
      id: "support-samples",
      title: "示例图像",
      text: "如果附上示例图像能让问题更清楚，请通过邮件发送，不要用表单。只发送你有权分享的图像，并先删除其中的私人信息。",
    },
  ],
  form: {
    nameLabel: "姓名",
    emailLabel: "电子邮件地址",
    emailHint: "填写你希望接收回复的电子邮件地址。",
    messageLabel: "消息",
    messageHint:
      "描述问题或建议。如果知道的话，请写上应用版本、macOS 版本、图像格式，以及预设或设置。",
    requiredNote: "所有字段均为必填。",
    submit: "发送消息",
    notice:
      "此表单会通过 Web3Forms 将你的姓名、电子邮件地址和消息发送给 Underpressured 支持。请不要填写密码或其他敏感信息。",
    noScript: "未启用 JavaScript 时，提交表单会跳转到表单服务的页面。",
    status: {
      sendingButton: "正在发送消息",
      sending: "正在发送你的消息。",
      submitted: "你的消息已提交。",
      uncertain: `无法确认表单服务是否已收到你的消息。请重试，或发送邮件至 ${siteConfig.supportEmail}。`,
      rejected: `表单服务无法接收你的消息。请重试，或发送邮件至 ${siteConfig.supportEmail}。`,
    },
  },
} as const;
