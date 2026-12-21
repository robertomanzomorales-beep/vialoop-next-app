"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./page.module.css";

export default function ProjectGallery({ names, children }: { names: string[]; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const grid = track.current;
    if (!grid) return;
    // A swipe, a client logo link or the keyboard can all change the visible case.
    const slides = Array.from(grid.children) as HTMLElement[];
    const sync = () => {
      const step = slides[1]?.offsetLeft - slides[0]?.offsetLeft;
      if (step > 0) setIndex(Math.max(0, Math.min(slides.length - 1, Math.round(grid.scrollLeft / step))));
    };
    const observer = new ResizeObserver(sync);
    observer.observe(grid);
    grid.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      grid.removeEventListener("scroll", sync);
    };
  }, []);

  function move(next: number) {
    const grid = track.current;
    if (!grid || grid.scrollWidth <= grid.clientWidth) return;
    const slide = grid.children[next] as HTMLElement | undefined;
    if (slide) grid.scrollTo({ left: slide.offsetLeft });
  }

  return <>
    <div className={styles.galleryControls}>
      <span>Desliza para explorar</span>
      <span className="sr-only" aria-live="polite">{names[index]}</span>
      <button type="button" aria-label="Proyecto anterior" aria-controls="software-projects" aria-disabled={index === 0} onClick={() => move(index - 1)}>
        <ArrowLeft size={17} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Proyecto siguiente" aria-controls="software-projects" aria-disabled={index === names.length - 1} onClick={() => move(index + 1)}>
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </div>
    <div ref={track} id="software-projects" className={styles.caseGrid} role="region" aria-label="Proyectos de software">
      {children}
    </div>
  </>;
}
