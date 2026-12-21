import LandingReveal from "./web-design/LandingReveal";
import BrandMarquee from "./BrandMarquee";
import styles from "./ClientsLoop.module.css";

const hotTap = {
  src: "/logo-hottap-chile.svg",
  width: 304, height: 90,
  name: "HotTap Chile",
};

const symSolar = {
  src: "/software/sym-solar-logo.webp",
  width: 237, height: 237,
  name: "SyM Solar Chile",
};

const clientLogos = [
  {
    src: "/logo-carrusel-afuen-v2.webp",
    width: 352, height: 240,
    name: "Afüen",
  },
  {
    src: "/logo-carrusel-chr-v2.webp",
    width: 636, height: 240,
    name: "CHR Transportes",
  },
  {
    src: "/logo-carrusel-empresas-hc-v2.webp",
    width: 177, height: 240,
    name: "Empresas HC",
  },
  {
    src: "/logo-carrusel-gran-norte-v2.webp",
    width: 195, height: 240,
    name: "Gran Norte",
  },
  {
    src: "/logo-carrusel-klp-servicios-v2.webp",
    width: 118, height: 240,
    name: "KLP Servicios",
  },
  {
    src: "/logo-carrusel-loa-rental-v2.webp",
    width: 589, height: 240,
    name: "Loa Rental",
  },
  {
    src: "/logo-carrusel-maryland-v2.webp",
    width: 225, height: 240,
    name: "Maryland",
  },
  {
    src: "/logo-carrusel-profleet-v2.webp",
    width: 502, height: 240,
    name: "ProFleet",
  },
  {
    src: "/logo-carrusel-promaq-v2.webp",
    width: 245, height: 240,
    name: "Promaq Servicios Industriales",
  },
  {
    src: "/logo-carrusel-rerchar-v2.webp",
    width: 384, height: 240,
    name: "Rerchar",
  },
  {
    src: "/logook-rio-loa-carrusel-240px.webp",
    width: 384, height: 240,
    name: "Ferretería Río Loa",
  },
  {
    src: "/logo-carrusel-rohuer-ingenieria-v2.webp",
    width: 264, height: 240,
    name: "Rohuer Ingeniería",
  },
  {
    src: "/logo-carrusel-romaa-v2.webp",
    width: 136, height: 240,
    name: "ROMAA",
  },
  {
    src: "/logo-carrusel-serven-v2.webp",
    width: 496, height: 240,
    name: "Serven Supply Chain",
  },
  {
    src: "/logo-carrusel-transportes-greducam-v2.webp",
    width: 636, height: 240,
    name: "Transportes Greducam",
  },
];

export default function ClientsLoop({ appearance = "default", showProof = true }: { appearance?: "default" | "landing"; showProof?: boolean }) {
  if (appearance === "landing") {
    const marks = [hotTap, clientLogos[0], symSolar, ...[3, 8, 5, 2, 10, 4, 11].map(index => clientLogos[index])];
    return <section id="clientes" className={`${styles.section} ${styles.landing}`} aria-labelledby="clientes-vialoop">
      <div className={styles.container}>
        <LandingReveal><h2 id="clientes-vialoop" className={styles.trustTitle}>Empresas que nos confiaron su sitio web.</h2></LandingReveal>
        <LandingReveal motion="focus" delay={100}><BrandMarquee variant="clients" colored label="Logos de clientes" rows={[marks]} /></LandingReveal>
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
            <p className={styles.description}>Para empresas de distintos rubros.</p>
          </div>
          <div className={styles.heading} data-scene="client-heading">
            <p className={styles.eyebrow}>Minería, comercio y servicios</p>
            <h2 id="clientes-vialoop">
              <span className={styles.line}><span>Empresas que han</span></span>{" "}
              <span className={styles.line}><span>confiado en <em>Vialoop.</em></span></span>
            </h2>
          </div>
        </LandingReveal>
        <LandingReveal delay={100}><BrandMarquee variant="clients" label="Logos de clientes" rows={[
          [hotTap, ...clientLogos.slice(0, 8)],
          [symSolar, ...clientLogos.slice(8)],
        ]} /></LandingReveal>
      </div>
    </section>
  );
}
