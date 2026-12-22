import {
  ArrowDownIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  CodeXmlIcon,
  DatabaseIcon,
  FoldersIcon,
  KeyRoundIcon,
  LockKeyholeIcon,
  UserRoundCheckIcon,
  WorkflowIcon,
  ZapIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/NavigationMotion";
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
import ProjectGallery from "./ProjectGallery";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Desarrollo de software a medida para empresas",
  description: "Software a medida y revisión de seguridad para sistemas creados con IA. Revisamos código, sesiones, claves, API y protección de datos de clientes.",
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
    title: "Responsables y plazos",
    text: "Asigna cada servicio a una persona y revisa qué está pendiente antes de coordinar la siguiente tarea.",
    Icon: WorkflowIcon,
  },
  {
    title: "Historial por cliente",
    text: "Encuentra la cotización, la orden de trabajo y sus documentos sin buscar en correos o carpetas distintas.",
    Icon: FoldersIcon,
  },
  {
    title: "Menos tareas manuales",
    text: "Automatiza confirmaciones y evalúa qué herramientas puedes conectar para evitar el doble registro.",
    Icon: ZapIcon,
  },
];

const securityControls = [
  {
    title: "Acceso a datos de clientes",
    question: "¿Cada cliente accede solo a sus propios datos?",
    check: "Comprobamos que el servidor valide los permisos y la empresa a la que pertenece cada documento antes de mostrarlo, modificarlo o permitir su descarga. Ocultar un botón no protege los datos.",
    Icon: LockKeyholeIcon,
  },
  {
    title: "Inicio de sesión y cuentas",
    question: "¿Qué pasa cuando alguien deja la empresa?",
    check: "Verificamos que al desactivar una cuenta se bloqueen las sesiones abiertas. También revisamos la recuperación de contraseñas y el uso de un segundo factor para acceder al panel de administración.",
    Icon: UserRoundCheckIcon,
  },
  {
    title: "Claves de servicios externos",
    question: "¿Hay credenciales privadas expuestas en la aplicación?",
    check: "Revisamos si las claves de correo, pagos o servicios de IA quedaron visibles en el navegador o en el código compartido. Si una clave se expuso, indicamos cómo reemplazarla y limitar sus permisos.",
    Icon: KeyRoundIcon,
  },
  {
    title: "Código generado con IA y librerías",
    question: "¿Podría un usuario cambiar el precio de una cotización sin permiso?",
    check: "Revisamos cómo el código valida los datos antes de guardarlos. Por ejemplo, comprobamos que el servidor rechace un precio no autorizado. También identificamos librerías con fallos de seguridad conocidos y priorizamos su actualización.",
    Icon: CodeXmlIcon,
  },
  {
    title: "Bases de datos y archivos",
    question: "¿Los documentos privados quedan fuera del acceso público?",
    check: "Revisamos los permisos de la base de datos, el almacenamiento de archivos y las copias de respaldo. Verificamos que los documentos privados requieran autorización y que los datos viajen cifrados.",
    Icon: DatabaseIcon,
  },
];

