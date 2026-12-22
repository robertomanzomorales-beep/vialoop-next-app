import type { Metadata } from "next";
import Link from "@/components/NavigationMotion";
import LegalPage from "@/components/legal/LegalPage";
import styles from "@/components/legal/LegalPage.module.css";

export const metadata: Metadata = {
  title: "Hosting, correo y soporte",
  description: "Todos los sitios web de Vialoop incluyen hosting y dominio. Conoce las opciones de correo corporativo y soporte para tu empresa.",
  alternates: { canonical: "/hosting" },
};

export default function HostingPage() {
  return <LegalPage title="Hosting, dominio y correo corporativo."
    eyebrow="VIALOOP · HOSTING Y SOPORTE"
    description="Todos los sitios web que hacemos en Vialoop incluyen hosting y dominio. También podemos ayudarte con tu correo corporativo y el soporte técnico."
    sections={[
      { id: "hosting", title: "Qué incluye tu sitio web", content: <><p>El dominio es la dirección de tu empresa en internet. El hosting es donde se aloja tu sitio. Nos encargamos de configurar ambos para la publicación.</p><ul><li>Te ayudamos a elegir un dominio disponible o a conectar el que ya usas.</li><li>La propuesta detalla la vigencia y las condiciones de renovación.</li><li>Si necesitas cuentas de correo corporativo, las cotizamos según tus necesidades.</li></ul></> },
      { id: "soporte", title: "Acompañamiento cuando lo necesitas", content: <><p>Podemos ayudarte con la configuración de correos, incidencias técnicas y la continuidad de tus servicios digitales. Cada atención se revisa según los antecedentes y el alcance solicitado.</p><p>Las condiciones de soporte, los tiempos de atención y los servicios incluidos se detallan en la propuesta.</p></> },
      { id: "propuesta", title: "Conversemos de tu infraestructura", content: <><p>Cuéntanos qué servicios utilizas, cuántas cuentas de correo tienes y qué necesitas mejorar. Con esa información podremos recomendar una alternativa para tu empresa.</p><Link className={styles.button} href="/contacto?servicio=hosting#cotizar">Solicitar una propuesta</Link></> },
    ]} />;
}
