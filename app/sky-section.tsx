"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const indicators = [
  { value: "100%", label: "Projetos personalizados" },
  { value: "0", label: "Templates prontos" },
  { value: "1:1", label: "Contato direto comigo" },
  { value: "∞", label: "Possibilidades para sua marca" },
];

export default function SkySection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const section = root.current;
      if (!section) return;
      gsap.from(section.querySelectorAll(".sky-stat"), {
        y: 30, opacity: 0, stagger: 0.12, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 80%", once: true },
      });
      gsap.fromTo(section.querySelector(".sky-image"), { yPercent: 8, scale: 1.12 }, {
        yPercent: -6, scale: 1, ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 2 },
      });
      const counter = { value: 0 };
      const number = section.querySelector(".sky-stat-number");
      gsap.to(counter, { value: 100, duration: 2, ease: "power2.out", onUpdate: () => { if (number) number.textContent = `${Math.round(counter.value)}%`; }, scrollTrigger: { trigger: section, start: "top 75%", once: true } });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section className="sky-section" ref={root} aria-label="Uma presença digital sem limites">
      <div className="sky-stats">
        {indicators.map(({ value, label }, index) => <div className="sky-stat" key={label}><span className="sky-stat-value" aria-label={value}><span className={index === 0 ? "sky-stat-number" : undefined} aria-hidden="true">{value}</span></span><p>{label}</p></div>)}
      </div>
      <div className="sky-landscape"><img className="sky-image" src="/images/lime-clouds.png" alt="Nuvens brancas em camadas sobre um céu verde-lima que surge do fundo preto" width="1536" height="1024" loading="eager" /><div className="sky-caption"><span>O PRÓXIMO NÍVEL</span><p>é só o começo.</p></div></div>
    </section>
  );
}
