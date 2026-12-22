"use client";

import Link from "@/components/NavigationMotion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import useScrollReveal from "./useScrollReveal";
import styles from "./Hero.module.css";
import HeroPhrases from "./HeroTypewriter";

const services = [
  { title: "Diseño web", text: "Sitios, catálogos y tiendas en línea.", icon: "web", href: "/diseno-web" },
  { title: "Software a medida", text: "Cotizaciones, inventario y gestión.", icon: "software", href: "/software-a-medida" },
  { title: "Soporte y continuidad", text: "Hosting, correo y asistencia técnica.", icon: "support", href: "/hosting" },
];

function ServiceIcon({ type }: { type: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type === "web" ? <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01M7 13h6M7 16h10" /></> : type === "software" ? <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></> : <><path d="M5 13v-2a7 7 0 0 1 14 0v2M5 12H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3v-6Zm14 0h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-3v-6Zm0 6v1a2 2 0 0 1-2 2h-4" /></>}
  </svg>;
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} id="inicio" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <p data-scroll-reveal className={styles.eyebrow}><span aria-hidden="true" />Diseño, tecnología y personas</p>
          <h1 data-scroll-reveal data-scroll-delay="60" id="hero-title" aria-label="Diseño web y software a medida de tu empresa." className={styles.title}>
            <span className={styles.line}><span>Diseño web y software</span></span>{" "}
            <span className={styles.line}><HeroPhrases /></span>
          </h1>
          <p data-scroll-reveal data-scroll-delay="120" className={styles.description}>Diseñamos sitios para que tus clientes te encuentren y sistemas para que tu equipo trabaje mejor. Te acompañamos desde la primera idea.</p>
          <div data-scroll-reveal data-scroll-delay="180" className={styles.actions}>
            <Link href="#contacto" className={styles.primaryButton}>Hablemos de tu proyecto</Link>
            <Link href="#servicios" className={styles.secondaryButton}>Explorar soluciones</Link>
          </div>
        </div>

        <ul className={styles.services} aria-label="Soluciones de Vialoop">
          {services.map((service, index) => (
            <li key={service.icon} data-scroll-reveal data-scroll-delay={160 + index * 40} className={`${styles.service}${service.icon === "support" ? ` ${styles.support}` : ""}`}>
              <Link href={service.href} className={styles.serviceLink}>
                <span className={styles.serviceIcon}><ServiceIcon type={service.icon} /></span>
                <span className={styles.serviceContent}><strong>{service.title} <ArrowRight size={14} aria-hidden="true" /></strong><span>{service.text}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <div data-scroll-reveal data-scroll-delay="220" className={styles.footnote}><p>Desde Calama y Antofagasta, para todo Chile.</p><span aria-hidden="true" /><p>Ideas claras. Soluciones a tu medida.</p></div>
      </div>
    </section>
  );
}
