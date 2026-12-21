import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HomeAtmosphere from "@/components/HomeAtmosphere";
import ContactForm from "@/components/contact/ContactForm";
import ConnectionStudio from "@/components/software/ConnectionStudio";
import ProjectPreview from "@/components/software/ProjectPreview";
import IntegrationsSection from "@/components/software/IntegrationsSection";
import SecurityExample from "@/components/software/SecurityExample";
import LandingReveal from "@/components/web-design/LandingReveal";
import Reveal, { RevealGroup } from "@/components/Reveal";
import { softwareProjects } from "@/lib/software-projects";
import homeStyles from "@/app/page.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Desarrollo de software a medida para empresas",
  description: "Desarrollamos software a medida y revisamos la seguridad de sistemas creados con IA. Conoce cómo preparar accesos, registros y respaldos para una auditoría.",
  alternates: { canonical: "/software-a-medida" },
  openGraph: {
    title: "Software que se adapta a tu empresa | Vialoop",
    description: "Software a medida, automatización y revisión de seguridad para empresas que ya cuentan con un sistema o lo están creando con IA.",
    url: "/software-a-medida",
    siteName: "Vialoop",
    locale: "es_CL",
    type: "website",
  },
};

const capabilities = [
  {
    title: "Operación conectada",
    text: "Organiza servicios, tareas, responsables y avances en un espacio construido alrededor de tu trabajo.",
    icon: "operation",
  },
  {
    title: "Información a mano",
    text: "Reúne antecedentes, documentos e historial para que cada área encuentre lo que necesita.",
    icon: "information",
  },
  {
    title: "Procesos que avanzan",
    text: "Automatiza pasos repetitivos y evalúa conexiones con las herramientas que tu empresa utiliza.",
    icon: "automation",
  },
];

const questions = [
  {
    q: "¿El software se adapta a nuestra forma de trabajar?",
    a: "Sí. Partimos por conocer tus procesos, las personas que lo usarán y la información que necesitan. Con eso definimos el alcance y las funciones de la solución.",
  },
  {
    q: "¿Pueden revisar un sistema que ya desarrollamos con IA?",
    a: "Sí. Podemos partir por un proceso crítico, como la aprobación de cotizaciones, y revisar sus permisos, registros y respaldos. Según lo que encontremos, definimos contigo qué conviene mantener y qué corregir primero.",
  },
  {
    q: "¿La revisión equivale a una auditoría formal?",
    a: "No. Sirve para detectar brechas y reunir evidencias antes de una auditoría. Si un cliente o auditor ya te entregó una lista de requisitos, podemos usarla para definir el alcance de la revisión.",
  },
  {
    q: "¿Puedo comenzar con una necesidad puntual?",
    a: "Sí. Podemos partir con un proceso o conjunto de funciones definido y evaluar nuevas etapas según las prioridades y necesidades de tu empresa.",
  },
  {
    q: "¿Se puede conectar con otras herramientas?",
    a: "Podemos evaluar integraciones con plataformas, servicios de pago u otras herramientas, según las posibilidades técnicas, accesos y condiciones de cada proveedor.",
  },
  {
    q: "¿El software puede usarse desde el celular?",
    a: "Podemos adaptar la experiencia para computadores, tablets y celulares, según el uso y el alcance que se acuerde para el proyecto.",
  },
  {
    q: "¿Cuánto cuesta y cuánto tarda?",
    a: "Depende de los procesos, funciones e integraciones que necesites. Después de conocer tu proyecto preparamos una propuesta con su alcance, inversión y plazo estimado.",
  },
];

function CapabilityIcon({ type }: { type: string }) {
  if (type === "operation") return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="4.5" y="5" width="9" height="9" rx="2" /><rect x="18.5" y="18" width="9" height="9" rx="2" /><path d="M18.5 9.5h3a2 2 0 0 1 2 2V14M13.5 22.5h-3a2 2 0 0 1-2-2V18" /></svg>;
  if (type === "information") return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="6" y="4.5" width="20" height="23" rx="3" /><path d="M11 11h10M11 16h10M11 21h6" /></svg>;
  return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="10.5" /><path d="m13 20 7-8h-5l1-4-5 8h4l-2 4Z" /></svg>;
}

