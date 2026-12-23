import Image from "next/image";
import type { SoftwareVariant } from "@/lib/software-projects";
import styles from "./ProjectPreview.module.css";

type PreviewKind = SoftwareVariant | "vialoop";

type ScreenPair = { desktop: string; mobile: string; desktopAlt: string; mobileAlt: string };

const screenshots: Record<PreviewKind, ScreenPair> = {
  operations: {
    desktop: "/software/miniaturas/rerchar.webp",
    desktopAlt: "Materiales y trazabilidad en RERCHAR, con actividad de servicios y cierres mensuales",
    mobile: "/software/miniaturas/rerchar-movil.webp",
    mobileAlt: "Panel móvil de RERCHAR con cotizaciones, ventas y servicios pendientes",
  },
  laboratory: {
    desktop: "/software/miniaturas/gm.webp",
    desktopAlt: "Agenda mensual de GM Especialistas con los equipos programados para revisión",
    mobile: "/software/miniaturas/gm-movil.webp",
    mobileAlt: "Agenda móvil de GM Especialistas con las revisiones agrupadas por día",
  },
  reservations: {
    desktop: "/software/miniaturas/martin.webp",
    desktopAlt: "Gestión de traslados de Martín Atacama Transfers en computador",
    mobile: "/software/miniaturas/martin-movil.webp",
    mobileAlt: "Reservas de Martín Atacama Transfers en celular",
  },
  quotations: {
    desktop: "/software/miniaturas/sym.webp",
    desktopAlt: "Multicotizador de SyM Solar Chile con solicitudes de ejemplo",
    mobile: "/software/miniaturas/sym-movil.webp",
    mobileAlt: "Panel móvil de SyM Solar para administrar los kits, sus precios y su disponibilidad",
  },
  vialoop: {
    desktop: "/software/miniaturas/vialoop.webp",
    desktopAlt: "Panel interno de Vialoop en computador",
    mobile: "/software/miniaturas/vialoop-movil.webp",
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
            <Image src={screenshot.desktop} alt={screenshot.desktopAlt} fill unoptimized />
          </div>
        </div>
        <div className={styles.laptopBase} aria-hidden="true" />
      </div>
      <div className={styles.phone} data-piece="handset">
        <div className={styles.phoneScreen}>
          <Image src={screenshot.mobile} alt={screenshot.mobileAlt} fill unoptimized />
        </div>
      </div>
    </div>
  </div>;
}
