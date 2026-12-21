import Image from "next/image";
import Link from "@/components/NavigationMotion";
import { ArrowRight, ArrowUp, Instagram } from "lucide-react";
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

function Signature() {
  return <svg className={styles.signature} viewBox="0 0 720 320" fill="none" aria-hidden="true">
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} stroke="currentColor" strokeWidth=".85"
        d={`M-12 ${280 - 5*i} C150 ${296 - 5*i} 325 ${38 + 7*i} 454 ${38 + 5*i} C650 ${38 - 3*i} 614 ${278 - 3*i} 464 ${278 - 4*i} C316 ${278 + i} 258 ${72 - 4*i} 135 ${72 - 2*i} C-10 ${72 - 2*i} -36 ${309 + 2*i} 196 ${310 + 3*i} S536 ${100 + 7*i} 745 ${204 - 6*i}`} />
    ))}
  </svg>;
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
            <a href="mailto:dloayza@vialoop.cl">dloayza@vialoop.cl</a>
            <a href="tel:+56974330586">+56 9 7433 0586</a>
            <a className={styles.instagram} href="https://www.instagram.com/vialoop.cl/" target="_blank" rel="noopener noreferrer">
              <Instagram size={15} aria-hidden="true" /> Instagram
            </a>
            <Link className={styles.cta} href="/contacto">Cotizar proyecto <ArrowRight size={16} aria-hidden="true" /></Link>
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
