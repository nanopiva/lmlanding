"use client";
import styles from "./ServiceCards.module.css";

// Interfaz actualizada
interface CardProps {
  title: string;
  copy: string;
  index: number;
  color: string;
  textColor: string;
}

const Card = ({ title, copy, index, color, textColor }: CardProps) => {
  return (
    <div className={`${styles.card} gsap-card`} id={`card-${index + 1}`}>
      <div
        className={`${styles.cardInner} cardInner`}
        style={{
          // --- CAMBIO CLAVE AQUÍ ---

          // 1. FONDO SÓLIDO: Necesario para tapar la carta de abajo (Opacidad total)
          backgroundColor: "#050505",

          // 2. EFECTO VIDRIO TINTADO: Usamos un gradiente sutil del color de la carta
          backgroundImage: `
            radial-gradient(circle at 0% 0%, ${color}15 0%, transparent 50%), 
            linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 100%)
          `,

          // 3. BORDE NEÓN: Usamos el color para iluminar el borde sutilmente
          borderColor: color,

          // 4. RESPLANDOR INTERNO: Un toque extra de "vidrio"
          boxShadow: `inset 0 0 30px -10px ${color}20`,

          // 5. TEXTO: Ahora forzamos blanco siempre (o lo que venga en textColor)
          color: "#ffffff",
        }}
      >
        <div className={styles.cardContent}>
          <h1 className={styles.h1}>{title}</h1>
          <p>{copy}</p>
        </div>
        <div className={styles.cardImg}>
          <img src={`/assets/card-${index + 1}.jpeg`} alt={title} />
        </div>
      </div>
    </div>
  );
};

// DATOS ACTUALIZADOS:
// Mantenemos los colores neón, pero ahora se usan para el "Glow" y no para el fondo sólido.
const cardsData = [
  {
    title: "LANDING PAGES",
    copy: "Diseño de alto impacto optimizado para conversión.",
    color: "#00fff2", // Cyan Neón
    textColor: "#ffffff",
  },
  {
    title: "E-COMMERCES",
    copy: "Tiendas online escalables que venden 24/7.",
    color: "#8a2be2", // Violeta Neón
    textColor: "#ffffff",
  },
  {
    title: "AUTOMATIZACIONES",
    copy: "Integramos IA para ahorrarte horas de trabajo.",
    color: "#ff00ff", // Magenta Neón
    textColor: "#ffffff",
  },
  {
    title: "WORKSHOPS",
    copy: "Capacitaciones para tu equipo in-house.",
    color: "#ffffff", // Blanco
    textColor: "#ffffff",
  },
];

export default function ServiceCards() {
  return (
    <section className={`${styles.cards} gsap-cards-container`}>
      {cardsData.map((card, index) => (
        <Card key={index} {...card} index={index} />
      ))}
    </section>
  );
}
