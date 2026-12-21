import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import LandingReveal from "./LandingReveal";
import RecentProjectsCarousel from "./RecentProjectsCarousel";
import { webProjects, type WebProject } from "@/lib/web-design-projects";
import styles from "./WebDesign.module.css";

function BrowserPreview({ project }: { project: WebProject }) {
  return <div className={styles.browser}>
    <div className={styles.browserBar} aria-hidden="true"><span className={styles.browserDots}><i /><i /><i /></span><span>{new URL(project.href).hostname.replace(/^www\./, "")}</span></div>
    <div className={styles.previewImage}><Image src={project.image} alt={`Vista del sitio web de ${project.name}`} width={1280} height={773} sizes="(max-width: 700px) 95vw, (max-width: 1100px) 48vw, 380px" loading="lazy" /></div>
  </div>;
}

function Project({ project }: { project: WebProject }) {
  return <article className={styles.project}>
    <a href={project.href} target="_blank" rel="noopener noreferrer" className={styles.projectVisual} aria-label={`Visitar el sitio web de ${project.name} (abre en otra pestaña)`}>
      <BrowserPreview project={project} />
      <div className={styles.projectInfo}>
        <div><h3>{project.name}</h3><p className={styles.projectType}>{project.type}</p></div>
        <span className={styles.visit}>Visitar sitio <ArrowRightIcon size={15} aria-hidden="true" /></span>
      </div>
    </a>
  </article>;
}

export default function WebProjects() {
  return <section id="trabajos" className={`${styles.section} ${styles.workSection}`} aria-labelledby="web-projects-title">
    <div id="portafolio-completo" className={styles.container}>
      <LandingReveal className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>PORTAFOLIO WEB</p><h2 id="web-projects-title">Sitios web <em>realizados.</em></h2></div>
        <p>Conoce los sitios que diseñamos para empresas de minería, industria, comercio y servicios.</p>
      </LandingReveal>
      <LandingReveal delay={100}>
        <RecentProjectsCarousel names={webProjects.map(project => project.name)}>
          {webProjects.map(project => <Project key={project.href} project={project} />)}
        </RecentProjectsCarousel>
      </LandingReveal>
    </div>
  </section>;
}
