"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, GalleryHorizontalIcon, LayoutGridIcon, Search, X } from "lucide-react";
import { flushSync } from "react-dom";
import type { Sector, WebProject } from "@/lib/web-design-projects";
import SiteLink from "../NavigationMotion";
import useScrollReveal from "../useScrollReveal";
import styles from "./RecentProjectsCarousel.module.css";

type Position = { index: number; count: number; end: boolean };
type Drag = { pointer: number; x: number; scroll: number; moved: boolean };

function subscribeToView(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener("portfoliochange", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("portfoliochange", onChange);
  };
}

// The filter can be shared directly and restored after visiting a quote.
const view = (): string | null => window.location.hash === "#portafolio-completo"
  ? window.location.search : null;
const initialView = () => null;

function normalized(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

type Props = {
  children: ReactNode[];
  projects: Omit<WebProject, "image">[];
  sectors: Record<Sector, string>;
};

export default function RecentProjectsCarousel({ children, projects, sectors }: Props) {
  const toolbarRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const dragRef = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const targetIndexRef = useRef<number | null>(null);
  const frameRef = useRef(0);
  const searchField = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [typed, setTyped] = useState<string | null>(null);
  const params = useSyncExternalStore(subscribeToView, view, initialView);
  const expanded = params !== null;
  const filters = new URLSearchParams(params ?? "");
  const domain = filters.get("proyecto");
  const featured = domain && projects.find(item => new URL(item.href).hostname.replace(/^www\./, "") === domain);
  const selection = !featured && filters.get("rubro");
  const query = featured ? featured.name : typed ?? filters.get("buscar") ?? "";
  const sector = selection && Object.hasOwn(sectors, selection) ? selection as Sector : "";
  const term = expanded ? normalized(query) : "";
  const words = term.split(/\s+/);
  const matches = projects.flatMap((project, index) => {
    if (!expanded && project.portfolioOnly) return [];
    if (featured && project !== featured) return [];
    if (term) {
      const text = normalized([project.name, sectors[project.sector], project.type, project.href, project.description].join(" "));
      if (!words.every(word => text.includes(word))) return [];
    }
    return [{ name: project.name, sector: project.sector, card: children[index] }];
  });
  const visible = sector ? matches.filter(project => project.sector === sector) : matches;
  const outsideSector = !!sector && !!term && !visible.length && matches.length > 0;
  useScrollReveal(trackRef, "[data-scroll-reveal]", expanded ? sector + ":" + term : "carousel");

  function showFirstResult() {
    const toolbar = toolbarRef.current;
    const start = toolbar?.parentElement;
    if (toolbar && start && start.getBoundingClientRect().top < toolbar.getBoundingClientRect().top - 1) {
      start.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }

  // Commit on blur or filter selection, not on every keystroke. Back from
  // a quote restores the search without adding an entry for every letter.
  function saveView(next: string, value: string) {
    const url = new URL(window.location.href);
    if (url.pathname !== "/diseno-web" || url.hash !== "#portafolio-completo") return;
    url.searchParams.delete("proyecto");
    if (next) url.searchParams.set("rubro", next);
    else url.searchParams.delete("rubro");
    if (value.trim()) url.searchParams.set("buscar", value);
    else url.searchParams.delete("buscar");
    setTyped(null);
    if (url.href === window.location.href) return;
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event("portfoliochange"));
  }

  function filter(next: string) {
    if (next === sector && !domain) return;
    showFirstResult();
    saveView(next, featured ? "" : query);
  }

  function search(next: string) {
    showFirstResult();
    if (domain || !next) saveView(sector, next);
    else setTyped(next);
  }

  function resetView() {
    targetIndexRef.current = null;
    suppressClick.current = false;
    setSearchOpen(false);
    setTyped(null);
  }

  function clearSearch() {
    setSearchOpen(true);
    search("");
    searchField.current?.focus({ preventScroll: true });
  }

  function showAll() {
    showFirstResult();
    saveView("", "");
    setSearchOpen(false);
    requestAnimationFrame(() => {
      const toolbar = toolbarRef.current;
      const first = toolbar?.querySelector("button");
      const control = first?.offsetWidth ? first : toolbar?.querySelector("select");
      control?.focus({ preventScroll: true });
    });
  }

  function toggleSearch(open: boolean) {
    // Focus during the tap itself so mobile Safari can open its keyboard.
    flushSync(() => {
      if (!open) search("");
      setSearchOpen(open);
    });
    (open ? searchField : searchButton).current?.focus({ preventScroll: true });
  }
  const [position, setPosition] = useState<Position>({ index: 0, count: 1, end: false });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || expanded) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const step = slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const target = targetIndexRef.current === null ? null : slides[targetIndexRef.current];
    if (target && Math.abs(track.scrollLeft - Math.min(max, target.offsetLeft - slides[0].offsetLeft)) < 2) targetIndexRef.current = null;
    const next = {
      index: Math.min(visible.length - 1, Math.max(0, Math.round(track.scrollLeft / Math.max(1, step)))),
      end: track.scrollLeft >= max - 2,
      count: Math.max(1, Math.round(track.clientWidth / Math.max(1, step))),
    };
    setPosition(previous => previous.index === next.index && previous.end === next.end && previous.count === next.count ? previous : next);
  }, [visible.length, expanded]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || expanded) return;
    const update = () => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    update();
    return () => { observer.disconnect(); track.removeEventListener("scroll", update); cancelAnimationFrame(frameRef.current); };
  }, [measure, expanded]);

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const step = slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    const lastStart = Math.round((track.scrollWidth - track.clientWidth) / Math.max(1, step));
    const target = Math.min(slides.length - 1, lastStart, Math.max(0, index));
    const slide = slides[target];
    if (!slide) return;
    targetIndexRef.current = target;
    const left = slide.offsetLeft - slides[0].offsetLeft;
    track.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function move(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const step = slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    const current = targetIndexRef.current ?? Math.round(track.scrollLeft / Math.max(1, step));
    goTo(current + direction);
  }

  function pointerDown(event: PointerEvent<HTMLUListElement>) {
    targetIndexRef.current = null;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    suppressClick.current = false;
    dragRef.current = { pointer: event.pointerId, x: event.clientX, scroll: event.currentTarget.scrollLeft, moved: false };
  }

  function pointerMove(event: PointerEvent<HTMLUListElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointer !== event.pointerId) return;
    const delta = event.clientX - drag.x;
    if (!drag.moved && Math.abs(delta) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    event.preventDefault();
    event.currentTarget.scrollLeft = drag.scroll - delta;
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointer !== event.pointerId) return;
    dragRef.current = null;
    delete event.currentTarget.dataset.dragging;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (!drag.moved) return;
    suppressClick.current = true;
    const slides = Array.from(event.currentTarget.children) as HTMLElement[];
    const step = slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : event.currentTarget.clientWidth;
    goTo(Math.round(event.currentTarget.scrollLeft / Math.max(1, step)));
  }

  function keyboard(event: KeyboardEvent<HTMLUListElement>) {
    if (expanded || event.target !== event.currentTarget) return;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home" || event.key === "End") goTo(event.key === "Home" ? 0 : visible.length - 1);
    else move(event.key === "ArrowRight" ? 1 : -1);
  }

  const last = expanded ? visible.length : Math.min(visible.length, position.index + position.count);
  return <div className={styles.carousel} role="region" aria-roledescription={expanded ? undefined : "carrusel"} aria-label="Portafolio de diseño web">
    <div ref={toolbarRef} className={expanded ? `${styles.toolbar} ${styles.pinned}` : styles.toolbar}
      data-search={expanded && (searchOpen || !!query) || undefined}>
      {expanded && <>
        <div className={styles.filters} role="group" aria-label="Filtrar sitios por rubro">
          {[["", "Todos"], ...Object.entries(sectors)].map(([value, label]) =>
            <button key={value} type="button" onClick={() => filter(value)}
              aria-pressed={sector === value} aria-controls="web-projects-list">{label}</button>
          )}
        </div>
        <label className={styles.filterSelect}>
          <span>{sector ? sectors[sector] : "Todos los rubros"}</span>
          <ChevronDownIcon size={16} aria-hidden="true" />
          <select value={sector} aria-label="Filtrar sitios por rubro" aria-controls="web-projects-list"
            onChange={event => filter(event.currentTarget.value)}>
            <option value="">Todos los rubros</option>
            {Object.entries(sectors).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <button ref={searchButton} type="button" className={styles.openSearch} onClick={() => toggleSearch(true)}
          aria-label="Buscar en el portafolio" aria-controls="project-search" aria-expanded={searchOpen}>
          <Search size={18} aria-hidden="true" />
        </button>
        <div className={styles.search} role="search" aria-label="Portafolio">
          <Search size={16} aria-hidden="true" />
          <input id="project-search" ref={searchField} type="search" value={query} autoComplete="off" enterKeyHint="search"
            placeholder="Buscar proyectos" aria-label="Buscar por empresa, rubro, dominio o tipo de sitio"
            aria-controls="web-projects-list" onChange={event => search(event.currentTarget.value)}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => { if (typed !== null) saveView(sector, typed); }}
            onKeyDown={event => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                event.preventDefault();
                event.currentTarget.blur();
                return;
              }
              if (event.key !== "Escape") return;
              event.preventDefault();
              if (query) clearSearch();
              else if (searchOpen) toggleSearch(false);
            }} />
          {query && <button type="button" aria-label="Borrar búsqueda" onClick={clearSearch}>
            <X size={16} aria-hidden="true" />
          </button>}
        </div>
        <button type="button" className={styles.closeSearch} onClick={() => toggleSearch(false)}>Cerrar</button>
        <span className="sr-only" role="status">{!visible.length ? "No encontramos sitios" : term ? `Resultados para ${query}` : sector ? `Proyectos de ${sectors[sector]}` : "Todos los rubros"}</span>
      </>}
      <SiteLink className={styles.mode} href={expanded ? "#trabajos" : "#portafolio-completo"}
        aria-controls="web-projects-list" aria-expanded={expanded} onClick={resetView}>
        {expanded ? <><GalleryHorizontalIcon size={16} aria-hidden="true" /><span><span className={styles.backLabel}>Volver al </span>carrusel</span></> : <><LayoutGridIcon size={16} aria-hidden="true" /> Ver todos los sitios web</>}
      </SiteLink>
      {!expanded && (
        <div className={styles.buttons}>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {visible.slice(position.index, last).map(project => project.name).join(", ")}
          </span>
          <button type="button" aria-label="Ver proyectos anteriores" aria-controls="web-projects-list" disabled={position.index === 0} onClick={() => move(-1)}><ArrowLeftIcon size={16} aria-hidden="true" /></button>
          <button type="button" aria-label="Ver proyectos siguientes" aria-controls="web-projects-list" disabled={position.end} onClick={() => move(1)}><ArrowRightIcon size={16} aria-hidden="true" /></button>
        </div>
      )}
    </div>
    <ul id="web-projects-list" data-scene="gallery" ref={trackRef} className={expanded ? styles.grid : styles.track} tabIndex={expanded ? undefined : 0} aria-label={expanded ? "Sitios web realizados" : "Sitios web realizados; usa las flechas del teclado para recorrerlos"} onKeyDown={keyboard} onWheel={() => { targetIndexRef.current = null; }} onPointerDown={expanded ? undefined : pointerDown} onPointerMove={pointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag} onDragStart={event => event.preventDefault()} onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
      {visible.map(({ name, card }, index) => <li key={name} className={styles.slide}
        data-current={!expanded && index === position.index ? "" : undefined}
        data-scroll-reveal={expanded ? "" : undefined}
        aria-label={name}>{card}</li>)}
    </ul>
    {!visible.length ? <div className={styles.empty}>
      <p>{outsideSector ? "Hay coincidencias en otros rubros." : "No encontramos sitios para esta búsqueda."}</p>
      {outsideSector ? (
        <button type="button" className={styles.return} onClick={() => {
          filter("");
          searchField.current?.focus({ preventScroll: true });
        }}>Buscar en todos los rubros</button>
      ) : <button type="button" className={styles.return} onClick={showAll}>Ver todos los sitios</button>}
    </div> : expanded ? (
      term ? <button type="button" className={styles.return} onClick={showAll}>Ver todos los sitios</button>
      : sector ? <button type="button" className={styles.return} onClick={() => {
        filter("");
        const toolbar = toolbarRef.current;
        const first = toolbar?.querySelector("button");
        const control = first?.offsetWidth ? first : toolbar?.querySelector("select");
        control?.focus({ preventScroll: true });
      }}>Ver todos los rubros</button> : <SiteLink className={styles.return} href="#trabajos" onClick={resetView}>Volver al carrusel</SiteLink>
    ) : <div className={styles.progress} aria-hidden="true"><span style={{ width: `${100 * last / visible.length}%` }} /></div>}
  </div>;
}
