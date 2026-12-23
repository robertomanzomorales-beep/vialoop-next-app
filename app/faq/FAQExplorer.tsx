"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Search, X } from "lucide-react";
import Link, { useSiteNavigation } from "@/components/NavigationMotion";
import styles from "./faq.module.css";

type Item = {
  question: string;
  answer: string;
  keywords?: string;
  link?: { href: string; label: string };
};

export type Topic = { id: string; title: string; items: Item[] };

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function Question({ item, expanded }: { item: Item; expanded: boolean }) {
  return (
    <details className={styles.question} open={expanded}>
      <summary>{item.question}<span className={styles.toggle} aria-hidden="true" /></summary>
      <div className={styles.answer}>
        <p>{item.answer}</p>
        {item.link && <Link href={item.link.href}>{item.link.label}<ArrowRight size={15} aria-hidden="true" /></Link>}
      </div>
    </details>
  );
}

function Topics({ topics }: { topics: Topic[] }) {
  const [active, setActive] = useState(topics[0].id);
  const navigate = useSiteNavigation();

  useEffect(() => {
    const sections = topics.map(({ id }) => document.getElementById(id)).filter(section => section !== null);
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= 136);
      setActive(current?.id ?? topics[0].id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [topics]);

  return (
    <>
      <nav className={styles.index} aria-label="Temas de las preguntas frecuentes">
        <p>Explora por tema</p>
        {topics.map(topic => (
          <a key={topic.id} href={`#${topic.id}`} aria-current={active === topic.id ? "location" : undefined}>
            {topic.title}<ArrowRight size={15} aria-hidden="true" />
          </a>
        ))}
      </nav>
      <div className={styles.jump}>
        <select value="" aria-label="Ir a un tema" onChange={event => navigate(`#${event.target.value}`)}>
          <option value="" disabled>Ir a un tema</option>
          {topics.map(topic => <option key={topic.id} value={topic.id}>{topic.title}</option>)}
        </select>
        <ChevronDown size={17} aria-hidden="true" />
      </div>
    </>
  );
}

export default function FAQExplorer({ topics }: { topics: Topic[] }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const search = normalize(query);
  const words = search.split(" ").filter(word => !/^(el|la|los|las|en|una?|de|del|que|es|para|mi|y)$/.test(word));
  const matches = search ? topics.flatMap(topic => topic.items.filter(item => {
    const text = normalize([item.question, item.answer, item.keywords, topic.title].join(" ")).split(" ");
    return words.length > 0 && words.every(word => text.some(token => token.startsWith(word)));
  })) : [];
  const summary = matches.length === 0 ? "Sin resultados" : matches.length === 1 ? "1 resultado" : `${matches.length} resultados`;

  function clear() {
    setQuery("");
    input.current?.focus();
  }

  return (
    <>
      <header className={styles.hero}>
        <p data-scroll-reveal className={styles.eyebrow}>Centro de ayuda</p>
        <h1 data-scroll-reveal data-scroll-delay="60">Preguntas <em>frecuentes.</em></h1>
        <form className={styles.search} data-scroll-reveal data-scroll-delay="120" role="search"
          onSubmit={event => {
            event.preventDefault();
            results.current?.focus({ preventScroll: true });
            results.current?.scrollIntoView({ block: "start" });
          }}>
          <Search size={19} aria-hidden="true" />
          <input ref={input} type="search" value={query} aria-label="Buscar en las preguntas y respuestas"
            placeholder="Buscar por tema o palabra clave" aria-controls="preguntas"
            onChange={event => setQuery(event.target.value)}
            onKeyDown={event => { if (event.key === "Escape" && query) clear(); }} />
          {query && <button type="button" aria-label="Limpiar búsqueda" onClick={clear}><X size={17} aria-hidden="true" /></button>}
        </form>
        <span role="status" className="sr-only">{search ? summary : ""}</span>
      </header>

      <div className={styles.paper}>
        <div className={styles.container} id="preguntas">
          <aside className={styles.sidebar} data-scroll-reveal data-scroll-delay="150">
            {!search ? <Topics topics={topics} /> :
              <button className={styles.reset} onClick={clear}><X size={16} aria-hidden="true" /> Ver todas las preguntas</button>}
            <div className={styles.contact}>
              <p>¿Tienes otra pregunta?</p>
              <Link href="/contacto">Habla con Doris <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </aside>
          <div className={styles.list} ref={results} tabIndex={-1} data-scroll-reveal data-scroll-delay="200">
            {search ? (
              <section aria-labelledby="resultados">
                <h2 id="resultados">{summary}</h2>
                {matches.length ? matches.map(item => (
                  <Question key={item.question} item={item} expanded={matches.length === 1} />
                )) : (
                  <p className={styles.empty}>Prueba con una palabra como «dominio», «pagos» o «soporte», o <Link href="/contacto">envíanos tu pregunta</Link>.</p>
                )}
              </section>
            ) : topics.map((topic, i) => (
              <section key={topic.id} id={topic.id} aria-labelledby={`${topic.id}-titulo`}>
                <h2 id={`${topic.id}-titulo`}>{topic.title}</h2>
                {topic.items.map((item, j) => (
                  <Question key={item.question} item={item} expanded={i === 0 && j === 0} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
