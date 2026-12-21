"use client";

import { useLayoutEffect, type RefObject } from "react";

// A single observer for all sections, including projects in the expanded gallery.
// CSS owns the entrance, so hydration never restarts an animation already on screen.
let observer: IntersectionObserver | undefined;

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
      show(element, entry.boundingClientRect.top < window.innerHeight * .55);
    }
  }, { rootMargin: "0px 0px 48px" });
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
    const positions = elements.map(element => element.getBoundingClientRect());
    elements.forEach((element, index) => {
      const { top, bottom } = positions[index];
      if (preference.matches || bottom <= 0 || element.contains(document.activeElement)) {
        show(element, true);
      } else if (element.dataset.scrollState !== "visible" && element.dataset.scrollState !== "entering") {
        if (top < window.innerHeight) show(element);
        else {
          element.dataset.scrollState = "waiting";
          getObserver().observe(element);
        }
      }
    });

    function finishAll() {
      if (preference.matches) elements.forEach(element => show(element, true));
    }
    function revealFocused(event: FocusEvent) {
      const target = event.target;
      if (target instanceof Node) elements.forEach(element => {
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
    };
  }, [rootRef, selector, refreshKey]);
}
