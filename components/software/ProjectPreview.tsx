import Image from "next/image";
import type { ReactElement } from "react";
import type { SoftwareVariant } from "@/lib/software-projects";
import SolarQuotePreview from "./SolarQuotePreview";
import styles from "./ProjectPreview.module.css";

type PreviewKind = SoftwareVariant | "vialoop";

type ScreenPair = { desktop: string | ReactElement; mobile: string; desktopAlt: string; mobileAlt: string };

const screenshots: Record<PreviewKind, ScreenPair> = {
  operations: {
    desktop: "/software/capturas/rerchar-trazabilidad.webp",
    desktopAlt: "Materiales y trazabilidad en RERCHAR, con actividad de servicios y cierres mensuales",
    mobile: "/software/capturas/rerchar-trazabilidad-movil.webp",
    mobileAlt: "Panel móvil de RERCHAR con cotizaciones, ventas y servicios pendientes",
  },
  laboratory: {
    desktop: "/software/capturas/gm-agenda.webp",
    desktopAlt: "Agenda mensual de GM Especialistas con los equipos programados para revisión",
    mobile: "/software/capturas/gm-agenda-movil.webp",
    mobileAlt: "Agenda móvil de GM Especialistas con las revisiones agrupadas por día",
  },
  reservations: {
    desktop: "/software/capturas/martin-escritorio.webp",
    desktopAlt: "Gestión de traslados de Martín Atacama Transfers en computador",
    mobile: "/software/capturas/martin-movil.webp",
    mobileAlt: "Reservas de Martín Atacama Transfers en celular",
  },
  quotations: {
    desktop: <SolarQuotePreview />,
    desktopAlt: "Multicotizador de SyM Solar Chile con solicitudes de ejemplo",
    mobile: "/software/capturas/sym-solar-movil.webp",
    mobileAlt: "Panel móvil de SyM Solar para administrar los kits, sus precios y su disponibilidad",
  },
  vialoop: {
    desktop: "/software/capturas/vialoop-escritorio.webp",
    desktopAlt: "Panel interno de Vialoop en computador",
    mobile: "/software/capturas/vialoop-movil.webp",
    mobileAlt: "Panel interno de Vialoop en celular",
  },
};

export default function ProjectPreview({ variant }: { variant: PreviewKind }) {
  const screenshot = screenshots[variant];
  return <div className={`${styles.stage} ${styles[variant]}`}>
    <div className={styles.halo} aria-hidden="true" />
    <div className={styles.devices} data-scene="devices">
      <div className={styles.laptop} data-piece="computer">
        <div className={styles.laptopFrame} data-piece="lid">
          <span className={styles.camera} aria-hidden="true" />
          <div className={styles.laptopScreen} data-piece="screen">
            {typeof screenshot.desktop === "string"
              ? <Image src={screenshot.desktop} alt={screenshot.desktopAlt} fill unoptimized sizes="(max-width: 700px) 76vw, (max-width: 1100px) 42vw, 540px" />
              : screenshot.desktop}
          </div>
        </div>
        <div className={styles.laptopBase} aria-hidden="true" />
      </div>
      <div className={styles.phone} data-piece="handset">
        <div className={styles.phoneScreen}>
          <Image src={screenshot.mobile} alt={screenshot.mobileAlt} fill unoptimized sizes="(max-width: 700px) 22vw, 130px" />
        </div>
      </div>
    </div>
  </div>;
}
