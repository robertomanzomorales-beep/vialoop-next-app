import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import SiteLink from "../NavigationMotion";
import LandingReveal from "./LandingReveal";
import RecentProjectsCarousel from "./RecentProjectsCarousel";
import { sectors, webProjects, type WebProject } from "@/lib/web-design-projects";
import styles from "./WebDesign.module.css";

function BrowserPreview({ project, domain }: { project: WebProject; domain: string }) {
  return <div className={styles.browser}>
    <div className={styles.browserBar} aria-hidden="true"><span className={styles.browserDots}><i /><i /><i /></span><span>{domain}</span></div>
    <div className={styles.previewImage}><Image src={project.image} alt={`Vista del sitio web de ${project.name}`} width={1280} height={720} sizes="auto, (max-width: 700px) 95vw, (max-width: 1100px) 48vw, 380px" loading="lazy" /></div>
  </div>;
}

function Project({ project }: { project: WebProject }) {
  const domain = new URL(project.href).hostname.replace(/^www\./, "");
  return <article className={styles.project}>
    <BrowserPreview project={project} domain={domain} />
    <div className={styles.projectInfo}>
      <h3>{project.name}</h3>
      <p className={styles.projectType}>{project.type}</p>
      <p className={styles.projectDescription}>{project.description}</p>
      <div className={styles.projectActions}>
        <a href={project.href} target="_blank" rel="noopener noreferrer" className={styles.visit}
          aria-label={`Visitar el sitio web de ${project.name} (abre en otra pestaña)`}>
          Visitar sitio <ArrowRightIcon size={15} aria-hidden="true" />
        </a>
        <SiteLink className={styles.quoteProject} prefetch={false} href={`/contacto?servicio=web&referencia=${domain}#cotizar`}
          aria-label={`Cotizar un sitio similar al de ${project.name}`}>Cotizar uno similar</SiteLink>
      </div>
    </div>
  </article>;
}

export default function WebProjects() {
  return <section id="trabajos" className={`${styles.section} ${styles.workSection}`} aria-labelledby="web-projects-title">
    <div id="portafolio-completo" className={styles.container}>
      <LandingReveal className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>PORTAFOLIO WEB</p><h2 id="web-projects-title">Sitios web <em>realizados.</em></h2></div>
        <p>Busca por empresa o rubro en el portafolio completo. Si un sitio se parece a lo que necesitas, úsalo como referencia para cotizar.</p>
      </LandingReveal>
      <LandingReveal delay={100}>
        <RecentProjectsCarousel sectors={sectors} projects={webProjects.map(({ name, sector, type, href, description, portfolioOnly }) => ({
          name, sector, type, href, description, portfolioOnly,
        }))}>
          {webProjects.map(project => <Project key={project.href} project={project} />)}
        </RecentProjectsCarousel>
      </LandingReveal>
    </div>
  </section>;
}
