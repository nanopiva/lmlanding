"use client";

import React, { useEffect } from "react";
import Script from "next/script";
import styles from "./Hero.module.css";

// Wrapper tipado para el custom element <spline-viewer>
type SplineViewerProps = React.HTMLAttributes<HTMLElement> & {
  url?: string;
  "loading-anim-type"?: string;
};

const SplineViewer: React.FC<SplineViewerProps> = (props) =>
  React.createElement("spline-viewer", props);

export default function Hero() {
  // Script para borrar el logo de Spline (sin usar any)
  useEffect(() => {
    const interval = setInterval(() => {
      const viewer = document.querySelector<HTMLElement>("spline-viewer");
      const logo = viewer?.shadowRoot?.querySelector<HTMLElement>("#logo");

      if (logo) {
        logo.remove();
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Script
        type="module"
        src="https://unpkg.com/@splinetool/viewer@1.12.29/build/spline-viewer.js"
        strategy="afterInteractive"
      />

      <section className={styles.heroWrapper}>
        <div className={styles.heroContent}>
          {/* Tag: Algo que defina su rubro rápidamente */}
          <div className={styles["tag-box"]}>
            <div className={styles.tag}>DISEÑO & AUTOMATIZACIÓN</div>
          </div>

          {/* Título: Promesa de valor (Corto y potente) */}
          <h1>
            Llevamos tu negocio <br />
            <span className={styles.textHighlight}>AL SIGUIENTE NIVEL</span>
          </h1>

          {/* Descripción: Explicación simple del beneficio (Sin tecnicismos) */}
          <p className={styles.description}>
            Creamos experiencias digitales que conectan con tus clientes y
            sistemas inteligentes que trabajan por vos. Menos estrés operativo,
            más resultados reales.
          </p>

          {/* Botones: Llamados a la acción claros */}
          <div className={styles.buttons}>
            {/* Botón secundario: Ver portfolio */}
            <a href="#projects" className={styles["btn-get-started"]}>
              Ver Proyectos &gt;
            </a>
            {/* Botón primario: Contacto/Venta */}
            <a href="#contact" className={styles["btn-signing-main"]}>
              Hablemos &gt;
            </a>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <SplineViewer
            className={styles.splineCanvas}
            url="https://prod.spline.design/NC5SFTr38AYpELeQ/scene.splinecode"
            loading-anim-type="spinner-small-dark"
          />
        </div>
      </section>
    </>
  );
}
