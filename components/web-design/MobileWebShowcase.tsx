"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { PauseIcon } from "@phosphor-icons/react/dist/ssr/Pause";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import LandingReveal from "./LandingReveal";
import styles from "./MobileWebShowcase.module.css";

const project = { name: "Grúas T&S", domain: "gruastys.cl", href: "https://gruastys.cl/", video: "/showcase/gruastys-mobile.mp4", poster: "/showcase/gruastys-mobile-poster.webp", detail: "Arriendo de grúas horquilla" };

function MobilePreview() {
  const ref = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (!visible || document.hidden || preference.matches || manuallyPaused.current) video.pause();
      else void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= .35; sync(); }, { threshold: [0, .35] });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); preference.removeEventListener("change", sync); video.pause(); };
  }, []);
  function toggle() {
    const video = ref.current;
    if (!video) return;
    manuallyPaused.current = !video.paused;
    if (video.paused) void video.play().catch(() => {}); else video.pause();
  }
  return <LandingReveal motion="rise" delay={80} className={`${styles.preview} ${styles.first}`}>
    <div className={styles.device}>
      <div className={styles.deviceBar}><span aria-hidden="true" />{project.domain}</div>
      <div className={styles.videoArea}>
        <video ref={ref} src={project.video} poster={project.poster} muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label={`Recorrido de la versión móvil de ${project.name}`} />

      </div>
    </div>
    <div className={styles.caption}><div className={styles.captionTitle}><h3>{project.name}</h3><button type="button" className={styles.playback} onClick={toggle} aria-label={`${playing ? "Pausar" : "Reproducir"} versión móvil de ${project.name}`}>{playing ? <PauseIcon size={18} weight="fill" aria-hidden="true" /> : <PlayIcon size={18} weight="fill" aria-hidden="true" />}</button></div><p>{project.detail}</p><a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Visitar ${project.name} en otra pestaña`}>Visitar sitio <ArrowUpRightIcon size={16} aria-hidden="true" /></a></div>
  </LandingReveal>;
}

export default function MobileWebShowcase() {
  return <section id="experiencia-movil" className={styles.section} aria-labelledby="mobile-web-title">
    <div className={`${styles.container} ${styles.layout}`}>
      <LandingReveal motion="left" className={styles.intro}>
        <p className={styles.eyebrow}>UNA BUENA EXPERIENCIA EN CADA PANTALLA</p>
        <h2 id="mobile-web-title">Tu empresa,<em>también en movimiento.</em></h2>
        <p className={styles.lead}>El celular es parte del recorrido de tus clientes. Cuidamos cómo se lee tu contenido, cómo se recorre el sitio y qué tan fácil es contactarte.</p>
        <ul className={styles.features}><li>Navegación clara y cómoda.</li><li>Contenido que se adapta a la pantalla.</li><li>Contacto siempre a mano.</li></ul>
        <p className={styles.realFootage}>Un recorrido real del sitio de Grúas T&S desde el celular.</p>
      </LandingReveal>
      <div className={styles.showcase}>
        <div className={styles.phones}><MobilePreview /></div>
      </div>
    </div>
  </section>;
}
