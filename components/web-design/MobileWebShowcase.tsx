"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import Link from "@/components/NavigationMotion";
import LandingReveal from "./LandingReveal";
import styles from "./MobileWebShowcase.module.css";

function CatalogPreview() {
  const player = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [stopped, setStopped] = useState(false);
  const [failed, setFailed] = useState(false);

  function play(video: HTMLVideoElement) {
    void video.play().catch(error => {
      if (error.name !== "AbortError") setStopped(true);
    });
  }

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function sync() {
      if (!video) return;
      clearTimeout(timer);
      if (!visible || document.hidden || pausedByUser.current) {
        video.pause();
      } else if (motion.matches || connection?.saveData) {
        video.pause();
        setStopped(true);
      } else if (video.paused) {
        // Let the lid settle first. Cancel the start on a quick pass through the page.
        timer = setTimeout(() => {
          if (!pausedByUser.current && video.paused) play(video);
        }, video.currentTime ? 0 : 490);
      }
    }
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      if (entry.intersectionRatio >= .55) visible = true;
      if (entry.intersectionRatio < .15) visible = false;
      if (visible !== wasVisible) sync();
    }, { threshold: [.15, .55] });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  function toggle() {
    const video = player.current;
    if (!video) return;
    pausedByUser.current = !stopped;
    if (stopped) play(video);
    else {
      video.pause();
      setStopped(true);
    }
  }

  return (
    <LandingReveal motion="right" className={styles.preview}>
      <figure className={styles.showcase}>
        <div className={styles.notebook}>
          <div className={styles.lid}>
            <div className={styles.display}>
              <video
                ref={player}
                width={1120}
                height={560}
                src="/showcase/sym-solar-catalogo.mp4"
                poster="/showcase/sym-solar-catalogo.webp"
                muted loop playsInline preload="none"
                disablePictureInPicture disableRemotePlayback controlsList="nofullscreen"
                onPlaying={() => setStopped(false)}
                onError={() => setFailed(true)}
                aria-label="Recorrido por el catálogo de SyM Solar Chile: kits solares, productos y proyectos"
              />
              {!failed && (
                <button type="button" className={styles.pause} data-stopped={stopped || undefined}
                  onClick={toggle} aria-label={stopped ? "Reproducir recorrido" : "Pausar recorrido"}>
                  <span aria-hidden="true">{stopped ? <Play size={16} /> : <Pause size={16} />}</span>
                </button>
              )}
            </div>
          </div>
          <div className={styles.base} aria-hidden="true" />
        </div>
        <figcaption>
          <a href="https://www.symsolarchile.cl/" target="_blank" rel="noopener noreferrer"
            aria-label="Visitar el sitio de SyM Solar Chile en otra pestaña">
            Ver sitio de SyM Solar <ArrowRight size={14} aria-hidden="true" />
          </a>
        </figcaption>
      </figure>
    </LandingReveal>
  );
}

export default function MobileWebShowcase() {
  return (
    <section id="experiencia-movil" className={styles.section} aria-labelledby="administracion-web">
      <div className={styles.layout}>
        <LandingReveal className={styles.intro}>
          <p className={styles.eyebrow}>Administración intuitiva</p>
          <h2 id="administracion-web">Tu sitio web o tienda <em>autoadministrable.</em></h2>
        </LandingReveal>
        <CatalogPreview />
        <LandingReveal delay={90} className={styles.copy}>
          <p>Cambia fotos y textos, agrega productos o actualiza precios desde un panel fácil de usar, sin necesidad de programar.</p>
          <p><strong>Te guiamos paso a paso</strong> para que aprendas a editar, revisar y publicar los cambios por tu cuenta.</p>
          <Link href="#contacto" className={styles.action}>Cotizar mi proyecto <ArrowRight size={16} aria-hidden="true" /></Link>
        </LandingReveal>
      </div>
    </section>
  );
}
