"use client";

import { ArrowRight, ChevronDown, LayoutGrid, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { QuoteLink, useSiteNavigation } from "./NavigationMotion";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import styles from "./MainMenu.module.css";

const mainLinks = [
  { href: "/", label: "Inicio" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/diseno-web", label: "Diseño web" },
  { href: "/software-a-medida", label: "Software" },
];
const portfolioLinks = [
  { href: "/diseno-web#portafolio-completo", label: "Sitios web", detail: "Busca por empresa o rubro" },
  { href: "/software-a-medida#soluciones", label: "Software a medida", detail: "Cotizaciones, reservas y gestión" },
  { href: "/#clientes", label: "Clientes" },
  { href: "/#testimonios", label: "Testimonios" },
];
const pageLinks = [
  { href: "/faq", label: "Preguntas frecuentes", shortLabel: "FAQ" },
  { href: "/contacto", label: "Contacto" },
];
const navigation = [...mainLinks, ...portfolioLinks, ...pageLinks];

function Brand() {
  return <Image src="/via loop - Diseño Web y Marketing Digital.webp" alt="Vialoop" width={360} height={72} loading="eager" className={styles.logo} />;
}

function ContactLinks() {
  return (
    <div className={styles.contacts}>
      <a href="mailto:dloayza@vialoop.cl"><Mail aria-hidden="true" size={14} />dloayza@vialoop.cl</a>
      <a href="tel:+56974330586"><Phone aria-hidden="true" size={13} />+56 9 7433 0586</a>
    </div>
  );
}

function PortalLink({ onClick }: { onClick?: () => void }) {
  return (
    <a className={styles.portal} href="https://portal-vialoop.vercel.app/"
      target="_blank" rel="noopener noreferrer" onClick={onClick}
      aria-label="Portal Vialoop (se abre en una pestaña nueva)">
      <LayoutGrid aria-hidden="true" size={16} />
      <span>Portal<span className={styles.portalName}> Vialoop</span></span>
    </a>
  );
}

export default function MainMenu() {
  const [portfolioMode, setPortfolioMode] = useState<"preview" | "pinned" | null>(null);
  const portfolioOpen = portfolioMode !== null;
  const portfolioRef = useRef<HTMLDivElement>(null);
  const portfolioButton = useRef<HTMLButtonElement>(null);
  const intent = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dismissPortfolio = useCallback(() => {
    clearTimeout(intent.current);
    setPortfolioMode(null);
  }, []);

  function previewPortfolio(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(intent.current);
    if (!portfolioOpen) {
      intent.current = setTimeout(() => setPortfolioMode(mode => mode ?? "preview"), 140);
    }
  }

  function leavePortfolio(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(intent.current);
    if (portfolioMode !== "preview") return;
    intent.current = setTimeout(() => {
      if (!portfolioRef.current?.contains(document.activeElement)) {
        setPortfolioMode(mode => mode === "preview" ? null : mode);
      }
    }, 190);
  }

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !portfolioRef.current?.contains(event.target)) dismissPortfolio();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (portfolioRef.current?.contains(document.activeElement)) portfolioButton.current?.focus({ preventScroll: true });
        dismissPortfolio();
      }
    }
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", escape);
    window.addEventListener("popstate", dismissPortfolio);
    window.addEventListener("resize", dismissPortfolio);
    return () => {
      clearTimeout(intent.current);
      window.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", dismissPortfolio);
      window.removeEventListener("resize", dismissPortfolio);
    };
  }, [dismissPortfolio]);
  const navigate = useSiteNavigation();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const restoreFocus = useRef(true);
  const swipe = useRef<{ id: number; x: number; y: number; start: number; offset: number } | null>(null);
  const dragged = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const header = headerRef.current;
    if (!rail || !header) return;
    if (!("IntersectionObserver" in window)) {
      header.dataset.scrolled = "true";
      return;
    }
    // Only the navigation sticks. The contact strip scrolls with the page.
    const observer = new IntersectionObserver(([entry]) => {
      header.dataset.scrolled = String(entry.intersectionRatio < .01);
    }, { threshold: .01 });
    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  const finishClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closingRef.current = false;
    setClosing(false);
    setMobileOpen(false);
  }, []);

  const requestClose = useCallback(() => {
    if (!dialogRef.current?.open || closingRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishClose();
      return;
    }
    closingRef.current = true;
    setClosing(true);
    // Finish even when the browser cancels the closing transition.
    closeTimer.current = setTimeout(finishClose, 510);
  }, [finishClose]);

  function beginSwipe(event: ReactPointerEvent<HTMLDialogElement>) {
    // Leave edge navigation, mouse clicks and vertical scrolling to the browser.
    if (!event.isPrimary || closingRef.current) return;
    dragged.current = false;
    if (event.pointerType !== "touch" || event.clientX < 24) return;
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: event.timeStamp, offset: 0 };
  }

  function moveSwipe(event: ReactPointerEvent<HTMLDialogElement>) {
    const start = swipe.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = Math.abs(event.clientY - start.y);
    const panel = event.currentTarget;
    if (!dragged.current) {
      if (Math.max(Math.abs(dx), dy) < 10) return;
      if (dx < dy * 1.35) {
        swipe.current = null;
        return;
      }
      // Catch the panel where it is, even if the entrance is still settling.
      start.offset = panel.getBoundingClientRect().left;
      dragged.current = true;
      panel.setPointerCapture(start.id);
      delete panel.dataset.returning;
      panel.dataset.swiping = "";
    }
    const offset = Math.max(0, dx + start.offset);
    panel.style.setProperty("--drag-x", offset + "px");
    panel.style.setProperty("--veil", String(.42 * Math.max(0, 1 - offset / panel.clientWidth)));
  }

  function finishSwipe(event: ReactPointerEvent<HTMLDialogElement>) {
    const start = swipe.current;
    if (!start || start.id !== event.pointerId) return;
    swipe.current = null;
    if (!dragged.current) return;
    const panel = event.currentTarget;
    delete panel.dataset.swiping;
    panel.style.removeProperty("--drag-x");
    panel.style.removeProperty("--veil");
    const dx = event.clientX - start.x;
    const flick = dx > 44 && dx / Math.max(event.timeStamp - start.start, 1) > .55;
    if (event.type === "pointerup" && (dx > Math.min(panel.clientWidth * .26, 140) || flick)) {
      requestClose();
    } else {
      panel.dataset.returning = "";
    }
  }

  useEffect(() => {
    const syncHash = () => setActiveSection(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);

    // Track the part of the page under the sticky header without rewriting its URL.
    const anchors: Record<string, string> = pathname === "/" ? {
      inicio: "", clientes: "#clientes", servicios: "#servicios",
      "experiencia-clientes": "#testimonios", "sistemas-para-empresas": "#servicios",
      herramientas: "#servicios", testimonios: "#testimonios", contacto: "#contacto",
    } : pathname === "/diseno-web" ? {
      trabajos: "#portafolio-completo", contacto: "#contacto",
    } : pathname === "/software-a-medida" ? {
      seguridad: "#seguridad", auditoria: "#seguridad", soluciones: "#soluciones", contacto: "#contacto",
    } : {};
    const sections = Object.keys(anchors)
      .map(id => document.getElementById(id))
      .filter(section => section !== null);
    let observer: IntersectionObserver | undefined;
    let settle: ReturnType<typeof setTimeout>;
    let line = 0;
    function syncPosition() {
      clearTimeout(settle);
      const current = sections.find(section => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      setActiveSection(current ? anchors[current.id] : "");
    }
    function scheduleSync() {
      clearTimeout(settle);
      settle = setTimeout(syncPosition, 120);
    }
    function observeSections() {
      observer?.disconnect();
      const height = document.documentElement.clientHeight;
      line = Math.max(110, Math.min(240, Math.round(height * .28)));
      observer = new IntersectionObserver(scheduleSync, {
        rootMargin: `-${line}px 0px ${line + 1 - height}px 0px`,
      });
      sections.forEach(section => observer?.observe(section));
      syncPosition();
    }
    if (sections.length && "IntersectionObserver" in window) {
      observeSections();
      window.addEventListener("resize", observeSections);
      document.addEventListener("scrollend", syncPosition);
    }
    return () => {
      observer?.disconnect();
      clearTimeout(settle);
      document.removeEventListener("scrollend", syncPosition);
      window.removeEventListener("resize", observeSections);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [pathname]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!mobileOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    // Establish the off-screen starting position before the first paint.
    void dialog.offsetWidth;
    dialog.dataset.open = "true";
    closeRef.current?.focus({ preventScroll: true });
    dialog.scrollTop = 0;
    document.body.style.overflow = "hidden";

    // History changes don't go through followLink. Leave focus to the restored page.
    function dismissForHistory() {
      restoreFocus.current = false;
      finishClose();
    }
    function restorePage(event: PageTransitionEvent) {
      if (event.persisted) dismissForHistory();
    }
    window.addEventListener("popstate", dismissForHistory);
    window.addEventListener("pagehide", dismissForHistory);
    window.addEventListener("pageshow", restorePage);
    return () => {
      window.removeEventListener("popstate", dismissForHistory);
      window.removeEventListener("pagehide", dismissForHistory);
      window.removeEventListener("pageshow", restorePage);
      if (closeTimer.current) clearTimeout(closeTimer.current);
      document.body.style.overflow = previousOverflow;
      dialog.close();
      swipe.current = null;
      dragged.current = false;
      delete dialog.dataset.swiping;
      delete dialog.dataset.returning;
      dialog.style.removeProperty("--drag-x");
      dialog.style.removeProperty("--veil");
      delete dialog.dataset.open;
    };
  }, [mobileOpen, finishClose]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1100px)");
    const onResize = () => { if (desktop.matches) finishClose(); };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, [finishClose]);

  const activeHref = activeSection === "#contacto" || activeSection === "#cotizar"
    ? "/contacto"
    : navigation.find(item => item.href === pathname + activeSection)?.href ?? pathname;
  const isActive = (href: string) => href === activeHref;

  function followLink(event: { preventDefault: () => void }, href: string) {
    event.preventDefault();
    dismissPortfolio();
    const menu = dialogRef.current?.open ? dialogRef.current : null;
    if (menu && closingRef.current) return;
    navigate(href, menu);
    if (menu) {
      restoreFocus.current = false;
      requestClose();
    }
  }

  const workActive = portfolioLinks.some(item => isActive(item.href));
  const navRef = useRef<HTMLElement>(null);

  // One underline follows the pointer or keyboard and returns to the current section.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !("ResizeObserver" in window)) return;
    const selector = `.${styles.navLink}`;
    function place(preview?: Element | null) {
      if (!nav || !nav.clientWidth) return;
      const current = nav.querySelector(`${selector}[aria-expanded="true"]`)
        ?? preview ?? nav.querySelector(`${selector}:focus-visible`) ?? nav.querySelector(`${selector}:hover`)
        ?? nav.querySelector(`${selector}:is([aria-current],[data-active])`);
      nav.dataset.indicator = "";
      nav.style.setProperty("--line-opacity", current ? "1" : "0");
      if (!current) return;
      const rect = current.getBoundingClientRect();
      nav.style.setProperty("--line-x", `${rect.left - nav.getBoundingClientRect().left + 4}px`);
      nav.style.setProperty("--line-width", String(rect.width - 8));
    }
    function preview(event: Event) {
      if (event instanceof PointerEvent && event.pointerType !== "mouse") return;
      if (event.target instanceof Element) {
        const link = event.target.closest(selector);
        if (link) place(link);
      }
    }
    const reset = () => place();
    reset();
    const observer = new ResizeObserver(reset);
    observer.observe(nav);
    nav.addEventListener("pointerover", preview);
    nav.addEventListener("pointerleave", reset);
    nav.addEventListener("focusin", preview);
    nav.addEventListener("focusout", reset);
    return () => {
      observer.disconnect();
      nav.removeEventListener("pointerover", preview);
      nav.removeEventListener("pointerleave", reset);
      nav.removeEventListener("focusin", preview);
      nav.removeEventListener("focusout", reset);
    };
  }, [activeHref, workActive, portfolioOpen]);

  const quote = (mobile = false) => (
    <QuoteLink security={activeSection === "#seguridad"} onFollow={followLink}
      className={styles.quote}>
      <span>Cotizar<span className={!mobile ? styles.longLabel : undefined}> proyecto</span></span>
      <ArrowRight size={16} aria-hidden="true" />
    </QuoteLink>
  );

  const portfolioList = (
    <ul className={styles.portfolioList}>
      {portfolioLinks.map(item => (
        <li key={item.href}>
          <Link href={item.href} onNavigate={event => followLink(event, item.href)}
            aria-current={isActive(item.href) ? "location" : undefined}>
            <span>{item.label}{item.detail && <small aria-hidden="true">{item.detail}</small>}</span>
          </Link>
        </li>
      ))}
    </ul>
  );

  function desktopLink(item: { href: string; label: string; shortLabel?: string }) {
    return <Link key={item.href} href={item.href} className={styles.navLink}
      aria-label={item.shortLabel ? `${item.shortLabel} · ${item.label}` : undefined}
      onNavigate={event => followLink(event, item.href)}
      aria-current={isActive(item.href) ? item.href.includes("#") ? "location" : "page" : undefined}>
      {item.shortLabel ?? item.label}
    </Link>;
  }

  return <>
    <div ref={railRef} className={styles.rail}>
      <ContactLinks />
      <PortalLink />
    </div>
    <header ref={headerRef} className={styles.header}>
      <div className={styles.bar}>
        <Link href="/" aria-label="Ir al inicio de Vialoop" className={styles.brand} onNavigate={event => followLink(event, "/")}><Brand /></Link>
        <nav ref={navRef} aria-label="Navegación principal" className={styles.desktopNav}>
          {mainLinks.map(desktopLink)}
          <div ref={portfolioRef} className={styles.portfolio}
            onPointerEnter={previewPortfolio} onPointerLeave={leavePortfolio}
            onKeyDown={event => {
              const { key } = event;
              const fromTrigger = event.target === portfolioButton.current;
              if (key !== "ArrowDown" && key !== "ArrowUp" &&
                  (fromTrigger || (key !== "Home" && key !== "End"))) return;
              if (event.metaKey || event.altKey || event.ctrlKey) return;
              const links = Array.from(event.currentTarget.querySelectorAll("a"));
              if (!links.length) return;
              event.preventDefault();
              const index = links.indexOf(event.target as HTMLAnchorElement);
              const next = key === "Home" ? 0 : key === "End" ? links.length - 1
                : key === "ArrowDown" ? (index + 1) % links.length
                : index <= 0 ? links.length - 1 : index - 1;
              if (fromTrigger) {
                clearTimeout(intent.current);
                setPortfolioMode("pinned");
              }
              if (portfolioOpen) links[next]?.focus();
              else requestAnimationFrame(() => links[next]?.focus());
            }}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) dismissPortfolio(); }}>
            <button ref={portfolioButton} type="button" aria-expanded={portfolioOpen} aria-controls="portfolio-nav"
              className={styles.navLink} data-active={workActive || undefined} onClick={() => {
                clearTimeout(intent.current);
                setPortfolioMode(mode => mode === "pinned" ? null : "pinned");
              }}>
              Portafolio <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div id="portfolio-nav" className={styles.popover} hidden={!portfolioOpen} inert={!portfolioOpen}>
              {portfolioList}
            </div>
          </div>
          {pageLinks.map(desktopLink)}
        </nav>
        <div className={styles.actions}>
          {quote()}
          <button ref={toggleRef} type="button" className={styles.toggle} aria-label="Abrir menú" aria-expanded={mobileOpen}
            aria-controls="mobile-navigation" onClick={() => { restoreFocus.current = true; setClosing(false); setMobileOpen(true); }}>
            <span className={styles.menuLabel}>Menú</span><span className={styles.toggleGlyph} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
    </header>
    <dialog ref={dialogRef} id="mobile-navigation" aria-label="Menú de navegación" className={styles.dialog} data-closing={closing || undefined}
      onPointerDown={beginSwipe} onPointerMove={moveSwipe}
      onPointerUp={finishSwipe} onPointerCancel={finishSwipe}
      onLostPointerCapture={event => { if (event.target === event.currentTarget) finishSwipe(event); }}
      onClickCapture={event => {
        if (dragged.current && event.detail > 0) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onCancel={event => { event.preventDefault(); requestClose(); }}
      onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName === "transform" && !event.nativeEvent.pseudoElement && closingRef.current) finishClose(); }}
      onClose={() => {
        if (restoreFocus.current) toggleRef.current?.focus({ preventScroll: true });
      }}>
      <div className={styles.mobileTop}>
        <Link href="/" aria-label="Ir al inicio de Vialoop" onNavigate={event => followLink(event, "/")}><Brand /></Link>
        <button ref={closeRef} type="button" aria-label="Cerrar menú" onClick={requestClose} className={styles.close}>
          Cerrar <span className={styles.toggleGlyph} aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <div className={styles.mobilePanel}>
        <nav aria-label="Menú móvil" className={styles.mobileNav}>
          <div className={styles.primary}>
            {[...mainLinks, ...pageLinks].map((item, index) => <Link key={item.href} href={item.href} onNavigate={event => followLink(event, item.href)}
              className={styles.mobileLink} style={{ "--link-index": index } as CSSProperties}
              aria-current={isActive(item.href) ? item.href.includes("#") ? "location" : "page" : undefined}>
              <span>{item.label}</span>
            </Link>)}
          </div>
          <div className={styles.work}>
            <p className={styles.menuEyebrow}>Portafolio</p>
            {portfolioList}
          </div>
        </nav>
        <div className={styles.mobileBottom}>
          {quote(true)}
          <PortalLink onClick={requestClose} />
          <ContactLinks />
        </div>
      </div>
    </dialog>
  </>;
}
