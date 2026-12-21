"use client";

import { useRef } from "react";
import BrandMarquee from "./BrandMarquee";
import useScrollReveal from "./useScrollReveal";
import styles from "./ServiceTools.module.css";

const toolRows = [
  [
    ["react", "React"],
    ["nextdotjs", "Next.js"],
    ["typescript", "TypeScript"],
    ["tailwindcss", "Tailwind CSS"],
    ["supabase", "Supabase"],
    ["postgresql", "PostgreSQL"],
    ["vercel", "Vercel"],
    ["github", "GitHub"],
  ],
  [
    ["googleanalytics", "Google Analytics"],
    ["googleads", "Google Ads"],
    ["googlemybusiness", "Google Business"],
    ["adobeillustrator", "Illustrator"],
    ["adobephotoshop", "Photoshop"],
    ["canva", "Canva"],
  ],
];

export default function ServiceTools() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section id="herramientas" ref={sectionRef} className={styles.tools} aria-labelledby="herramientas-title">
      <div className={styles.container}>
        <header data-scroll-reveal className={styles.header}>
          <p className={styles.eyebrow}>Herramientas del estudio</p>
          <h2 id="herramientas-title">Con qué diseñamos y desarrollamos en Vialoop.</h2>
          <p className={styles.description}>Usamos React y Next.js para construir sitios y sistemas, Illustrator para diseñar y Google Analytics para medir las visitas.</p>
        </header>
        <div data-scroll-reveal data-scroll-delay="100">
          <BrandMarquee label="Logos de herramientas" rows={toolRows.map(row => row.map(([slug, name]) => ({
            name, src: `/technology/${slug}.svg`, width: 29, height: 29, showName: true,
          })))} />
        </div>
      </div>
    </section>
  );
}
