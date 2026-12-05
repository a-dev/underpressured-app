import { siteConfig } from "../../../shared/config/site";

export const meta = {
  title: "Underpressured support and bug reports",
  description: `Get help with Underpressured. Send a message through the support form or email ${siteConfig.supportEmail} to report a problem or suggest an improvement.`,
  socialTitle: "Help with Underpressured",
  socialDescription:
    "Contact Underpressured support through the form or by email. Describe a problem or suggest an improvement.",
} as const;

export const page = {
  title: "Help with Underpressured",
  lead: "Something not working as expected, or have an idea to make the app better? Write to us through the form below or email",
  email: {
    text: siteConfig.supportEmail,
    href: siteConfig.supportMailto,
  },
  sections: [
    {
      id: "support-include",
      title: "What to include",
      text: "Tell us what you tried to do, what happened, and what you expected instead. Add your macOS and Underpressured versions, the image format, and the preset or settings you used. If you saw an error message, copy its exact wording. These details help us reproduce the problem quickly.",
    },
    {
      id: "support-samples",
      title: "Sample images",
      text: "If a sample image would make the problem clearer, attach it to an email instead of the form. Send only images you have permission to share, and remove any private information first.",
    },
  ],
  form: {
    nameLabel: "Name",
    emailLabel: "Email address",
    emailHint: "Enter the email address where you want to receive a reply.",
    messageLabel: "Message",
    messageHint:
      "Describe the problem or suggestion. Include your app version, macOS version, image format, and preset or settings if you know them.",
    requiredNote: "All fields are required.",
    submit: "Send message",
    notice:
      "This form sends your name, email address, and message through Web3Forms to Underpressured support. Do not include passwords or other sensitive information.",
    noScript: "Without JavaScript, submitting the form takes you to the form service.",
    status: {
      sendingButton: "Sending message",
      sending: "Sending your message.",
      submitted: "Your message was submitted.",
      uncertain: `We do not know whether the form service accepted your message. Please try again or email ${siteConfig.supportEmail}.`,
      rejected: `The form service could not accept your message. Please try again or email ${siteConfig.supportEmail}.`,
    },
  },
} as const;
