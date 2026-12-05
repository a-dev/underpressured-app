import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

class ElementAdapter {
  scrollWidth = 0;
  clientWidth = 0;
  captionText: string | null = null;
  readonly #attributes = new Map<string, string>();

  get tabIndex(): number {
    const value = this.#attributes.get("tabindex");
    return value === undefined ? -1 : Number(value);
  }

  set tabIndex(value: number) {
    this.#attributes.set("tabindex", String(value));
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

  querySelector(selector: string): { textContent: string | null } | null {
    if (selector === "caption" && this.captionText !== null) {
      return { textContent: this.captionText };
    }
    return null;
  }
}

let activeObservers: ResizeObserverAdapter[] = [];
let fontsReadyPromise: Promise<void>;
let resolveFontsReady: (() => void) | undefined;

class ResizeObserverAdapter {
  readonly #callback: ResizeObserverCallback;
  readonly observed = new Set<Element>();
  disconnected = false;

  constructor(callback: ResizeObserverCallback) {
    this.#callback = callback;
    activeObservers.push(this);
  }

  observe(target: Element): void {
    this.observed.add(target);
  }

  disconnect(): void {
    this.disconnected = true;
    this.observed.clear();
  }

  trigger(targets: Element[]): void {
    const entries = targets.map((target) => ({ target }) as ResizeObserverEntry);
    this.#callback(entries, this as unknown as ResizeObserver);
  }
}

let initializeTableScrollers: typeof import("./data-table").initializeTableScrollers;

beforeAll(async () => {
  vi.stubGlobal("HTMLElement", ElementAdapter);
  vi.stubGlobal("ResizeObserver", ResizeObserverAdapter);
  vi.stubGlobal("document", {
    querySelectorAll: () => [],
    fonts: {
      get ready() {
        return fontsReadyPromise;
      },
    },
  });

  fontsReadyPromise = Promise.resolve();
  ({ initializeTableScrollers } = await import("./data-table"));
});

afterAll(() => {
  vi.unstubAllGlobals();
});

beforeEach(() => {
  activeObservers = [];
  fontsReadyPromise = new Promise<void>((resolve) => {
    resolveFontsReady = resolve;
  });
});

function createScroller({
  scrollWidth,
  clientWidth,
  caption = "Table caption",
}: {
  scrollWidth: number;
  clientWidth: number;
  caption?: string | null;
}) {
  const scroller = new ElementAdapter();
  scroller.scrollWidth = scrollWidth;
  scroller.clientWidth = clientWidth;
  scroller.captionText = caption;
  return scroller as unknown as HTMLElement & ElementAdapter;
}

describe("initializeTableScrollers", () => {
  it("omits focus and region attributes when the table does not overflow", () => {
    const scroller = createScroller({ scrollWidth: 400, clientWidth: 400 });

    const cleanup = initializeTableScrollers([scroller]);

    expect(scroller.getAttribute("tabindex")).toBeNull();
    expect(scroller.getAttribute("role")).toBeNull();
    expect(scroller.getAttribute("aria-label")).toBeNull();
    expect(scroller.tabIndex).toBe(-1);
    cleanup();
  });

  it("sets tabIndex, role, and trimmed aria-label when the table overflows", () => {
    const scroller = createScroller({
      scrollWidth: 640,
      clientWidth: 400,
      caption: "  Starter presets  ",
    });

    const cleanup = initializeTableScrollers([scroller]);

    expect(scroller.tabIndex).toBe(0);
    expect(scroller.getAttribute("tabindex")).toBe("0");
    expect(scroller.getAttribute("role")).toBe("region");
    expect(scroller.getAttribute("aria-label")).toBe("Starter presets");
    cleanup();
  });

  it("omits aria-label when overflowing without a non-empty caption", () => {
    const scroller = createScroller({
      scrollWidth: 640,
      clientWidth: 400,
      caption: "   ",
    });
    scroller.setAttribute("aria-label", "Stale label");

    const cleanup = initializeTableScrollers([scroller]);

    expect(scroller.getAttribute("tabindex")).toBe("0");
    expect(scroller.getAttribute("role")).toBe("region");
    expect(scroller.getAttribute("aria-label")).toBeNull();
    cleanup();
  });

  it("updates attributes across scrollable and non-scrollable resize transitions", () => {
    const scroller = createScroller({
      scrollWidth: 400,
      clientWidth: 400,
      caption: "Keyboard shortcuts",
    });

    const cleanup = initializeTableScrollers([scroller]);
    const observer = activeObservers[0];
    expect(observer.observed.has(scroller)).toBe(true);

    scroller.scrollWidth = 520;
    observer.trigger([scroller]);

    expect(scroller.getAttribute("tabindex")).toBe("0");
    expect(scroller.getAttribute("role")).toBe("region");
    expect(scroller.getAttribute("aria-label")).toBe("Keyboard shortcuts");

    scroller.clientWidth = 520;
    observer.trigger([scroller]);

    expect(scroller.getAttribute("tabindex")).toBeNull();
    expect(scroller.getAttribute("role")).toBeNull();
    expect(scroller.getAttribute("aria-label")).toBeNull();

    cleanup();
    expect(observer.disconnected).toBe(true);
  });

  it("ignores non-HTMLElement ResizeObserver targets", () => {
    const scroller = createScroller({ scrollWidth: 400, clientWidth: 400 });

    const cleanup = initializeTableScrollers([scroller]);
    const observer = activeObservers[0];
    scroller.scrollWidth = 600;
    observer.trigger([{} as Element]);

    expect(scroller.getAttribute("tabindex")).toBeNull();
    expect(scroller.getAttribute("role")).toBeNull();
    cleanup();
  });

  it("re-evaluates focusability once document.fonts.ready resolves", async () => {
    const growing = createScroller({
      scrollWidth: 400,
      clientWidth: 400,
      caption: "Troubleshooting messages",
    });
    const shrinking = createScroller({
      scrollWidth: 460,
      clientWidth: 400,
      caption: "Row status icons",
    });

    const cleanup = initializeTableScrollers([growing, shrinking]);

    expect(growing.getAttribute("tabindex")).toBeNull();
    expect(shrinking.getAttribute("tabindex")).toBe("0");

    growing.scrollWidth = 480;
    shrinking.scrollWidth = 380;
    resolveFontsReady?.();
    await fontsReadyPromise;

    expect(growing.getAttribute("tabindex")).toBe("0");
    expect(growing.getAttribute("role")).toBe("region");
    expect(growing.getAttribute("aria-label")).toBe("Troubleshooting messages");

    expect(shrinking.getAttribute("tabindex")).toBeNull();
    expect(shrinking.getAttribute("role")).toBeNull();
    expect(shrinking.getAttribute("aria-label")).toBeNull();

    cleanup();
  });

  it("skips document.fonts.ready updates after cleanup", async () => {
    const scroller = createScroller({ scrollWidth: 400, clientWidth: 400 });

    const cleanup = initializeTableScrollers([scroller]);
    cleanup();

    scroller.scrollWidth = 600;
    resolveFontsReady?.();
    await fontsReadyPromise;

    expect(scroller.getAttribute("tabindex")).toBeNull();
    expect(scroller.getAttribute("role")).toBeNull();
  });
});
