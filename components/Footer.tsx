import Image from "next/image";
import Link, { QuoteLink } from "@/components/NavigationMotion";
import { ArrowRight, ArrowUp, Instagram, LayoutGrid, Mail, Phone } from "lucide-react";
import CookieSettingsButton from "@/components/privacy/CookieSettingsButton";
import { RevealGroup } from "./Reveal";
import styles from "./Footer.module.css";

const services = [
  ["Diseño web", "/diseno-web"],
  ["Software a medida", "/software-a-medida"],
  ["Seguridad de software", "/software-a-medida#seguridad"],
  ["Hosting y dominio", "/hosting"],
];
const studio = [
  ["Software en acción", "/software-a-medida#soluciones"],
  ["Clientes", "/#clientes"],
  ["Testimonios", "/#testimonios"],
  ["Preguntas frecuentes", "/faq"],
];
const policies = [
  ["Condiciones de servicio", "/politicasdeuso"],
  ["Privacidad", "/politicasprivacidad"],
  ["Cookies", "/politicadecookies"],
  ["Ejercer derechos", "/solicitud-datos"],
];

// The two ridges follow the blue side of the hero, in a shallower space.
function FooterWaves() {
  return (
    <div className={styles.waves} data-scene="footer-waves" aria-hidden="true">
      <svg viewBox="0 0 600 390" preserveAspectRatio="none" fill="none" focusable="false">
        <g stroke="#77adfa" className={styles.far}>
          {Array.from({ length: 28 }, (_, i) => (
            <path key={i} opacity={.66 - i * .019} vectorEffect="non-scaling-stroke"
              d={`M-4 ${20+i*8} C160 ${65+i*7} 195 ${232+i} 326 ${190+i*3}
                C427 ${158+i*5} 474 ${78+i*6} 606 ${108+i*5}`} />
          ))}
        </g>
        <g stroke="#a2ceff" className={styles.near}>
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} opacity={.72 - i * .028} vectorEffect="non-scaling-stroke"
              d={`M-4 ${238+i*6} C118 ${214+i*7} 171 ${80+i*9} 288 ${168+i*5}
                C405 ${256+i} 456 ${260+i*3} 606 ${215+i*4}`} />
          ))}
        </g>
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="footer" aria-label="Pie de página Vialoop" className={styles.footer}>
      <div className={styles.container}>
        <RevealGroup className={styles.grid}>
          <FooterWaves />
          <div className={styles.brand} data-scroll-reveal>
            <Link href="/" aria-label="Vialoop, ir al inicio">
              <Image src="/via loop - Diseño Web y Marketing Digital.webp" alt="Vialoop" width={420} height={84} sizes="194px" />
            </Link>
            <p>Diseño web y software a medida.<br />Desde Calama y Antofagasta para&nbsp;todo&nbsp;Chile.</p>
          </div>

          <nav aria-label="Servicios de Vialoop" data-scroll-reveal data-scroll-delay="60">
            <h2>Servicios</h2>
            {services.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </nav>

          <nav aria-label="Proyectos y clientes" data-scroll-reveal data-scroll-delay="90">
            <h2>Portafolio</h2>
            <Link href="/diseno-web#portafolio-completo">Sitios web</Link>
            {studio.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>

          <div data-scroll-reveal data-scroll-delay="120" className={styles.contact}>
            <h2>Contacto</h2>
            <a href="mailto:dloayza@vialoop.cl"><Mail size={14} aria-hidden="true" />dloayza@vialoop.cl</a>
            <a href="tel:+56974330586"><Phone size={14} aria-hidden="true" />+56 9 7433 0586</a>
            <a className={styles.instagram} href="https://www.instagram.com/vialoop.cl/" target="_blank" rel="noopener noreferrer">
              <Instagram size={15} aria-hidden="true" /> Instagram
            </a>
            <QuoteLink className={styles.cta}>Cotizar proyecto <ArrowRight size={16} aria-hidden="true" /></QuoteLink>
          </div>
        </RevealGroup>

        <div className={styles.bottom}>
          <p>© 2026 Vialoop Studio SpA</p>
          <nav className={styles.legal} aria-label="Información legal y privacidad">
            {policies.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
          <CookieSettingsButton />
          <a className={styles.portal} href="https://portal-vialoop.vercel.app/"
            target="_blank" rel="noopener noreferrer" aria-label="Portal Vialoop (se abre en una pestaña nueva)">
            <LayoutGrid size={15} aria-hidden="true" />
            Portal Vialoop
          </a>
          <Link className={styles.top} href="#main-content">Volver arriba <ArrowUp size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </footer>
  );
}
