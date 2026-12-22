import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { FiArrowUpRight, FiCheck, FiCopy, FiMail, FiPhone } from "react-icons/fi";
import { siteInfo } from "../data";
import Reveal from "./Reveal";

function CopyEmail() {
  const [feedback, setFeedback] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteInfo.email);
      setFeedback("Copiado");
    } catch {
      const address = document.getElementById("email-address");
      if (address) window.getSelection()?.selectAllChildren(address);
      setFeedback("Copia o endereço seleccionado");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFeedback(""), 2600);
  }

  return (
    <button type="button" className="copy-email" aria-label="Copiar e-mail" title="Copiar e-mail" onClick={copy}>
      {feedback === "Copiado" ? <FiCheck /> : <FiCopy />}
      <span role="status">{feedback}</span>
    </button>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-shell">
        <Reveal className="contact-panel">
          <div className="contact-intro">
            <p className="eyebrow">05 — Contactos</p>
            <h2 id="contact-title">Vamos conversar<span>.</span></h2>
            <p>Tens um projecto em mente ou uma oportunidade de trabalho? Conta-me como posso ajudar.</p>
            <div className="contact-profiles">
              <a href={siteInfo.social.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub <FiArrowUpRight /></a>
              <a href={siteInfo.social.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn /> LinkedIn <FiArrowUpRight /></a>
            </div>
            <svg className="contact-lines" viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden="true">
              {Array.from({ length: 21 }, (_, i) => (
                <path key={i} d={`M-15 ${34 + i * 6} C178 ${-82 + i * 7} 275 ${225 - i * 8} 620 ${30 + i * 7}`} />
              ))}
            </svg>
          </div>
          <div className="contact-methods">
            <div className="email-row">
              <a href={`mailto:${siteInfo.email}`}>
                <span className="method-icon"><FiMail /></span>
                <span><small>E-mail</small><strong id="email-address">{siteInfo.email}</strong></span>
                <FiArrowUpRight />
              </a>
              <CopyEmail />
            </div>
            <a href={siteInfo.social.whatsapp} target="_blank" rel="noreferrer">
              <span className="method-icon"><FaWhatsapp /></span>
              <span><small>WhatsApp</small><strong>Enviar mensagem</strong></span>
              <FiArrowUpRight />
            </a>
            <a href={`tel:${siteInfo.phone.replace(/\s+/g, "")}`}>
              <span className="method-icon"><FiPhone /></span>
              <span><small>Telefone</small><strong>{siteInfo.phone}</strong></span>
              <FiArrowUpRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
