import { siteConfig } from "../shared/config/site";

const uncertainMessage = `We do not know whether the form service accepted your message. Please try again or email ${siteConfig.supportEmail}.`;
const rejectedMessage = `The form service could not accept your message. Please try again or email ${siteConfig.supportEmail}.`;

export function initializeSupportForm({
  form,
  status,
  button,
}: {
  form: HTMLFormElement;
  status: HTMLElement;
  button: HTMLButtonElement;
}) {
  let pending: Promise<void> | null = null;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;

    const body = new FormData(form);
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.textContent = "Sending message";
    status.textContent = "Sending your message.";

    pending = (async () => {
      try {
        const response = await fetch(form.action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body,
          signal: AbortSignal.timeout(15_000),
        });
        const data: unknown = await response.json();
        if (
          typeof data !== "object" ||
          data === null ||
          !("success" in data) ||
          typeof data.success !== "boolean"
        ) {
          status.textContent = uncertainMessage;
        } else if (response.ok && data.success) {
          status.textContent = "Your message was submitted.";
          form.reset();
        } else {
          status.textContent = rejectedMessage;
        }
      } catch {
        status.textContent = uncertainMessage;
      } finally {
        pending = null;
        button.disabled = false;
        button.removeAttribute("aria-busy");
        button.textContent = "Send message";
      }
    })();
  });

  return {
    whenIdle: () => pending ?? Promise.resolve(),
  };
}

const form = document.querySelector("[data-support-form]");
const status = document.querySelector("[data-support-status]");
const button = document.querySelector("[data-support-submit]");
if (
  form instanceof HTMLFormElement &&
  status instanceof HTMLElement &&
  button instanceof HTMLButtonElement
) {
  initializeSupportForm({ form, status, button });
}
