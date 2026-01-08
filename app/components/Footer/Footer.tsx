"use client";
import { useState, useRef, MouseEvent } from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!footerRef.current) return;

    const rect = footerRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <footer
      ref={footerRef}
      className={styles.footer}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        {
          // Pasamos las coordenadas como variables CSS
          "--x": `${position.x}px`,
          "--y": `${position.y}px`,
          "--opacity": opacity,
        } as React.CSSProperties
      }
    >
      {/* CAPA DE LUZ (FLASHLIGHT) */}
      <div className={styles.flashlight}></div>

      <div className={styles.container}>
        <div className={styles.topSection}>
          {/* LOGO / BRAND */}
          <div className={styles.brandColumn}>
            <h2 className={styles.logo}>M&L AGENCY</h2>
            <p className={styles.tagline}>
              Servicios web <br /> & Sistemas automatizados.
            </p>
          </div>

          {/* LINKS DE NAVEGACIÓN */}
          <div className={styles.linksColumn}>
            <h3 className={styles.colTitle}>Explorar</h3>
            <ul className={styles.linkList}>
              <li>
                <a href="#hero">Inicio</a>
              </li>
              <li>
                <a href="#services">Servicios</a>
              </li>
              <li>
                <a href="#projects">Proyectos</a>
              </li>
            </ul>
          </div>

          {/* SOCIALS */}
          <div className={styles.linksColumn}>
            <h3 className={styles.colTitle}>Conectar</h3>
            <ul className={styles.linkList}>
              <li>
                <a href="#" target="_blank">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" target="_blank">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" target="_blank">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottomSection}>
          <p>© 2026 M&L Agency. Todos los derechos reservados.</p>
          <div className={styles.legalLinks}>
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
