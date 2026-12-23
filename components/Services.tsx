"use client";

import {
  ArrowRightIcon,
  LayersIcon,
  LockKeyholeIcon,
  PanelsTopLeftIcon,
  PresentationIcon,
  ChartNoAxesColumnIncreasingIcon,
} from "lucide-react";

import Link from "@/components/NavigationMotion";
import HomeServiceMockup from "./HomeServiceMockup";
import { useRef } from "react";
import useScrollReveal from "./useScrollReveal";
import styles from "./Services.module.css";

const services = [
  {
    title: "Diseño web",
    text: "Muestra tus servicios, publica tu catálogo o vende en línea. Incluimos hosting y dominio.",
    href: "/diseno-web#portafolio-completo",
    link: "Ver todos los sitios web",
    Icon: PanelsTopLeftIcon,
    preview: {
      src: "/projects/sym-solar-portada.webp",
      alt: "Portada de SyM Solar Chile con kits solares para hogares y empresas",
      client: "SyM Solar Chile",
      caption: "Web con multicotizador",
      href: "/diseno-web?proyecto=symsolarchile.cl#portafolio-completo",
      mobile: "/software/capturas/sym-solar-multicotizador.webp",
      mobileAlt: "Selección de dos kits solares y subtotal de la cotización en SyM Solar Chile",
    },
  },
  {
    title: "Software a medida",
    text: "Reúne cotizaciones, reservas y órdenes de trabajo. Cada persona ve lo que necesita para avanzar.",
    href: "/software-a-medida",
    link: "Ver soluciones de software",
    Icon: LayersIcon,
    preview: {
      src: "/software/capturas/gm-escritorio.webp",
      alt: "Panel del software de GM Especialistas, con recepción de equipos, órdenes y gestión del laboratorio",
      client: "GM Especialistas",
      caption: "Gestión de laboratorio",
      href: "/software-a-medida#gm-especialistas",
      mobile: "/software/capturas/gm-movil.webp",
      mobileAlt: "Software de GM Especialistas en celular, con su navegación de operaciones y gestión comercial",
    },
  },
  {
    title: "Google y visibilidad",
    text: "Haz que te encuentren cuando busquen tus servicios en Google o en el mapa de tu ciudad.",
    href: "/contacto?servicio=google#cotizar",
    link: "Mejorar mi visibilidad",
    Icon: ChartNoAxesColumnIncreasingIcon,
  },
  {
    title: "Material comercial",
    text: "Envía una presentación de tu empresa con fotos de tus equipos, servicios y trabajos realizados.",
    href: "/contacto?servicio=material#cotizar",
    link: "Preparar mi material",
    Icon: PresentationIcon,
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} id="servicios" aria-labelledby="servicios-title" className={styles.servicesSection}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div data-scroll-reveal className={styles.pitch}>
            <p className={styles.eyebrow}><span aria-hidden="true" />Cómo te ayudamos</p>
            <h2 id="servicios-title" className={styles.heading}><span><span>Una web para vender.</span></span>{" "}<em><span>Software para operar.</span></em></h2>
          </div>
          <p data-scroll-reveal data-scroll-delay="90" className={styles.introText}>Un cliente cotiza en tu web. Tu equipo revisa la solicitud y la convierte en una orden de trabajo sin volver a escribir los datos.</p>
        </header>

        <div className={styles.cardsGrid}>
          {services.slice(0, 2).map((service, index) => (
            <article key={service.title} data-scroll-reveal data-scroll-delay={index * 70} className={styles.card}>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.serviceIcon}><service.Icon aria-hidden="true" /></span>
                  <h3>{service.title}</h3>
                </div>
                <p className={styles.cardText}>{service.text}</p>
                <Link href={service.href} className={styles.serviceLink}>{service.link}<ArrowRightIcon size={15} aria-hidden="true" /></Link>
              </div>
              {service.preview && (
                <HomeServiceMockup
                  variant={index === 0 ? "web" : "software"}
                  desktop={service.preview.src}
                  desktopAlt={service.preview.alt}
                  mobile={service.preview.mobile}
                  mobileAlt={service.preview.mobileAlt}
                  client={service.preview.client}
                  href={service.preview.href}
                  caption={service.preview.caption}
                />
              )}
            </article>
          ))}
        </div>
        <article data-scroll-reveal className={styles.security} aria-labelledby="home-security-title">
          <LockKeyholeIcon size={20} aria-hidden="true" />
          <div>
            <h3 id="home-security-title">¿Creaste tu software con IA? <em>Revisemos su seguridad.</em></h3>
            <p>Comprobamos quién puede ver o modificar los datos y qué queda registrado para una auditoría.</p>
          </div>
          <Link href="/software-a-medida#seguridad">Ver qué revisamos <ArrowRightIcon size={16} aria-hidden="true" /></Link>
        </article>
        <div className={styles.complementaryGrid}>
          {services.slice(2).map((service, index) => (
            <article key={service.title} data-scroll-reveal data-scroll-delay={index * 70} className={styles.complementary}>
              <span className={styles.serviceIcon}><service.Icon aria-hidden="true" /></span>
              <div>
                <h3>{service.title}</h3>
                <p className={styles.cardText}>{service.text}</p>
                <Link href={service.href} className={styles.serviceLink}>{service.link}<ArrowRightIcon size={15} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
