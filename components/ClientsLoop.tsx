"use client";

import { useState } from "react";
import { ArrowRight, GalleryHorizontal, LayoutGrid } from "lucide-react";
import Link from "./NavigationMotion";
import LandingReveal from "./web-design/LandingReveal";
import BrandMarquee from "./BrandMarquee";
import styles from "./ClientsLoop.module.css";

const portfolio = (domain: string) => `/diseno-web?proyecto=${domain}#portafolio-completo`;

const hotTap = {
  project: portfolio("hottapchileservicios.cl"),
  src: "/logo-hottap-chile.svg",
  width: 304, height: 90,
  name: "HotTap Chile",
};

const symSolar = {
  project: portfolio("symsolarchile.cl"),
  src: "/software/sym-solar-logo.webp",
  width: 237, height: 237,
  name: "SyM Solar Chile",
};

const afuen = {
  src: "/logo-carrusel-afuen-v2.webp",
  width: 352, height: 240,
  name: "Afüen",
};
const hc = {
  project: portfolio("empresashc.cl"),
  src: "/logo-carrusel-empresas-hc-v2.webp",
  width: 177, height: 240,
  name: "Empresas HC",
};
const granNorte = {
  project: portfolio("grannorte.cl"),
  src: "/logo-carrusel-gran-norte-v2.webp",
  width: 195, height: 240,
  name: "Gran Norte",
};
const klp = {
  project: portfolio("klpservicios.cl"),
  src: "/logo-carrusel-klp-servicios-v2.webp",
  width: 118, height: 240,
  name: "KLP Servicios",
};
const loaRental = {
  project: portfolio("loarental.cl"),
  src: "/logo-carrusel-loa-rental-v2.webp",
  width: 589, height: 240,
  name: "Loa Rental",
};
const maryland = {
  project: portfolio("marylandspa.cl"),
  src: "/logo-carrusel-maryland-v2.webp",
  width: 225, height: 240,
  name: "Maryland",
};
const proFleet = {
  project: portfolio("profleetchile.cl"),
  src: "/logo-carrusel-profleet-v2.webp",
  width: 502, height: 240,
  name: "ProFleet",
};
const promaq = {
  project: portfolio("promaqserviciosindustriales.cl"),
  src: "/logo-carrusel-promaq-v2.webp",
  width: 245, height: 240,
  name: "Promaq Servicios Industriales",
};
const rerchar = {
  project: "/software-a-medida#rerchar",
  src: "/logo-carrusel-rerchar-v2.webp",
  width: 384, height: 240,
  name: "Rerchar",
};
const rioLoa = {
  project: portfolio("ferreteriarioloa.cl"),
  src: "/logook-rio-loa-carrusel-240px.webp",
  width: 384, height: 240,
  name: "Ferretería Río Loa",
};
const rohuer = {
  project: portfolio("rohueringenieria.cl"),
  src: "/logo-carrusel-rohuer-ingenieria-v2.webp",
  width: 264, height: 240,
  name: "Rohuer Ingeniería",
};
const romaa = {
  project: portfolio("romaa.cl"),
  src: "/logo-carrusel-romaa-v2.webp",
  width: 136, height: 240,
  name: "ROMAA",
};
const serven = {
  project: portfolio("servenchile.cl"),
  src: "/logo-carrusel-serven-v2.webp",
  width: 496, height: 240,
  name: "Serven Supply Chain",
};
const greducam = {
  src: "/logo-carrusel-transportes-greducam-v2.webp",
  width: 636, height: 240,
  name: "Transportes Greducam",
};

// Alternate wide wordmarks and compact symbols to balance both tracks.
const homeRows = [
  [hotTap, granNorte, afuen, hc, loaRental, klp, proFleet, maryland],
  [symSolar, rerchar, promaq, greducam, romaa, rioLoa, rohuer, serven],
];
const webClients = [hotTap, afuen, symSolar, granNorte, promaq, loaRental, hc, rioLoa, klp, rohuer];

export default function ClientsLoop({ appearance = "default", showProof = true }: { appearance?: "default" | "landing"; showProof?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = <button type="button" aria-expanded={expanded} aria-controls="client-marks"
    className={styles.view} onClick={() => setExpanded(value => !value)}>
    {expanded ? <GalleryHorizontal size={15} aria-hidden="true" /> : <LayoutGrid size={15} aria-hidden="true" />}
    {expanded ? "Volver al carrusel" : "Ver todos los logos"}
  </button>;
  const gallery = <div id="client-marks" data-grid={expanded || undefined}>
    <BrandMarquee variant="clients" colored={appearance === "landing"} label="Clientes"
      rows={appearance === "landing" ? [webClients] : homeRows} />
  </div>;
  if (appearance === "landing") {
    return <section id="clientes" className={`${styles.section} ${styles.landing}`} aria-labelledby="clientes-vialoop">
      <div className={styles.container}>
        <LandingReveal className={styles.trustTop}><h2 id="clientes-vialoop" className={styles.trustTitle}>Empresas que nos confiaron su sitio web.</h2>{toggle}</LandingReveal>
        <LandingReveal motion="focus" delay={100}>{gallery}</LandingReveal>
        {showProof && <LandingReveal delay={160}><p className={styles.trustProof}><strong>+250 sitios web realizados.</strong> Para empresas de distintos rubros.</p></LandingReveal>}
      </div>
    </section>;
  }
  return (
    <section id="clientes" className={styles.section} aria-labelledby="clientes-vialoop">
      {/* The metric is server-rendered; its value never depends on an animation. */}
      <div className={styles.container}>
        <LandingReveal className={styles.intro}>
          <div className={styles.summaryCard} data-scene="counter">
            <div className={styles.ratingRow}>
              <span className={styles.stars} aria-label="Calificación de cinco estrellas">★★★★★</span>
              <span className={styles.rating}>5.0</span>
            </div>
            <p className={styles.metric}>
              <strong>
                <span className={styles.plus}>+</span>
                {["012", "012345", "1234567890"].map(sequence => (
                  <span className={styles.slot} key={sequence}>
                    <span className={styles.reel}>
                      <span aria-hidden="true" className={styles.trail} data-numbers={sequence.slice(0, -1).split("").join("\n")} />
                      {sequence.at(-1)}
                    </span>
                  </span>
                ))}
              </strong>
              <span>Sitios web<br />realizados</span>
            </p>
            <Link className={styles.explore} href="/diseno-web#portafolio-completo">Explorar portafolio web <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className={styles.heading} data-scene="client-heading">
            <p className={styles.eyebrow}>Minería, comercio y servicios</p>
            <h2 id="clientes-vialoop">
              <span className={styles.line}><span>Empresas que han</span></span>{" "}
              <span className={styles.line}><span>confiado en <em>Vialoop.</em></span></span>
            </h2>
            {toggle}
          </div>
        </LandingReveal>
        <LandingReveal delay={100}>{gallery}</LandingReveal>
      </div>
    </section>
  );
}