export default function SoftwarePage() {
  return <main id="main-content" tabIndex={-1} className={homeStyles.home + " " + styles.page + " main-content"}>
    <HomeAtmosphere />
    <section className={styles.hero} aria-labelledby="software-title">
      <div className={styles.container}>
        <RevealGroup className={styles.heroCopy}>
          <p data-scroll-reveal className={styles.eyebrow}><span className={styles.statusDot} /> SOFTWARE A MEDIDA · VIALOOP</p>
          <h1 data-scroll-reveal data-scroll-delay="60" id="software-title">Tu forma de trabajar.<br /><em>Convertida en software.</em></h1>
          <p data-scroll-reveal data-scroll-delay="120" className={styles.heroLead}>Diseñamos software para conectar tus procesos, tu información y a las personas de tu empresa. Una solución construida para lo que realmente necesitas.</p>
          <div data-scroll-reveal data-scroll-delay="180" className={styles.actions}>
            <a href="/software-a-medida#contacto" className={styles.primary}>Conversemos de tu software</a>
            <a href="/software-a-medida#soluciones" className={styles.secondary}>Conoce nuestros proyectos</a>
          </div>
          <p data-scroll-reveal data-scroll-delay="220" className={styles.heroNote}>¿Ya tienes un sistema? <a href="#seguridad">Revisa su seguridad antes de una auditoría.</a></p>
        </RevealGroup>
        <Reveal delay={200}><div className={styles.heroStrip} aria-label="Áreas de desarrollo">
          <span>Gestión de procesos</span><span>Automatización</span><span>Reservas y pagos</span><a href="/software-a-medida#integraciones">Integraciones</a>
        </div></Reveal>
      </div>
    </section>

    <section className={styles.softwareClients} aria-labelledby="software-clients-title">
      <div className={styles.container}>
        <LandingReveal className={styles.clientsInner}>
          <div className={styles.clientsIntro}><p>CONFIARON EN VIALOOP</p><h2 id="software-clients-title">Empresas con su propia forma de trabajar.</h2></div>
          <div className={styles.clientLogos}>
            {softwareProjects.map(project => <a key={project.id} href={`#${project.id}`} className={styles.clientLogo} aria-label={`Conocer el software de ${project.name}`}>
              <Image src={project.logo} alt={project.name} width={project.logoWidth} height={project.logoHeight} />
              <span>{project.name}</span>
            </a>)}
          </div>
        </LandingReveal>
      </div>
    </section>

    <section id="como-ayudamos" className={styles.section} aria-labelledby="capabilities-title">
      <div className={styles.container}>
        <LandingReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>SOFTWARE PENSADO PARA TU EMPRESA</p><h2 id="capabilities-title">Tu operación tiene su propia lógica.<br /><em>Tu software también.</em></h2></div>
          <p>Cada empresa trabaja distinto. Por eso comenzamos entendiendo lo que haces, para construir una herramienta que acompañe a tu equipo y evolucione contigo.</p>
        </LandingReveal>
        <div className={styles.capabilities}>
          {capabilities.map((item, index) => <LandingReveal key={item.title} delay={index * 80}>
            <article className={styles.capability}><CapabilityIcon type={item.icon} /><h3>{item.title}</h3><p>{item.text}</p></article>
          </LandingReveal>)}
        </div>
      </div>
    </section>

    <section id="seguridad" className={styles.section + " " + styles.security} aria-labelledby="security-title">
      <div className={styles.container + " " + styles.securityLayout}>
        <LandingReveal className={styles.securityCopy}>
          <p className={styles.eyebrow}>SEGURIDAD DEL SOFTWARE</p>
          <h2 id="security-title">¿Tu sistema está listo <em>para una auditoría?</em></h2>
          <p>Si creaste tu software con IA, piensa en una cotización que ya enviaste. ¿Puedes demostrar quién aprobó el monto final y si tenía permiso para hacerlo?</p>
          <p>En Vialoop revisamos contigo los accesos, el historial de cambios y los respaldos. Te ayudamos a definir qué corregir primero y cómo documentar las pruebas.</p>
          <Link href="/contacto?servicio=seguridad" className={styles.primary}>Quiero revisar mi sistema</Link>
        </LandingReveal>
        <LandingReveal motion="focus" delay={100}><SecurityExample /></LandingReveal>
      </div>
    </section>

    <section id="soluciones" className={styles.section + " " + styles.projectsSection} aria-labelledby="projects-title">
      <div className={styles.container}>
        <LandingReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>PROYECTOS A MEDIDA</p><h2 id="projects-title">Distintas necesidades.<br /><em>Soluciones propias.</em></h2></div>
          <p>Gestión de servicios, reservas en línea y cotizaciones conectadas al catálogo: cada proyecto nace de una forma particular de trabajar.</p>
        </LandingReveal>
        <p className={styles.swipeHint}>Desliza para conocer los proyectos</p>
        <p className={styles.previewNote}>Software diseñado para acompañar el trabajo en computador y celular.</p>
        <div className={styles.caseGrid} aria-label="Proyectos de software">
          {softwareProjects.map((project, index) => <LandingReveal key={project.id} delay={index * 80} className={styles.caseWrap}>
            <article id={project.id} className={styles.case} aria-labelledby={project.id + "-title"}>
              <ProjectPreview variant={project.variant} />
              <div className={styles.caseBody}>
                <p className={styles.caseCategory}>{project.category}</p>
                <h3 id={project.id + "-title"}>{project.name}</h3>
                <p className={styles.caseTitle}>{project.title}</p>
                <p className={styles.caseText}>{project.focus}</p>
                <ul className={styles.tags}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              </div>
              <details className={styles.caseDetails}>
                <summary>Conocer el proyecto <span className={styles.plus} aria-hidden="true" /></summary>
                <div><p>{project.description}</p><ul>{project.capabilities.map(capability => <li key={capability}>{capability}</li>)}</ul>
                  {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer">Visitar sitio web</a>}
                </div>
              </details>
            </article>
          </LandingReveal>)}
        </div>
      </div>
    </section>

    <section className={styles.section + " " + styles.ownSection} aria-labelledby="own-software-title">
      <div className={styles.container + " " + styles.ownLayout}>
        <LandingReveal className={styles.ownCopy}>
          <p className={styles.eyebrow}>HECHO Y UTILIZADO POR VIALOOP</p>
          <h2 id="own-software-title">También trabajamos con<br /><em>nuestro propio software.</em></h2>
          <p>Desarrollamos una herramienta para organizar nuestra gestión, hacer seguimiento a proyectos y atender las solicitudes de nuestros clientes.</p>
          <p>Conocemos de cerca el valor de tener la información y el trabajo del equipo conectados en un mismo lugar.</p>
          <div className={styles.ownTags}><span>Clientes y proyectos</span><span>Seguimiento</span><span>Soporte</span></div>
        </LandingReveal>
        <LandingReveal motion="focus" delay={100} className={styles.ownVisual}><ProjectPreview variant="vialoop" /><p>Nuestro software, en computador y celular.</p></LandingReveal>
      </div>
    </section>

    <section id="explora" className={styles.section + " " + styles.exploreSection} aria-labelledby="explore-title">
      <div className={styles.container}>
        <LandingReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>UNA IDEA EN MOVIMIENTO</p><h2 id="explore-title">Mira cómo podría<br /><em>conectarse tu trabajo.</em></h2></div>
          <p>Elige un proceso y explora cómo una herramienta a medida puede relacionar la información que tu equipo utiliza cada día.</p>
        </LandingReveal>
        <LandingReveal motion="focus" delay={100}><ConnectionStudio /></LandingReveal>
      </div>
    </section>

    <IntegrationsSection />

    <section className={styles.section + " " + styles.methodSection} aria-labelledby="method-title">
      <div className={styles.container}>
        <LandingReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>UN PROCESO CLARO</p><h2 id="method-title">Primero escuchamos.<br /><em>Después construimos.</em></h2></div>
          <p>Te acompañamos para transformar una necesidad concreta en una solución útil para tu empresa y tu equipo.</p>
        </LandingReveal>
        <div className={styles.steps}>
          <LandingReveal><article><span className={styles.stepMark} aria-hidden="true" /><h3>Conocemos tu trabajo</h3><p>Conversamos sobre los procesos, las personas y los desafíos que quieres resolver.</p></article></LandingReveal>
          <LandingReveal delay={80}><article><span className={styles.stepMark} aria-hidden="true" /><h3>Definimos una solución</h3><p>Ordenamos funciones y prioridades para preparar una propuesta con un alcance claro.</p></article></LandingReveal>
          <LandingReveal delay={160}><article><span className={styles.stepMark} aria-hidden="true" /><h3>Desarrollamos contigo</h3><p>Compartimos avances y revisamos el funcionamiento de acuerdo con las etapas definidas.</p></article></LandingReveal>
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="faq-title">
      <div className={styles.container + " " + styles.faqLayout}>
        <LandingReveal className={styles.faqIntro}><p className={styles.eyebrow}>ANTES DE COMENZAR</p><h2 id="faq-title">Hablemos con<br /><em>las cosas claras.</em></h2><p>Algunas preguntas para dar el primer paso hacia tu software.</p><a href="/software-a-medida#contacto" className={styles.secondary}>Tengo otra consulta</a></LandingReveal>
        <LandingReveal motion="right" delay={100} className={styles.faqList}>{questions.map(item => <details key={item.q} name="software-faq"><summary>{item.q}<span className={styles.plus} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</LandingReveal>
      </div>
    </section>

    <ContactForm embedded initialService="sistema" />
  </main>;
}
