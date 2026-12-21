import { ClipboardTextIcon } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { Fragment } from "react";
import styles from "./SecurityExample.module.css";

const checks = [
  {
    id: "permisos",
    label: "Permisos",
    question: "¿Quién puede aprobar la cotización?",
    entries: [
      ["Ventas", "Puede crear y editar borradores"],
      ["Jefatura", "Puede aprobar o rechazar"],
    ],
    evidence: "Permisos por perfil y una prueba que demuestre que Ventas no puede aprobar su propia cotización.",
  },
  {
    id: "historial",
    label: "Historial",
    question: "¿Quién aprobó el monto final?",
    entries: [
      ["14 jun · 09:14", "Ana (Ventas) creó el borrador"],
      ["14 jun · 09:32", "Luis (Jefatura) aprobó $850.000"],
    ],
    evidence: "Registro de la versión aprobada, con la cuenta responsable, la fecha, el monto y el resultado.",
  },
  {
    id: "respaldos",
    label: "Respaldos",
    question: "¿Se puede recuperar la cotización?",
    entries: [
      ["14 jun · 22:00", "Se guardó una copia de respaldo"],
      ["15 jun · 10:00", "Se restauró en un entorno de prueba"],
    ],
    evidence: "Resultado de la prueba de recuperación: se conservan el monto de $850.000 y el registro de aprobación.",
  },
] as const;

export default function SecurityExample() {
  return (
    <fieldset className={styles.example}>
      <legend className="sr-only">Revisa los controles de una cotización de ejemplo</legend>
      <div className={styles.header}>
        <ClipboardTextIcon size={27} weight="duotone" aria-hidden="true" />
        <span>Cotización N.º 1042</span>
        <span className={styles.sample}>Ejemplo</span>
      </div>
      <div className={styles.options}>
        {checks.map(({ id, label, question, entries, evidence }, index) => (
          <Fragment key={id}>
            <input
              className="sr-only"
              type="radio"
              name="control-seguridad"
              id={id}
              defaultChecked={index === 0}
              aria-controls={id + "-ejemplo"}
            />
            <label htmlFor={id}>{label}</label>
            <div id={id + "-ejemplo"} className={styles.panel}>
              <h3>{question}</h3>
              <dl>
                {entries.map(([name, detail]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
              <p><strong>Evidencia</strong>{evidence}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </fieldset>
  );
}
