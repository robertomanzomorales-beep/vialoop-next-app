"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, useTransition, type ComponentProps, type ReactNode } from "react";
import styles from "./NavigationMotion.module.css";

type Trip = {
  url: URL;
  keyboard: boolean;
  smooth: boolean;
  menu?: HTMLDialogElement | null;
  finishCapture?: () => void;
};
type Navigate = (href: string, menu?: HTMLDialogElement | null) => void;
const Motion = createContext<Navigate | null>(null);
export function useSiteNavigation() {
  const navigate = useContext(Motion);
  if (!navigate) throw new Error("Missing NavigationMotion");
  return navigate;
}

// Next handles prefetching, modifier keys, open-in-new-tab and pre-hydration links.
export default function SiteLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & { href: string }) {
  const navigate = useSiteNavigation();
  return <Link {...props} href={href} onNavigate={event => {
    event.preventDefault();
    navigate(href);
  }} />;
}

// Header and footer should carry the same service into the inquiry.
type QuoteProps = Pick<ComponentProps<typeof Link>, "className" | "children"> & {
  security?: boolean;
  onFollow?: (event: { preventDefault: () => void }, href: string) => void;
};
export function QuoteLink({ security, onFollow, ...props }: QuoteProps) {
  const path = usePathname();
  // Reuse the mounted form, including any draft the visitor has started.
  const href = path === "/software-a-medida" && security ? "/contacto?servicio=seguridad#cotizar"
    : path === "/hosting" ? "/contacto?servicio=hosting#cotizar"
    : ["/", "/contacto", "/diseno-web", "/software-a-medida"].includes(path) ? "#cotizar"
    : "/contacto#cotizar";
  return onFollow ? <Link {...props} href={href} onNavigate={event => onFollow(event, href)} />
    : <SiteLink {...props} href={href} />;
}

function anchor(url: URL) {
  return document.getElementById(url.hash.slice(1) || "main-content");
}

function position({ url, keyboard, smooth, menu }: Trip) {
  const target = anchor(url);
  const behavior = smooth ? "smooth" : "instant";
  if (!url.hash || !target || target.id === "main-content") window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior, block: "start" });

  if (!target) return;
  // A modal makes the document inert. Position it behind the moving panel now,
  // then transfer focus after the browser has restored the trigger.
  const focusDestination = () => {
    if (!target.isConnected || window.location.hash !== url.hash) return;
    const focus = keyboard ? target.querySelector<HTMLElement>("h1,h2,h3") ?? target : target;
    if (!focus.hasAttribute("tabindex")) {
      focus.tabIndex = -1;
      focus.addEventListener("blur", () => focus.removeAttribute("tabindex"), { once: true });
    }
    focus.focus({ preventScroll: true });
  };
  if (menu?.open) menu.addEventListener("close", focusDestination, { once: true });
  else focusDestination();
}

