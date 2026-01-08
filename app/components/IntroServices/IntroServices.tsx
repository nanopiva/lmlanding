import styles from "./IntroServices.module.css";

export default function IntroServices() {
  return (
    // Mantenemos "gsap-intro" para la animación existente
    <section className={`${styles.intro} gsap-intro`}>
      <div className={styles.container}>
        <span className={styles.label}>Nuestras Capacidades</span>
        <h1 className={styles.h1Intro}>
          POTENCIAMOS TU VISIÓN <br /> CON TECNOLOGÍA
        </h1>
      </div>
    </section>
  );
}
