"use client";

import {
  ArrowRightIcon, ChartLineIcon, LayersIcon, MessagesSquareIcon,
  RefreshCwIcon, SheetIcon, UsersRoundIcon,
} from "lucide-react";
import Link from "@/components/NavigationMotion";
import { useRef, useState } from "react";
import MotionRegion from "./MotionRegion";
import useScrollReveal from "./useScrollReveal";
import styles from "./SystemsSection.module.css";

const challenges = [
  {
    id: "ordenes", label: "Planillas que no dan abasto", Icon: SheetIcon,
    category: "Gestión comercial",
    title: "De la cotización", result: "a la orden de trabajo.",
    text: "Cuando el cliente aprueba una cotización, el equipo abre la orden con los mismos datos, precios y plazos.",
  },
  {
    id: "equipos", label: "Datos en distintos lugares", Icon: LayersIcon,
    category: "Historial técnico",
    title: "Cada equipo", result: "con su historial.",
    text: "Al recibir un instrumento en el taller, el técnico busca su número de serie y encuentra las revisiones y los certificados anteriores.",
  },
  {
    id: "despachos", label: "Tareas manuales repetidas", Icon: RefreshCwIcon,
    category: "Documentos",
    title: "Un solo registro", result: "para cada entrega.",
    text: "Al cerrar un despacho, el sistema prepara el comprobante con los datos del cliente, los materiales y las cantidades registradas en bodega.",
  },
  {
    id: "terreno", label: "Equipos desconectados", Icon: UsersRoundIcon,
    category: "Coordinación en terreno",
    title: "Del terreno", result: "a la oficina.",
    text: "El supervisor marca el trabajo como terminado desde su celular. Administración ve el aviso y puede iniciar la facturación.",
  },
  {
    id: "ventas", label: "Seguimientos por mensajes", Icon: MessagesSquareIcon,
    category: "Seguimiento de ventas",
    title: "Cada solicitud", result: "con un responsable.",
    text: "El vendedor abre la solicitud de cotización y ve qué pidió el cliente, quién lo atendió y cuándo corresponde volver a llamarlo.",
  },
  {
    id: "reportes", label: "Decisiones sin datos claros", Icon: ChartLineIcon,
    category: "Control de gestión",
    title: "Qué está pendiente", result: "y desde cuándo.",
    text: "Antes de la reunión, revisa las órdenes atrasadas por área, los servicios terminados y los montos pendientes de facturación.",
  },
];

function Connections({ selected }: { selected: number }) {
  return (
    <MotionRegion className={styles.connector} scene="flow">
      <svg className={styles.connections} viewBox="0 0 300 396" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {challenges.map(({ label }, i) => {
          const y = 28 + i * 68;
          const curve = `M0 ${y} C128 ${y} 138 198 232 198`;
          return <g key={label}>
            <path className={styles.wire} d={curve} />
            <path className={styles.packet} pathLength="100" d={curve}
              data-active={selected === i || undefined} style={{ animationDelay: `${i * -.61}s` }} />
          </g>;
        })}
        <path className={styles.route} key={selected} pathLength="1"
          d={`M0 ${28 + selected * 68} C128 ${28 + selected * 68} 138 198 232 198H300`} />
        <path className={styles.delivery} d="M232 198H300" pathLength="100" />
      </svg>
      <svg className={styles.mobileConnections} viewBox="0 0 500 80" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path className={styles.route} key={selected} pathLength="1" d="M250 0V80" />
        <path className={styles.delivery} d="M250 0V80" pathLength="100" />
      </svg>
    </MotionRegion>
  );
}

export default function SystemsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [choice, setChoice] = useState<number | null>(null);
  const selected = choice ?? 0;
  const quoteLink = "/contacto?servicio=sistema" + (choice === null ? "" : "&proceso=" + challenges[choice].id) + "#cotizar";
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
          <p className={styles.hint}>Elige un problema para ver cómo lo resolveríamos.</p>
        </header>

        <div className={styles.flow}>
          <div className={styles.challenges} role="group" aria-label="Problemas de tu operación">
            {challenges.map(({ label, Icon }, index) => (
              <button type="button" key={label} data-scroll-reveal data-scroll-delay={index * 30}
                className={styles.challenge} onClick={() => setChoice(index)}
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
                  </div>
                ))}
              </div>
              <Link href={quoteLink} className={styles.cta}>Cotizar mi software</Link>
              <span className={styles.solutionNote}>Partimos por conocer tu proceso actual.</span>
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
