"use client";

import { useLayoutEffect, type RefObject } from "react";

// Wait for enough of the artwork to be on screen for the movement to read.
// CSS owns the entrance, so hydration never restarts an animation already on screen.
let observer: IntersectionObserver | undefined;
const inset = (art: boolean) =>
  Math.min(art ? 158 : 74, Math.round(window.innerHeight * (art ? .19 : .09)));

// Featured artwork has its own trigger. A card can already be in view while
// the devices below its copy are still a full screen away on a phone.
let sceneObserver: IntersectionObserver | undefined;
function observeScene(scene: HTMLElement) {
  sceneObserver ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const item = entry.target as HTMLElement;
      sceneObserver?.unobserve(item);
      if (item.dataset.sceneState !== "ready") continue;
      // Skip the flourish when restoring scroll partway through a project.
      item.dataset.sceneState = entry.boundingClientRect.top < -30 ? "done" : "play";
    }
  }, { rootMargin: `0px 0px -${inset(true)}px` });
  scene.dataset.sceneState = "ready";
  sceneObserver.observe(scene);
}

function show(element: HTMLElement, immediate = false) {
  observer?.unobserve(element);
  element.dataset.scrollState = immediate ? "visible" : "entering";
}

function getObserver() {
  return observer ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (!entry.isIntersecting || element.dataset.scrollState !== "waiting") continue;
      // A jump to an anchor, page search or a quick swipe should land on readable copy.
      show(element, entry.boundingClientRect.top < 0);
    }
  }, { rootMargin: `0px 0px -${inset(false)}px` });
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
      else if (!scene.dataset.sceneState || scene.dataset.sceneState === "ready") observeScene(scene);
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
          getObserver().observe(element);
        }
      }
    });

    function finishAll() {
      if (!preference.matches) return;
      elements.forEach(element => show(element, true));
      for (const scene of scenes) {
        sceneObserver?.unobserve(scene);
        scene.dataset.sceneState = "done";
      }
    }
    function revealFocused(event: FocusEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      for (const scene of scenes) {
        if (!scene.contains(target)) continue;
        sceneObserver?.unobserve(scene);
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
      elements.forEach(element => observer?.unobserve(element));
      scenes.forEach(scene => sceneObserver?.unobserve(scene));
    };
  }, [rootRef, selector, refreshKey]);
}
