"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  ["Briefing", "Primeiro, eu escuto. Entendo sua marca, seu momento e o que o site precisa transformar no seu negócio."],
  ["Imersão", "Organizo as ideias e desenho a estratégia: conteúdo, referências e uma direção que faz sentido para você."],
  ["Criação", "A estratégia ganha forma em uma experiência única. Design e desenvolvimento, feitos do zero para sua marca."],
  ["Apresentação", "Você conhece a primeira versão. Conversamos sobre cada detalhe e refinamos o que for necessário."],
  ["Otimização", "Velocidade, responsividade e os últimos testes. Tudo ajustado para uma experiência fluida em qualquer tela."],
  ["Entrega", "Seu site no ar, revisado e pronto para receber visitantes. Uma nova fase da sua presença digital começa aqui."],
];

export default function ProcessSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({ desktop: "(min-width: 801px)", mobile: "(max-width: 800px)", motion: "(prefers-reduced-motion: no-preference)" }, (context) => {
      const section = root.current;
      if (!section || !context.conditions?.motion) return;
      const cards = section.querySelectorAll<HTMLElement>(".process-step");
      const line = section.querySelector<SVGPathElement>(context.conditions.desktop ? ".process-path-desktop .process-line-fill" : ".process-path-mobile .process-line-fill");
      const length = line?.getTotalLength() ?? 1;
      if (line) gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      cards.forEach(card => { card.classList.add("process-pending"); card.classList.remove("process-active"); });
      const timeline = gsap.timeline({ scrollTrigger: {
        trigger: section, start: "top 78%", end: "bottom 75%", scrub: 0.65,
      } });
      if (line) timeline.to(line, { strokeDashoffset: 0, duration: 5, ease: "none" }, 0);
      cards.forEach((card, index) => {
        const positions = context.conditions?.desktop ? [0, 0.79, 1.58, 3.42, 4.21, 5] : [0, 1, 2, 3, 4, 5];
        timeline.to(card, { "--step-fill": 1, duration: 0.3, ease: "none" }, positions[index]);
      });
      return () => { cards.forEach(card => { card.classList.remove("process-pending"); card.style.removeProperty("--step-fill"); }); };
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section className="process-section" id="entrega" ref={root} aria-labelledby="process-title">
      <div className="process-heading"><div><span className="process-kicker">CLAREZA EM CADA ETAPA</span><h2 id="process-title">Da primeira conversa<br />ao seu site <em>no ar.</em></h2></div><p>Seis passos. Uma direção:<br /><strong>fazer sua marca ir além.</strong></p></div>
      <div className="process-map">
        <svg className="process-path-desktop" viewBox="0 0 1200 500" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M40 38H1140Q1180 38 1180 78V248Q1180 288 1140 288H40" /><path className="process-line-fill" d="M40 38H1140Q1180 38 1180 78V248Q1180 288 1140 288H40" /></svg>
        <svg className="process-path-mobile" viewBox="0 0 50 1200" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M25 20V1180" /><path className="process-line-fill" d="M25 20V1180" /></svg>
        <ol className="process-steps">{steps.map(([title, description], index) => <li className={`process-step process-step-${index + 1}`} key={title}><div className="process-circle"><span>{String(index + 1).padStart(2, "0")}</span><span className="process-circle-fill" aria-hidden="true" /></div><div className="process-content"><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
      </div>
      <div className="process-footnote"><span>SEM COMPLICAÇÃO. SEM SURPRESAS.</span><a href="https://wa.me/5511956765097" target="_blank" rel="noopener noreferrer">Vamos dar o primeiro passo <span>↗</span></a></div>
    </section>
  );
}
