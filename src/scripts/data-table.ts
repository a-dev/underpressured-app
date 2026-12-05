function updateFocusability(scroller: HTMLElement) {
  const isScrollable = scroller.scrollWidth > scroller.clientWidth;

  if (isScrollable) {
    const label = scroller.querySelector("caption")?.textContent?.trim();
    scroller.tabIndex = 0;
    scroller.setAttribute("role", "region");
    if (label) {
      scroller.setAttribute("aria-label", label);
    } else {
      scroller.removeAttribute("aria-label");
    }
  } else {
    scroller.removeAttribute("tabindex");
    scroller.removeAttribute("role");
    scroller.removeAttribute("aria-label");
  }
}

export function initializeTableScrollers(
  scrollers: Iterable<HTMLElement> = document.querySelectorAll<HTMLElement>(
    "[data-table-scroller]",
  ),
  fontsReady: Promise<unknown> = document.fonts.ready,
) {
  const scrollerList = [...scrollers];
  let active = true;

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      if (entry.target instanceof HTMLElement) {
        updateFocusability(entry.target);
      }
    }
  });

  for (const scroller of scrollerList) {
    updateFocusability(scroller);
    resizeObserver.observe(scroller);
  }

  void fontsReady.then(() => {
    if (!active) return;
    for (const scroller of scrollerList) {
      updateFocusability(scroller);
    }
  });

  return () => {
    active = false;
    resizeObserver.disconnect();
  };
}

const scrollers = document.querySelectorAll<HTMLElement>("[data-table-scroller]");
if (scrollers.length > 0) {
  initializeTableScrollers(scrollers);
}
