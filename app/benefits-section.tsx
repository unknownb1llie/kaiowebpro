"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const benefits = [
  { title: "Do zero. De verdade.", text: "Nada de encaixar sua marca em um template. Cada página nasce do seu negócio, dos seus objetivos e de quem você quer alcançar.", image: "/images/benefit-craft.png", alt: "Planeta de obsidiana sendo construído por blocos, com iluminação verde-lima", tag: "CRIAÇÃO AUTORAL" },
  { title: "Seu site. Sua assinatura.", text: "Uma presença que ninguém confunde. Design, ritmo e detalhes pensados para traduzir a personalidade da sua marca.", image: "/images/benefit-identity.png", alt: "Esfera escura com linhas de impressão digital iluminadas em verde-lima", tag: "IDENTIDADE EXCLUSIVA" },
  { title: "Estratégia antes do pixel.", text: "Antes de criar, eu entendo. Seu público, seu mercado e a jornada de quem visita o site guiam cada decisão do projeto.", image: "/images/benefit-strategy.png", alt: "Globo escuro com trajetórias convergentes e pontos luminosos em verde-lima", tag: "DIREÇÃO & PROPÓSITO" },
];

export default function BenefitsSection() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const section = root.current;
      if (!section) return;
      gsap.from(section.querySelector(".benefits-heading"), { y: 35, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 80%", once: true } });
      section.querySelectorAll(".benefit-card").forEach((card, index) => {
        gsap.from(card, { y: 65, opacity: 0, duration: 1.25, delay: index * 0.1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 90%", once: true } });
      });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section id="diferenciais" className="benefits-section" ref={root} aria-labelledby="benefits-title">
      <div className="benefits-heading"><span>O QUE TORNA SEU PROJETO ÚNICO</span><h2 id="benefits-title">Não é só sobre ter um site.<br />É sobre ter <em>o seu.</em></h2><p>Três compromissos que guiam tudo o que eu crio.</p></div>
      <div className="benefits-grid">{benefits.map((benefit, index) => <article className="benefit-card" key={benefit.title}>
        <img src={benefit.image} alt={benefit.alt} width="1024" height="1536" />
        <div className="benefit-copy"><div className="benefit-card-top"><span>0{index + 1}</span><span>{benefit.tag}</span><span aria-hidden="true">↗</span></div><h3>{benefit.title}</h3><p>{benefit.text}</p></div>
        <span className="benefit-bottom" aria-hidden="true">KAIO SILVA / {String(index + 1).padStart(2, "0")}</span>
      </article>)}</div>
      <div className="benefits-footer"><span>SUA MARCA MERECE MAIS QUE O COMUM.</span><a href="https://wa.me/5511956765097" target="_blank" rel="noopener noreferrer">Vamos criar juntos <span>↗</span></a></div>
    </section>
  );
}