// The curtain lives alongside the pages, below the persistent header. A trip is
// current only until another click, browser history navigation or unmount.
export function NavigationMotion({ children }: { children: ReactNode }) {
  const router = useRouter();
  const curtain = useRef<HTMLDivElement>(null);
  const current = useRef<Trip | null>(null);
  const rescue = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pending, startTransition] = useTransition();
  const [arrival, setArrival] = useState<Trip | null>(null);

  const release = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = useCallback(() => {
    if (rescue.current) clearTimeout(rescue.current);
    const menuOpen = current.current?.menu?.open;
    current.current?.finishCapture?.();
    current.current = null;
    const layer = curtain.current;
    if (layer?.hasAttribute("data-cover")) {
      // A fast reveal only works behind the moving menu. When the network
      // outlasts the panel, use the same dissolve as a regular page change.
      const cover = layer.dataset.cover === "menu" && !menuOpen ? "page" : layer.dataset.cover;
      layer.removeAttribute("data-cover");
      layer.dataset.uncover = cover;
      if (release.current) clearTimeout(release.current);
      release.current = setTimeout(() => layer.removeAttribute("data-uncover"), cover === "menu" ? 40 : 90);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("popstate", clear);
    window.addEventListener("pagehide", clear);
    return () => {
      window.removeEventListener("popstate", clear);
      window.removeEventListener("pagehide", clear);
      clear();
      if (release.current) clearTimeout(release.current);
    };
  }, [clear]);

  useLayoutEffect(() => {
    if (!arrival || pending || current.current !== arrival) return;
    // During a native view transition paint is suspended. Position the new
    // content in the commit itself, before the browser takes its second snapshot.
    if (arrival.finishCapture) {
      position(arrival);
      clear();
      return;
    }
    // Let the destination mount its hash-dependent content (e.g. the full
    // portfolio), position it once, then dissolve on the next painted frame.
    let frame = requestAnimationFrame(() => {
      if (current.current !== arrival) return;
      position(arrival);
      // A moving sheet already covers the new route. Reveal it in this frame.
      if (arrival.menu?.open) {
        clear();
        return;
      }
      frame = requestAnimationFrame(() => {
        if (current.current === arrival) clear();
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [arrival, pending, clear]);

  const navigate = useCallback<Navigate>((href, menu) => {
    const layer = curtain.current;
    const url = new URL(href, window.location.href);
    if (!layer || url.origin !== window.location.origin) return;
    const here = new URL(window.location.href);
    const webProject = url.pathname === "/diseno-web" && url.hash === "#portafolio-completo"
      ? url.searchParams.get("proyecto") : null;
    const samePage = here.pathname === url.pathname && (here.search === url.search || !url.search || !!webProject);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const distance = samePage ? Math.abs((url.hash ? anchor(url)?.getBoundingClientRect().top : -window.scrollY) ?? 0) : Infinity;
    const smooth = !reduced && !menu && samePage && distance < window.innerHeight * 1.75;
    const trip: Trip = { url, smooth, menu, keyboard: !!document.activeElement?.matches(":focus-visible") };
    if (rescue.current) clearTimeout(rescue.current);
    current.current?.finishCapture?.();
    current.current = trip;
    // A stalled request must never trap visitors behind the loading surface.
    rescue.current = setTimeout(() => layer.removeAttribute("data-cover"), 6500);

    function visit() {
      if (current.current !== trip) return;
      if (samePage) {
        // Retain campaign parameters or the pre-selected service on local jumps.
        url.search = here.search;
        if (here.pathname === "/diseno-web") {
          if (webProject || url.hash !== "#portafolio-completo") {
            url.searchParams.delete("rubro");
            url.searchParams.delete("buscar");
          }
          if (webProject) url.searchParams.set("proyecto", webProject);
          else url.searchParams.delete("proyecto");
        }
        if (here.href !== url.href) {
          window.history.pushState(null, "", url);
          window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL: here.href, newURL: url.href }));
        }
        setArrival(trip);
      } else {
        startTransition(() => {
          router.push(url.pathname + url.search + url.hash, { scroll: false });
          setArrival(trip);
        });
      }
    }

    if (release.current) clearTimeout(release.current);
    layer.removeAttribute("data-uncover");
    if (menu?.open || smooth || reduced) {
      // The panel is already the transition for local links. For other pages
      // start the request during its exit and cover only until the route mounts.
      if (menu?.open && !samePage && !reduced) layer.dataset.cover = "menu";
      else layer.removeAttribute("data-cover");
      visit();
    } else if (typeof document.startViewTransition === "function" && window.matchMedia("(min-width:1100px)").matches
      && !layer.dataset.cover && here.hash !== "#portafolio-completo") {
      // Share the header across desktop views. Never hold the previous frame
      // indefinitely while waiting for an uncached route.
      const transition = document.startViewTransition(() => new Promise<void>(resolve => {
        if (current.current !== trip) return resolve();
        const slow = setTimeout(() => {
          transition.skipTransition();
          if (current.current === trip) layer.dataset.cover = "page";
          trip.finishCapture?.();
        }, 360);
        trip.finishCapture = () => {
          clearTimeout(slow);
          delete trip.finishCapture;
          resolve();
        };
        visit();
      }));
      void transition.ready.catch(() => { /* Navigation also completes when the animation is skipped. */ });
    } else {
      layer.dataset.cover = samePage ? "jump" : "page";
      const fade = layer.getAnimations?.()[0];
      if (fade) void fade.finished.then(visit, visit);
      else visit();
    }
  }, [router]);

  return <Motion.Provider value={navigate}>
    {children}
    <div ref={curtain} aria-hidden="true" className={styles.curtain}>
      <span className={styles.progress} />
    </div>
  </Motion.Provider>;
}
