import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { recentWebProjects } from "@/lib/web-design-projects";
import styles from "./Hero.module.css";

const featured = recentWebProjects.slice(0, 3);

export default function HeroProjects() {
  const [selected, setSelected] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const project = featured[selected];

  function move(step: number) {
    setSelected(current => (current + step + featured.length) % featured.length);
  }

  return (
    <figure className={styles.showcase} aria-label="Proyectos destacados" aria-roledescription="carrusel">
      <a href={project.href} target="_blank" rel="noopener noreferrer" className={styles.window}
        aria-label={`Visitar ${project.name} (abre en otra pestaña)`}
        onTouchStart={event => {
          const touch = event.touches[0];
          start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={event => {
          if (!start.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.current.x;
          const dy = touch.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
        }}
      >
        <div className={styles.bar}>
          <span className={styles.dots} aria-hidden="true" />
          <span>{new URL(project.href).hostname.replace(/^www\./, "")}</span>
          <ArrowUpRightIcon size={16} aria-hidden="true" />
        </div>
        <div className={styles.preview}>
          {featured.map((item, i) => (
            <Image key={item.href} src={item.image} alt="" fill sizes="(max-width: 680px) 90vw, (max-width: 960px) 620px, (max-width: 1300px) 46vw, 575px"
              fetchPriority={i === 0 ? "high" : "low"} loading={i === 0 ? "eager" : "lazy"} draggable={false}
              data-selected={i === selected || undefined} />
          ))}
        </div>
      </a>
      <figcaption className={styles.caption}>
        <div aria-live="polite" aria-atomic="true">
          <small>{String(selected + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}</small>
          <span>{project.name}</span>
        </div>
        <button type="button" aria-label="Proyecto anterior" onClick={() => move(-1)}><ArrowLeftIcon size={19} aria-hidden="true" /></button>
        <button type="button" aria-label="Proyecto siguiente" onClick={() => move(1)}><ArrowRightIcon size={19} aria-hidden="true" /></button>
      </figcaption>
    </figure>
  );
}
