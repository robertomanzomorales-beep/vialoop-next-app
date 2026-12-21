import Link from "@/components/NavigationMotion";
import Image from "next/image";
import { ArrowRightIcon, GalleryHorizontalEndIcon, ListFilterIcon, MessageSquareTextIcon } from "lucide-react";
import LandingReveal from "./LandingReveal";
import styles from "./WebDesignStory.module.css";

const benefits = [
  {
    icon: ListFilterIcon,
    title: "Servicios fáciles de encontrar",
    text: "Ordenamos tu oferta por categorías para que cada cliente llegue a lo que necesita.",
  },
  {
    icon: GalleryHorizontalEndIcon,
    title: "Tu experiencia a la vista",
    text: "Mostramos tus proyectos, fotografías y referencias para que puedan evaluar tu trabajo.",
  },
  {
    icon: MessageSquareTextIcon,
    title: "Una forma directa de cotizar",
    text: "Ubicamos el contacto junto a tus servicios para que puedan consultarte desde el celular.",
  },
];

const steps = [
  {
    title: "Definimos el alcance",
    text: "Conversamos sobre tus clientes y lo que necesitan hacer en tu web. Con eso preparamos una propuesta con funciones, valor y plazos.",
  },
  {
    title: "Diseñamos contigo",
    text: "Organizamos los contenidos y te mostramos la propuesta visual. Revisamos tus comentarios y ajustamos el diseño antes de publicar.",
  },
  {
    title: "Publicamos tu sitio",
    text: "Probamos la navegación y los formularios en computador y celular. Con tu aprobación, conectamos el dominio y publicamos.",
  },
];

export default function WebDesignStory() {
  return (
    <>
      <section id="tu-nueva-web" className={styles.section} aria-labelledby="web-value-title">
        <div className={`${styles.container} ${styles.valueGrid}`}>
          <LandingReveal motion="left">
            <p className={styles.eyebrow}>Diseño web para empresas</p>
            <h2 id="web-value-title">De la primera visita <em>a la cotización.</em></h2>
            <ul className={styles.benefits}>
              {benefits.map(item => (
                <li key={item.title}>
                  <item.icon size={17} aria-hidden="true" />
                  <div><h3>{item.title}</h3><p>{item.text}</p></div>
                </li>
              ))}
            </ul>
          </LandingReveal>

          <LandingReveal motion="right" delay={100} className={styles.visual}>
            <a href="https://www.ferreteriarioloa.cl/" target="_blank" rel="noopener noreferrer"
              aria-label="Visitar el sitio web de Ferretería Río Loa (abre en otra pestaña)">
              <figure>
                <div className={styles.browser} data-scene="feature">
                  <div className={styles.browserTop} aria-hidden="true">
                    <span><i /><i /><i /></span>ferreteriarioloa.cl
                  </div>
                  <Image
                    src="/projects/rioloa.webp"
                    alt="Portada de Ferretería Río Loa, con acceso directo a solicitar una cotización"
                    width={1280}
                    height={773}
                    sizes="(max-width: 820px) 92vw, (max-width: 1270px) 50vw, 625px"
                  />
                </div>
                <figcaption className={styles.caption}>
                  <span>Ferretería Río Loa <small>Diseño y desarrollo web · Calama</small></span>
                  <span className={styles.visit}>Visitar sitio <ArrowRightIcon size={15} aria-hidden="true" /></span>
                </figcaption>
              </figure>
            </a>
          </LandingReveal>
        </div>
      </section>

      <section id="como-trabajamos" className={styles.section} aria-labelledby="web-process-title">
        <div className={styles.container}>
          <LandingReveal className={styles.processIntro}>
            <p className={styles.eyebrow}>Cómo trabajamos</p>
            <h2 id="web-process-title">Tu sitio web <em>en tres etapas.</em></h2>
          </LandingReveal>
          <ol className={styles.steps}>
            {steps.map((item, index) => (
              <li key={item.title}>
                <LandingReveal delay={index * 80}>
                  <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </LandingReveal>
              </li>
            ))}
          </ol>
          <LandingReveal motion="focus" delay={80} className={styles.launch}>
            <div>
              <h3>Hosting y dominio incluidos</h3>
              <p>Te ayudamos a elegir un nombre disponible y configuramos el alojamiento de tu sitio web.</p>
            </div>
            <Link href="#contacto" className={styles.cta}>
              Cotizar mi sitio web <ArrowRightIcon size={16} aria-hidden="true" />
            </Link>
          </LandingReveal>
        </div>
      </section>
    </>
  );
}
