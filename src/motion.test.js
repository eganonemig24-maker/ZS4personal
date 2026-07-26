// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const motionMocks = vi.hoisted(() => {
  const timelines = [];
  const contexts = [];
  const initialStateReady = [];
  let timelineCalls = 0;
  let throwOnTimelineCall = null;
  let activeRoot = null;

  function recordInitialState(method) {
    initialStateReady.push([method, activeRoot?.classList.contains("motion-ready") ?? false]);
  }

  function makeTimeline(config = {}) {
    const steps = [];
    const timeline = {
      config,
      steps,
      from: vi.fn((...args) => {
        recordInitialState("from");
        steps.push(["from", ...args]);
        return timeline;
      }),
      fromTo: vi.fn((...args) => {
        recordInitialState("fromTo");
        steps.push(["fromTo", ...args]);
        return timeline;
      }),
      set: vi.fn((...args) => {
        recordInitialState("set");
        steps.push(["set", ...args]);
        return timeline;
      }),
      to: vi.fn((...args) => {
        steps.push(["to", ...args]);
        return timeline;
      }),
      progress: vi.fn((value) => {
        if (value === 1) config.onComplete?.();
        return timeline;
      }),
      kill: vi.fn(),
    };
    timelines.push(timeline);
    return timeline;
  }

  const gsap = {
    registerPlugin: vi.fn(),
    context: vi.fn((callback, root) => {
      activeRoot = root;
      const context = {
        root,
        add: vi.fn((setup) => setup()),
        revert: vi.fn(),
      };
      contexts.push(context);
      callback?.();
      return context;
    }),
    timeline: vi.fn((config) => {
      timelineCalls += 1;
      if (timelineCalls === throwOnTimelineCall) throw new Error("timeline init failed");
      return makeTimeline(config);
    }),
    fromTo: vi.fn(() => recordInitialState("fromTo")),
  };

  return {
    contexts,
    gsap,
    initialStateReady,
    timelines,
    reset() {
      contexts.length = 0;
      initialStateReady.length = 0;
      timelines.length = 0;
      timelineCalls = 0;
      throwOnTimelineCall = null;
      activeRoot = null;
      gsap.registerPlugin.mockClear();
      gsap.context.mockClear();
      gsap.timeline.mockClear();
      gsap.fromTo.mockClear();
    },
    throwOnTimeline(number) {
      throwOnTimelineCall = number;
    },
  };
});

vi.mock("gsap", () => ({ gsap: motionMocks.gsap }));
vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {
    refresh: vi.fn(),
  },
}));

import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  getMotionProfile,
  installPortfolioMotion,
  OPENING_SKIP_EVENTS,
} from "./motion";

const APPROVED_SKIP_EVENTS = ["pointerdown", "wheel", "touchstart", "keydown"];
const activeCleanups = [];

