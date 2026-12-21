"use client";

import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { QuoteLink, useSiteNavigation } from "./NavigationMotion";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import styles from "./MainMenu.module.css";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#clientes", label: "Clientes" },
  { href: "/#testimonios", label: "Testimonios" },
  { href: "/diseno-web", label: "Diseño web" },
  { href: "/software-a-medida", label: "Software" },
  { href: "/software-a-medida#seguridad", label: "Seguridad" },
  { href: "/contacto", label: "Contacto" },
];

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

type MenuProps = { featuredSite: string };

export default function MainMenu({ featuredSite }: MenuProps) {
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const portfolioButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!portfolioOpen) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !portfolioRef.current?.contains(event.target)) setPortfolioOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPortfolioOpen(false);
        portfolioButton.current?.focus({ preventScroll: true });
      }
    }
    function dismiss() { setPortfolioOpen(false); }
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", escape);
    window.addEventListener("popstate", dismiss);
    window.addEventListener("resize", dismiss);
    return () => {
      window.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", dismiss);
      window.removeEventListener("resize", dismiss);
    };
  }, [portfolioOpen]);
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
    closeTimer.current = setTimeout(finishClose, 460);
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
    panel.style.setProperty("--drag-x", Math.max(0, dx + start.offset) + "px");
  }

  function finishSwipe(event: ReactPointerEvent<HTMLDialogElement>) {
    const start = swipe.current;
    if (!start || start.id !== event.pointerId) return;
    swipe.current = null;
    if (!dragged.current) return;
    const panel = event.currentTarget;
    delete panel.dataset.swiping;
    panel.style.removeProperty("--drag-x");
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
      trabajos: "#portafolio-completo",
    } : pathname === "/software-a-medida" ? {
      seguridad: "#seguridad", auditoria: "#seguridad", soluciones: "#soluciones",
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

  useEffect(() => {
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
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      document.body.style.overflow = previousOverflow;
      dialog.close();
      swipe.current = null;
      dragged.current = false;
      delete dialog.dataset.swiping;
      delete dialog.dataset.returning;
      dialog.style.removeProperty("--drag-x");
      delete dialog.dataset.open;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1100px)");
    const onResize = () => { if (desktop.matches) finishClose(); };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, [finishClose]);

  const activeHref = pathname === "/" && activeSection === "#contacto"
    ? "/contacto"
    : navigation.find(item => item.href === pathname + activeSection)?.href ?? pathname;
  const isActive = (href: string) => href === activeHref;

  function followLink(event: { preventDefault: () => void }, href: string) {
    event.preventDefault();
    setPortfolioOpen(false);
    const menu = dialogRef.current?.open ? dialogRef.current : null;
    if (menu && closingRef.current) return;
    navigate(href, menu);
    if (menu) {
      restoreFocus.current = false;
      requestClose();
    }
  }

  const showcases = [
    { href: "/diseno-web#portafolio-completo", title: "Sitios web", hint: "Ver todos los sitios", image: featuredSite },
    { href: "/software-a-medida#soluciones", title: "Software a medida", hint: "Ver proyectos", image: "/software/capturas/gm-escritorio.webp" },
  ];
  const references = navigation.filter(({ href }) => href === "/#clientes" || href === "/#testimonios");
  const mainLinks = navigation.filter(item => !references.includes(item) && item.href !== "/contacto");
  const workActive = references.some(item => isActive(item.href)) || activeSection === "#portafolio-completo" || activeSection === "#soluciones";
  const navRef = useRef<HTMLElement>(null);

  // One underline follows the pointer or keyboard and returns to the current section.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !("ResizeObserver" in window)) return;
    const selector = `.${styles.navLink}`;
    function place(preview?: Element | null) {
      if (!nav || !nav.clientWidth) return;
      const current = preview ?? nav.querySelector(`${selector}:is([aria-expanded="true"],:focus-visible)`)
        ?? nav.querySelector(`${selector}:is([aria-current],[data-active])`);
      nav.dataset.indicator = "";
      nav.style.setProperty("--line-opacity", current ? "1" : "0");
      if (!current) return;
      const rect = current.getBoundingClientRect();
      nav.style.setProperty("--line-x", `${rect.left - nav.getBoundingClientRect().left + 4}px`);
      nav.style.setProperty("--line-width", `${rect.width - 8}px`);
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
      className={styles.quote} aria-current={isActive("/contacto") ? "page" : undefined}>
      <span>Cotizar<span className={!mobile ? styles.longLabel : undefined}> proyecto</span></span>
      <ArrowRight size={16} aria-hidden="true" />
    </QuoteLink>
  );

  function showcaseLinks(compact = false) {
    return <>
      <div className={styles.showcases}>
        {showcases.map(item => {
          const content = <>
            <span className={styles.preview}><Image src={item.image} alt="" fill sizes={compact ? "(max-width: 600px) 44vw, 245px" : "230px"} /></span>
            <span className={styles.projectLabel}>
              <span>{item.title}</span>
              <ArrowRight size={15} aria-hidden="true" />
              <small>{item.hint}</small>
            </span>
          </>;
          return <Link key={item.href} href={item.href} aria-current={pathname + activeSection === item.href ? "location" : undefined}
            onNavigate={event => followLink(event, item.href)}>{content}</Link>;
        })}
      </div>
      <div className={styles.references}>
        {references.map(item => <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "location" : undefined}
          onNavigate={event => followLink(event, item.href)}>{item.label}{!compact && <ArrowRight size={14} aria-hidden="true" />}</Link>)}
      </div>
    </>;
  }

  return <>
    <div ref={railRef} className={styles.rail}>
      <ContactLinks />
    </div>
    <header ref={headerRef} className={styles.header}>
      <div className={styles.bar}>
        <Link href="/" aria-label="Ir al inicio de Vialoop" className={styles.brand} onNavigate={event => followLink(event, "/")}><Brand /></Link>
        <nav ref={navRef} aria-label="Navegación principal" className={styles.desktopNav}>
          {mainLinks.map(item => <Link key={item.href} href={item.href} onNavigate={event => followLink(event, item.href)}
            className={styles.navLink} aria-current={!workActive && isActive(item.href) ? item.href.includes("#") ? "location" : "page" : undefined}>{item.label}</Link>)}
          <div ref={portfolioRef} className={styles.portfolio}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPortfolioOpen(false); }}>
            <button ref={portfolioButton} type="button" aria-expanded={portfolioOpen} aria-controls="portfolio-nav"
              onKeyDown={event => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                setPortfolioOpen(true);
                requestAnimationFrame(() => portfolioRef.current?.querySelector("a")?.focus());
              }}
              className={styles.navLink} data-active={workActive || undefined} onClick={() => setPortfolioOpen(open => !open)}>
              Portafolio <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div id="portfolio-nav" className={styles.popover} hidden={!portfolioOpen}>
              {showcaseLinks()}
            </div>
          </div>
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
            <svg className={styles.thread} aria-hidden="true" viewBox="0 0 112 50" fill="none" strokeLinecap="round">
              <defs>
                <linearGradient id="nav-horizon" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop stopColor="#629eea" /><stop offset=".54" stopColor="#bad9fc" /><stop offset="1" stopColor="#fbc697" />
                </linearGradient>
              </defs>
              <use href="#via-loop" stroke="url(#nav-horizon)" strokeWidth="1.15" />
              <use href="#via-loop" stroke="url(#nav-horizon)" strokeWidth="2.4" className={styles.threadLight} />
            </svg>
            {mainLinks.map((item, index) => <Link key={item.href} href={item.href} onNavigate={event => followLink(event, item.href)}
              className={styles.mobileLink} style={{ "--link-index": index } as CSSProperties}
              aria-current={!workActive && isActive(item.href) ? item.href.includes("#") ? "location" : "page" : undefined}>
              <span>{item.label}</span>
            </Link>)}
          </div>
          <div className={styles.work}>
            <p className={styles.menuEyebrow}>Portafolio</p>
            {showcaseLinks(true)}
          </div>
        </nav>
        <div className={styles.mobileBottom}>
          {quote(true)}
          <ContactLinks />
        </div>
      </div>
    </dialog>
  </>;
}
