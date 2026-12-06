export const layout = {
  skipLink: "انتقل إلى المحتوى",
  lastUpdated: "آخر تحديث: {date}",
  socialImageAlt:
    "أيقونة تطبيق Underpressured مع عبارة بالإنجليزية: «Compress, convert, and resize images on Mac. Process a folder of images together.»",
} as const;

export const header = {
  languageLabel: "اللغة",
} as const;

export const footer = {
  label: "تذييل الصفحة",
  links: [
    { href: "/help", label: "المساعدة", hint: "أدلة وإجابات" },
    { href: "/compare", label: "المقارنة", hint: "مقارنة بالبدائل" },
    {
      href: "/benchmarks",
      label: "اختبارات الأداء",
      hint: "نتائج السرعة والحجم",
    },
    { href: "/support", label: "الدعم", hint: "راسل المطوّر" },
    { href: "/privacy", label: "الخصوصية", hint: "ما يبقى على جهاز Mac" },
  ],
  license: "رخصة MIT، 2026",
  builtBy: "من تطوير",
} as const;

export const notFound = {
  title: "Underpressured، الصفحة غير موجودة",
  heading: "هذه الصفحة غير موجودة.",
  text: "لعلّ الرابط قديم أو في العنوان خطأ. عد إلى الصفحة الرئيسية لتتعرف على Underpressured واختبارات أدائه.",
  navLabel: "الصفحة غير موجودة",
  home: "العودة إلى Underpressured",
  support: "تواصل مع الدعم",
} as const;
