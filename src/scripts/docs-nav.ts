function getFadeHeight(pane: HTMLElement): number {
  const fontSize = Number.parseFloat(getComputedStyle(pane).fontSize);
  return Number.isFinite(fontSize) ? fontSize * 1.5 : 0;
}

// A long list scrolls inside the sticky sidebar, so the current link must stay clear of its sticky fades.
export function revealNavLink(link: HTMLAnchorElement) {
  const pane = link.closest("aside");
  if (!pane || link.offsetParent !== pane || pane.scrollHeight <= pane.clientHeight) return;

  const fade = getFadeHeight(pane);
  const top = link.offsetTop;
  const bottom = top + link.offsetHeight;

  if (top < pane.scrollTop + fade) {
    pane.scrollTop = Math.max(0, top - fade);
  } else if (bottom > pane.scrollTop + pane.clientHeight - fade) {
    pane.scrollTop = Math.min(
      pane.scrollHeight - pane.clientHeight,
      bottom + fade - pane.clientHeight,
    );
  }
}

export function initializeDocsNav(
  links: Iterable<HTMLAnchorElement> = document.querySelectorAll<HTMLAnchorElement>(
    "[data-docs-nav] a",
  ),
) {
  const targets = [...links].flatMap((link) => {
    const target = document.getElementById(link.hash.slice(1));
    return target ? [{ link, target }] : [];
  });
  if (targets.length === 0) return () => {};

  let frame = 0;
  let shown: HTMLAnchorElement | undefined;

  function update() {
    frame = 0;
    const line = window.innerHeight * 0.35;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const current = atBottom
      ? targets.at(-1)
      : (targets.findLast(({ target }) => target.getBoundingClientRect().top <= line) ??
        targets[0]);

    for (const { link } of targets) {
      if (link === current?.link) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }

    if (current && current.link !== shown) {
      shown = current.link;
      revealNavLink(shown);
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  update();

  return () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

const navLinks = document.querySelectorAll<HTMLAnchorElement>("[data-docs-nav] a");
if (navLinks.length > 0) {
  initializeDocsNav(navLinks);
}
