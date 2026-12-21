import Image from "next/image";
import Link, { QuoteLink } from "@/components/NavigationMotion";
import { ArrowRight, ArrowUp, Instagram, Mail, Phone } from "lucide-react";
import CookieSettingsButton from "@/components/privacy/CookieSettingsButton";
import { webProjects } from "@/lib/web-design-projects";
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

// One offset curve around both lobes. Matching tangents at each pole
// keep the strands continuous as they pass over and under the centre.
function strand(t: number) {
  const u = t / Math.SQRT2;
  const bridge = `C86 ${100-t} ${104-u} ${80-u} ${128-u} ${56-u} S170 ${12-t} 197 ${12-t}`;
  return {
    over: `M59 ${100-t} ${bridge}`,
    loop: `M59 ${100-t} ${bridge}
      C${222+t*.55} ${12-t} ${242+t} ${32-t*.55} ${242+t} 56
      S${222+t*.55} ${100+t} 197 ${100+t}
      C170 ${100+t} ${152-u} ${80+u} ${128-u} ${56+u}
      S86 ${12+t} 59 ${12+t}
      C${34+t*.55} ${12+t} ${14+t} ${32+t*.55} ${14+t} 56
      S${34+t*.55} ${100-t} 59 ${100-t}Z`,
  };
}

const strands = [-8,-4,0,4,8].map(strand);

function Signature() {
  return <div className={styles.signature} data-scene="signature" aria-hidden="true">
    <svg viewBox="-4 -6 264 124" fill="none" stroke="url(#vialoop-thread)" strokeWidth="2.1" strokeLinecap="round">
      <defs>
        <linearGradient id="vialoop-thread" gradientUnits="userSpaceOnUse" x1="6" y1="0" x2="250" y2="0">
          <stop stopColor="#659eff" />
          <stop offset=".4" stopColor="#a7d1ff" />
          <stop offset=".65" stopColor="#ffe1c1" />
          <stop offset="1" stopColor="#f99c61" />
        </linearGradient>
      </defs>
      {strands.map(({ loop }) => <path key={loop} d={loop} />)}
      <path className={styles.glint} pathLength="100" d={strands[2].loop} />
      <path stroke="var(--footer-ink)" strokeWidth="25" strokeLinecap="butt" d={strands[2].over} />
      {strands.map(({ over }) => <path key={over} d={over} />)}
    </svg>
  </div>;
}

export default function Footer() {
  return (
    <footer id="footer" aria-label="Pie de página Vialoop" className={styles.footer}>
      <div className={styles.container}>
        <RevealGroup className={styles.grid}>
          <div className={styles.brand} data-scroll-reveal>
            <Link href="/" aria-label="Vialoop, ir al inicio">
              <Image src="/via loop - Diseño Web y Marketing Digital.webp" alt="Vialoop" width={420} height={84} sizes="194px" />
            </Link>
            <p>Diseño web y software a medida.<br />Desde Calama y Antofagasta para todo Chile.</p>
            <Signature />
          </div>

          <nav aria-label="Servicios de Vialoop" data-scroll-reveal data-scroll-delay="60">
            <h2>Servicios</h2>
            {services.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </nav>

          <nav aria-label="Proyectos y clientes" data-scroll-reveal data-scroll-delay="90">
            <h2>Portafolio</h2>
            <Link href="/diseno-web#portafolio-completo">{webProjects.length} sitios web</Link>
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
            <CookieSettingsButton />
          </nav>
          <Link className={styles.top} href="#main-content">Volver arriba <ArrowUp size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </footer>
  );
}
