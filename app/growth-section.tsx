"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function GrowthSection() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = section.current;
      if (!root) return;
      gsap.from(root.querySelectorAll(".growth-reveal"), {
        y: 45, opacity: 0, duration: 1.4, stagger: 0.16, ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 70%", once: true },
      });
      gsap.fromTo(root.querySelector(".growth-art"), { y: 70, scale: 1.06 }, {
        y: -25, scale: 1, ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.8 },
      });
    }, section);
    return () => media.revert();
  }, []);

  return (
    <section id="resultados" className="growth-section" ref={section} aria-labelledby="growth-title">
      <img className="growth-art" src="/images/growth-wallet.png" alt="Carteira de couro preto com uma nota de cem reais sobre pedra, iluminada em verde-lima" width="1536" height="1024" loading="lazy" />
      <div className="growth-grid" aria-hidden="true"><i /><i /></div>
      <div className="growth-heading growth-reveal">
        <span className="growth-eyebrow">UM NOVO SITE. OUTRO PATAMAR.</span>
        <h2 id="growth-title">Sua empresa pode<br />vender <em>muito mais.</em></h2>
      </div>
      <div className="growth-note growth-note-left growth-reveal"><span className="growth-number">01 / CONFIANÇA</span><p>Mais credibilidade.<br />Desde o primeiro clique.</p></div>
      <div className="growth-note growth-note-right growth-reveal">
        <span className="growth-number">02 / CONVERSÃO</span>
        <p>Menos visitantes perdidos.<br />Mais pessoas virando clientes.</p>
        <a className="growth-cta budget-button" href="https://wa.me/5511956765097?text=Ol%C3%A1%2C%20Kaio!%20Quero%20um%20site%20para%20minha%20empresa." target="_blank" rel="noopener noreferrer">Solicitar orçamento <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12" /></svg></span></a>
      </div>
      <span className="growth-bottom">PRESENÇA DIGITAL COM VALOR REAL.</span>
    </section>
  );
}
