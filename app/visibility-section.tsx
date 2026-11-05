"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function VisibilitySection() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const section = root.current;
      if (!section) return;
      gsap.from(section.querySelectorAll(".visibility-reveal"), { y: 40, opacity: 0, stagger: 0.15, duration: 1.25, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
      gsap.fromTo(section.querySelector(".visibility-art"), { scale: 1.09, xPercent: 2 }, { scale: 1, xPercent: 0, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.8 } });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section className="visibility-section" id="visibilidade" ref={root} aria-labelledby="visibility-title">
      <div className="visibility-heading visibility-reveal"><span>DESIGN QUE ATRAI. ESTRUTURA QUE CONECTA.</span><h2 id="visibility-title">Mais espaço para sua marca.<br /><em>Mais motivos para escolher você.</em></h2><p>Um site bonito chama atenção. Uma estrutura bem pensada ajuda sua empresa a ser encontrada. Design, desempenho e boas práticas de SEO trabalham juntos desde o início.</p></div>
      <div className="visibility-panel visibility-reveal">
        <img className="visibility-art" src="/images/visibility-glass.png" alt="Esculturas de vidro translúcido com luz verde-lima ascendente" width="1536" height="1024" />
        <div className="visibility-copy"><span className="visibility-label">PRESENÇA COM DIREÇÃO ↗</span><h3>Não basta estar online.<br />É preciso <em>ser encontrado.</em></h3><p>Da criação do zero à estrutura de SEO: cada detalhe pensado para aproximar sua marca das pessoas certas.</p><ul><li>Estrutura clara para os buscadores</li><li>Velocidade e experiência em qualquer tela</li><li>Conteúdo com intenção e personalidade</li></ul><a href="https://wa.me/5511956765097?text=Ol%C3%A1%2C%20Kaio!%20Quero%20melhorar%20a%20presen%C3%A7a%20digital%20da%20minha%20marca." target="_blank" rel="noopener noreferrer">Quero dar esse próximo passo <span aria-hidden="true">↗</span></a></div>
        <span className="visibility-panel-note">ESTRATÉGIA / DESIGN / DESENVOLVIMENTO</span>
      </div>
      <div className="visibility-bottom"><span>SEU NEGÓCIO, EM EVIDÊNCIA.</span><span>KAIO SILVA — WEB DESIGN & DESENVOLVIMENTO</span></div>
    </section>
  );
}
