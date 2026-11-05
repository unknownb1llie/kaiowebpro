"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ScrollSmoother } from "gsap/ScrollSmoother";

const links = [["Início", "inicio"], ["Projetos", "projetos"], ["Entrega", "entrega"], ["Diferenciais", "diferenciais"]];

export default function FullscreenMenu({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const root = document.getElementById("smooth-wrapper");
    const previousInert = root?.inert ?? false;
    if (root) root.inert = true;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const smoother = ScrollSmoother.get();
    smoother?.paused(true);
    dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    return () => {
      document.documentElement.style.overflow = overflow;
      smoother?.paused(false);
      if (root) root.inert = previousInert;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  function navigate(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    onClose();
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const smoother = ScrollSmoother.get();
      if (smoother) smoother.scrollTo(target, true, "top top");
      else target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  }

  return createPortal(
    <div className="fullscreen-menu" id="header-dropdown" ref={dialog} role="dialog" aria-modal="true" aria-label="Navegação" onKeyDown={(event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const focusable = dialog.current?.querySelectorAll<HTMLElement>("button, a[href]");
      if (!focusable?.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }}>
      <svg className="menu-contours" viewBox="0 0 1400 1000" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1">
          <path d="M-100 550C170 70 260-180 540 40S620 500 920 280 1180-60 1510 190" />
          <path d="M-100 650C160 170 280-70 500 100S630 590 940 370 1210 30 1510 300" />
          <path d="M-80 770C190 290 270 60 470 190S680 670 990 460 1250 180 1510 410" />
          <path d="M-80 910C220 430 340 360 430 490S200 790 430 1060" />
          <path d="M-30 1060C250 580 320 500 350 600S230 870 520 1070" />
          <path d="M580 1100C350 720 650 680 780 610S1100 420 1160 700 950 1070 1390 1130" />
          <path d="M700 1100C450 790 730 740 850 660S1030 540 1060 730 960 1010 1230 1100" />
        </g>
      </svg>
      <div className="menu-top"><span>KAIO<span className="menu-dot">®</span></span><button type="button" onClick={onClose} aria-label="Fechar menu"><span>FECHAR</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m5 5 14 14M19 5 5 19" /></svg></button></div>
      <nav className="menu-large-links" aria-label="Navegação principal">
        {links.map(([label, id], index) => <a key={id} href={`#${id}`} aria-current={(window.location.hash || "#inicio") === `#${id}` ? "location" : undefined} style={{ animationDelay: `${100 + index * 65}ms` }} onClick={(event) => navigate(event, id)}><span>{label}</span><svg className="menu-strike" viewBox="0 0 400 28" preserveAspectRatio="none" aria-hidden="true"><path d="M0 9H120C145 9 138 23 165 23H198C223 23 215 9 244 9H400" /></svg></a>)}
      </nav>
      <div className="menu-seal"><span>↗</span><p>DESIGN COM INTENÇÃO.<br />PRESENÇA COM PERSONALIDADE.</p></div>
      <footer className="menu-bottom"><a href="https://wa.me/5511956765097" target="_blank" rel="noopener noreferrer">VAMOS CRIAR ALGO ÚNICO ↗</a><span>KAIO / DESIGN & DESENVOLVIMENTO</span></footer>
    </div>, document.body,
  );
}
