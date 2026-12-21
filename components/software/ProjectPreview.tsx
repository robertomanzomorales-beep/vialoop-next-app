import Image from "next/image";
import type { ReactElement } from "react";
import type { SoftwareVariant } from "@/lib/software-projects";
import SolarQuotePreview from "./SolarQuotePreview";
import styles from "./ProjectPreview.module.css";

type PreviewKind = SoftwareVariant | "vialoop";

const screenshots: Record<PreviewKind, { name: string; desktop: string | ReactElement; mobile: string; mobileAlt?: string }> = {
  operations: { name: "RERCHAR", desktop: "/software/capturas/rerchar-escritorio.webp", mobile: "/software/capturas/rerchar-movil.webp" },
  laboratory: { name: "GM Especialistas", desktop: "/software/capturas/gm-escritorio.webp", mobile: "/software/capturas/gm-movil.webp" },
  reservations: { name: "Martín Atacama Transfers", desktop: "/software/capturas/martin-escritorio.webp", mobile: "/software/capturas/martin-movil.webp" },
  quotations: {
    name: "SyM Solar Chile",
    desktop: <SolarQuotePreview />,
    mobile: "/software/capturas/sym-solar-movil.webp",
    mobileAlt: "Panel móvil de SyM Solar para administrar los kits, sus precios y su disponibilidad",
  },
  vialoop: { name: "Vialoop", desktop: "/software/capturas/vialoop-escritorio.webp", mobile: "/software/capturas/vialoop-movil.webp" },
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
              ? <Image src={screenshot.desktop} alt={`Software de ${screenshot.name} en computador`} fill sizes="(max-width: 700px) 76vw, (max-width: 1100px) 42vw, 540px" />
              : screenshot.desktop}
          </div>
        </div>
        <div className={styles.laptopBase} aria-hidden="true" />
      </div>
      <div className={styles.phone} data-piece="handset">
        <div className={styles.phoneScreen}>
          <Image src={screenshot.mobile} alt={screenshot.mobileAlt ?? `Software de ${screenshot.name} en celular`} fill sizes="(max-width: 700px) 22vw, 130px" />
        </div>
        <span className={styles.phoneNotch} aria-hidden="true" />
      </div>
    </div>
  </div>;
}
