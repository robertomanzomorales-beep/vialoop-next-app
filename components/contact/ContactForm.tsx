"use client";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { trackContactLead } from "@/lib/analytics/conversions";
import { contactPhone } from "@/lib/contact/phone";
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

const copy = {
  web: {
    title: ["Conversemos", "de tu sitio web."],
    intro: "Cuéntanos qué ofrece tu empresa y qué quieres que tus clientes puedan hacer desde tu sitio.",
    heading: "Cotiza tu sitio web",
    question: "¿Qué necesitas en tu sitio?",
    example: "Queremos mostrar nuestro catálogo y recibir solicitudes de cotización por WhatsApp.",
  },
  sistema: {
    title: ["¿Qué proceso", "quieres simplificar?"],
    intro: "Cuéntanos cómo trabaja tu equipo hoy y dónde pierde tiempo. Te ayudamos a definir qué conviene automatizar primero.",
    heading: "Cotiza tu software",
    question: "¿Cómo te gustaría trabajar?",
    example: "Hoy usamos planillas. Queremos saber qué órdenes siguen pendientes y quién está a cargo de cada una.",
  },
  seguridad: {
    title: ["Revisemos la seguridad", "de tu sistema."],
    intro: "Cuéntanos qué hace tu sistema y qué necesitas revisar. Para empezar basta una descripción general, sin claves ni datos de clientes.",
    heading: "Revisión de seguridad",
    question: "¿Qué necesitas revisar?",
    example: "Creamos un portal con IA y queremos verificar que cada cliente vea solo sus documentos.",
  },
  hosting: {
    title: ["Hosting y correo", "para tu empresa."],
    intro: "Cuéntanos si ya tienes un dominio, dónde está alojado tu sitio y cuántas personas usan el correo.",
    heading: "Hosting y correos",
    question: "¿Qué servicios necesitas?",
    example: "Queremos trasladar el sitio y mantener nuestras direcciones de correo.",
  },
  google: {
    title: ["¿Qué buscas", "conseguir en Google?"],
    intro: "Cuéntanos qué servicios quieres promocionar, a qué clientes quieres llegar y en qué ciudades trabajas.",
    heading: "Presencia en Google",
    question: "¿Qué quieres promocionar?",
    example: "Queremos recibir más consultas por arriendo de maquinaria en Antofagasta.",
  },
  material: {
    title: ["¿Qué quieres mostrar", "de tu empresa?"],
    intro: "Cuéntanos quién verá el material, en qué formato lo necesitas y para qué fecha.",
    heading: "Material comercial",
    question: "¿Qué pieza necesitas?",
    example: "Necesitamos una presentación de nuestros servicios para enviar a clientes.",
  },
  otro: {
    title: ["Conversemos", "de tu proyecto."],
    intro: "Cuéntanos qué necesitas. Doris, de nuestro equipo comercial, te contactará para preparar tu propuesta.",
    heading: "Escríbenos",
    question: "¿Qué te gustaría hacer?",
    example: "Queremos renovar nuestro sitio y ofrecer reservas en línea.",
  },
};

type Field = "fullName" | "email" | "phone" | "message" | "privacyAccepted";
type Errors = Partial<Record<Field, string>>;
type ProjectOption = {
  id: string;
  name: string;
  image: string;
  detail: string;
  href?: string;
  message?: string;
};

function suggestedMessage(project?: ProjectOption) {
  if (!project) return "";
  return project.message ?? "Me gustaría cotizar un sitio similar para mi empresa. ¿Qué necesitan para preparar una propuesta?";
}

