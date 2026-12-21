import type { Metadata } from "next";
import ContactForm, { type ContactService } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contacto y solicitud de propuesta",
  description: "Cuéntanos tu proyecto de diseño web, software a medida o servicios digitales. Contacta a Vialoop Studio SpA.",
  alternates: { canonical: "/contacto" },
};

const briefs = new Map([
  ["ordenes", "Quiero pasar de la cotización a la orden de trabajo sin volver a ingresar los datos."],
  ["equipos", "Quiero reunir el historial de cada equipo, sus revisiones y certificados en un solo lugar."],
  ["despachos", "Quiero generar comprobantes de despacho a partir de los registros de bodega."],
  ["terreno", "Quiero conectar el cierre de los trabajos en terreno con la facturación en oficina."],
  ["ventas", "Quiero organizar las cotizaciones de mis clientes y el seguimiento de cada solicitud."],
  ["reportes", "Quiero ver qué órdenes están pendientes y qué servicios faltan por facturar."],
]);

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ servicio?: string; proceso?: string }> }) {
  const { servicio, proceso } = await searchParams;
  const brief = servicio === "sistema" && typeof proceso === "string" ? briefs.get(proceso) : undefined;
  const services: ContactService[] = ["web", "sistema", "seguridad", "google", "material", "hosting", "otro"];
  const initialService = services.find(item => item === servicio);
  return <><main id="main-content" tabIndex={-1} className="main-content"><ContactForm initialService={initialService} initialMessage={brief} /></main></>;
}
