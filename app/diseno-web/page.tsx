import Link from "@/components/NavigationMotion";
import type { Metadata } from "next";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import HomeAtmosphere from "@/components/HomeAtmosphere";
import ClientsLoop from "@/components/ClientsLoop";
import ContactForm from "@/components/contact/ContactForm";
import LandingReveal from "@/components/web-design/LandingReveal";
import { RevealGroup } from "@/components/Reveal";
import WebDesignStory from "@/components/web-design/WebDesignStory";
import WebTestimonials from "@/components/web-design/WebTestimonials";
import MobileWebShowcase from "@/components/web-design/MobileWebShowcase";
import WebProjects from "@/components/web-design/WebProjects";
import styles from "@/components/web-design/WebDesign.module.css";
import homeStyles from "@/app/page.module.css";

export const metadata: Metadata = {
  title: "Diseño web para empresas en Chile",
  description: "Sitios web y tiendas autoadministrables, catálogos y cotizadores con hosting y dominio incluidos. Te guiamos para que puedas actualizar tu contenido.",
  alternates: { canonical: "/diseno-web" },
  openGraph: { title: "Tu próxima web, con Vialoop", description: "Diseñamos sitios web y tiendas autoadministrables para empresas en Chile. Incluimos hosting y dominio, y te enseñamos a usar tu panel.", url: "/diseno-web", siteName: "Vialoop", locale: "es_CL", type: "website" },
};

const questions = [
  { q: "¿Qué incluye el diseño de mi sitio web?", a: "Incluye diseño, desarrollo, adaptación a celulares, publicación, hosting y dominio. Antes de comenzar acordamos contigo las secciones, los contenidos y las funciones que necesita tu empresa." },
  { q: "¿Me acompañan si no sé por dónde empezar?", a: "Sí. Conversamos sobre tu empresa, tus servicios y lo que quieres comunicar. Te orientamos para ordenar la información y revisar el diseño antes de publicar. Si eliges un sitio o una tienda autoadministrable, te enseñamos a usar el panel con ejemplos de tu propio proyecto." },
  { q: "¿El hosting y el dominio están incluidos?", a: "Sí. Incluimos ambos en todos los sitios web. Te ayudamos a elegir un dominio disponible o a conectar el que ya tienes. La propuesta detalla la vigencia y las condiciones de renovación." },
  { q: "¿Qué información tengo que entregar?", a: "Idealmente, tu logotipo, una descripción de tu empresa, servicios, datos de contacto y fotografías que tengas autorización para usar. Revisamos contigo lo que falta. Si necesitas producción de contenido o fotografía, lo evaluamos en la propuesta." },
  { q: "¿La página se verá bien en celulares?", a: "Sí. Adaptamos el diseño, la navegación y los formularios para móviles, tablets y computadores, y revisamos su funcionamiento antes de publicar." },
  { q: "¿Puedo renovar un sitio que ya tengo?", a: "Sí. Revisamos tu web actual, el dominio y los contenidos que quieres conservar. Con esa información definimos el rediseño y coordinamos la publicación." },
  { q: "¿Puedo revisar el diseño antes de publicarlo?", a: "Sí. Compartimos avances y revisamos contigo el diseño y los contenidos. Las etapas y rondas de ajustes quedan definidas en la propuesta del proyecto." },
  { q: "¿Cuánto cuesta y cuánto tarda el proyecto?", a: "Depende de las secciones, funciones y contenidos que necesite tu empresa. Cuéntanos tu idea en el formulario: te responderemos con una propuesta que detalle el alcance, valor y plazo estimado." },
];

export default function WebDesignPage() {
  return <main id="main-content" tabIndex={-1} className={`${homeStyles.home} ${styles.page} main-content`}>
    <HomeAtmosphere />
    <section className={styles.hero} aria-labelledby="web-design-title">
      <div className={styles.container}>
        <RevealGroup className={styles.heroCopy}>
          <p data-scroll-reveal className={styles.eyebrow}><span className={styles.statusDot} /> DISEÑO WEB · VIALOOP</p>
          <h1 data-scroll-reveal data-scroll-delay="60" id="web-design-title">Tu sitio web, <em>a la medida de tu empresa.</em></h1>
          <p data-scroll-reveal data-scroll-delay="120" className={styles.heroLead}>Diseñamos sitios corporativos, catálogos y cotizadores para que tus clientes conozcan tu oferta y puedan pedir un presupuesto. <strong>Hosting y dominio incluidos.</strong></p>
          <div data-scroll-reveal data-scroll-delay="180" className={styles.actions}>
            <Link href="#contacto" className={styles.primary}>Cotizar mi sitio web <ArrowRightIcon size={16} aria-hidden="true" /></Link>
            <Link href="#portafolio-completo" className={styles.portfolioLink}>Ver todos los sitios web <ArrowDownIcon size={15} aria-hidden="true" /></Link>
          </div>
        </RevealGroup>
      </div>
    </section>
    <ClientsLoop appearance="landing" />
    <WebProjects />
    <WebDesignStory />
    <WebTestimonials />
    <MobileWebShowcase />
    <section className={styles.section} aria-labelledby="web-faq-title">
      <div className={`${styles.container} ${styles.faqLayout}`}>
        <LandingReveal className={styles.faqIntro}><p className={styles.eyebrow}>ANTES DE DAR EL PASO</p><h2 id="web-faq-title">Preguntas sobre<br /><em>tu sitio web.</em></h2><p>Qué incluye el proyecto, cómo lo revisamos contigo y qué necesitamos para empezar.</p><Link href="/diseno-web#contacto" className={styles.secondary}>Tengo otra consulta</Link></LandingReveal>
        <LandingReveal motion="right" delay={120} className={styles.faqList}>{questions.map(item => <details key={item.q} name="web-faq"><summary>{item.q}<span className={styles.plus} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</LandingReveal>
      </div>
    </section>
    <ContactForm embedded initialService="web" />
  </main>;
}
