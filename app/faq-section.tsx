"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const questions = [
  ["Por onde começamos?", "Pela conversa. Você me conta sobre seu negócio, seus objetivos e o momento da sua marca. A partir disso, defino o escopo e preparo uma proposta alinhada ao que o projeto precisa."],
  ["Meu site será feito do zero?", "Sim. O projeto é pensado para sua marca: estrutura, visual e experiência. Não uso um template pronto para encaixar seu negócio. As ferramentas e a implementação são escolhidas de acordo com o que faz sentido para o site."],
  ["Quanto custa e qual é o prazo?", "O investimento e o prazo dependem do número de páginas, das funcionalidades e dos materiais necessários. Esses pontos ficam definidos na proposta antes de começarmos, para você saber o que está contratando e como será a entrega."],
  ["O site funciona bem no celular?", "Sim. O layout é adaptado para celular, tablet e desktop. Navegação, leitura e interações são pensadas para cada tela, com atenção ao desempenho e à acessibilidade."],
  ["Preciso ter textos, fotos e domínio?", "Se você já tiver esses materiais, ótimo: eles entram no planejamento. Se ainda não tiver, identificamos juntos o que falta e combinamos o que será necessário produzir ou contratar. Domínio, hospedagem e serviços externos são alinhados na proposta."],
  ["O site vai aparecer no Google?", "O projeto pode incluir estrutura e boas práticas de SEO para facilitar a leitura pelos buscadores. Posições no Google dependem também de conteúdo, concorrência e trabalho contínuo; o escopo de SEO é combinado conforme seus objetivos."],
  ["E depois que o site estiver no ar?", "Na entrega, alinhamos as orientações de uso e os próximos passos. Manutenção, atualizações e suporte contínuo podem ser combinados conforme sua necessidade, com condições definidas na proposta."],
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      root.current?.querySelectorAll(".faq-row, .faq-intro").forEach(item => {
        gsap.from(item, { y: 28, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 92%", once: true } });
      });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section id="faq" className="faq-section" ref={root} aria-labelledby="faq-title">
      <div className="faq-intro"><span className="faq-kicker">SEM PONTAS SOLTAS / FAQ</span><h2 id="faq-title">Boas perguntas.<br /><em>Respostas claras.</em></h2><p>Antes do primeiro passo,<br />vamos tirar as dúvidas do caminho.</p><div className="faq-orbit" aria-hidden="true"><span>?</span><i /><i /></div><a className="faq-contact" href="https://wa.me/5511956765097" target="_blank" rel="noopener noreferrer">Sua pergunta é outra?<span>Vamos conversar ↗</span></a></div>
      <div className="faq-list"><div className="faq-list-label"><span>O QUE VOCÊ QUER SABER?</span><span>07 RESPOSTAS</span></div>{questions.map(([question, answer], index) => <article className={`faq-row${open === index ? " faq-open" : ""}`} key={question}><h3><button id={`faq-question-${index}`} type="button" aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}><span className="faq-number">{String(index + 1).padStart(2, "0")}</span><span className="faq-question">{question}</span><span className="faq-toggle" aria-hidden="true"><i /><i /></span></button></h3><div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} inert={open !== index} aria-hidden={open !== index}><div><p>{answer}</p></div></div></article>)}<div className="faq-list-end"><span>CLAREZA ANTES. CONFIANÇA DURANTE.</span><span aria-hidden="true">↙</span></div></div>
    </section>
  );
}
