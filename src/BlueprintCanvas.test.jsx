// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BlueprintCanvas from "./BlueprintCanvas";

class MotionPreference extends EventTarget {
  constructor() {
    super();
    this.matches = false;
    this.media = "(prefers-reduced-motion: reduce)";
  }

  setMatches(matches) {
    this.matches = matches;
    this.dispatchEvent(new Event("change"));
  }
}

const createContext = () => ({
  arc: vi.fn(),
  beginPath: vi.fn(),
  clearRect: vi.fn(),
  createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
  fill: vi.fn(),
  fillText: vi.fn(),
  lineTo: vi.fn(),
  moveTo: vi.fn(),
  setLineDash: vi.fn(),
  setTransform: vi.fn(),
  stroke: vi.fn(),
});

describe("BlueprintCanvas animation lifecycle", () => {
  let hidden;
  let motionPreference;
  let nextFrameId;
  let queuedFrames;

  const runQueuedFrame = () => {
    const [[frameId, callback]] = queuedFrames;
    queuedFrames.delete(frameId);
    callback();
  };

  beforeEach(() => {
    hidden = false;
    motionPreference = new MotionPreference();
    nextFrameId = 0;
    queuedFrames = new Map();

    Object.defineProperty(document, "hidden", {
      configurable: true,
      get: () => hidden,
    });
    window.matchMedia = vi.fn(() => motionPreference);
    window.requestAnimationFrame = vi.fn((callback) => {
      nextFrameId += 1;
      queuedFrames.set(nextFrameId, callback);
      return nextFrameId;
    });
    window.cancelAnimationFrame = vi.fn((frameId) => queuedFrames.delete(frameId));
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(createContext());
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("pauses while hidden or reduced and resumes with one queued frame", () => {
    render(<BlueprintCanvas />);

    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(1);
    expect(queuedFrames.size).toBe(1);
    runQueuedFrame();
    expect(queuedFrames.size).toBe(1);
    runQueuedFrame();
    expect(queuedFrames.size).toBe(1);

    hidden = true;
    document.dispatchEvent(new Event("visibilitychange"));
    expect(queuedFrames.size).toBe(0);

    hidden = false;
    document.dispatchEvent(new Event("visibilitychange"));
    document.dispatchEvent(new Event("visibilitychange"));
    expect(queuedFrames.size).toBe(1);

    motionPreference.setMatches(true);
    expect(queuedFrames.size).toBe(0);

    motionPreference.setMatches(false);
    motionPreference.setMatches(false);
    expect(queuedFrames.size).toBe(1);
  });

  it("removes owner and lifecycle listeners with the same references when unmounted", () => {
    const removeDocumentListener = vi.spyOn(document, "removeEventListener");
    const removeWindowListener = vi.spyOn(window, "removeEventListener");
    const removeMotionListener = vi.spyOn(motionPreference, "removeEventListener");
    const owner = document.createElement("div");
    document.body.append(owner);
    const addOwnerListener = vi.spyOn(owner, "addEventListener");
    const removeOwnerListener = vi.spyOn(owner, "removeEventListener");
    const { unmount } = render(<BlueprintCanvas />, { container: owner });
    const mouseMoveRegistrations = addOwnerListener.mock.calls.filter(([name]) => name === "mousemove");
    const mouseLeaveRegistrations = addOwnerListener.mock.calls.filter(([name]) => name === "mouseleave");

    unmount();

    expect(removeDocumentListener).toHaveBeenCalledWith("visibilitychange", expect.any(Function));
    expect(removeWindowListener).toHaveBeenCalledWith("resize", expect.any(Function));
    expect(removeMotionListener).toHaveBeenCalledWith("change", expect.any(Function));
    expect(mouseMoveRegistrations.some(([, listener]) => removeOwnerListener.mock.calls
      .some(([name, removed]) => name === "mousemove" && removed === listener))).toBe(true);
    expect(mouseLeaveRegistrations.some(([, listener]) => removeOwnerListener.mock.calls
      .some(([name, removed]) => name === "mouseleave" && removed === listener))).toBe(true);
    expect(window.cancelAnimationFrame).toHaveBeenCalledTimes(1);
    expect(queuedFrames.size).toBe(0);
  });
});
