import type { Metadata } from "next";
import HomeAtmosphere from "@/components/HomeAtmosphere";
import FAQExplorer, { type Topic } from "./FAQExplorer";
import layout from "../page.module.css";
import styles from "./faq.module.css";

const topics: Topic[] = [
  {
    id: "primeros-pasos",
    title: "Primeros pasos",
    items: [
      {
        question: "¿Qué necesito para cotizar mi proyecto?",
        answer: "Cuéntanos qué hace tu empresa y qué necesitas resolver. Con esa información preparamos una propuesta con el alcance, el precio y los plazos.",
        link: { label: "Solicitar una propuesta", href: "/contacto" },
        keywords: "cotización presupuesto valor cuánto cuesta costo página sitio web software",
      },
      {
        question: "¿Me conviene un sitio web o un software a medida?",
        answer: "Si quieres mostrar servicios, vender productos o recibir consultas, te conviene un sitio web. Si tu equipo necesita asignar tareas, controlar inventario o seguir órdenes de trabajo, conviene evaluar un sistema a medida. También podemos conectar ambos.",
      },
      {
        question: "¿Trabajan solo en Calama y Antofagasta?",
        answer: "Trabajamos con empresas en Calama, Antofagasta y todo Chile. Podemos coordinar las reuniones, la revisión de avances y la entrega de tu proyecto a distancia.",
        keywords: "regiones remoto",
      },
    ],
  },
  {
    id: "diseno-web",
    title: "Diseño web",
    items: [
      {
        question: "¿Mi página web incluye hosting y dominio?",
        answer: "Sí, todos nuestros sitios web incluyen hosting y dominio. Si ya tienes un dominio, te ayudamos a conectarlo. La propuesta detalla la vigencia de ambos servicios y las condiciones de renovación.",
        link: { label: "Ver hosting y dominio", href: "/hosting" },
      },
      {
        question: "¿Puedo actualizar mi sitio o mi tienda sin pedir ayuda?",
        answer: "Sí, si eliges un sitio o una tienda autoadministrable. Acordamos qué podrás editar desde el panel, como textos, fotos, precios o productos, y te enseñamos a hacerlo con ejemplos de tu propio sitio.",
        link: { label: "Conocer el servicio de diseño web", href: "/diseno-web" },
        keywords: "autogestión catálogo ecommerce",
      },
      {
        question: "¿Qué materiales debo enviar? ¿Pueden redactar los textos?",
        answer: "Envíanos tu logo, una descripción de tu empresa, los servicios que ofreces, datos de contacto y fotografías que puedas usar. Si tienes referencias visuales, compártelas también. Tú aportas el contenido base y podemos cotizar la redacción por separado.",
      },
      {
        question: "¿Qué tecnología usan? ¿Cómo se verá la web en celulares?",
        answer: "Desarrollamos con React y Next.js. Adaptamos los menús, los formularios y el contenido a celulares, tablets y computadores, y revisamos su funcionamiento antes de publicar.",
        keywords: "móvil responsive",
      },
      {
        question: "¿El diseño web incluye SEO?",
        answer: "Sí, incluye el SEO técnico inicial. Organizamos el contenido, configuramos los títulos y las descripciones y preparamos las páginas para que los buscadores puedan indexarlas.",
        keywords: "posicionamiento Google",
      },
      {
        question: "¿La gestión de Google Ads incluye el presupuesto de los anuncios?",
        answer: "No. La gestión de las campañas se cotiza por separado. El presupuesto que destinas a publicidad se paga directamente a Google.",
        link: { label: "Consultar por Google Ads", href: "/contacto?servicio=google" },
      },
    ],
  },
  {
    id: "software",
    title: "Software a medida",
    items: [
      {
        question: "¿Puedo empezar por un solo proceso de mi empresa?",
        answer: "Sí. Por ejemplo, podemos partir con un cotizador que registre las solicitudes y permita ver cuáles están pendientes. Luego evaluamos contigo si conviene conectar las cotizaciones con órdenes de trabajo, inventario u otros procesos.",
        link: { label: "Ver sistemas en funcionamiento", href: "/software-a-medida#soluciones" },
        keywords: "desarrollo sistema gestión automatización",
      },
      {
        question: "¿El sistema se puede usar desde el celular?",
        answer: "Sí. Definimos qué tareas necesita realizar tu equipo en terreno, como consultar una agenda o registrar una visita, y adaptamos esas pantallas al uso en celulares y tablets.",
        keywords: "móvil",
      },
      {
        question: "¿Se puede integrar con las herramientas que ya usamos?",
        answer: "Podemos evaluar la conexión con plataformas de pago y otros sistemas. Para confirmar qué datos se pueden intercambiar, revisamos los accesos disponibles y las condiciones técnicas de cada proveedor.",
        keywords: "integraciones",
      },
      {
        question: "¿Revisan la seguridad de un sistema creado con IA?",
        answer: "Sí. Podemos revisar los accesos, los permisos y el manejo de datos. Si te preparas para una auditoría, comparte los requisitos para definir qué revisar y qué evidencias reunir. Esta revisión no reemplaza una auditoría formal.",
        link: { label: "Consultar por una revisión", href: "/contacto?servicio=seguridad" },
        keywords: "inteligencia artificial",
      },
    ],
  },
  {
    id: "pagos-y-plazos",
    title: "Pagos y plazos",
    items: [
      {
        question: "¿Cuánto tardan en entregar un sitio web?",
        answer: "El plazo habitual es de 10 a 15 días hábiles. Depende de las secciones, las funciones y la entrega de contenidos y observaciones. Si necesitas lanzar el sitio en una fecha específica, indícanosla al cotizar.",
        keywords: "demora demoran tiempo duración página entrega",
      },
      {
        question: "¿Cuándo tengo que pagar?",
        answer: "La propuesta de tu proyecto indica cuánto se paga en cada etapa, en qué fecha y qué entrega corresponde a cada pago. Acordamos esas condiciones antes de empezar.",
        keywords: "cuotas abono",
      },
      {
        question: "¿Puedo revisar el diseño antes de que se publique?",
        answer: "Sí. Compartimos los avances para que puedas revisar el diseño y los contenidos. La propuesta indica cuántas rondas de ajustes están incluidas. Si pides nuevas funciones, evaluamos su costo y plazo antes de desarrollarlas.",
      },
      {
        question: "¿Qué pasa si no respondo a una solicitud del proyecto?",
        answer: "Tienes 10 días hábiles desde que Vialoop solicita información, materiales, revisión, aprobación o pago. Si el plazo vence sin respuesta, el proyecto se considera abandonado. Se suspenden los trabajos y, si el sitio ya está publicado, queda fuera de línea hasta que se pague el 100% de la deuda pendiente del proyecto.",
        link: { label: "Leer las condiciones de servicio", href: "/politicasdeuso#condicion-4" },
        keywords: "suspensión abandono",
      },
    ],
  },
  {
    id: "soporte",
    title: "Soporte y renovación",
    items: [
      {
        question: "¿Qué soporte tengo después del lanzamiento?",
        answer: "Entregamos tu proyecto en funcionamiento. La mantención y el soporte posterior se contratan por separado. Si necesitas cambios de contenido o nuevas funciones, revisamos contigo el alcance para cotizarlos.",
        keywords: "mantenimiento ayuda",
      },
      {
        question: "¿Puedo renovar mi sitio sin cambiar de dominio?",
        answer: "Sí. Revisamos la web actual y los contenidos que quieres conservar. Coordinamos contigo el acceso al dominio y su configuración para publicar el nuevo sitio con la misma dirección.",
        link: { label: "Consultar por un rediseño", href: "/contacto?servicio=web" },
      },
    ],
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: topics.flatMap(({ items }) => items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  }))),
};

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  alternates: { canonical: "/faq" },
  description: "Resuelve tus dudas sobre diseño web, software a medida, hosting, cotizaciones, plazos, pagos y soporte en Vialoop.",
};

export default function FAQPage() {
  return (
    <main id="main-content" tabIndex={-1} className={`${layout.home} main-content`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={styles.landscape}><HomeAtmosphere /></div>
      <FAQExplorer topics={topics} />
    </main>
  );
}
