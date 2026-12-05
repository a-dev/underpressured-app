export type SupportFormMessages = {
  submit: string;
  sendingButton: string;
  sending: string;
  submitted: string;
  uncertain: string;
  rejected: string;
};

export function initializeSupportForm({
  form,
  status,
  button,
  messages,
}: {
  form: HTMLFormElement;
  status: HTMLElement;
  button: HTMLButtonElement;
  messages: SupportFormMessages;
}) {
  let pending: Promise<void> | null = null;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;

    const body = new FormData(form);
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.textContent = messages.sendingButton;
    status.textContent = messages.sending;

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
          status.textContent = messages.uncertain;
        } else if (response.ok && data.success) {
          status.textContent = messages.submitted;
          form.reset();
        } else {
          status.textContent = messages.rejected;
        }
      } catch {
        status.textContent = messages.uncertain;
      } finally {
        pending = null;
        button.disabled = false;
        button.removeAttribute("aria-busy");
        button.textContent = messages.submit;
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
  button instanceof HTMLButtonElement &&
  form.dataset.messages
) {
  initializeSupportForm({
    form,
    status,
    button,
    messages: JSON.parse(form.dataset.messages) as SupportFormMessages,
  });
}
