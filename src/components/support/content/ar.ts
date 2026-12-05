import { siteConfig } from "../../../shared/config/site";

export const meta = {
  title: "دعم Underpressured والإبلاغ عن الأخطاء",
  description: `احصل على المساعدة في Underpressured. أرسل رسالة عبر نموذج الدعم أو راسل ${siteConfig.supportEmail} للإبلاغ عن مشكلة أو اقتراح تحسين.`,
  socialTitle: "المساعدة في Underpressured",
  socialDescription:
    "تواصل مع دعم Underpressured عبر النموذج أو البريد الإلكتروني. صف المشكلة أو اقترح تحسينًا.",
} as const;

export const page = {
  title: "المساعدة في Underpressured",
  lead: "هل يتصرف التطبيق على غير ما تتوقع، أو لديك فكرة تجعله أفضل؟ اكتب إلينا عبر النموذج أدناه أو راسلنا على",
  email: {
    text: siteConfig.supportEmail,
    href: siteConfig.supportMailto,
  },
  sections: [
    {
      id: "support-include",
      title: "ما الذي تكتبه",
      text: "أخبرنا بما حاولت فعله، وما الذي حدث، وما الذي توقعته بدلًا منه. أضف إصدار macOS وإصدار Underpressured، وتنسيق الصورة، والإعداد المسبق أو الإعدادات التي استخدمتها. وإن ظهرت لك رسالة خطأ، فانسخ نصها كما هو. بهذه التفاصيل نعيد إنتاج المشكلة بسرعة.",
    },
    {
      id: "support-samples",
      title: "صور للتجربة",
      text: "إذا كانت صورة نموذجية ستوضح المشكلة، فأرفقها برسالة بريد إلكتروني لا بالنموذج. أرسل فقط الصور التي يحق لك مشاركتها، واحذف منها أي معلومات خاصة قبل الإرسال.",
    },
  ],
  form: {
    nameLabel: "الاسم",
    emailLabel: "البريد الإلكتروني",
    emailHint: "أدخل عنوان البريد الذي تريد أن يصلك الرد عليه.",
    messageLabel: "الرسالة",
    messageHint:
      "صف المشكلة أو الاقتراح. اذكر إصدار التطبيق وإصدار macOS وتنسيق الصورة، والإعداد المسبق أو الإعدادات إن كنت تعرفها.",
    requiredNote: "جميع الحقول مطلوبة.",
    submit: "إرسال الرسالة",
    notice:
      "يرسل هذا النموذج اسمك وبريدك الإلكتروني ورسالتك إلى دعم Underpressured عبر خدمة Web3Forms. لا تكتب فيه كلمات مرور أو أي معلومات حساسة أخرى.",
    noScript: "إذا كان JavaScript معطلًا، فسينقلك إرسال النموذج إلى صفحة خدمة النماذج.",
    status: {
      sendingButton: "جارٍ إرسال الرسالة",
      sending: "جارٍ إرسال رسالتك.",
      submitted: "وصلت رسالتك.",
      uncertain: `لا نعرف إن كانت خدمة النماذج قد استلمت رسالتك. حاول مرة أخرى أو راسل ${siteConfig.supportEmail}.`,
      rejected: `لم تتمكن خدمة النماذج من استلام رسالتك. حاول مرة أخرى أو راسل ${siteConfig.supportEmail}.`,
    },
  },
} as const;
