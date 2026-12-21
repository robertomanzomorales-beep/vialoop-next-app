"use client";

import { BrowsersIcon } from "@phosphor-icons/react/dist/ssr/Browsers";
import { StackIcon } from "@phosphor-icons/react/dist/ssr/Stack";
import { TrendUpIcon } from "@phosphor-icons/react/dist/ssr/TrendUp";
import { PresentationChartIcon } from "@phosphor-icons/react/dist/ssr/PresentationChart";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import Link from "next/link";
import HomeServiceMockup from "./HomeServiceMockup";
import { useRef } from "react";
import useScrollReveal from "./useScrollReveal";
import styles from "./Services.module.css";

const services = [
  {
    title: "Diseño web",
    text: "Sitios rápidos y claros, diseñados para mostrar lo que haces y facilitar el contacto.",
    href: "/diseno-web",
    link: "Ver sitios web",
    Icon: BrowsersIcon,
    preview: {
      src: "/projects/sym-solar-portada.webp",
      alt: "Portada de SyM Solar Chile con kits solares para hogares y empresas",
      caption: "SyM Solar Chile · Sitio web con multicotizador",
      mobile: "/software/capturas/sym-solar-multicotizador.webp",
      mobileAlt: "Selección de dos kits solares y subtotal de la cotización en SyM Solar Chile",
    },
  },
  {
    title: "Software a medida",
    text: "Centraliza cotizaciones, reservas y órdenes de trabajo en una herramienta para tu equipo.",
    href: "/software-a-medida",
    link: "Explorar el software",
    Icon: StackIcon,
    preview: {
      src: "/software/capturas/gm-escritorio.webp",
      alt: "Panel del software de GM Especialistas, con recepción de equipos, órdenes y gestión del laboratorio",
      caption: "GM Especialistas · Software a medida",
      mobile: "/software/capturas/gm-movil.webp",
      mobileAlt: "Software de GM Especialistas en celular, con su navegación de operaciones y gestión comercial",
    },
  },
  {
    title: "Google y visibilidad",
    text: "SEO, presencia local y campañas para que tus clientes encuentren tus servicios.",
    href: "/contacto?servicio=google",
    link: "Mejorar mi visibilidad",
    Icon: TrendUpIcon,
  },
  {
    title: "Material comercial",
    text: "Brochures y presentaciones que comunican tu propuesta con claridad y coherencia.",
    href: "/contacto?servicio=material",
    link: "Preparar mi material",
    Icon: PresentationChartIcon,
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} id="servicios" aria-labelledby="servicios-title" className={styles.servicesSection}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div data-scroll-reveal>
            <p className={styles.eyebrow}><span aria-hidden="true" />Cómo te ayudamos</p>
            <h2 id="servicios-title" className={styles.heading}>Soluciones digitales,{" "}<em>a tu medida.</em></h2>
          </div>
          <p data-scroll-reveal data-scroll-delay="90" className={styles.introText}>Diseño web, software y comunicación para conectar tu negocio con sus clientes y simplificar el trabajo diario.</p>
        </header>

        <div className={styles.cardsGrid}>
          {services.slice(0, 2).map((service, index) => (
            <article key={service.title} data-scroll-reveal data-scroll-delay={index * 70} className={styles.card}>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.serviceIcon}><service.Icon weight="duotone" aria-hidden="true" /></span>
                  <h3>{service.title}</h3>
                </div>
                <p className={styles.cardText}>{service.text}</p>
                <Link href={service.href} className={styles.serviceLink}>{service.link}<ArrowRightIcon size={17} aria-hidden="true" /></Link>
              </div>
              {service.preview && (
                <HomeServiceMockup
                  variant={index === 0 ? "web" : "software"}
                  desktop={service.preview.src}
                  desktopAlt={service.preview.alt}
                  mobile={service.preview.mobile}
                  mobileAlt={service.preview.mobileAlt}
                  caption={service.preview.caption}
                />
              )}
            </article>
          ))}
        </div>
        <article data-scroll-reveal className={styles.security} aria-labelledby="home-security-title">
          <ShieldCheckIcon size={40} weight="duotone" aria-hidden="true" />
          <div>
            <h3 id="home-security-title">¿Creaste tu software con IA? <em>Revisemos su seguridad.</em></h3>
            <p>Descubre qué revisar en el código y los accesos para proteger los datos de tus clientes.</p>
          </div>
          <Link href="/software-a-medida#seguridad">Ver qué revisamos <ArrowRightIcon size={18} aria-hidden="true" /></Link>
        </article>
        <div className={styles.complementaryGrid}>
          {services.slice(2).map((service, index) => (
            <article key={service.title} data-scroll-reveal data-scroll-delay={index * 70} className={styles.complementary}>
              <span className={styles.serviceIcon}><service.Icon weight="duotone" aria-hidden="true" /></span>
              <div>
                <h3>{service.title}</h3>
                <p className={styles.cardText}>{service.text}</p>
                <Link href={service.href} className={styles.serviceLink}>{service.link}<ArrowRightIcon size={17} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
