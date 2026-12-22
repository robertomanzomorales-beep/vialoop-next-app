"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./page.module.css";

export default function ProjectGallery({ names, children }: { names: string[]; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const destination = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [carousel, setCarousel] = useState(false);

  useEffect(() => {
    const grid = track.current;
    if (!grid) return;
    const slides = Array.from(grid.children) as HTMLElement[];
    const interrupt = () => { destination.current = null; };
    const sync = () => {
      if (grid.scrollWidth <= grid.clientWidth || slides.length < 2) return;
      const step = slides[1].offsetLeft - slides[0].offsetLeft;
      if (step <= 0) return;
      const current = Math.max(0, Math.min(slides.length - 1, Math.round(grid.scrollLeft / step)));
      const snapped = Math.abs(grid.scrollLeft - slides[current].offsetLeft) < 2;
      if (snapped && current === destination.current) interrupt();
      if (destination.current !== null) return;
      setIndex(current);
      // Only close a previous case once the swipe has landed. An expanded
      // article otherwise reserves its full height on every other slide.
      if (snapped) slides.forEach((slide, i) => {
        if (i !== current) slide.querySelector("details[open]")?.removeAttribute("open");
      });
    };
    const settle = () => {
      interrupt();
      sync();
    };
    const resize = () => {
      const scrollable = grid.scrollWidth > grid.clientWidth;
      setCarousel(scrollable);
      if (!scrollable) interrupt();
      else sync();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(grid);
    grid.addEventListener("scroll", sync, { passive: true });
    grid.addEventListener("scrollend", settle);
    grid.addEventListener("pointerdown", interrupt);
    grid.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("hashchange", interrupt);
    return () => {
      observer.disconnect();
      grid.removeEventListener("scroll", sync);
      grid.removeEventListener("scrollend", settle);
      grid.removeEventListener("pointerdown", interrupt);
      grid.removeEventListener("wheel", interrupt);
      window.removeEventListener("hashchange", interrupt);
    };
  }, []);

  function move(next: number) {
    const grid = track.current;
    if (!grid || grid.scrollWidth <= grid.clientWidth) return;
    const slide = grid.children[next] as HTMLElement | undefined;
    if (!slide) return;
    // Queue rapid taps from the requested case rather than the in-between slide.
    destination.current = Math.abs(grid.scrollLeft - slide.offsetLeft) < 2 ? null : next;
    setIndex(next);
    grid.scrollTo({ left: slide.offsetLeft });
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (!carousel || event.target !== event.currentTarget || event.altKey || event.metaKey || event.ctrlKey) return;
    const current = destination.current ?? index;
    switch (event.key) {
      case "ArrowLeft": move(current - 1); break;
      case "ArrowRight": move(current + 1); break;
      case "Home": move(0); break;
      case "End": move(names.length - 1); break;
      default: return;
    }
    event.preventDefault();
  }

  return <>
    <div className={styles.galleryControls}>
      <div className={styles.galleryStatus}>
        <span aria-live="polite" aria-atomic="true">{names[index]}</span>
        <span aria-hidden="true" className={styles.galleryProgress}>
          <span style={{ transform: `scaleX(${(index + 1) / names.length})` }} />
        </span>
      </div>
      <button type="button" aria-label="Proyecto anterior" aria-controls="software-projects" aria-disabled={index === 0} onClick={() => move((destination.current ?? index) - 1)}>
        <ArrowLeft size={17} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Proyecto siguiente" aria-controls="software-projects" aria-disabled={index === names.length - 1} onClick={() => move((destination.current ?? index) + 1)}>
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </div>
    <div ref={track} id="software-projects" className={styles.caseGrid} role="region" aria-label="Proyectos de software"
      aria-roledescription={carousel ? "carrusel" : undefined} tabIndex={carousel ? 0 : undefined} onKeyDown={keyboard}>
      {children}
    </div>
  </>;
}
