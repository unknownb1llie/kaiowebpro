"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MissionSection() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const section = root.current;
      if (!section) return;
      gsap.from(section.querySelectorAll(".mission-reveal"), { y: 35, opacity: 0, duration: 1.3, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
      gsap.fromTo(section.querySelector(".mission-art"), { x: 45, scale: 1.04 }, { x: -10, scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.8 } });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section className="mission-section" ref={root} aria-labelledby="mission-title">
      <img className="mission-art" src="/images/mission-ks.png" alt="Mão segurando um emblema de vidro com as iniciais KS iluminado em verde-lima" width="1536" height="1024" />
      <div className="mission-copy"><span className="mission-kicker mission-reveal">SEU OBJETIVO É O PONTO DE PARTIDA.</span><h2 id="mission-title" className="mission-reveal">Meu objetivo é<br />ampliar os seus<br /><em>resultados.</em></h2><p className="mission-reveal">Cada empresa tem um objetivo diferente. Por isso, eu busco entender o que precisa acontecer para o seu investimento fazer sentido — e transformar essa direção em uma presença digital à altura.</p><a className="mission-reveal" href="https://wa.me/5511956765097" target="_blank" rel="noopener noreferrer">Me conte o que você quer conquistar <span aria-hidden="true">↗</span></a></div>
      <div className="mission-signature"><span>KAIO SILVA</span><span>ESTRATÉGIA COM INTENÇÃO. DESIGN COM PERSONALIDADE.</span></div>
    </section>
  );
}
