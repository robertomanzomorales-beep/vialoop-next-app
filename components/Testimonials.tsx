"use client";

import { ArrowLeftIcon, ArrowRightIcon, PauseIcon, PlayIcon } from "lucide-react";

import useScrollReveal from "./useScrollReveal";
import { useEffect, useRef, useState } from "react";

import { testimonials } from "@/lib/testimonials";

const initialPosition = { activeIndex: 0, visibleCards: 1 };

const controlStyle = "inline-flex size-11 items-center justify-center rounded-full border border-[#8593a8] transition-colors duration-200 enabled:hover:border-[var(--vl-blue)] enabled:hover:bg-[var(--vl-blue)] enabled:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vl-blue)] disabled:cursor-default disabled:opacity-40 motion-reduce:transition-none";

function Card({ name, detail, quote }: (typeof testimonials)[number]) {
  return (
    <figure className="flex h-full min-h-[232px] flex-col border-t border-[#152d5040] pt-6 sm:pr-5">
      <span role="img" aria-label="5 de 5 estrellas" className="mb-4 text-sm leading-none tracking-[.14em] text-[var(--vl-copper)]">
        ★★★★★
      </span>
      <blockquote className="text-[clamp(16px,1.32vw,19px)] leading-[1.58] tracking-[-.018em] [text-wrap:pretty]">
        “{quote}”
      </blockquote>
      <figcaption className="mt-auto flex items-start gap-3 pt-6">
        <span aria-hidden="true" className="mt-[9px] h-px w-6 shrink-0 bg-[var(--vl-copper)]" />
        <div>
          <strong className="block text-sm font-semibold leading-snug">{name}</strong>
          <span className="mt-1 block text-[13px] leading-relaxed text-[var(--vl-copy)]">{detail}</span>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const progressRef = useRef<HTMLDivElement>(null);
  const layout = useRef({ step: 1, maximum: 0, visible: 1 });
  const destination = useRef<number | null>(null);
  const position = useRef(initialPosition);
  const [{ activeIndex, visibleCards }, setPosition] = useState(initialPosition);
  const atStart = activeIndex === 0;
  const atEnd = activeIndex + visibleCards >= testimonials.length;
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectPreference = () => { if (preference.matches) setPlaying(false); };
    respectPreference();
    preference.addEventListener("change", respectPreference);
    return () => preference.removeEventListener("change", respectPreference);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !playing || hovering || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    let fade: Animation | undefined;

    const advance = () => {
      const { maximum, step } = layout.current;
      if (document.hidden || !maximum) return;
      const atLast = maximum - track.scrollLeft < 2;
      if (preference.matches) {
        track.scrollTo({ left: atLast ? 0 : (Math.round(track.scrollLeft / step) + 1) * step, behavior: "instant" });
      } else if (atLast) {
        fade = track.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" });
        fade.onfinish = () => {
          track.scrollTo({ left: 0, behavior: "instant" });
          fade?.cancel();
          fade = track.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
        };
      } else {
        track.scrollTo({ left: (Math.round(track.scrollLeft / step) + 1) * step, behavior: "smooth" });
      }
    };

    const stop = () => {
      window.clearInterval(timer);
      if (fade) {
        fade.onfinish = null;
        fade.cancel();
        fade = undefined;
      }
    };
    // Give readers a full interval whenever they return to the carousel.
    const syncPlayback = () => {
      stop();
      if (visible && !document.hidden) timer = window.setInterval(advance, 7000);
    };
    const observer = new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      visible = entry.isIntersecting && entry.intersectionRatio >= .35;
      syncPlayback();
    }, { threshold: .35 });
    observer.observe(track);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      observer.takeRecords();
      document.removeEventListener("visibilitychange", syncPlayback);
      stop();
    };
  }, [playing, hovering]);

  useScrollReveal(sectionRef);

  function select(activeIndex: number, visibleCards: number) {
    if (position.current.activeIndex === activeIndex && position.current.visibleCards === visibleCards) return;
    position.current = { activeIndex, visibleCards };
    setPosition(position.current);
  }

  useEffect(() => {
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!track || !progress) return;
    const sync = () => {
      const { maximum, step, visible } = layout.current;
      const offset = Math.max(0, Math.min(maximum, track.scrollLeft));
      const fraction = maximum ? offset / maximum : 1;
      const last = testimonials.length - visible;
      // Follow the finger directly. Only commit a new name when the card changes.
      progress.style.transform = `scaleX(${(visible + fraction * last) / testimonials.length})`;
      const index = Math.min(last, Math.round(offset / step));
      if (destination.current === index && Math.abs(offset - Math.min(maximum, index * step)) < 2) {
        destination.current = null;
      }
      if (destination.current === null) select(index, visible);
    };
    const settle = () => {
      destination.current = null;
      sync();
    };
    const observer = new ResizeObserver(() => {
      if (!track.clientWidth) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = (track.scrollWidth + gap) / testimonials.length;
      const maximum = Math.max(0, track.scrollWidth - track.clientWidth);
      const visible = Math.max(1, Math.round((track.clientWidth + gap) / step));
      layout.current = { step, maximum, visible };
      track.scrollTo({ left: position.current.activeIndex * step, behavior: "instant" });
      settle();
    });
    observer.observe(track);
    track.addEventListener("scroll", sync, { passive: true });
    track.addEventListener("scrollend", settle);
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", sync);
      track.removeEventListener("scrollend", settle);
    };
  }, []);

  function manualScroll() {
    destination.current = null;
    setPlaying(false);
  }

  function moveCarousel(direction: "prev" | "next" | "Home" | "End") {
    setPlaying(false);
    const track = trackRef.current;
    if (!track) return;
    const { maximum, step, visible } = layout.current;
    const last = testimonials.length - visible;
    const current = destination.current ?? position.current.activeIndex;
    const target = direction === "Home" ? 0 : direction === "End" ? last
      : Math.min(last, Math.max(0, current + (direction === "next" ? 1 : -1)));
    const left = Math.min(maximum, target * step);
    destination.current = Math.abs(left - track.scrollLeft) < 2 ? null : target;
    select(target, visible);
    track.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section
      ref={sectionRef}
      id="testimonios"
      aria-labelledby="testimonios-title"
      className="relative overflow-hidden bg-[var(--vl-paper)] px-[18px] py-[var(--section-space)] text-[var(--vl-ink)] min-[384px]:px-5 min-[681px]:px-7 min-[1100px]:px-10"
    >
      <div
        className="mx-auto w-full max-w-[1192px]"
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovering(true); }}
        onPointerLeave={() => setHovering(false)}
        onFocusCapture={(event) => { if (!(event.target as HTMLElement).closest("[data-carousel-play]")) setPlaying(false); }}
      >
        <header data-scroll-reveal className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 md:gap-y-3">
          <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.12em] text-[var(--vl-copper)]">
            <span className="hidden h-px w-6 bg-current min-[360px]:block" />Testimonios
          </p>
          <h2 id="testimonios-title" className="col-span-full row-start-2 text-[length:var(--font-section-title)] font-medium leading-[1.24] tracking-[-.035em] [text-wrap:balance] md:col-span-1">
            En palabras de <em className="inline-block not-italic text-[var(--vl-blue)]">nuestros clientes.</em>
          </h2>
          <div className="col-start-2 row-start-1 md:row-span-2 md:self-end">
            <span className="sr-only" aria-live={playing ? "off" : "polite"} aria-atomic="true">
              {testimonials.slice(activeIndex, activeIndex + visibleCards).map(item => item.name).join(", ")}
            </span>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button data-carousel-play type="button" onClick={() => setPlaying(value => !value)} aria-label={playing ? "Pausar testimonios automáticos" : "Activar testimonios automáticos"} aria-pressed={playing} className={controlStyle}>
                {playing ? <PauseIcon size={16} aria-hidden="true" /> : <PlayIcon size={16} aria-hidden="true" />}
              </button>
              {(["prev", "next"] as const).map((direction) => (
                <button
                  key={direction}
                  type="button"
                  onClick={() => moveCarousel(direction)}
                  disabled={direction === "prev" ? atStart : atEnd}
                  aria-controls="testimonios-carrusel"
                  aria-label={direction === "prev" ? "Ver testimonios anteriores" : "Ver más testimonios"}
                  className={controlStyle}
                >
                  {direction === "prev" ? <ArrowLeftIcon size={16} aria-hidden="true" /> : <ArrowRightIcon size={16} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div data-scroll-reveal data-scroll-delay="100" className="relative mt-5 md:mt-8">
          <div
            id="testimonios-carrusel" data-scene="reviews"
            ref={trackRef}
            role="region"
            aria-roledescription="carrusel"
            aria-label="Reseñas de clientes. Usa las flechas o desliza para recorrerlas"
            tabIndex={0}
            onPointerDown={manualScroll}
            onWheel={(event) => { if (event.deltaX || event.shiftKey) manualScroll(); }}
            onKeyDown={(event) => {
              if (event.altKey || event.metaKey || event.ctrlKey) return;
              if (event.key === "Home" || event.key === "End") {
                event.preventDefault();
                moveCarousel(event.key);
              } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                moveCarousel(event.key === "ArrowRight" ? "next" : "prev");
              }
            }}
            className="grid auto-cols-[100%] grid-flow-col items-stretch gap-4 overflow-x-auto overscroll-x-contain snap-x snap-mandatory pb-2 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[calc((100%-16px)/2)] lg:auto-cols-[calc((100%-32px)/3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vl-blue)]"
          >
            {testimonials.map(item => (
              <div key={item.name} role="group" aria-roledescription="diapositiva" aria-label={item.name} className="min-w-0 snap-start">
                <Card name={item.name} detail={item.detail} quote={item.quote} />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-5 text-[12px] text-[var(--vl-copy)]">
            <div className="h-[2px] flex-1 overflow-hidden bg-[#16233d20]" aria-hidden="true">
              <div ref={progressRef} className="h-full origin-left bg-[var(--vl-copper)]" style={{ transform: `scaleX(${1 / testimonials.length})` }} />
            </div>
            <span aria-hidden="true" className="min-w-[110px] shrink-0 text-right text-[11px] tracking-normal sm:hidden">{atEnd ? "Desliza para volver" : "Desliza para leer más"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
