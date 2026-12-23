"use client";

import {
  ArrowRightIcon, ChartLineIcon, LayersIcon, MessagesSquareIcon,
  RefreshCwIcon, SheetIcon, UsersRoundIcon,
} from "lucide-react";
import Link from "@/components/NavigationMotion";
import { softwareProjects } from "@/lib/software-projects";
import { useRef, useState } from "react";
import MotionRegion from "./MotionRegion";
import useScrollReveal from "./useScrollReveal";
import styles from "./SystemsSection.module.css";

const challenges = [
  {
    id: "equipos", label: "Historial disperso", Icon: LayersIcon,
    category: "Historial técnico",
    title: "Cada equipo", result: "con su historial.",
    text: "Busca un instrumento por su número de serie y encuentra sus revisiones y certificados en una sola ficha.",
    steps: ["Recepción", "Calibración", "Certificado"],
    project: "gm-especialistas",
  },
  {
    id: "ventas", label: "Ventas por chat", Icon: MessagesSquareIcon,
    category: "Seguimiento de ventas",
    title: "Cada solicitud", result: "en un solo lugar.",
    text: "Revisa qué productos pidió el cliente por WhatsApp o correo y actualiza el estado de la cotización desde el panel.",
    steps: ["Solicitud", "Cotización", "Seguimiento"],
    project: "sym-solar",
  },
  {
    id: "despachos", label: "Guías de despacho", Icon: RefreshCwIcon,
    category: "Control de bodega",
    title: "Del registro en bodega", result: "al despacho.",
    text: "Prepara el comprobante de entrega con los materiales y las cantidades que tu equipo ya registró en bodega.",
    steps: ["Bodega", "Despacho", "Guía"],
    project: "rerchar",
  },
  {
    id: "ordenes", label: "Datos duplicados", Icon: SheetIcon,
    category: "Gestión comercial",
    title: "De la cotización", result: "a la orden de trabajo.",
    text: "Cuando el cliente aprueba la cotización, abre la orden con los mismos datos, precios y plazos.",
    steps: ["Cotización", "Aprobación", "Orden"],
    project: "gm-especialistas",
  },
  {
    id: "terreno", label: "Trabajo en terreno", Icon: UsersRoundIcon,
    category: "Coordinación de equipos",
    title: "Del terreno", result: "a la oficina.",
    text: "El supervisor cierra el servicio desde su celular. Administración recibe el aviso y puede iniciar la facturación.",
    steps: ["Servicio", "Cierre", "Facturación"],
    project: "rerchar",
  },
  {
    id: "reportes", label: "Cobros pendientes", Icon: ChartLineIcon,
    category: "Control de gestión",
    title: "Lo que falta por cobrar,", result: "a la vista.",
    text: "Cruza las órdenes terminadas con los estados de pago para saber qué falta por facturar y a quién cobrar.",
    steps: ["Orden", "Factura", "Pago"],
    project: "gm-especialistas",
  },
] as const;

function Connections({ selected }: { selected: number }) {
  const start = 28 + selected * 68;
  const route = `M0 ${start} C128 ${start} 138 198 232 198H300`;
  return (
    <MotionRegion className={styles.connector} scene="flow">
      <svg className={styles.connections} viewBox="0 0 300 396" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {challenges.map(({ label }, i) => {
          const y = 28 + i * 68;
          const curve = `M0 ${y} C128 ${y} 138 198 232 198`;
          return <g key={label}>
            <path className={styles.wire} d={curve} />
          </g>;
        })}
        <g key={selected}>
          {[-2, -1, 1, 2].map(offset => (
            <path key={offset} className={styles.ribbon} pathLength="1"
              d={`M0 ${start} C128 ${start + offset * 16} 138 ${198 - offset * 13} 232 198`} />
          ))}
          <path className={styles.route} pathLength="1" d={route} />
          <path className={styles.delivery} pathLength="100" d={route} />
        </g>
      </svg>
      <svg className={styles.mobileConnections} viewBox="0 0 500 38" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path className={styles.route} key={selected} pathLength="1" d="M250 0V38" />
        <path className={styles.delivery} d="M250 0V38" pathLength="100" />
      </svg>
    </MotionRegion>
  );
}

export default function SystemsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(0);
  const current = challenges[selected];
  const project = softwareProjects.find(item => item.id === current.project);
  const quoteLink = `/contacto?servicio=sistema&proceso=${current.id}#cotizar`;
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} id="sistemas-para-empresas" className={styles.section} aria-labelledby="systems-title">
      <div className={styles.container}>
        <header data-scroll-reveal className={styles.header}>
          <p className={styles.eyebrow}>Software a medida</p>
          <h2 id="systems-title">
            <span className={styles.question}>¿Cuántas veces registras</span>{" "}
            <em className={styles.merge}>
              <span aria-hidden="true" className={styles.echo}>el mismo dato?</span>
              <span aria-hidden="true" className={styles.echo}>el mismo dato?</span>
              <span className={styles.answer}>el mismo dato?</span>
            </em>
          </h2>
          <p className={styles.hint}>Elige qué quieres simplificar.</p>
        </header>

        <div className={styles.flow}>
          <div className={styles.challenges} role="group" aria-label="Procesos de tu empresa">
            {challenges.map(({ label, Icon }, index) => (
              <button type="button" key={label} data-scroll-reveal data-scroll-delay={index * 30}
                className={styles.challenge} onClick={() => setSelected(index)}
                aria-controls="software-solution" aria-pressed={selected === index}>
                <span className={styles.icon}><Icon aria-hidden="true" /></span>
                <span>{label}</span>
                <span className={styles.port} aria-hidden="true" />
              </button>
            ))}
          </div>
          <Connections selected={selected} />
          <div data-scroll-reveal data-scroll-delay="150" className={styles.solutionWrap}>
            <article className={styles.solution}>
              <div id="software-solution" className={styles.examples} aria-live="polite" aria-atomic="true">
                {challenges.map((item, index) => (
                  <div key={item.label} className={styles.example} aria-hidden={index !== selected}>
                    <p className={styles.solutionEyebrow}>{item.category}</p>
                    <h3>{item.title}<br /><em>{item.result}</em></h3>
                    <p className={styles.solutionText}>{item.text}</p>
                    <ol className={styles.steps} aria-label="Etapas del proceso">
                      {item.steps.map(step => <li key={step}>{step}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
              <div className={styles.actions}>
                <Link href={quoteLink} className={styles.cta}>Cotizar mi software</Link>
                {project && (
                  <Link href={`/software-a-medida#${project.id}`} className={styles.caseLink}>
                    <span>Ver caso<span className="sr-only"> relacionado</span>: {project.name}</span>
                    <ArrowRightIcon size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          </div>
        </div>

        <div data-scroll-reveal className={styles.softwareLinks}>
          <div>
            <h3>¿Te pidieron una auditoría de software?</h3>
            <p>Conoce qué registros y pruebas ayudan a demostrar quién aprobó una operación y cómo se pueden recuperar los datos.</p>
            <Link href="/software-a-medida#auditoria">Ver ejemplo de preparación <ArrowRightIcon size={15} aria-hidden="true" /></Link>
          </div>
          <div>
            <h3>Tu software también puede conectarse.</h3>
            <p>WhatsApp, facturación compatible con SII, inteligencia artificial y pagos en línea.</p>
            <Link href="/software-a-medida#integraciones">Explorar integraciones <ArrowRightIcon size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
