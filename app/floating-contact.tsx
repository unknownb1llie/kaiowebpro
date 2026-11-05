"use client";

import { createPortal } from "react-dom";

export default function FloatingContact() {
  return createPortal(
    <aside className="floating-contact" aria-label="Contato com Kaio Silva">
      <a className="floating-logo" href="#inicio" aria-label="Kaio Silva — início"><img src="/kaio-silva-logo.svg" alt="" width="42" height="36" /></a>
      <a className="budget-button floating-budget" href="https://wa.me/5511956765097?text=Ol%C3%A1%2C%20Kaio!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20um%20site." target="_blank" rel="noopener noreferrer">Solicitar orçamento <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12" /></svg></span></a>
    </aside>, document.body,
  );
}
