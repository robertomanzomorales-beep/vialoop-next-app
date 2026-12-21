"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BrowsersIcon } from "@phosphor-icons/react/dist/ssr/Browsers";
import { StackIcon } from "@phosphor-icons/react/dist/ssr/Stack";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { HeadsetIcon } from "@phosphor-icons/react/dist/ssr/Headset";
import useScrollReveal from "./useScrollReveal";
import HeroProjects from "./HeroProjects";
import HeroTypewriter from "./HeroTypewriter";
import styles from "./Hero.module.css";

const shortcuts = [
  { title: "Diseño web", text: "Sitios y catálogos", href: "/diseno-web", Icon: BrowsersIcon },
  { title: "Software a medida", text: "Gestión y automatización", href: "/software-a-medida", Icon: StackIcon },
  { title: "Seguridad", text: "Revisión de sistemas", href: "/software-a-medida#seguridad", Icon: ShieldCheckIcon },
  { title: "Hosting y soporte", text: "Correos y asistencia", href: "/hosting", Icon: HeadsetIcon },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} id="inicio" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p data-scroll-reveal className={styles.eyebrow}>Calama y Antofagasta · Chile</p>
            <h1 data-scroll-reveal data-scroll-delay="60" id="hero-title" aria-label="Diseño web y software a medida de tu empresa." className={styles.title}>
              Diseño web y software{" "}
              <HeroTypewriter />
            </h1>
            <p data-scroll-reveal data-scroll-delay="120" className={styles.description}>
              Creamos sitios web para presentar tus servicios y sistemas para gestionar cotizaciones, reservas y órdenes de trabajo.
            </p>
            <div data-scroll-reveal data-scroll-delay="180" className={styles.actions}>
              <a href="#contacto" className={styles.primaryButton}>Hablemos de tu proyecto <ArrowRightIcon size={18} aria-hidden="true" /></a>
              <Link href="/diseno-web#trabajos" className={styles.secondaryButton}>Ver portafolio</Link>
            </div>
          </div>
          <div data-scroll-reveal data-scroll-delay="120" className={styles.visual}><HeroProjects /></div>
        </div>
        <nav data-scroll-reveal data-scroll-delay="180" className={styles.services} aria-label="Explorar soluciones de Vialoop">
          {shortcuts.map(({ title, text, href, Icon }) => (
            <Link key={href} href={href} className={styles.service}>
              <Icon size={32} weight="duotone" className={styles.serviceIcon} aria-hidden="true" />
              <span><strong>{title}</strong><small>{text}</small></span>
              <ArrowUpRightIcon size={17} className={styles.serviceArrow} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
