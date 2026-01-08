import styles from "./ContactIntro.module.css";

export default function ContactIntro() {
  return (
    <section className={`${styles.intro} gsap-contact-intro`}>
      <div className={styles.container}>
        {/* Label técnico y limpio */}
        <span className={styles.label}>INICIAR PROYECTO</span>

        {/* Título claro y directo */}
        <h1 className={styles.h1Intro}>
          TRABAJEMOS <br /> JUNTOS
        </h1>
      </div>
    </section>
  );
}
