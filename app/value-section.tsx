"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ValueSection() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = section.current;
      if (!root) return;
      gsap.from(root.querySelectorAll(".value-line > span"), {
        yPercent: 110, rotate: 3, stagger: 0.18, duration: 1.6, ease: "power4.out",
        scrollTrigger: { trigger: root, start: "top 75%", once: true },
      });
      gsap.from(root.querySelectorAll(".value-reveal"), {
        y: 28, opacity: 0, stagger: 0.18, duration: 1.3, ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 72%", once: true },
      });
      gsap.fromTo(root.querySelector(".value-highlight"), { backgroundSize: "0% 100%" }, {
        backgroundSize: "100% 100%", ease: "none",
        scrollTrigger: { trigger: root, start: "top 65%", end: "center 35%", scrub: 1.8 },
      });
      gsap.from(root.querySelector(".value-rule"), {
        scaleX: 0, transformOrigin: "left", ease: "none",
        scrollTrigger: { trigger: root, start: "top 85%", end: "bottom 90%", scrub: 1.8 },
      });
    }, section);
    return () => media.revert();
  }, []);

  return (
    <section id="percepcao" className="value-section" ref={section} aria-labelledby="value-title">
      <div className="value-top value-reveal"><span className="value-label"><i /> PENSE NISSO</span><span className="value-index">01 / PERCEPÇÃO</span></div>
      <div className="value-grid">
        <div>
          <h2 id="value-title" className="value-title">
            <span className="value-line"><span>A percepção</span></span>
            <span className="value-line"><span>de valor começa</span></span>
            <span className="value-line"><span>pelo <em className="value-highlight">visual.</em></span></span>
          </h2>
          <div className="value-signature value-reveal"><span aria-hidden="true">↗</span><p>Design com intenção.<br /><strong>Presença que faz a diferença.</strong></p></div>
        </div>
        <div className="value-body">
          <p className="value-lead value-reveal">Você pode ter um ótimo serviço, um ótimo produto e potencial para vender muito mais. <strong>Mas seu site transmite isso?</strong></p>
          <p className="value-reveal">Se ele não passa confiança, não valoriza o que você faz e não deixa claro por que escolher sua marca, muita oportunidade fica pelo caminho.</p>
          <p className="value-reveal">Minha missão é fazer seu negócio parecer tão bom quanto ele realmente é. Despertar interesse e aproximar você de quem está pronto para comprar.</p>
          <a className="value-cta budget-button value-reveal" href="https://wa.me/5511956765097?text=Ol%C3%A1%2C%20Kaio!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20um%20site." target="_blank" rel="noopener noreferrer">Vamos valorizar sua marca <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12" /></svg></span></a>
        </div>
      </div>
      <div className="value-rule" />
      <div className="value-footer"><span>ESTRATÉGIA + DESIGN + EXPERIÊNCIA</span><span>FEITO PARA SER LEMBRADO ↗</span></div>
    </section>
  );
}
