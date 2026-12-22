import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import Link from "@/components/NavigationMotion";
import { testimonials } from "@/lib/testimonials";
import { webProjects } from "@/lib/web-design-projects";
import LandingReveal from "./LandingReveal";
import styles from "./WebTestimonials.module.css";

const stories = [
  { author: "Horacio Martínez", project: "Power Diesel SPA" },
  { author: "Vanesa Castillo Panta", project: "Transportes Castillo SPA" },
].map(({ author, project }) => ({
  review: testimonials.find(item => item.name === author),
  site: webProjects.find(item => item.name === project),
}));

export default function WebTestimonials() {
  return (
    <section id="testimonios-web" className={styles.section} aria-labelledby="web-stories-title">
      <div className={styles.container}>
        <LandingReveal className={styles.heading}>
          <p>Testimonios</p>
          <h2 id="web-stories-title">Así fue trabajar <em>con Vialoop.</em></h2>
        </LandingReveal>
        <div className={styles.stories}>
          <LandingReveal motion="left" className={styles.featured}>
            <article>
              <span className={styles.stars} role="img" aria-label="Calificación de cinco estrellas">★★★★★</span>
              <blockquote>
                “Desde el diseño hasta la producción audiovisual, incluyendo las tomas con dron y la fotografía profesional, el equipo logró plasmar exactamente lo que necesitábamos para representar a nuestra empresa.”
              </blockquote>
              <footer>
                <span className={styles.portrait}>
                  <Image src="/osvaldo-testimonio-poster.webp" alt="" width={90} height={160} unoptimized />
                </span>
                <div><strong>Osvaldo</strong>GM Especialistas en Calibración</div>
                <Link href="/#experiencia-clientes" className={styles.video} aria-label="Ver testimonio en video de Osvaldo">
                  <Play size={14} aria-hidden="true" /> Ver testimonio
                </Link>
              </footer>
            </article>
          </LandingReveal>
          <div className={styles.otherStories}>
            {stories.map(({ review, site }, index) => review && (
              <LandingReveal key={review.name} delay={index * 100 + 100} motion="right">
                <article>
                  <blockquote>“{review.quote}”</blockquote>
                  <footer>
                    <div><strong>{review.name}</strong>{site?.name ?? review.detail}</div>
                    {site && (
                      <a href={site.href} target="_blank" rel="noopener noreferrer"
                        aria-label={`Visitar sitio de ${site.name} (abre en otra pestaña)`}>
                        Visitar sitio <ArrowRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </footer>
                </article>
              </LandingReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
