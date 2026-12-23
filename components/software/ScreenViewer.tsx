"use client";

import Image from "next/image";
import { Monitor, Smartphone, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState, type ReactElement } from "react";
import styles from "./ScreenViewer.module.css";

type Props = {
  name: string;
  desktop: string | ReactElement;
  mobile: string;
  desktopAlt: string;
  mobileAlt: string;
};

export default function ScreenViewer({ name, desktop, mobile, desktopAlt, mobileAlt }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<"desktop" | "mobile" | null>(null);
  const [zoom, setZoom] = useState(false);
  const phone = view === "mobile";
  const screen = phone ? mobile : desktop;

  function select(next: "desktop" | "mobile") {
    setZoom(false);
    setView(next);
  }

  function open() {
    select(window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches ? "mobile" : "desktop");
    dialog.current?.showModal();
  }

  return <>
    <button type="button" className={styles.open} onClick={open} aria-haspopup="dialog">
      <ZoomIn size={16} aria-hidden="true" />
      Ver pantallas<span className="sr-only"> de {name}</span>
    </button>
    <dialog className={styles.viewer} aria-label={`Pantallas de ${name}`} ref={dialog}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onClose={() => setView(null)}>
      <div className={styles.content}>
        <div className={styles.toolbar}>
          <strong>{name}</strong>
          <div className={styles.switcher} role="group" aria-label="Dispositivo">
            <button type="button" aria-pressed={!phone} onClick={() => select("desktop")}>
              <Monitor size={16} aria-hidden="true" />Escritorio
            </button>
            <button type="button" aria-pressed={phone} onClick={() => select("mobile")}>
              <Smartphone size={16} aria-hidden="true" />Celular
            </button>
          </div>
          <div className={styles.tools}>
            <button type="button" aria-label={zoom ? "Ajustar a la ventana" : "Ampliar captura"} title={zoom ? "Ajustar a la ventana" : "Ampliar captura"}
              onClick={() => setZoom(value => !value)}>
              {zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
            </button>
            <button type="button" aria-label="Cerrar vista" onClick={() => dialog.current?.close()}><X size={21} /></button>
          </div>
        </div>
        {view && <div className={styles.scroll} key={view} tabIndex={zoom ? 0 : -1} role="region" aria-label="Captura del sistema">
          <div className={styles.screen} data-phone={phone} data-zoom={zoom}>
            {typeof screen === "string"
              ? <Image fill unoptimized loading="eager" src={screen} alt={phone ? mobileAlt : desktopAlt} />
              : screen}
          </div>
        </div>}
      </div>
    </dialog>
  </>;
}