const questions = [
  {
    q: "¿El software se adapta a nuestra forma de trabajar?",
    a: "Sí. Partimos por conocer tus procesos, las personas que lo usarán y la información que necesitan. Con eso definimos el alcance y las funciones de la solución.",
  },
  {
    q: "¿Pueden revisar un sistema que ya desarrollamos con IA?",
    a: "Sí. Partimos por los datos que maneja y quién debería tener acceso. Acordamos qué código, integraciones y configuraciones revisar. Con cuentas de prueba verificamos si los controles protegen la información y te indicamos qué corregir primero.",
  },
  {
    q: "¿Qué pasa si encuentran un problema de seguridad?",
    a: "Te explicamos qué información podría quedar expuesta y qué medidas conviene tomar. Podemos acordar la corrección y repetir la prueba para documentar el resultado.",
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

export default function SoftwarePage() {
  return <main id="main-content" tabIndex={-1} className={homeStyles.home + " " + styles.page + " main-content"}>
    <HomeAtmosphere />
    <section className={styles.hero} aria-labelledby="software-title">
      <div className={styles.container}>
        <RevealGroup className={styles.heroCopy}>
          <p data-scroll-reveal className={styles.eyebrow}><span className={styles.statusDot} /> SOFTWARE A MEDIDA · VIALOOP</p>
          <h1 data-scroll-reveal data-scroll-delay="60" id="software-title">Software que se adapta<br /><em>a tu forma de trabajar.</em></h1>
          <p data-scroll-reveal data-scroll-delay="120" className={styles.heroLead}>Reúne cotizaciones, reservas y órdenes de trabajo en un solo sistema. Tu equipo puede ver qué falta y quién está a cargo, desde el computador o el celular.</p>
          <div data-scroll-reveal data-scroll-delay="180" className={styles.actions}>
            <Link href="/software-a-medida#contacto" className={styles.primary}>Cotizar mi software <ArrowRightIcon size={15} aria-hidden="true" /></Link>
            <Link href="/software-a-medida#soluciones" className={styles.secondary}>Ver proyectos <ArrowDownIcon size={15} aria-hidden="true" /></Link>
          </div>
          <p data-scroll-reveal data-scroll-delay="220" className={styles.heroNote}>¿Creaste tu sistema con IA? <Link href="#seguridad">Conoce nuestra revisión de seguridad</Link></p>
        </RevealGroup>
        <Reveal delay={200}>
          <nav className={styles.heroStrip} aria-label="Áreas de desarrollo">
            <Link href="#como-ayudamos">Gestión de procesos</Link>
            <Link href="#explora">Automatización</Link>
            <Link href="#martin-atacama-transfers">Reservas y pagos</Link>
            <Link href="/software-a-medida#integraciones">Integraciones</Link>
          </nav>
        </Reveal>
      </div>
    </section>

    <section className={styles.softwareClients} aria-labelledby="software-clients-title">
      <div className={styles.container}>
        <LandingReveal className={styles.clientsInner}>
          <div className={styles.clientsIntro}><p>CONFIARON EN VIALOOP</p><h2 id="software-clients-title">Elige una empresa para ver su proyecto.</h2></div>
          <div className={styles.clientLogos}>
            {softwareProjects.map(project => <Link key={project.id} href={`#${project.id}`} className={styles.clientLogo} aria-label={`Conocer el software de ${project.name}`}>
              <Image src={project.logo} alt={project.name} width={project.logoWidth} height={project.logoHeight} />
              <span>{project.name}</span>
            </Link>)}
          </div>
        </LandingReveal>
      </div>
    </section>

    <section id="como-ayudamos" className={styles.section} aria-labelledby="capabilities-title">
      <div className={styles.container}>
        <LandingReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>SOFTWARE PENSADO PARA TU EMPRESA</p><h2 id="capabilities-title">Tu operación tiene su propia lógica.<br /><em>Tu software también.</em></h2></div>
          <p>Antes de diseñar el sistema, seguimos el recorrido de una solicitud real: quién la recibe, qué datos necesita y cómo se entrega el trabajo.</p>
        </LandingReveal>
        <div className={styles.capabilities}>
          {capabilities.map((item, index) => <LandingReveal key={item.title} delay={index * 80}>
            <article className={styles.capability}><h3><item.Icon size={18} aria-hidden="true" />{item.title}</h3><p>{item.text}</p></article>
          </LandingReveal>)}
        </div>
      </div>
    </section>

    <section id="seguridad" className={styles.section + " " + styles.security} aria-labelledby="security-title">
      <div className={styles.container + " " + styles.securityLayout}>
        <LandingReveal className={styles.securityCopy}>
          <p className={styles.eyebrow}><span className={styles.statusDot} /> SEGURIDAD DE SOFTWARE</p>
          <h2 id="security-title">¿Es seguro el sistema <em>que creaste con IA?</em></h2>
          <p>Tu cliente entra al portal para descargar una factura. ¿Qué impide que pueda ver también las de otra empresa?</p>
          <p>Revisamos el código y el servidor. Con cuentas de prueba comprobamos qué datos puede ver o modificar cada usuario.</p>
          <p><strong>Te mostramos los riesgos, qué corregir primero y cómo verificar cada solución.</strong></p>
          <Link href="/contacto?servicio=seguridad#cotizar" className={styles.primary}>Solicitar revisión de seguridad <ArrowRightIcon aria-hidden="true" size={16} /></Link>
          <Link href="#auditoria" className={styles.auditLink}>Preparación para auditorías</Link>
        </LandingReveal>
        <LandingReveal motion="focus" delay={90} className={styles.controls}>
          {securityControls.map((item, index) => (
            <details key={item.title} name="security-controls" open={index === 0}>
              <summary>
                <item.Icon size={18} className={styles.controlIcon} aria-hidden="true" />
                <span>{item.title}<small>{item.question}</small></span>
                <ChevronDownIcon size={16} className={styles.chevron} aria-hidden="true" />
              </summary>
              <p>{item.check}</p>
            </details>
          ))}
        </LandingReveal>
      </div>
    </section>

    <section id="auditoria" className={styles.section + " " + styles.audit} aria-labelledby="audit-title">
      <div className={styles.container + " " + styles.securityLayout}>
        <LandingReveal className={styles.securityCopy}>
          <p className={styles.eyebrow}>PREPARACIÓN PARA AUDITORÍAS</p>
          <h2 id="audit-title">¿Puedes demostrar <em>quién aprobó cada operación?</em></h2>
          <p>Una auditoría puede pedirte el historial de una cotización, los permisos de quien la aprobó o el resultado de una prueba de recuperación.</p>
          <p>Explora el ejemplo para ver qué evidencia conviene conservar. Si ya tienes los requisitos de un auditor, te ayudamos a identificar qué falta.</p>
          <Link href="/contacto?servicio=seguridad#cotizar" className={styles.secondary}>Preparar mi sistema para una auditoría</Link>
        </LandingReveal>
        <LandingReveal motion="focus" delay={100}><SecurityExample /></LandingReveal>
      </div>
    </section>

    <section id="soluciones" className={styles.section + " " + styles.projectsSection} aria-labelledby="projects-title">
      <div className={styles.container}>
        <LandingReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>PORTAFOLIO DE SOFTWARE</p><h2 id="projects-title">Del taller de Calama<br /><em>a las rutas de Atacama.</em></h2></div>
          <p>Así diseñamos cada sistema para una tarea concreta: seguir el recorrido de materiales, consultar una calibración, reservar un traslado o cotizar un kit solar.</p>
        </LandingReveal>
        <ProjectGallery names={softwareProjects.map(project => project.name)}>
          {softwareProjects.map((project, index) => <LandingReveal key={project.id} delay={index * 80} className={styles.caseWrap}>
            <article id={project.id} className={styles.case} aria-labelledby={project.id + "-title"}>
              <div className={styles.caseVisual}>
                <ProjectPreview variant={project.variant} />
              </div>
              <div className={styles.caseBody}>
                <p className={styles.caseCategory}>{project.category}</p>
                <h3 id={project.id + "-title"}>{project.name}</h3>
                <p className={styles.caseTitle}>{project.title}</p>
                <p className={styles.caseText}>{project.focus}</p>
                <ul className={styles.tags}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                <details className={styles.caseDetails}>
                  <summary>
                    <span>Funciones del sistema<span className="sr-only"> de {project.name}</span></span>
                    <span className={styles.plus} aria-hidden="true" />
                  </summary>
                  <div>
                    <p>{project.description}</p>
                    <ul>{project.capabilities.map(capability => <li key={capability}>{capability}</li>)}</ul>
                  </div>
                </details>
                <div className={styles.caseActions}>
                  <Link href={`/contacto?servicio=sistema&proceso=${project.id}#cotizar`}>Cotizar un sistema similar<span className="sr-only"> al de {project.name}</span> <ArrowRightIcon aria-hidden="true" size={14} /></Link>
                  {project.website && <a href={project.website} aria-label={`Visitar el sitio de ${project.name} (abre en otra pestaña)`} target="_blank" rel="noopener noreferrer">Visitar sitio web <ArrowRightIcon aria-hidden="true" size={14} /></a>}
                </div>
              </div>
            </article>
          </LandingReveal>)}
        </ProjectGallery>
      </div>
    </section>

    <section className={styles.section + " " + styles.ownSection} aria-labelledby="own-software-title">
      <div className={styles.container + " " + styles.ownLayout}>
        <LandingReveal className={styles.ownCopy}>
          <p className={styles.eyebrow}>DENTRO DE VIALOOP</p>
          <h2 id="own-software-title">También trabajamos con<br /><em>nuestro propio software.</em></h2>
          <p>Desarrollamos una herramienta para organizar nuestra gestión, hacer seguimiento a proyectos y atender las solicitudes de nuestros clientes.</p>
          <p>Cuando un cliente nos escribe, podemos consultar en qué etapa está su proyecto y qué solicitudes quedan por resolver.</p>
          <div className={styles.ownTags}><span>Clientes y proyectos</span><span>Seguimiento</span><span>Soporte</span></div>
        </LandingReveal>
        <LandingReveal motion="focus" delay={100} className={styles.ownVisual}><ProjectPreview variant="vialoop" /><p>Nuestro software, en computador y celular.</p></LandingReveal>
      </div>
    </section>

    <section id="explora" className={styles.section + " " + styles.exploreSection} aria-labelledby="explore-title">
      <div className={styles.container}>
        <LandingReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>EJEMPLO INTERACTIVO</p><h2 id="explore-title">Mira cómo podría<br /><em>conectarse tu trabajo.</em></h2></div>
          <p>Elige un proceso y alterna entre «Sin conectar» y «Con software» para comparar cómo circula la información en cada caso.</p>
        </LandingReveal>
        <LandingReveal motion="focus" delay={100}><ConnectionStudio /></LandingReveal>
      </div>
    </section>

    <IntegrationsSection />

    <section className={styles.section + " " + styles.methodSection} aria-labelledby="method-title">
      <div className={styles.container}>
        <LandingReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>DESARROLLO A MEDIDA</p><h2 id="method-title">Cómo desarrollamos<br /><em>tu sistema.</em></h2></div>
          <p>Partimos con un caso de tu empresa. Por ejemplo, qué ocurre con una orden de trabajo desde que llega al taller hasta que se factura.</p>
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
        <LandingReveal className={styles.faqIntro}><p className={styles.eyebrow}>ANTES DE COMENZAR</p><h2 id="faq-title">Preguntas sobre<br /><em>tu software.</em></h2><p>Plazos, costos, integración con otras herramientas y revisión de seguridad.</p><Link href="/software-a-medida#contacto" className={styles.secondary}>Tengo otra consulta</Link></LandingReveal>
        <LandingReveal motion="right" delay={100} className={styles.faqList}>{questions.map(item => <details key={item.q} name="software-faq"><summary>{item.q}<span className={styles.plus} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</LandingReveal>
      </div>
    </section>

    <ContactForm embedded initialService="sistema" />
  </main>;
}
