"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Maximize, Pause, Play } from "lucide-react";
import Link from "@/components/NavigationMotion";
import LandingReveal from "./LandingReveal";
import styles from "./MobileWebShowcase.module.css";

type ShowcaseVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

function CatalogPreview() {
  const player = useRef<ShowcaseVideo>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    function sync() {
      if (!video || document.fullscreenElement === video) return;
      if (!visible || document.hidden) video.pause();
      else if (!motion.matches && !connection?.saveData && !pausedByUser.current) {
        void video.play().catch(() => {});
      }
    }
    function changeMotion() {
      if (motion.matches) video?.pause();
      else sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      sync();
    }, { threshold: [0, .35] });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", changeMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", changeMotion);
      video.pause();
    };
  }, []);

  function toggle() {
    const video = player.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }

  async function expand() {
    const video = player.current;
    if (!video) return;
    try {
      if (document.fullscreenEnabled && video.requestFullscreen) {
        video.controls = true;
        await video.requestFullscreen();
        video.addEventListener("fullscreenchange", function restore() {
          if (document.fullscreenElement === video) return;
          video.controls = false;
          video.removeEventListener("fullscreenchange", restore);
        });
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      } else {
        window.location.assign(video.src);
      }
    } catch {
      video.controls = false;
      window.location.assign(video.src);
    }
  }

  return (
    <LandingReveal motion="right" delay={120} className={styles.preview}>
      <figure className={styles.screen}>
        <video
          ref={player}
          width={1120}
          height={560}
          src="/showcase/sym-solar-catalogo.mp4"
          poster="/showcase/sym-solar-catalogo.webp"
          muted loop playsInline preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
          aria-label="Recorrido por el catálogo de SyM Solar Chile: kits solares, productos y proyectos"
        />
        <figcaption>
          <a href="https://www.symsolarchile.cl/" target="_blank" rel="noopener noreferrer"
            aria-label="Visitar el sitio de SyM Solar Chile en otra pestaña">
            SyM Solar Chile <ArrowRight size={15} aria-hidden="true" />
          </a>
          {!failed && <>
            <button type="button" onClick={toggle} aria-label={playing ? "Pausar recorrido" : "Reproducir recorrido"}>
              {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
            </button>
            <button type="button" onClick={expand} aria-label="Ver recorrido en pantalla completa">
              <Maximize size={17} aria-hidden="true" />
            </button>
          </>}
        </figcaption>
      </figure>
    </LandingReveal>
  );
}

export default function MobileWebShowcase() {
  return (
    <section id="experiencia-movil" className={styles.section} aria-labelledby="administracion-web">
      <div className={styles.layout}>
        <LandingReveal motion="left" className={styles.intro}>
          <p className={styles.eyebrow}>Administración intuitiva</p>
          <h2 id="administracion-web">Tu sitio web o tienda <em>autoadministrable.</em></h2>
          <p>Cambia fotos y textos, agrega productos o actualiza precios desde un panel fácil de usar, sin necesidad de programar.</p>
          <p><strong>Te guiamos paso a paso</strong> para que aprendas a editar, revisar y publicar los cambios por tu cuenta.</p>
          <Link href="#contacto" className={styles.action}>Cotizar mi proyecto <ArrowRight size={16} aria-hidden="true" /></Link>
        </LandingReveal>
        <CatalogPreview />
      </div>
    </section>
  );
}
