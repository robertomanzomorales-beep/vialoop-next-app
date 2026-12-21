"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { trackContactLead } from "@/lib/analytics/conversions";
import { WHATSAPP_CONTACT_URL } from "@/lib/contact/whatsapp";
import useScrollReveal from "../useScrollReveal";
import WhatsAppIcon from "../icons/WhatsAppIcon";
import ContactIcon from "./ContactIcon";
import styles from "./ContactForm.module.css";
export type ContactService =
  | "web"
  | "sistema"
  | "seguridad"
  | "google"
  | "material"
  | "hosting"
  | "otro";
const serviceNames: Record<ContactService, string> = {
  web: "Diseño web",
  sistema: "Software a medida",
  seguridad: "Revisión de seguridad de software",
  google: "Google y visibilidad",
  material: "Material comercial",
  hosting: "Hosting y correos",
  otro: "Otra consulta",
};
type Result = {
  status: "idle" | "sending" | "success" | "error";
  message: string;
  requestId?: string;
  confirmationSent?: boolean;
};
export default function ContactForm({
  embedded = false,
  initialService,
  initialMessage,
}: {
  embedded?: boolean;
  initialService?: ContactService;
  initialMessage?: string;
}) {
  const id = useId();
  const [result, setResult] = useState<Result>({ status: "idle", message: "" });
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, "[data-scroll-reveal]", result.status === "success" ? 1 : 0);
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = confirmation.current;
    if (result.status !== "success" || !panel || document.activeElement !== document.body) return;
    panel.focus({ preventScroll: true });
    const rect = panel.getBoundingClientRect();
    const top = document.querySelector("body > header")?.getBoundingClientRect().bottom ?? 0;
    if (rect.top < top || rect.bottom > window.innerHeight) {
      panel.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }, [result.status]);

  const Heading = embedded ? "h2" : "h1";
  const FormHeading = embedded ? "h3" : "h2";
  const securityReview = initialService === "seguridad";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (result.status === "sending") return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    setResult({ status: "sending", message: "" });
    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.get("fullName"),
          email: values.get("email"),
          company: values.get("company"),
          phone: values.get("phone"),
          message: values.get("message"),
          privacyAccepted: values.get("privacyAccepted") === "on",
          website: values.get("website"),
          service: initialService ?? "otro",
        }),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok || !data.ok)
        throw new Error(
          data.message ||
            "No fue posible enviar tu consulta. Intenta nuevamente.",
        );
      trackContactLead(embedded ? "home_contact" : "contact_page", initialService ?? "otro");
      setResult({
        status: "success",
        message: data.message,
        requestId: data.requestId,
        confirmationSent: data.confirmationSent,
      });
    } catch (error) {
      setResult({
        status: "error",
        message:
          error instanceof Error && error.name !== "AbortError"
            ? error.message
            : "El envío está tardando más de lo esperado. Escríbenos a dloayza@vialoop.cl si no recibiste la confirmación.",
      });
    } finally {
      clearTimeout(timeout);
    }
  }
  return (
    <section
      ref={sectionRef}
      id={embedded ? "contacto" : "contacto-vialoop"}
      className={`${styles.section} ${embedded ? styles.embedded : ""}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.container}>
        <div className={styles.intro}>
          <p data-scroll-reveal className={styles.eyebrow}>
            {securityReview ? "SEGURIDAD DE SOFTWARE" : "CONTACTO · VIALOOP"}
          </p>
          <Heading data-scroll-reveal data-scroll-delay="60" id={`${id}-title`}>
            {securityReview ? "Revisemos la seguridad de tu sistema." : "Conversemos de tu proyecto."}
          </Heading>
          <p data-scroll-reveal data-scroll-delay="120">
            {securityReview
              ? "Cuéntanos qué hace tu sistema y qué necesitas revisar. Para empezar basta una descripción general, sin claves ni datos de clientes."
              : "Cuéntanos qué necesitas. Te ayudamos a darle forma y definir cómo avanzar."}
          </p>
          <div data-scroll-reveal data-scroll-delay="180" className={styles.direct}>
            <a href="mailto:dloayza@vialoop.cl">
              <ContactIcon name="mail" />
              <span><small>Correo electrónico</small><strong>dloayza@vialoop.cl</strong></span>
            </a>
            <a href="tel:+56974330586">
              <ContactIcon name="phone" />
              <span><small>Teléfono</small><strong>+56 9 7433 0586</strong></span>
            </a>
            <a className={styles.whatsapp} href={WHATSAPP_CONTACT_URL} target="_blank" rel="noopener noreferrer" data-whatsapp-entry="contact_form">
              <WhatsAppIcon />
              <span><small>Mensaje directo</small><strong><span className={styles.writeTo}>Escribir por </span>WhatsApp</strong></span>
            </a>
            <p className={styles.location}>
              <ContactIcon name="pin" /><span>Desde Calama, para todo Chile.</span>
            </p>
          </div>
        </div>
        <div id={embedded ? undefined : "cotizar"} className={styles.formColumn}>
          {result.status === "success" ? (
            <div ref={confirmation} tabIndex={-1} className={styles.success} role="status" aria-live="polite">
              <span className={styles.successMark} aria-hidden="true">
                <ContactIcon name="check" />
              </span>
              <FormHeading>Gracias por escribirnos.</FormHeading>
              <p>{result.message}</p>
              {result.requestId && (
                <p className={styles.reference}>
                  Referencia: {result.requestId}
                </p>
              )}
              <p>
                Doris, del área comercial, revisará tu consulta para conversar
                contigo sobre el siguiente paso.
              </p>
              <button
                type="button"
                onClick={() => setResult({ status: "idle", message: "" })}
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form
              onSubmit={submit}
              aria-label="Contacto con Vialoop"
              aria-busy={result.status === "sending"}
            >
              <div data-scroll-reveal data-scroll-delay="80" className={styles.formHeading}>
                <FormHeading>Escríbenos</FormHeading>
                <p>* Campos obligatorios</p>
                {initialService && (
                  <span className={styles.context}>
                    <ContactIcon name={securityReview ? "security" : "briefcase"} />
                    {serviceNames[initialService]}
                  </span>
                )}
              </div>
              <div data-scroll-reveal data-scroll-delay="120" className={styles.fields}>
                <label htmlFor={`${id}-name`}>
                  <span className={styles.fieldLabel}>Tu nombre *</span>
                  <span className={styles.control}>
                    <ContactIcon name="user" />
                    <input
                      id={`${id}-name`}
                      name="fullName"
                      autoComplete="name"
                      placeholder="Nombre y apellido"
                      minLength={2}
                      maxLength={120}
                      required
                    />
                  </span>
                </label>
                <label htmlFor={`${id}-email`}>
                  <span className={styles.fieldLabel}>Correo electrónico *</span>
                  <span className={styles.control}>
                    <ContactIcon name="mail" />
                    <input
                      id={`${id}-email`}
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="nombre@empresa.cl"
                      maxLength={180}
                      required
                    />
                  </span>
                </label>
                <label htmlFor={`${id}-company`}>
                  <span className={styles.fieldLabel}>
                    Empresa <small>Opcional</small>
                  </span>
                  <span className={styles.control}>
                    <ContactIcon name="building" />
                    <input
                      id={`${id}-company`}
                      name="company"
                      autoComplete="organization"
                      placeholder="Tu empresa"
                      maxLength={120}
                    />
                  </span>
                </label>
                <label htmlFor={`${id}-phone`}>
                  <span className={styles.fieldLabel}>
                    Teléfono <small>Opcional</small>
                  </span>
                  <span className={styles.control}>
                    <ContactIcon name="phone" />
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="+56 9 1234 5678"
                      maxLength={40}
                    />
                  </span>
                </label>
                <label htmlFor={`${id}-message`} className={styles.full}>
                  <span className={styles.fieldLabel}>
                    <span id={`${id}-message-label`}>
                      {securityReview ? "¿Qué necesitas revisar?" : "¿Qué te gustaría hacer?"} *
                    </span>
                    <small id={`${id}-message-hint`}>Mín. 10 caracteres</small>
                  </span>
                  <span className={styles.control}>
                    <ContactIcon name="message" />
                    <textarea
                      id={`${id}-message`}
                      aria-labelledby={`${id}-message-label`}
                      aria-describedby={`${id}-message-hint`}
                      name="message"
                      defaultValue={initialMessage}
                      placeholder={securityReview
                        ? "Por ejemplo: creamos un portal con IA y queremos verificar que cada cliente vea solo sus documentos."
                        : "Por ejemplo: queremos que nuestros clientes puedan cotizar desde el sitio web."}
                      rows={4}
                      minLength={10}
                      maxLength={2000}
                      required
                    />
                  </span>
                </label>
              </div>
              <label className={styles.honeypot} aria-hidden="true">
                Sitio web
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <label data-scroll-reveal data-scroll-delay="80" className={styles.consent}>
                <input type="checkbox" name="privacyAccepted" required />
                <span>
                  He leído la{" "}
                  <Link
                    href="/politicasprivacidad"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Política de Privacidad
                  </Link>{" "}
                  y autorizo el uso de mis datos para responder esta consulta y
                  enviarme su confirmación.
                </span>
              </label>
              {result.status === "error" && (
                <p role="alert" className={styles.error}>
                  <ContactIcon name="alert" />
                  <span>{result.message}</span>
                </p>
              )}
              <div data-scroll-reveal data-scroll-delay="120" className={styles.submitRow}>
                <button type="submit" disabled={result.status === "sending"}>
                  <ContactIcon
                    name={result.status === "sending" ? "loader" : "send"}
                    className={result.status === "sending" ? styles.spinner : undefined}
                  />
                  {result.status === "sending"
                    ? "Enviando consulta…"
                    : "Enviar consulta"}
                </button>
                <span>
                  Tu consulta llega al área comercial.
                  <br />
                  Te enviamos una confirmación al correo.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
