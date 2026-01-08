import styles from "./Outro.module.css";

export default function Outro() {
  return (
    // Mantenemos "gsap-outro" para la animación existente
    <section className={`${styles.outro} gsap-outro`}>
      <div className={styles.container}>
        <span className={styles.label}>Casos de Éxito</span>
        <h1 className={styles.h1Outro}>
          IDEAS QUE SE VUELVEN <br /> REALIDAD
        </h1>
      </div>
    </section>
  );
}
