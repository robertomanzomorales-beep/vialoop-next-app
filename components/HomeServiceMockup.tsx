import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "./NavigationMotion";
import styles from "./HomeServiceMockup.module.css";

type Props = {
  variant: "web" | "software";
  desktop: string;
  desktopAlt: string;
  mobile: string;
  mobileAlt: string;
  client: string;
  href: string;
  caption: string;
};

/** CSS device frames preserve the real desktop and mobile captures. */
export default function HomeServiceMockup({
  variant, desktop, desktopAlt, mobile, mobileAlt, client, href, caption,
}: Props) {
  return (
    <figure className={`${styles.mockup} ${styles[variant]}`}>
      <div className={styles.stage}>
        <div className={styles.light} aria-hidden="true" />
        <div className={styles.devices} data-scene="devices">
          <div className={styles.laptop} data-piece="computer">
            <div className={styles.display} data-piece="lid">
              <span className={styles.camera} aria-hidden="true" />
              <div className={styles.desktopScreen} data-piece="screen">
                <Image
                  src={desktop}
                  alt={desktopAlt}
                  fill
                  sizes="(max-width: 700px) 72vw, (max-width: 1100px) 38vw, 470px"
                  className={styles.desktopImage}
                />
              </div>
            </div>
            <div className={styles.base} aria-hidden="true">
              <span />
            </div>
          </div>
          <div className={styles.phone} data-piece="handset">
            <div className={styles.mobileScreen}>
              <Image
                src={mobile}
                alt={mobileAlt}
                fill
                sizes={variant === "web"
                  ? "(max-width: 700px) 58vw, (max-width: 1100px) 31vw, 350px"
                  : "(max-width: 700px) 24vw, (max-width: 1100px) 13vw, 145px"}
                className={styles.mobileImage}
              />
            </div>
            <span className={styles.speaker} aria-hidden="true" />
          </div>
        </div>
        <span className={styles.ground} aria-hidden="true" />
      </div>
      <figcaption className={styles.caption}>
        <span><strong>{client}</strong>{caption}</span>
        <Link href={href} aria-label={`Ver proyecto de ${client}`}>
          Ver proyecto <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </figcaption>
    </figure>
  );
}
