import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import LandingReveal from "./LandingReveal";
import RecentProjectsCarousel from "./RecentProjectsCarousel";
import { moreWebProjects, recentWebProjects, type WebProject } from "@/lib/web-design-projects";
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
        <span className={styles.visit}>Visitar sitio <ArrowUpRightIcon size={17} aria-hidden="true" /></span>
      </div>
    </a>
  </article>;
}

export default function WebProjects() {
  return <section id="trabajos" className={`${styles.section} ${styles.workSection}`} aria-labelledby="web-projects-title">
    <div className={styles.container}>
      <LandingReveal className={styles.sectionHeading}><div><p className={styles.eyebrow}>PORTAFOLIO WEB</p><h2 id="web-projects-title">Proyectos <em>recientes.</em></h2></div><p>Explora una selección de sitios que diseñamos para empresas de distintos rubros. Cada proyecto se abre en una pestaña nueva.</p></LandingReveal>
      <LandingReveal delay={100}>
      <RecentProjectsCarousel names={recentWebProjects.map(project => project.name)}>
        {recentWebProjects.map(project => <Project key={project.href} project={project} />)}
      </RecentProjectsCarousel>
      </LandingReveal>
      <details className={styles.moreProjects}>
        <summary><span>Más proyectos de Vialoop<small>{moreWebProjects.length} sitios para seguir explorando</small></span><span className={styles.plus} aria-hidden="true" /></summary>
        <div className={styles.archiveGrid}>{moreWebProjects.map(project => <Project key={project.href} project={project} />)}</div>
      </details>
    </div>
  </section>;
}
