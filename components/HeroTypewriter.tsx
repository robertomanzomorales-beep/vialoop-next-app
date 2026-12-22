"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

const phrases = [
  "a medida de tu empresa.",
  "pensado para tu equipo.",
  "conectado a tu operación.",
];

export default function HeroPhrases() {
  const rootRef = useRef<HTMLElement>(null);

  // Keep a complete heading in the HTML. Only the visible hero runs the reel.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    let visible = false;
    const sync = () => root.toggleAttribute("data-playing", visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      sync();
    }, { threshold: .5 });
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <em ref={rootRef} className={styles.reel} aria-hidden="true">
      {phrases.map(phrase => <span key={phrase}>{phrase}</span>)}
    </em>
  );
}
