"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SiteFooter() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const footer = root.current;
      if (!footer) return;
      gsap.from(footer.querySelectorAll(".footer-reveal"), { y: 35, opacity: 0, stagger: 0.1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: footer, start: "top 85%", once: true } });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <footer className="site-footer" ref={root} id="contato">
      <div className="footer-top footer-reveal"><span className="footer-availability"><i /> BOAS IDEIAS COMEÇAM COM UMA CONVERSA.</span><a href="#inicio" className="footer-back">VOLTAR AO TOPO <span aria-hidden="true">↑</span></a></div>
      <div className="footer-invitation footer-reveal"><h2>Sua próxima fase<br />começa com <em>um oi.</em></h2><a className="footer-talk" href="https://wa.me/5511956765097?text=Ol%C3%A1%2C%20Kaio!%20Vamos%20conversar%20sobre%20meu%20pr%C3%B3ximo%20site%3F" target="_blank" rel="noopener noreferrer"><span>VAMOS CONVERSAR</span><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M10 38 38 10M10 10h28v28" /></svg></a></div>
      <div className="footer-directory footer-reveal"><a href="#inicio" className="footer-brand" aria-label="Kaio Silva — início"><img src="/kaio-silva-logo.svg" alt="" width="43" height="36" /><span>Design com intenção.<br />Sites com personalidade.</span></a><nav aria-label="Links do rodapé"><a href="#projetos">Projetos</a><a href="#entrega">Como funciona</a><a href="#diferenciais">Diferenciais</a><a href="#faq">FAQ</a></nav><a className="footer-phone" href="https://wa.me/5511956765097" target="_blank" rel="noopener noreferrer"><span>DIRETO COMIGO</span>+55 (11) 95676-5097 ↗</a></div>
      <div className="footer-wordmark" aria-label="Kaio Silva"><span aria-hidden="true">KAIO SILVA<span className="footer-asterisk">✳</span></span></div>
      <div className="footer-legal"><span>© 2026 KAIO SILVA. TODOS OS DIREITOS RESERVADOS.</span><span>ESTRATÉGIA. DESIGN. DESENVOLVIMENTO.</span><span>FEITO PARA IR ALÉM ↗</span></div>
    </footer>
  );
}
