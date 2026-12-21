"use client";

import Link from "@/components/NavigationMotion";
import { ArrowRightIcon, PauseIcon, PlayIcon, Volume2Icon, VolumeXIcon } from "lucide-react";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./ClientTestimonial.module.css";
import useScrollReveal from "./useScrollReveal";

// 68 RMS samples from the testimonial. The browser never needs to decode audio
// separately to render the seek bar.
const peaks = [17,18,11,15,12,11,13,10,10,16,15,11,12,12,9,15,11,13,8,14,17,8,6,17,17,9,7,15,7,12,10,17,15,9,13,12,10,15,24,18,15,13,15,13,13,14,10,17,17,12,11,18,13,15,9,11,8,10,12,18,15,14,16,13,15,20,13,5];
const wave = peaks.map((height, i) => `M${i * 3 + 1.5} ${13-height/2}v${height}`).join("");
const clock = (seconds: number) => `0:${Math.floor(seconds).toString().padStart(2, "0")}`;

export default function ClientTestimonial() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const interacted = useRef(false);
  const progress = useRef<HTMLInputElement>(null);
  const elapsed = useRef<HTMLSpanElement>(null);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);
  useScrollReveal(sectionRef);

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let startTimer: ReturnType<typeof setTimeout> | undefined;

    function syncPlayback() {
      clearTimeout(startTimer);
      if (!visible || document.hidden) {
        if (!video!.paused) video!.pause();
      } else if (video!.paused && video!.muted && !preference.matches && !userPaused.current) {
        startTimer = setTimeout(() => {
          if (!video!.muted || userPaused.current || !video!.paused) return;
          void video!.play().catch(() => { /* Manual playback remains available. */ });
        }, 160);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      // Different entry/exit thresholds prevent scroll and mobile toolbar jitter from toggling playback.
      if (!entry.isIntersecting || entry.intersectionRatio <= .08) visible = false;
      else if (entry.intersectionRatio >= .45) visible = true;
      syncPlayback();
    }, { threshold: [0, .08, .45] });
    observer.observe(frame);

    // Prepare the clip shortly before arrival, without downloading it on the initial Home screen.
    const preparation = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!preference.matches && video.preload === "none" && video.readyState === 0 && video.paused) {
        video.preload = "auto";
        video.load();
      }
      preparation.disconnect();
    }, { rootMargin: "240px 0px", threshold: 0 });
    preparation.observe(frame);
    document.addEventListener("visibilitychange", syncPlayback);
    function onPreferenceChange() {
      if (preference.matches && !interacted.current) video!.pause();
      syncPlayback();
    }
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      observer.disconnect();
      preparation.disconnect();
      clearTimeout(startTimer);
      document.removeEventListener("visibilitychange", syncPlayback);
      preference.removeEventListener("change", onPreferenceChange);
      video.pause();
    };
  }, []);

  function updateTimeline(video: HTMLVideoElement) {
    if (!progress.current || !elapsed.current || !Number.isFinite(video.duration) || !video.duration) return;
    const time = video.currentTime;
    progress.current.value = String(time);
    progress.current.setAttribute("aria-valuetext", `${Math.floor(time)} de ${Math.floor(video.duration)} segundos`);
    progress.current.parentElement?.style.setProperty("--played", `${time / video.duration * 100}%`);
    elapsed.current.textContent = clock(time);
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    interacted.current = true;
    if (video.paused) {
      userPaused.current = false;
      void video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const listen = video.muted;
    video.muted = !listen;
    setMuted(video.muted);
    if (listen) {
      if (!interacted.current) video.currentTime = 0;
      interacted.current = true;
      userPaused.current = false;
      void video.play().catch(() => {});
    }
  }

  return (
    <section ref={sectionRef} id="experiencia-clientes" className={styles.section} aria-labelledby="client-testimonial-title">
      <div className={styles.container}>
        <header data-scroll-reveal className={styles.intro}>
          <p className={styles.eyebrow}><span aria-hidden="true" />Testimonio · Calama</p>
          <h2 id="client-testimonial-title">GM Especialistas <em>en Calibración</em></h2>
          <p className={styles.description}>Diseñamos el sitio de GM con fotos y video de su equipo en el taller de Calama.</p>
        </header>

        <div data-scroll-reveal data-scroll-delay="90" className={styles.quoteColumn}>
          <div className={styles.rating} aria-label="Calificación de cinco estrellas"><span aria-hidden="true">★★★★★</span><span>5.0</span></div>
          <blockquote className={styles.quote}>
            <p>“El proceso fue <em>cercano, profesional</em> y el resultado superó nuestras expectativas.”</p>
          </blockquote>
          <div className={styles.author}>
            <Image className={styles.authorMark} src="/software/gm-especialistas-logo.png" alt="" width={46} height={46} />
            <div><strong>Osvaldo</strong><span>GM Especialistas en Calibración</span></div>
          </div>
          <div className={styles.actions}>
            <Link href="#contacto" className={styles.contactLink}>Conversemos de tu proyecto</Link>
            <a href="https://gmespecialistas.cl/" target="_blank" rel="noopener noreferrer" className={styles.visit}>Ver sitio de GM <ArrowRightIcon size={16} aria-hidden="true" /></a>
          </div>
          <details className={styles.transcript}>
            <summary>Leer testimonio completo<span aria-hidden="true">+</span></summary>
            <div>
              <p>Hola, soy Osvaldo, de GM Especialistas en Calibración.</p>
              <p>Quiero compartir nuestra experiencia trabajando con Vialoop. Estamos muy conformes con el resultado de nuestra nueva página web. Desde el diseño hasta la producción audiovisual, incluyendo las tomas con dron y la fotografía profesional, el equipo logró plasmar exactamente lo que necesitábamos para representar a nuestra empresa.</p>
              <p>El proceso fue cercano, profesional y el resultado superó nuestras expectativas.</p>
              <p>Si estás pensando en renovar o crear el sitio web de tu empresa, te recomiendo contactar a Vialoop.</p>
            </div>
          </details>
        </div>

        <div className={styles.videoColumn} data-scene="portrait">
          <div className={styles.videoAura} aria-hidden="true" />
          <div ref={frameRef} className={styles.videoFrame} data-video-started={started || undefined}>
            <video ref={videoRef} className={styles.video} src="/testimonio-cliente-vialoop.mp4" width={720} height={1280} poster="/osvaldo-testimonio-poster.webp" muted={muted} loop playsInline preload="none"
              onLoadedMetadata={e => { if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration); }}
              onTimeUpdate={e => updateTimeline(e.currentTarget)}
              onPlay={() => setPlaying(true)} onPlaying={() => setStarted(true)} onPause={() => setPlaying(false)} onVolumeChange={(event) => setMuted(event.currentTarget.muted)} aria-label="Testimonio de Osvaldo, de GM Especialistas en Calibración" />
            <Image src="/osvaldo-testimonio-poster.webp" alt="" aria-hidden="true" fill unoptimized sizes="(max-width: 700px) 244px, 286px" className={styles.videoPoster} />
            <div className={styles.videoShade} aria-hidden="true" />
            <button type="button" className={styles.soundControl} onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? "Activar audio del video de Osvaldo" : "Silenciar audio del video de Osvaldo"}>
              {muted ? <VolumeXIcon aria-hidden="true" /> : <Volume2Icon aria-hidden="true" />}
              <span>{muted ? "Activar audio" : "Silenciar audio"}</span>
            </button>

            <button type="button" className={styles.playback} onClick={togglePlayback} aria-label={playing ? "Pausar video de Osvaldo" : "Reproducir video de Osvaldo"}>
              {playing ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
            </button>
          </div>
          <div className={styles.timeline} data-loaded={duration > 0 || undefined}>
            <span aria-hidden="true" ref={elapsed}>0:00</span>
            <div className={styles.wave}>
              <svg viewBox="0 0 204 26" preserveAspectRatio="none" aria-hidden="true">
                <path d={wave} />
                <path d={wave} className={styles.played} />
              </svg>
              <input ref={progress} type="range" aria-label="Posición del video de Osvaldo"
                min={0} step={0.1} max={duration} defaultValue={0} disabled={!duration}
                onChange={event => {
                  const video = videoRef.current;
                  if (!video) return;
                  interacted.current = true;
                  video.currentTime = event.currentTarget.valueAsNumber;
                  updateTimeline(video);
                }} />
            </div>
            <span aria-hidden="true">{clock(duration || 28)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
