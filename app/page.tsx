"use client";

import { useEffect, useRef, useState } from "react";
import ValueSection from "./value-section";
import GamingStoreSection from "./gaming-store-section";
import GrowthSection from "./growth-section";
import FullscreenMenu from "./fullscreen-menu";
import SkySection from "./sky-section";
import PortfolioSection from "./portfolio-section";
import ProcessSection from "./process-section";
import BenefitsSection from "./benefits-section";
import VisibilitySection from "./visibility-section";
import MissionSection from "./mission-section";
import FaqSection from "./faq-section";
import { ScrollSmoother } from "gsap/ScrollSmoother";

const DURATION = 1800;

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [imageReady, setImageReady] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (revealed) return;
    const smoother = ScrollSmoother.get();
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    smoother?.paused(true);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      smoother?.paused(false);
    };
  }, [revealed]);

  useEffect(() => {
    // Cached images can finish before React attaches the load handler.
    if (imageRef.current?.complete) setImageReady(true);
  }, []);

  useEffect(() => {
    if (progress !== 100) return;
    // Never leave the introduction stuck if the image event is missed or fails.
    const timer = window.setTimeout(() => setRevealed(true), imageReady ? 150 : 1500);
    return () => window.clearTimeout(timer);
  }, [progress, imageReady]);

  useEffect(() => {
    // The percentage is an introduction; the reveal also waits for the image.
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setProgress(100);
      return;
    }

    let frame: number;
    const start = performance.now();

    function animate(now: number) {
      const elapsed = Math.min((now - start) / DURATION, 1);
      setProgress(Math.floor((1 - Math.pow(1 - elapsed, 2)) * 100));
      if (elapsed < 1) frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
    <main id="inicio" className={`experience${revealed ? " is-revealed" : ""}`} aria-label="KAIO">
      <div className="hero-background">
        <img
          ref={imageRef}
          src="/kaio-background.png"
          alt="Retrato com óculos escuros e iluminação verde neon"
          className="hero-image"
          fetchPriority="high"
          onLoad={() => setImageReady(true)}
          onError={() => setImageReady(true)}
        />
      </div>
      <header className="site-header" inert={!revealed}>
        <nav aria-label="Menu principal">
          <a className="nav-active" href="#inicio" aria-current="page">Início</a>
          <a href="#projetos">Projetos</a>
          <a href="#entrega">Entrega</a>
          <a href="#diferenciais">Diferenciais</a>
        </nav>
        <div className="header-tools">
          <div className="language-selector" aria-label="Idioma">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h12M9 3v2M5 5c1 5 4 8 8 10M13 5c-1 5-4 8-8 10M13 21l4-10 4 10M14.5 17h5" /></svg>
            <span className="language-unavailable" title="Inglês em breve"><img src="/flags/us.svg" width="20" height="20" alt="Estados Unidos — inglês em breve" /></span>
            <span className="language-current" title="Português brasileiro"><img src="/flags/br.svg" width="20" height="20" alt="Brasil — português selecionado" /></span>
          </div>
          <button className={`hamburger${menuOpen ? " is-open" : ""}`} type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="header-dropdown" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
          {menuOpen && <FullscreenMenu onClose={() => setMenuOpen(false)} />}
        </div>
      </header>
      <section className="hero-intro" aria-label="Sites que vendem" inert={!revealed}>
        <h2>FAÇA SUA MARCA TER<br />UM SITE QUE REALMENTE<br />VENDE POR VOCÊ</h2>
        <p>Do primeiro clique à decisão,<br />eu crio sites que valorizam<br />sua marca e geram clientes.</p>
        <div className="hero-actions">
          <a className="budget-button" href="https://wa.me/5511956765097?text=Ol%C3%A1%2C%20Kaio!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20um%20site." target="_blank" rel="noopener noreferrer">Solicitar orçamento <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12" /></svg></span></a>
          <a className="projects-button" href="#projetos">Projetos</a>
        </div>
      </section>
      <section className="hero-copy" aria-label="Projetos do zero">
        <h2>PROJETOS<br />DO ZERO</h2>
        <p>Não uso templates! Odeio isso. Cada projeto nasce da essência da sua marca, pensado para criar uma presença impossível de confundir.</p>
      </section>
      <section className="loading-screen" aria-label="Carregamento" aria-hidden={revealed}>
      <h1 className="wordmark">KAIO</h1>
      <div
        className="percentage"
        role="progressbar"
        aria-label="Carregamento"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        {progress}%
      </div>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      </section>
    </main>
    <GamingStoreSection />
    <ValueSection />
    <GrowthSection />
    <SkySection />
    <PortfolioSection />
    <ProcessSection />
    <BenefitsSection />
    <VisibilitySection />
    <MissionSection />
    <FaqSection />
    </>
  );
}
