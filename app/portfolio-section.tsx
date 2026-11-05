"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  { name: "Átrio", category: "ARQUITETURA & INTERIORES", image: "/images/project-atrio.png", description: "Uma presença editorial para uma arquitetura que merece ser sentida.", tags: ["Direção de arte", "Web design", "Conceito"], color: "#e4ded1" },
  { name: "Vortex", category: "ESTRATÉGIA & PERFORMANCE", image: "/images/project-vortex.png", description: "Uma experiência de impacto para marcas prontas para entrar em outra órbita.", tags: ["Identidade digital", "Landing page", "Conceito"], color: "#dad5ef" },
];

export default function PortfolioSection() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      root.current?.querySelectorAll(".portfolio-reveal").forEach((item) => {
        gsap.from(item, { y: 55, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 88%", once: true } });
      });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section id="projetos" className="portfolio-section" ref={root} aria-labelledby="portfolio-title">
      <div className="portfolio-kicker portfolio-reveal"><span><i /> SELEÇÃO CRIATIVA</span><span>PORTFÓLIO / 2026</span></div>
      <div className="portfolio-heading portfolio-reveal"><h2 id="portfolio-title">Ideias que saem<br />do <em>lugar-comum.</em></h2><div><p>Estratégia no ponto de partida.<br />Personalidade em cada detalhe.</p><span>PROJETOS CONCEITUAIS · MARCAS FICTÍCIAS</span></div></div>
      <div className="portfolio-grid">
        {projects.map((project, index) => <article className="portfolio-card portfolio-reveal" key={project.name}>
          <button className="portfolio-visual" style={{ background: project.color }} onClick={() => { setSelected(index); dialog.current?.showModal(); }} aria-label={`Ampliar projeto conceitual ${project.name}`}><img src={project.image} alt={`Design do site conceitual ${project.name}`} width="1536" height="1024" /><span className="portfolio-view">EXPLORAR CONCEITO <span>↗</span></span><span className="portfolio-concept">CONCEITO / 0{index + 1}</span></button>
          <div className="portfolio-meta"><div><span className="portfolio-category">{project.category}</span><h3>{project.name}<span>®</span></h3></div><span className="portfolio-year">2026 ↗</span></div>
          <p className="portfolio-description">{project.description}</p><div className="portfolio-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </article>)}
      </div>
      <div className="portfolio-end"><p>O próximo projeto pode ser <strong>o seu.</strong></p><a href="https://wa.me/5511956765097" target="_blank" rel="noopener noreferrer">Vamos tirar sua ideia do papel <span>↗</span></a></div>
      <dialog className="project-dialog" ref={dialog} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}><button className="project-close" onClick={() => dialog.current?.close()} aria-label="Fechar prévia">FECHAR ×</button><img src={projects[selected].image} alt={`Prévia ampliada do conceito ${projects[selected].name}`} /><p>{projects[selected].name} — projeto conceitual para uma marca fictícia.</p></dialog>
    </section>
  );
}
