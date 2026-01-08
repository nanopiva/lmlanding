"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ReactLenis from "lenis/react";
import styles from "./page.module.css";

import ProjectList from "./components/ProjectList/ProjectList";
import ContactIntro from "./components/ContactIntro/ContactIntro";
import ContactForm from "./components/ContactForm/ContactForm";
import Footer from "./components/Footer/Footer";
import ServiceCards from "./components/ServiceCards/ServiceCards";
import IntroServices from "./components/IntroServices/IntroServices";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Outro from "./components/Outro/Outro";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".gsap-card") as HTMLElement[];
      if (cards.length === 0) return;

      ScrollTrigger.refresh();

      ScrollTrigger.create({
        trigger: cards[0],
        start: "top top+=100",
        endTrigger: cards[cards.length - 1],
        end: "bottom bottom",
        pin: ".gsap-intro",
        pinSpacing: false,
      });

      cards.forEach((card, index) => {
        const isLastCard = index === cards.length - 1;
        const cardInner = card.querySelector(".cardInner");

        if (!isLastCard) {
          ScrollTrigger.create({
            trigger: card,
            start: "top top+=100",
            endTrigger: ".gsap-outro",
            end: "top top+=100",
            pin: true,
            pinSpacing: false,
            scrub: 1,
          });

          if (cardInner) {
            gsap.to(cardInner, {
              y: `-${(cards.length - index) * 14}vh`,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top top+=100",
                endTrigger: ".gsap-outro",
                end: "top top+=100",
                scrub: true,
              },
            });
          }
        }
      });
    },
    { scope: container }
  );

  return (
    // 1. ReactLenis envolviendo TODO (root)

    <ReactLenis root>
      <div className={styles.mainWrapper} ref={container}>
        {/* --- FONDO GENERADO POR CSS --- */}

        <div className={styles.backgroundContainer}>
          <div className={styles.layerBlur}></div>
        </div>

        {/* --- CONTENIDO --- */}

        <div className={styles.contentContainer}>
          <div className={styles.container}>
            <Navbar />

            <Hero />
          </div>

          {/* Componentes fuera del container limitado para ocupar ancho completo */}

          <IntroServices />

          <ServiceCards />

          <Outro />

          <ProjectList />

          <ContactIntro />

          <ContactForm />

          <Footer />
        </div>
      </div>
    </ReactLenis>
  );
}