function deferred() {
  let resolve;
  const promise = new Promise((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

function setMedia({ reduced = false, mobile = false } = {}) {
  window.matchMedia = vi.fn((query) => ({
    matches: query === "(prefers-reduced-motion: reduce)" ? reduced : mobile,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

function setFontsReady(promise = Promise.resolve()) {
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: { ready: promise },
  });
}

function createMotionRoot({ imageComplete = true } = {}) {
  const root = document.createElement("div");
  root.innerHTML = `
    <div class="opening-curtain"><span class="opening-measure"></span></div>
    <nav class="nav"></nav>
    <header class="hero">
      <p class="hero-kicker">role</p>
      <h1>name</h1>
      <p class="hero-en">NAME</p>
      <p class="hero-role">summary</p>
      <div class="hero-actions"><a href="#contact">contact</a></div>
    </header>
    <section>
      <div data-motion="section-title">Title</div>
      <div data-motion="stagger"><article>Item</article></div>
      <div data-motion="project-media"><img alt="project"></div>
      <div data-motion="parallax"><img alt="parallax"></div>
    </section>
  `;
  root.querySelectorAll("img").forEach((image) => {
    Object.defineProperty(image, "complete", { configurable: true, value: imageComplete });
  });
  document.body.append(root);
  return root;
}

function trackInstall(root) {
  const cleanup = installPortfolioMotion(root);
  activeCleanups.push(cleanup);
  return cleanup;
}

async function flushPromises() {
  await Promise.resolve();
  await Promise.resolve();
}

beforeEach(() => {
  motionMocks.reset();
  ScrollTrigger.refresh.mockClear();
  setMedia();
  setFontsReady();
  document.body.innerHTML = "";
  document.documentElement.classList.remove("is-opening");
  document.documentElement.style.overflow = "";
});

afterEach(() => {
  activeCleanups.splice(0).forEach((cleanup) => cleanup());
  vi.restoreAllMocks();
  document.body.innerHTML = "";
  document.documentElement.classList.remove("is-opening");
  document.documentElement.style.overflow = "";
});

describe("motion profile", () => {
  it("returns the exact frozen reduced-motion profile", () => {
    const profile = getMotionProfile({ reduced: true, mobile: false });

    expect(profile).toEqual({ opening: false, titleTravel: 0, parallax: 0, stagger: 0 });
    expect(Object.isFrozen(profile)).toBe(true);
  });

  it("returns the exact frozen desktop profile", () => {
    const profile = getMotionProfile({ reduced: false, mobile: false });

    expect(profile).toEqual({ opening: true, titleTravel: 180, parallax: 9, stagger: 0.14 });
    expect(Object.isFrozen(profile)).toBe(true);
  });

  it("returns the exact frozen mobile profile", () => {
    const profile = getMotionProfile({ reduced: false, mobile: true });

    expect(profile).toEqual({ opening: true, titleTravel: 56, parallax: 4, stagger: 0.09 });
    expect(Object.isFrozen(profile)).toBe(true);
  });

  it("supports all approved opening skip inputs", () => {
    expect(OPENING_SKIP_EVENTS).toEqual(APPROVED_SKIP_EVENTS);
  });
});

describe("portfolio motion lifecycle", () => {
  it("marks the root ready before GSAP writes any initial state", () => {
    const root = createMotionRoot();
    trackInstall(root);

    expect(motionMocks.initialStateReady.length).toBeGreaterThan(0);
    expect(motionMocks.initialStateReady).toEqual(
      motionMocks.initialStateReady.map(([method]) => [method, true]),
    );
  });

  it("marks a successful install ready and restores opening state on completion", async () => {
    document.documentElement.style.overflow = "clip";
    const root = createMotionRoot();
    const cleanup = trackInstall(root);

    expect(root.classList.contains("motion-ready")).toBe(true);
    expect(document.documentElement.classList.contains("is-opening")).toBe(true);
    expect(document.documentElement.style.overflow).toBe("hidden");

    const openingTimeline = motionMocks.timelines.find((timeline) => timeline.config.onComplete);
    openingTimeline.config.onComplete();

    expect(document.documentElement.classList.contains("is-opening")).toBe(false);
    expect(document.documentElement.style.overflow).toBe("clip");
    expect(root.classList.contains("motion-ready")).toBe(true);

    await flushPromises();
    expect(ScrollTrigger.refresh).toHaveBeenCalledTimes(1);

    cleanup();
    expect(root.classList.contains("motion-ready")).toBe(false);
  });

  it.each(APPROVED_SKIP_EVENTS)("supports %s with approved options and completes the opening", (eventName) => {
    const addEventListener = vi.spyOn(window, "addEventListener");
    const removeEventListener = vi.spyOn(window, "removeEventListener");
    const root = createMotionRoot();
    trackInstall(root);
    const openingTimeline = motionMocks.timelines.find((timeline) => timeline.config.onComplete);

    const eventRegistration = addEventListener.mock.calls.find(([name]) => name === eventName);
    expect(eventRegistration?.[2]).toEqual(eventName === "keydown"
      ? { once: true }
      : { once: true, passive: true });

    window.dispatchEvent(new Event(eventName));

    expect(openingTimeline.progress).toHaveBeenCalledWith(1);
    expect(document.documentElement.classList.contains("is-opening")).toBe(false);
    expect(document.documentElement.style.overflow).toBe("");
    APPROVED_SKIP_EVENTS.forEach((approvedEvent) => {
      expect(removeEventListener.mock.calls.some(([name]) => name === approvedEvent)).toBe(true);
    });
  });

  it("cleanup restores scrolling, removes listeners, kills motion, and blocks stale refresh", async () => {
    const fonts = deferred();
    setFontsReady(fonts.promise);
    document.documentElement.style.overflow = "clip";
    const root = createMotionRoot({ imageComplete: false });
    const projectImage = root.querySelector('[data-motion="project-media"] img');
    const removeImageListener = vi.spyOn(projectImage, "removeEventListener");
    const removeWindowListener = vi.spyOn(window, "removeEventListener");
    const cleanup = trackInstall(root);
    const openingTimeline = motionMocks.timelines.find((timeline) => timeline.config.onComplete);
    const context = motionMocks.contexts[0];

    cleanup();
    fonts.resolve();
    await flushPromises();

    expect(root.classList.contains("motion-ready")).toBe(false);
    expect(document.documentElement.classList.contains("is-opening")).toBe(false);
    expect(document.documentElement.style.overflow).toBe("clip");
    expect(openingTimeline.kill).toHaveBeenCalledTimes(1);
    expect(context.revert).toHaveBeenCalledTimes(1);
    expect(removeImageListener.mock.calls.map(([name]) => name)).toEqual(expect.arrayContaining(["load", "error"]));
    APPROVED_SKIP_EVENTS.forEach((eventName) => {
      expect(removeWindowListener.mock.calls.some(([name]) => name === eventName)).toBe(true);
    });
    expect(ScrollTrigger.refresh).not.toHaveBeenCalled();
  });

  it("keeps all reveal and parallax content immediately visible for reduced motion", () => {
    setMedia({ reduced: true });
    const root = createMotionRoot();
    const animatedContent = root.querySelectorAll(
      '[data-motion="section-title"], [data-motion="stagger"] > *, [data-motion="project-media"], [data-motion="parallax"] img',
    );
    trackInstall(root);

    expect(motionMocks.timelines).toHaveLength(0);
    expect(motionMocks.gsap.fromTo).not.toHaveBeenCalled();
    animatedContent.forEach((element) => {
      expect(element.getAttribute("style")).toBeNull();
    });
    expect(root.classList.contains("motion-ready")).toBe(true);
    expect(document.documentElement.classList.contains("is-opening")).toBe(false);
    expect(document.documentElement.style.overflow).toBe("");
  });

  it("restores state and rethrows a synchronous initialization failure", () => {
    document.documentElement.style.overflow = "clip";
    const root = createMotionRoot();
    const removeEventListener = vi.spyOn(window, "removeEventListener");
    motionMocks.throwOnTimeline(2);

    expect(() => installPortfolioMotion(root)).toThrow("timeline init failed");

    expect(root.classList.contains("motion-ready")).toBe(false);
    expect(document.documentElement.classList.contains("is-opening")).toBe(false);
    expect(document.documentElement.style.overflow).toBe("clip");
    expect(motionMocks.timelines[0].kill).toHaveBeenCalledTimes(1);
    expect(motionMocks.contexts[0].revert).toHaveBeenCalledTimes(1);
    APPROVED_SKIP_EVENTS.forEach((eventName) => {
      expect(removeEventListener.mock.calls.some(([name]) => name === eventName)).toBe(true);
    });
  });

  it("does not accumulate listeners across install-cleanup-install", async () => {
    const addEventListener = vi.spyOn(window, "addEventListener");
    const removeEventListener = vi.spyOn(window, "removeEventListener");
    const root = createMotionRoot();

    const firstCleanup = trackInstall(root);
    firstCleanup();
    const secondCleanup = trackInstall(root);
    secondCleanup();
    await flushPromises();

    APPROVED_SKIP_EVENTS.forEach((eventName) => {
      expect(addEventListener.mock.calls.filter(([name]) => name === eventName)).toHaveLength(2);
      expect(removeEventListener.mock.calls.filter(([name]) => name === eventName)).toHaveLength(2);
    });
    expect(root.classList.contains("motion-ready")).toBe(false);
    expect(document.documentElement.classList.contains("is-opening")).toBe(false);
    expect(ScrollTrigger.refresh).not.toHaveBeenCalled();
  });
});
