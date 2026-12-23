"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./Hero.module.css";

const tagline = "Diseño, tecnología y personas";
const phrases = [
  "a medida de tu empresa.",
  "para vender en línea.",
  "para ahorrar tiempo.",
];

export default function HeroTypewriter() {
  const rootRef = useRef<HTMLDivElement>(null);

  // Keep a complete heading in the HTML. Only the visible hero runs the reel.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    let visible = true;
    const sync = () => root.toggleAttribute("data-paused", !visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      sync();
    }, { threshold: .5 });
    observer.observe(root);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.headline}>
      <p data-scroll-reveal className={styles.eyebrow}>
        <span className={styles.typing} style={{ "--letters": tagline.length } as CSSProperties}>
          <span>{tagline}</span>
        </span>
      </p>
      <h1 data-scroll-reveal data-scroll-delay="60" id="hero-title" aria-label={`Diseño web y software ${phrases[0]}`} className={styles.title}>
        <span className={styles.line}><span>Diseño web y software</span></span>{" "}
        <span className={styles.line}>
          <em className={styles.reel} aria-hidden="true">
            {phrases.map(phrase => <span key={phrase}>{phrase}</span>)}
          </em>
        </span>
      </h1>
    </div>
  );
}
