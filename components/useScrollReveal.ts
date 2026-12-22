"use client";

import { useLayoutEffect, type RefObject } from "react";

// Short elements start first. Let the viewer see more of a device or portrait
// before opening it. Recalculate the pixel margins on rotation, not on scroll.
function inset(art: boolean) {
  // A phone preview can be shorter than the desktop trigger distance.
  if (window.innerWidth <= 700) {
    return Math.min(art ? 82 : 40, Math.round(window.innerHeight * (art ? .1 : .05)));
  }
  return Math.min(art ? 186 : 74, Math.round(window.innerHeight * (art ? .21 : .09)));
}

function entranceObserver(art: boolean) {
  const pending = new Set<HTMLElement>();
  let observer: IntersectionObserver | undefined;
  let margin = 0;

  function unobserve(element: HTMLElement) {
    if (!pending.delete(element)) return;
    observer?.unobserve(element);
    if (!pending.size) {
      window.removeEventListener("resize", sync);
      observer?.disconnect();
      observer = undefined;
    }
  }

  function sync() {
    const next = inset(art);
    // Ignore small height changes as mobile browser controls come and go.
    if (observer && Math.abs(next - margin) < 12) return;
    margin = next;
    observer?.disconnect();
    observer = new IntersectionObserver((entries, source) => {
      if (source !== observer) return;
      const header = window.innerWidth <= 680 ? 70 : 78;
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (!entry.isIntersecting || !pending.has(item)) continue;
        unobserve(item);
        // Don't replay effects above the reading line after a jump or fast swipe.
        const past = entry.boundingClientRect.top < header - 1;
        if (item.dataset.scene) item.dataset.sceneState = past ? "done" : "play";
        else item.dataset.scrollState = past ? "visible" : "entering";
      }
    }, { rootMargin: `0px 0px -${margin}px` });
    pending.forEach(item => observer?.observe(item));
  }

  function observe(item: HTMLElement) {
    pending.add(item);
    if (observer) observer.observe(item);
    else {
      sync();
      window.addEventListener("resize", sync, { passive: true });
    }
  }
  return { observe, unobserve };
}

const copy = entranceObserver(false);
const artwork = entranceObserver(true);
// The first line of a quote or title should arrive with its surrounding copy.
const textScenes = new Set(["flow", "reviews", "client-heading", "counter"]);
const triggerFor = (scene: HTMLElement) => textScenes.has(scene.dataset.scene ?? "") ? copy : artwork;

function show(element: HTMLElement, immediate = false) {
  copy.unobserve(element);
  element.dataset.scrollState = immediate ? "visible" : "entering";
}

export default function useScrollReveal(
  rootRef: RefObject<HTMLElement | null>,
  selector = "[data-scroll-reveal]",
  refreshKey: string | number = 0,
) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const elements = root.matches(selector) ? [root] : Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (!elements.length) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
    for (const scene of scenes) {
      if (preference.matches) scene.dataset.sceneState = "done";
      else if (!scene.dataset.sceneState || scene.dataset.sceneState === "ready") {
        scene.dataset.sceneState = "ready";
        triggerFor(scene).observe(scene);
      }
    }
    const positions = elements.map(element => element.getBoundingClientRect());
    elements.forEach((element, index) => {
      const { top, bottom } = positions[index];
      if (preference.matches || bottom <= 0 || element.contains(document.activeElement)) {
        show(element, true);
      } else if (element.dataset.scrollState !== "visible" && element.dataset.scrollState !== "entering") {
        if (top < window.innerHeight - inset(false)) show(element);
        else {
          element.dataset.scrollState = "waiting";
          copy.observe(element);
        }
      }
    });

    function finishAll() {
      if (!preference.matches) return;
      elements.forEach(element => show(element, true));
      for (const scene of scenes) {
        triggerFor(scene).unobserve(scene);
        scene.dataset.sceneState = "done";
      }
    }
    function revealFocused(event: FocusEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      for (const scene of scenes) {
        if (!scene.contains(target)) continue;
        triggerFor(scene).unobserve(scene);
        scene.dataset.sceneState = "done";
      }
      elements.forEach(element => {
        if (element.contains(target)) show(element, true);
      });
    }
    function onEnd(event: AnimationEvent) {
      if (event.animationName !== "vialoop-entry" || !(event.target instanceof HTMLElement)) return;
      if (elements.includes(event.target)) show(event.target, true);
    }
    preference.addEventListener("change", finishAll);
    root.addEventListener("focusin", revealFocused);
    root.addEventListener("animationend", onEnd);
    return () => {
      preference.removeEventListener("change", finishAll);
      root.removeEventListener("focusin", revealFocused);
      root.removeEventListener("animationend", onEnd);
      elements.forEach(element => copy.unobserve(element));
      scenes.forEach(scene => triggerFor(scene).unobserve(scene));
    };
  }, [rootRef, selector, refreshKey]);
}
