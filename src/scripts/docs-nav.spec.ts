import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

class PaneAdapter {
  scrollTop = 0;
  scrollHeight = 800;
  clientHeight = 400;
  fontSize = "16px";
}

class AnchorAdapter {
  hash: string;
  offsetTop = 0;
  offsetHeight = 36;
  offsetParent: unknown = null;
  #aside: PaneAdapter | null = null;
  readonly #attributes = new Map<string, string>();

  constructor(hash: string, aside: PaneAdapter | null = null) {
    this.hash = hash;
    this.#aside = aside;
    this.offsetParent = aside;
  }

  closest(selector: string): HTMLElement | null {
    if (selector === "aside") {
      return this.#aside as unknown as HTMLElement | null;
    }
    return null;
  }

  getAttribute(name: string): string | null {
    return this.#attributes.get(name) ?? null;
  }

  setAttribute(name: string, value: string): void {
    this.#attributes.set(name, value);
  }

  removeAttribute(name: string): void {
    this.#attributes.delete(name);
  }
}

class SectionAdapter {
  top = 500;

  getBoundingClientRect() {
    return { top: this.top };
  }
}

let sectionsById = new Map<string, SectionAdapter>();
let windowTarget: EventTarget;
let windowState: {
  innerHeight: number;
  scrollY: number;
  addEventListener: EventTarget["addEventListener"];
  removeEventListener: EventTarget["removeEventListener"];
  dispatchEvent: EventTarget["dispatchEvent"];
};
let documentState: {
  documentElement: { scrollHeight: number };
  getElementById: (id: string) => HTMLElement | null;
  querySelectorAll: () => HTMLAnchorElement[];
};
let queuedFrames: Map<number, FrameRequestCallback>;
let nextFrameId = 1;

let revealNavLink: typeof import("./docs-nav").revealNavLink;
let initializeDocsNav: typeof import("./docs-nav").initializeDocsNav;

beforeAll(async () => {
  windowTarget = new EventTarget();
  windowState = {
    innerHeight: 1000,
    scrollY: 0,
    addEventListener: windowTarget.addEventListener.bind(windowTarget),
    removeEventListener: windowTarget.removeEventListener.bind(windowTarget),
    dispatchEvent: windowTarget.dispatchEvent.bind(windowTarget),
  };
  documentState = {
    documentElement: { scrollHeight: 3000 },
    getElementById: (id: string) => (sectionsById.get(id) as unknown as HTMLElement) ?? null,
    querySelectorAll: () => [],
  };
  queuedFrames = new Map();

  vi.stubGlobal("window", windowState);
  vi.stubGlobal("document", documentState);
  vi.stubGlobal("getComputedStyle", (el: unknown) => ({
    fontSize: el instanceof PaneAdapter ? el.fontSize : "16px",
  }));
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    const id = nextFrameId++;
    queuedFrames.set(id, cb);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => {
    queuedFrames.delete(id);
  });

  ({ revealNavLink, initializeDocsNav } = await import("./docs-nav"));
});

afterAll(() => {
  vi.unstubAllGlobals();
});

beforeEach(() => {
  sectionsById = new Map();
  queuedFrames.clear();
  windowState.innerHeight = 1000;
  windowState.scrollY = 0;
  documentState.documentElement.scrollHeight = 3000;
});

function flushAnimationFrame() {
  const callbacks = [...queuedFrames.values()];
  queuedFrames.clear();
  for (const cb of callbacks) cb(0);
}

