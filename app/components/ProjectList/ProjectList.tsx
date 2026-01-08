"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProjectList.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    name: "MutualDesk",
    category: "Web App / Realtime",
    img: "/assets/project-1.jpeg",
  },
  {
    name: "Lumen",
    category: "E-Commerce Simulation",
    img: "/assets/project-2.jpeg",
  },
  {
    name: "CyC Soluciones",
    category: "Landing Page Corporativa",
    img: "/assets/project-3.jpeg",
  },
  {
    name: "Koble",
    category: "Servicios & Portfolio",
    img: "/assets/project-4.jpeg",
  },
];

export default function ProjectList() {
  const container = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);

  useGSAP(
    () => {
      const items = gsap.utils.toArray(".project-item") as HTMLElement[];

      items.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top center+=100",
          end: "bottom center+=100",
          onEnter: () => setActiveProject(index),
          onEnterBack: () => setActiveProject(index),
        });
      });
    },
    { scope: container }
  );

  return (
    <section className={styles.wrapper} ref={container}>
      {/* COLUMNA IZQUIERDA: LISTA SCROLLEABLE */}
      <div className={styles.listContainer}>
        {projects.map((project, index) => (
          <div
            key={index}
            className={`project-item ${styles.projectItem} ${
              activeProject === index ? styles.active : ""
            }`}
          >
            <h2 className={styles.projectName}>{project.name}</h2>
            <p className={styles.projectCategory}>{project.category}</p>
          </div>
        ))}
      </div>

      {/* COLUMNA DERECHA: IMAGEN FIJA (STICKY) */}
      <div className={styles.imageContainer}>
        {projects.map((project, index) => (
          <div
            key={index}
            className={styles.imageWrapper}
            style={{
              opacity: activeProject === index ? 1 : 0,
              visibility: activeProject === index ? "visible" : "hidden",
            }}
          >
            <img
              src={project.img || "/placeholder.svg"}
              alt={project.name}
              className={styles.projectImg}
            />
            <div className={styles.overlay}></div>
          </div>
        ))}
      </div>
    </section>
  );
}
