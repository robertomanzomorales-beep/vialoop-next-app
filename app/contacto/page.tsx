import type { Metadata } from "next";
import ContactForm, { type ContactService } from "@/components/contact/ContactForm";
import HomeAtmosphere from "@/components/HomeAtmosphere";
import layout from "../page.module.css";
import { webProjects } from "@/lib/web-design-projects";
import { softwareProjects } from "@/lib/software-projects";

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
  ["rerchar", "Quiero cotizar un sistema como el de RERCHAR para seguir cada material desde su recepción hasta el despacho y consultar las guías asociadas."],
  ["gm-especialistas", "Me interesa un sistema como el de GM Especialistas para consultar el historial de cada equipo, sus órdenes de trabajo y certificados."],
  ["martin-atacama-transfers", "Quiero cotizar un sistema como el de Martín Atacama Transfers para recibir reservas en línea, revisar la disponibilidad y gestionar los pagos."],
  ["sym-solar", "Me interesa un cotizador como el de SyM Solar Chile. Quiero que mis clientes puedan elegir varios productos y que mi equipo pueda dar seguimiento a cada solicitud."],
]);

const websites = webProjects.map(({ href, name, image, type }) => ({
  id: new URL(href).hostname.replace(/^www\./, ""), name, image, detail: type, href,
})).sort((a, b) => a.name.localeCompare(b.name, "es"));

const systems = softwareProjects.map(({ id, name, logo, title }) => ({
  id, name, image: logo, detail: title, message: briefs.get(id),
}));

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { servicio, proceso, referencia } = await searchParams;
  const options = servicio === "web" ? websites : servicio === "sistema" ? systems : [];
  const selected = options.find(item => item.id === (servicio === "web" ? referencia : proceso));
  const brief = servicio === "sistema" && typeof proceso === "string" ? briefs.get(proceso) : undefined;
  const services: ContactService[] = ["web", "sistema", "seguridad", "google", "material", "hosting", "otro"];
  const initialService = services.find(item => item === servicio);
  return (
    <main id="main-content" tabIndex={-1} className={`${layout.home} main-content`}>
      <HomeAtmosphere contact />
      <ContactForm key={selected?.id ?? brief ?? initialService} initialService={initialService}
        initialMessage={selected ? undefined : brief}
        portfolio={selected ? { initial: selected.id, options } : undefined} />
    </main>
  );
}