describe("revealNavLink", () => {
  it("skips scrolling when the link is outside an aside, unpositioned, or fits without scroll", () => {
    const pane = new PaneAdapter();
    pane.scrollTop = 120;

    const noAside = new AnchorAdapter("#a", null);
    revealNavLink(noAside as unknown as HTMLAnchorElement);

    const wrongOffsetParent = new AnchorAdapter("#b", pane);
    wrongOffsetParent.offsetParent = null;
    revealNavLink(wrongOffsetParent as unknown as HTMLAnchorElement);

    pane.scrollHeight = 400;
    const fits = new AnchorAdapter("#c", pane);
    revealNavLink(fits as unknown as HTMLAnchorElement);

    expect(pane.scrollTop).toBe(120);
  });

  it("scrolls up with 1.5rem fade clearance when the active link sits behind the top fade", () => {
    const pane = new PaneAdapter();
    pane.scrollTop = 100; // top fade covers [100, 124)
    const link = new AnchorAdapter("#intro", pane);
    link.offsetTop = 110;
    link.offsetHeight = 36;

    revealNavLink(link as unknown as HTMLAnchorElement);

    // 110 - 24 = 86, leaving 24px above the link for .sidebar::before
    expect(pane.scrollTop).toBe(86);
  });

  it("clamps upward scroll to 0 at the start of the sidebar", () => {
    const pane = new PaneAdapter();
    pane.scrollTop = 30;
    const link = new AnchorAdapter("#first", pane);
    link.offsetTop = 24;
    link.offsetHeight = 36;

    revealNavLink(link as unknown as HTMLAnchorElement);

    expect(pane.scrollTop).toBe(0);
  });

  it("scrolls down with 1.5rem fade clearance when the active link sits behind the bottom fade", () => {
    const pane = new PaneAdapter();
    pane.scrollTop = 0; // visible [0, 400], bottom fade covers (376, 400]
    const link = new AnchorAdapter("#later", pane);
    link.offsetTop = 360;
    link.offsetHeight = 36; // bottom = 396 > 400 - 24 = 376

    revealNavLink(link as unknown as HTMLAnchorElement);

    // 396 + 24 - 400 = 20, leaving 24px below the link for .sidebar::after
    expect(pane.scrollTop).toBe(20);
  });

  it("does not adjust scrollTop when the active link is clear of both sticky fades", () => {
    const pane = new PaneAdapter();
    pane.scrollTop = 100; // safe zone [124, 476]
    const link = new AnchorAdapter("#middle", pane);
    link.offsetTop = 200;
    link.offsetHeight = 40;

    revealNavLink(link as unknown as HTMLAnchorElement);

    expect(pane.scrollTop).toBe(100);
  });
});

describe("initializeDocsNav", () => {
  it("tracks the active section across scroll events, respects bottom of page, and cleans up", () => {
    const pane = new PaneAdapter();
    const s1 = new SectionAdapter();
    s1.top = 500;
    const s2 = new SectionAdapter();
    s2.top = 900;
    const s3 = new SectionAdapter();
    s3.top = 1400;
    sectionsById.set("one", s1);
    sectionsById.set("two", s2);
    sectionsById.set("three", s3);

    const l1 = new AnchorAdapter("#one", pane);
    l1.offsetTop = 24;
    const l2 = new AnchorAdapter("#two", pane);
    l2.offsetTop = 390; // behind bottom fade when scrollTop = 0
    const l3 = new AnchorAdapter("#three", pane);
    l3.offsetTop = 740;

    const cleanup = initializeDocsNav([
      l1 as unknown as HTMLAnchorElement,
      l2 as unknown as HTMLAnchorElement,
      l3 as unknown as HTMLAnchorElement,
    ]);

    expect(l1.getAttribute("aria-current")).toBe("location");
    expect(l2.getAttribute("aria-current")).toBeNull();

    // Scroll so section two passes the 35% viewport line (350px).
    s1.top = -100;
    s2.top = 300;
    windowState.dispatchEvent(new Event("scroll"));
    windowState.dispatchEvent(new Event("scroll"));
    expect(queuedFrames.size).toBe(1);

    flushAnimationFrame();

    expect(l1.getAttribute("aria-current")).toBeNull();
    expect(l2.getAttribute("aria-current")).toBe("location");
    // l2 bottom = 426, plus 24 fade - 400 clientHeight = 50
    expect(pane.scrollTop).toBe(50);

    // Reach bottom of document -> activates final section.
    windowState.scrollY = 2000;
    windowState.dispatchEvent(new Event("resize"));
    flushAnimationFrame();

    expect(l3.getAttribute("aria-current")).toBe("location");
    expect(pane.scrollTop).toBe(400);

    // Pending frame is cancelled on cleanup and further scroll events are ignored.
    s2.top = 100;
    s3.top = 600;
    windowState.scrollY = 500;
    windowState.dispatchEvent(new Event("scroll"));
    expect(queuedFrames.size).toBe(1);

    cleanup();
    expect(queuedFrames.size).toBe(0);
    windowState.dispatchEvent(new Event("scroll"));
    expect(queuedFrames.size).toBe(0);
  });
});
