"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { buildBudgetUrl } from "./budget-message";

export default function BudgetModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const trigger = (event.target as Element).closest<HTMLAnchorElement>("a.budget-button, a[data-budget]");
      if (!trigger || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      returnFocus.current = trigger;
      setWhatsappUrl("");
      dialog.current?.showModal();
      setOpen(true);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const smoother = ScrollSmoother.get();
    const wasPaused = smoother?.paused();
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    smoother?.paused(true);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      smoother?.paused(Boolean(wasPaused));
      returnFocus.current?.focus({ preventScroll: true });
    };
  }, [open]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = Object.fromEntries(Array.from(data.entries(), ([key, value]) => [key, String(value).trim()]));
    if (!fields.name || !fields.description) return;
    const url = buildBudgetUrl(fields);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <dialog className="budget-modal" ref={dialog} aria-labelledby="budget-title" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button className="budget-modal-close" type="button" aria-label="Fechar formulário" onClick={() => dialog.current?.close()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
      <div className="budget-modal-header"><span>VAMOS TIRAR SUA IDEIA DO PAPEL</span><h2 id="budget-title">Seu próximo site<br />começa <em>aqui.</em></h2><p>Me conte um pouco sobre o projeto. Depois, seguimos a conversa pelo WhatsApp.</p></div>
      <form onSubmit={submit}>
        <div className="budget-form-grid"><label>Seu nome <span>*</span><input autoComplete="name" name="name" required maxLength={100} placeholder="Como posso te chamar?" pattern=".*\S.*" /></label><label>Marca / empresa<input autoComplete="organization" name="company" maxLength={120} placeholder="Nome da sua marca" /></label></div>
        <label>O que você precisa? <span>*</span><select name="project" required defaultValue=""><option value="" disabled>Selecione o tipo de projeto</option><option>Landing page</option><option>Site institucional</option><option>Portfólio</option><option>Redesign de um site</option><option>Outro / preciso de orientação</option></select></label>
        <div className="budget-form-grid"><label>Prazo desejado<select name="deadline" defaultValue=""><option value="">Vamos definir juntos</option><option>O quanto antes</option><option>Em até 30 dias</option><option>De 1 a 2 meses</option><option>Sem pressa, quero planejar</option></select></label><label>Investimento previsto<select name="budget" defaultValue=""><option value="">Quero orientação</option><option>Até R$ 2.000</option><option>R$ 2.000 a R$ 5.000</option><option>R$ 5.000 a R$ 10.000</option><option>Acima de R$ 10.000</option></select></label></div>
        <label>Conte sobre sua ideia <span>*</span><textarea name="description" required maxLength={1800} rows={4} placeholder="O que sua empresa faz? Qual objetivo você quer alcançar com o site?" /></label>
        <button className="budget-submit" type="submit">Continuar no WhatsApp <span aria-hidden="true">↗</span></button>
        <p className="budget-form-note">O WhatsApp abre com a mensagem pronta. Você revisa e toca em enviar.</p>
        {whatsappUrl && <p className="budget-fallback" role="status">A mensagem está pronta. Se o WhatsApp não abriu, <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">abra por aqui ↗</a>.</p>}
      </form>
    </dialog>
  );
}
