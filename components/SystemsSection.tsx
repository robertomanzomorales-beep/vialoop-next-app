"use client";

import { TableIcon } from "@phosphor-icons/react/dist/ssr/Table";
import { StackIcon } from "@phosphor-icons/react/dist/ssr/Stack";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { UsersThreeIcon } from "@phosphor-icons/react/dist/ssr/UsersThree";
import { ChatsIcon } from "@phosphor-icons/react/dist/ssr/Chats";
import { ChartLineUpIcon } from "@phosphor-icons/react/dist/ssr/ChartLineUp";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import useScrollReveal from "./useScrollReveal";
import styles from "./SystemsSection.module.css";

const challenges = [
  { label: "Planillas que no dan abasto", Icon: TableIcon, color: "#80b9ef" },
  { label: "Datos en distintos lugares", Icon: StackIcon, color: "#7fc5d2" },
  { label: "Tareas manuales repetidas", Icon: ArrowsClockwiseIcon, color: "#92bad8" },
  { label: "Equipos desconectados", Icon: UsersThreeIcon, color: "#adbce4" },
  { label: "Seguimientos por mensajes", Icon: ChatsIcon, color: "#c2bca6" },
  { label: "Decisiones sin datos claros", Icon: ChartLineUpIcon, color: "#d5b785" },
];

function Connections({ mobile = false }: { mobile?: boolean }) {
  if (mobile) {
    return (
      <svg className={styles.mobileConnections} viewBox="0 0 500 80" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path className={styles.mobileWire} d="M125 0C125 40 250 18 250 54M375 0C375 40 250 18 250 54M250 54V80" />
        <path className={styles.mobileSignal} d="M125 0C125 40 250 18 250 54M375 0C375 40 250 18 250 54M250 54V80" />
        <circle className={styles.hubHalo} cx="250" cy="54" r="13" />
        <circle className={styles.hubCore} cx="250" cy="54" r="3.5" />
      </svg>
    );
  }

  return (
    <svg className={styles.connections} viewBox="0 0 300 396" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vialoop-flow-outlet" x1="230" y1="198" x2="300" y2="198" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a9d9ec" />
          <stop offset="1" stopColor="#d5b785" />
        </linearGradient>
      </defs>
      {challenges.map((challenge, index) => {
        const y = 28 + index * 68;
        const path = `M0 ${y} C128 ${y} 138 198 232 198`;
        return (
          <g key={challenge.label} className={styles.channel} data-channel={index} style={{ "--channel-color": challenge.color, "--signal-delay": `${index * -.73}s` } as CSSProperties}>
            <path className={styles.wire} d={path} />
            <path className={styles.signal} d={path} pathLength="100" />
          </g>
        );
      })}
      <path className={styles.outlet} d="M232 198H300" />
      <path className={styles.outletSignal} d="M232 198H300" />
      <circle className={styles.hubHalo} cx="232" cy="198" r="16" />
      <circle className={styles.hubRing} cx="232" cy="198" r="9" />
      <circle className={styles.hubCore} cx="232" cy="198" r="3.5" />
    </svg>
  );
}

export default function SystemsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef);

  useEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram || !("IntersectionObserver" in window)) return;
    let visible = false;
    const sync = () => { diagram.dataset.running = String(visible && !document.hidden); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .12 });
    observer.observe(diagram);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);

  return (
    <section ref={sectionRef} id="sistemas-para-empresas" className={styles.section} aria-labelledby="systems-title">
      <div className={styles.container}>
        <header data-scroll-reveal className={styles.header}>
          <p className={styles.eyebrow}><span aria-hidden="true" />Software a medida</p>
          <h2 id="systems-title">¿Tu empresa necesita <em>trabajar más conectada?</em></h2>
        </header>

        <div ref={diagramRef} className={styles.flow}>
          <ul className={styles.challenges} aria-label="Desafíos que podemos ayudarte a resolver">
            {challenges.map((challenge, index) => (
              <li key={challenge.label} data-scroll-reveal data-scroll-delay={index * 30} className={styles.challenge} style={{ "--channel-color": challenge.color } as CSSProperties}>
                <span className={styles.icon}><challenge.Icon weight="duotone" aria-hidden="true" /></span>
                <span>{challenge.label}</span>
                <span className={styles.port} aria-hidden="true" />
              </li>
            ))}
          </ul>

          <Connections />
          <Connections mobile />

          <div data-scroll-reveal data-scroll-delay="150" className={styles.solutionWrap}>
            <article className={styles.solution} aria-labelledby="software-solution-title">
              <p className={styles.solutionEyebrow}>Todo en un mismo flujo</p>
              <h3 id="software-solution-title">Un software.<br /><em>Tu operación conectada.</em></h3>
              <p className={styles.solutionText}>Unimos la información y simplificamos tus procesos con software hecho para tu empresa.</p>
              <a href="#contacto" className={styles.cta}>Conversemos de tu software</a>
              <span className={styles.solutionNote}>A tu medida. Con acompañamiento cercano.</span>
            </article>
          </div>
        </div>

        <div data-scroll-reveal className={styles.softwareLinks}>
          <div>
            <h3>¿Te pidieron una auditoría de software?</h3>
            <p>Conoce qué registros y pruebas ayudan a demostrar quién aprobó una operación y cómo se pueden recuperar los datos.</p>
            <Link href="/software-a-medida#auditoria">Ver ejemplo de preparación <ArrowRightIcon size={17} aria-hidden="true" /></Link>
          </div>
          <div>
            <h3>Tu software también puede conectarse.</h3>
            <p>WhatsApp, facturación compatible con SII, inteligencia artificial y pagos en línea.</p>
            <Link href="/software-a-medida#integraciones">Explorar integraciones <ArrowRightIcon size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