function validate(values: FormData, messageLimit: number) {
  const read = (field: Field) => String(values.get(field) ?? "").trim();
  const errors: Errors = {};
  if (read("fullName").length < 2) errors.fullName = "Escribe tu nombre con al menos dos letras.";
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(read("email"))) {
    errors.email = "Escribe un correo válido, por ejemplo nombre@empresa.cl.";
  }
  const phone = read("phone");
  if (!phone) errors.phone = "Ingresa tu teléfono de contacto.";
  else if (!contactPhone(phone)) errors.phone = "Usa 9 dígitos para Chile o incluye el código de país con +.";
  if (read("message").length < 10) errors.message = "Cuéntanos un poco más, al menos 10 caracteres.";
  if (read("message").length > messageLimit) errors.message = `Acorta tu mensaje a ${messageLimit} caracteres para incluir la referencia.`;
  if (!values.has("privacyAccepted")) errors.privacyAccepted = "Acepta la política de privacidad para enviar tu consulta.";
  return errors;
}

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
  portfolio,
}: {
  embedded?: boolean;
  initialService?: ContactService;
  initialMessage?: string;
  portfolio?: { initial: string; options: ProjectOption[] };
}) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Result>({ status: "idle", message: "" });
  const [selectedId, setSelectedId] = useState(portfolio?.initial ?? "");
  const selected = portfolio?.options.find(item => item.id === selectedId);
  const suggestion = initialMessage ?? suggestedMessage(selected);
  const referenceLine = selected ? `Proyecto de referencia: ${selected.name}\n\n` : "";
  const messageLimit = 2000 - referenceLine.length;
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function changeProject(next: string) {
    const project = portfolio?.options.find(item => item.id === next);
    const field = messageRef.current;
    // Only replace the suggestion itself, never a draft typed by the visitor.
    if (field && field.value === suggestion) field.value = suggestedMessage(project);
    setSelectedId(next);
    const url = new URL(window.location.href);
    const param = initialService === "web" ? "referencia" : "proceso";
    if (project) url.searchParams.set(param, project.id);
    else url.searchParams.delete(param);
    window.history.replaceState(null, "", url);
  }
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
  const content = copy[initialService ?? "otro"];
  const quote = initialService === "web" || initialService === "sistema";

  function fieldProps(field: Field) {
    return {
      name: field,
      id: `${id}-${field}`,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined,
    };
  }

  function fieldError(field: Field) {
    return errors[field] && (
      <span id={`${id}-${field}-error`} className={styles.fieldError}>{errors[field]}</span>
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (result.status === "sending") return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const invalid = validate(values, messageLimit);
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      setResult({ status: "idle", message: "" });
      requestAnimationFrame(() => {
        const control = form.elements.namedItem(first);
        if (control instanceof HTMLElement) control.focus();
      });
      return;
    }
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
          message: referenceLine + values.get("message"),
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
      className={`${styles.section} ${embedded ? styles.embedded : styles.standalone}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.container}>
        <div className={styles.intro}>
          <p data-scroll-reveal className={styles.eyebrow}>
            {initialService === "seguridad" ? "SEGURIDAD DE SOFTWARE" : "CONTACTO · VIALOOP"}
          </p>
          <Heading data-scroll-reveal data-scroll-delay="60" id={`${id}-title`}>
            {embedded ? content.title.join(" ") : <>
              <span>{content.title[0]}</span>{" "}<em>{content.title[1]}</em>
            </>}
          </Heading>
          <p data-scroll-reveal data-scroll-delay="120">
            {content.intro}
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
        <div id="cotizar" className={styles.formColumn}>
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
                Doris, de nuestro equipo comercial, revisará tu consulta y se pondrá en contacto contigo.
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
              noValidate
              onChange={event => {
                if (Object.keys(errors).length) setErrors(validate(new FormData(event.currentTarget), messageLimit));
              }}
              aria-label="Contacto con Vialoop"
              aria-busy={result.status === "sending"}
            >
              <div data-scroll-reveal data-scroll-delay="80" className={styles.formHeading}>
                <FormHeading>{content.heading}</FormHeading>
                <p>* Campos obligatorios</p>
              </div>
              {portfolio && (
                <div className={styles.projectPicker} data-scroll-reveal data-scroll-delay="100">
                  <div className={styles.pickerHeading}>
                    <span>Proyecto de referencia</span>
                    <label>
                      {selected ? "Cambiar" : "Elegir proyecto"} <ChevronDown size={14} aria-hidden="true" />
                      <select value={selectedId} aria-label="Elegir proyecto de referencia"
                        disabled={result.status === "sending"} onChange={event => changeProject(event.target.value)}>
                        <option value="">Sin referencia</option>
                        {portfolio.options.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                      </select>
                    </label>
                  </div>
                  <div role="status" aria-atomic="true">
                    {selected && <div className={styles.chosen} key={selected.id}>
                      <Image src={selected.image} alt="" width={216} height={122}
                        className={selected.href ? styles.sitePreview : styles.systemLogo} />
                      <div>
                        <strong>{selected.name}</strong>
                        <p>{selected.detail}</p>
                        {selected.href && (
                          <a href={selected.href} target="_blank" rel="noopener noreferrer"
                            aria-label={`Visitar el sitio de ${selected.name} en otra pestaña`}>Visitar sitio</a>
                        )}
                      </div>
                    </div>}
                  </div>
                </div>
              )}
              <div data-scroll-reveal data-scroll-delay="120" className={styles.fields}>
                <div className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor={`${id}-fullName`}>Tu nombre *</label>
                  <span className={styles.control}>
                    <ContactIcon name="user" />
                    <input
                      {...fieldProps("fullName")}
                      autoComplete="name"
                      placeholder="Nombre y apellido"
                      minLength={2}
                      maxLength={120}
                      required
                    />
                  </span>
                  {fieldError("fullName")}
                </div>
                <div className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor={`${id}-email`}>Correo electrónico *</label>
                  <span className={styles.control}>
                    <ContactIcon name="mail" />
                    <input
                      {...fieldProps("email")}
                      type="email"
                      autoComplete="email"
                      placeholder="nombre@empresa.cl"
                      maxLength={180}
                      required
                    />
                  </span>
                  {fieldError("email")}
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${id}-phone`} className={styles.fieldLabel}>Teléfono de contacto *</label>
                  <span className={styles.control}>
                    <ContactIcon name="phone" />
                    <input
                      {...fieldProps("phone")}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+56 9 1234 5678"
                      maxLength={40}
                      required
                      onBlur={({ currentTarget }) => {
                        const parsed = contactPhone(currentTarget.value);
                        if (parsed) currentTarget.value = parsed.label;
                      }}
                    />
                  </span>
                  {fieldError("phone")}
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${id}-company`} className={styles.fieldLabel}>Empresa <small>(opcional)</small></label>
                  <span className={styles.control}>
                    <ContactIcon name="building" />
                    <input
                      id={`${id}-company`}
                      name="company"
                      autoComplete="organization"
                      placeholder="Nombre de la empresa"
                      maxLength={120}
                    />
                  </span>
                </div>
                <div className={`${styles.field} ${styles.full}`}>
                  <div className={styles.messageLabel}>
                    <label htmlFor={`${id}-message`} className={styles.fieldLabel}>
                      {content.question} *
                    </label>
                    {!errors.message && (
                      <small id={`${id}-message-hint`} className={styles.hint}>
                        {suggestion ? "Puedes editar este mensaje." : "Mínimo 10 caracteres."}
                      </small>
                    )}
                  </div>
                  <span className={styles.control}>
                    <ContactIcon name="message" />
                    <textarea
                      {...fieldProps("message")}
                      ref={messageRef}
                      defaultValue={suggestion}
                      placeholder={content.example}
                      rows={3}
                      minLength={10}
                      maxLength={messageLimit}
                      required
                      aria-describedby={errors.message ? `${id}-message-error` : `${id}-message-hint`}
                    />
                  </span>
                  {fieldError("message")}
                </div>
              </div>
              <label className={styles.honeypot} aria-hidden="true">
                Sitio web
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <div data-scroll-reveal data-scroll-delay="80" className={styles.consent}>
                <label>
                  <input {...fieldProps("privacyAccepted")} type="checkbox" required />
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
                {fieldError("privacyAccepted")}
              </div>
              {result.status === "error" && (
                <p role="alert" className={styles.error}>
                  <ContactIcon name="alert" />
                  <span>{result.message}</span>
                </p>
              )}
              <div className={styles.submitRow}>
                <button type="submit" disabled={result.status === "sending"}>
                  <ContactIcon
                    name={result.status === "sending" ? "loader" : "send"}
                    className={result.status === "sending" ? styles.spinner : undefined}
                  />
                  {result.status === "sending"
                    ? "Enviando consulta…"
                    : quote ? "Solicitar propuesta" : "Enviar consulta"}
                </button>
                <span>Recibirás una confirmación por correo.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
