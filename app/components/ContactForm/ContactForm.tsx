"use client";
import { useState } from "react";
import styles from "./ContactForm.module.css";

export default function ContactForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // Opciones de servicio claras
  const services = [
    "Diseño Web / Landing",
    "E-Commerce",
    "Desarrollo a Medida",
    "Automatización",
    "Consultoría",
    "Otro",
  ];

  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  return (
    <section className={styles.contactSection} id="contact">
      <div className={styles.container}>
        {/* --- COLUMNA IZQUIERDA: DATOS DE CONTACTO --- */}
        <div className={styles.infoColumn}>
          <div className={styles.header}>
            <span className={styles.badge}>CONTACTO</span>
            <h2 className={styles.title}>
              Hablemos de <br /> tu proyecto
            </h2>
            <p className={styles.description}>
              Estamos listos para ayudarte a escalar. Podes escribirnos
              directamente a nuestro whatsapp/email o completar el formulario.
            </p>
          </div>

          <div className={styles.contactCards}>
            {/* WHATSAPP */}
            <a
              href="https://wa.me/+5493425364800"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <div className={styles.iconWrapper}>
                {/* Icono simple representativo */}
                <span className={styles.icon}>WA</span>
              </div>
              <div className={styles.cardInfo}>
                <span className={styles.cardLabel}>WhatsApp Directo</span>
                <span className={styles.cardValue}>+54 9 342 536 4800</span>
              </div>
              <span className={styles.arrow}>&rarr;</span>
            </a>

            {/* EMAIL */}
            <a className={styles.card}>
              <div className={`${styles.iconWrapper} ${styles.emailIcon}`}>
                <span className={styles.icon}>@</span>
              </div>
              <div className={styles.cardInfo}>
                <span className={styles.cardLabel}>Correo Electrónico</span>
                <span className={styles.cardValue}>correo@correo.com</span>
              </div>
              <span className={styles.arrow}>&rarr;</span>
            </a>
          </div>

          <div className={styles.metaInfo}>
            <p>Horario de atención: Lun a Vie, 9:00 - 18:00 (GMT-3)</p>
          </div>
        </div>

        {/* --- COLUMNA DERECHA: FORMULARIO --- */}
        <div className={styles.formColumn}>
          <form className={styles.form}>
            {/* GRUPO 1: SERVICIOS */}
            <div className={styles.fieldGroup}>
              <label className={styles.label}>
                ¿Qué servicios te interesan?
              </label>
              <div className={styles.tagsContainer}>
                {services.map((service) => (
                  <button
                    key={service}
                    type="button"
                    className={`${styles.tag} ${
                      selectedServices.includes(service) ? styles.tagActive : ""
                    }`}
                    onClick={() => toggleService(service)}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            {/* GRUPO 2: DATOS PERSONALES */}
            <div className={styles.row}>
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Nombre</label>
                <input
                  type="text"
                  placeholder="Tu nombre completo"
                  className={styles.input}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Email</label>
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className={styles.input}
                />
              </div>
            </div>

            {/* GRUPO 3: MENSAJE */}
            <div className={styles.fieldGroup}>
              <label className={styles.label}>Contanos sobre tu idea</label>
              <textarea
                rows={4}
                placeholder="Qué servicio buscas, inquietudes, etc..."
                className={styles.textarea}
              ></textarea>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
