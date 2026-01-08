// app/components/Navbar/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(id);
    } else {
      const element = document.querySelector(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Links centrales (Sacamos contacto de acá para dejarlo destacado a la derecha)
  const navLinks = [
    { name: "Servicios", id: "#services" },
    { name: "Proyectos", id: "#projects" },
    { name: "Contacto", id: "#contacto" }, //
  ];

  return (
    <nav className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      {/* IZQUIERDA: Logo */}
      <div className={styles.logoContainer} onClick={scrollToTop}>
        <span className={styles.logoText}>M&L AGENCY</span>
        <div className={styles.logoDot}></div>
      </div>

      {/* CENTRO: Enlaces */}
      <div className={styles.navLinks}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.id}
            className={styles.link}
            onClick={(e) => handleScrollTo(e, link.id)}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* DERECHA: CTA */}
      <div className={styles.ctaWrapper}>
        {/* CAMBIA AQUÍ LA CLASE: styles.btnOption1, styles.btnOption2 o styles.btnOption3 */}
        <button className={styles.btnOption3}>CONTACTO</button>
      </div>
    </nav>
  );
}
