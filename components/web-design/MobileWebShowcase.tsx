"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Maximize, Pause, Play } from "lucide-react";
import Link from "@/components/NavigationMotion";
import LandingReveal from "./LandingReveal";
import styles from "./MobileWebShowcase.module.css";

type ShowcaseVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
};

function time(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

function CatalogPreview() {
  const player = useRef<ShowcaseVideo>(null);
  const slider = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const pausedByUser = useRef(false);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [nativeControls, setNativeControls] = useState(false);

  function updateProgress(video: HTMLVideoElement) {
    const control = slider.current;
    const { duration, currentTime } = video;
    if (!control || !Number.isFinite(duration) || !duration) return;
    control.value = String(currentTime);
    control.style.setProperty("--played", `${100 * currentTime / duration}%`);
    control.setAttribute("aria-valuetext", `${time(currentTime)} de ${time(Math.round(duration))}`);
    if (clock.current) clock.current.textContent = time(Math.ceil(duration - currentTime));
  }

  useEffect(() => {
    const video = player.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    // Give the cover time to arrive before the first scroll in the recording.
    function sync() {
      clearTimeout(timer);
      if (!video || document.fullscreenElement === video || video.webkitDisplayingFullscreen) return;
      if (!visible || document.hidden) video.pause();
      else if (!motion.matches && !connection?.saveData && !pausedByUser.current) {
        timer = setTimeout(() => {
          if (!pausedByUser.current && video.paused) void video.play().catch(() => {});
        }, video.currentTime ? 0 : 360);
      }
    }
    function changeMotion() {
      if (motion.matches) {
        clearTimeout(timer);
        video?.pause();
      } else sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      // Start once the actual frame, not just its upper edge, is in view.
      if (entry.intersectionRatio >= .6) visible = true;
      else if (entry.intersectionRatio < .2) visible = false;
      sync();
    }, { threshold: [0, .2, .6] });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", changeMotion);
    return () => {
      clearTimeout(timer);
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
        setNativeControls(true);
      }
    } catch {
      // Safari can reject full screen until metadata is ready. Stay on the page.
      setNativeControls(true);
    }
  }

  const label = playing ? "Pausar recorrido" : "Reproducir recorrido";
  return (
    <LandingReveal motion="right" className={styles.preview}>
      <figure className={styles.screen}>
        <figcaption>
          <span>SyM Solar Chile</span>
          <a href="https://www.symsolarchile.cl/" target="_blank" rel="noopener noreferrer"
            aria-label="Visitar el sitio de SyM Solar Chile en otra pestaña">
            Ver sitio <ArrowRight size={14} aria-hidden="true" />
          </a>
        </figcaption>
        <div className={styles.frame}>
          <video
            ref={player}
            width={1120}
            height={560}
            src="/showcase/sym-solar-catalogo.mp4"
            poster="/showcase/sym-solar-catalogo.webp"
            muted loop playsInline preload="none" controls={nativeControls}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={event => {
              const video = event.currentTarget;
              if (Number.isFinite(video.duration)) setDuration(video.duration);
              updateProgress(video);
            }}
            onTimeUpdate={event => updateProgress(event.currentTarget)}
            onError={() => setFailed(true)}
            aria-label="Recorrido por el catálogo de SyM Solar Chile: kits solares, productos y proyectos"
          />
          {!failed && !nativeControls &&
            <button className={styles.tap} type="button" onClick={toggle} tabIndex={-1} aria-label={playing ? "Pausar video de SyM Solar" : "Reproducir video de SyM Solar"} />}
        </div>
        {!failed && !nativeControls && (
          <div className={styles.controls}>
            <button type="button" onClick={toggle} aria-label={label}>
              {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
            </button>
            <input type="range" min="0" max={duration} step=".1" defaultValue="0"
              ref={slider} disabled={!duration} aria-label="Posición del recorrido"
              onChange={event => {
                const video = player.current;
                if (!video) return;
                video.currentTime = event.currentTarget.valueAsNumber;
                updateProgress(video);
              }} />
            <span ref={clock} aria-hidden="true">0:23</span>
            <button type="button" onClick={expand} aria-label="Ver recorrido en pantalla completa">
              <Maximize size={17} aria-hidden="true" />
            </button>
          </div>
        )}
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
