"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function GamingStoreSection() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const section = root.current;
      if (!section) return;
      gsap.from(section.querySelectorAll(".gaming-store-reveal"), { y: 35, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 78%", once: true } });
      gsap.from(section.querySelector(".gaming-store-line"), { scaleX: 0, transformOrigin: "left", ease: "none", scrollTrigger: { trigger: section, start: "top 85%", end: "bottom 90%", scrub: 1.2 } });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section id="loja" className="gaming-store-section" ref={root} aria-labelledby="gaming-store-title">
      <div className="gaming-store-top gaming-store-reveal"><span><i /> PARA QUEM VIVE O JOGO</span><span>STORE / DIGITAL EXPERIENCE</span></div>
      <div className="gaming-store-grid">
        <div className="gaming-store-reveal"><h2 id="gaming-store-title">Seu jogo.<br />Seu estilo.<br /><em>Sua próxima escolha.</em></h2><div className="gaming-store-chips"><span>CHEATS</span><span>PLANOS</span><span>COMPATIBILIDADE</span></div></div>
        <div className="gaming-store-body gaming-store-reveal"><span className="gaming-store-small">MENOS DÚVIDA. MAIS CLAREZA.</span><h3>Antes de escolher,<br />conheça cada detalhe.</h3><p>Uma loja de cheats precisa ir além da vitrine. Encontre as informações do produto, confira a compatibilidade com seu jogo e entenda o que está incluído em cada plano.</p><p>Quer conhecer as opções? Consulte o catálogo e tire suas dúvidas antes de decidir.</p><a className="gaming-store-cta" href="https://wa.me/5511956765097?text=Ol%C3%A1!%20Quero%20consultar%20o%20cat%C3%A1logo%20da%20loja%20de%20cheats%20e%20entender%20as%20op%C3%A7%C3%B5es%20dispon%C3%ADveis." target="_blank" rel="noopener noreferrer">Consultar catálogo <span aria-hidden="true">↗</span></a></div>
      </div>
      <div className="gaming-store-line" /><div className="gaming-store-bottom"><span>ESCOLHA COM INFORMAÇÃO.</span><span>01 / EXPLORE AS POSSIBILIDADES ↗</span></div>
    </section>
  );
}
