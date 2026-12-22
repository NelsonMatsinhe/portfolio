import { useRef, useState } from "react";
import Portrait from "./Portrait";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { FiArrowDown, FiCode, FiTerminal, FiArrowUpRight, FiDownload, FiMapPin, FiMenu, FiX } from "react-icons/fi";
import { siteInfo } from "../data";

const navigation = [
  ["#top", "Início"],
  ["#about", "Sobre mim"],
  ["#work", "Projectos"],
  ["#experience", "Experiência"],
  ["#stack", "Tecnologias"],
];

function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header wrap" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menu.current?.focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <a href="#top" className="brand" aria-label="Nelson Matsinhe, início" onClick={() => setOpen(false)}>
        <img src="/portfolio/favicon.svg" width="75" height="40" alt="" />
      </a>
      <button ref={menu} type="button" className="menu-toggle" aria-controls="navigation" aria-expanded={open}
        aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
      <nav id="navigation" aria-label="Navegação principal" className={open ? "is-open" : ""}>
        {navigation.map(([href, title]) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>{title}</a>
        ))}
      </nav>
      <a href="#contact" className="contact-button" onClick={() => setOpen(false)}>Vamos falar <FiArrowUpRight /></a>
    </header>
  );
}

export default function HeroSection() {
  return (
    <section id="top" className="hero" aria-label="Apresentação">
      <Header />
      <div className="hero-main wrap">
        <div className="hero-copy">
          <p className="eyebrow"><FiTerminal aria-hidden="true" />{siteInfo.role}</p>
          <h1>Nelson<br />Matsinhe<span>.</span></h1>
          <p className="intro">Crio aplicações <strong>web e móveis</strong>. Já reuni a gestão de <strong>quatro plataformas</strong> num só painel.</p>
          <div className="actions">
            <a className="button primary" href="#work">Ver projectos <FiArrowDown /></a>
            <a className="button secondary" href="/portfolio/cv/Nelson_Matsinhe_CV.pdf" download>Baixar CV <FiDownload /></a>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="hero-bottom wrap">
        <div className="socials">
          <a href={siteInfo.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={siteInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <a href={siteInfo.social.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          <span className="location"><FiMapPin />{siteInfo.location}</span>
        </div>
        <a className="profile-link" href="#about"><FiCode /> Mais sobre mim <FiArrowDown /></a>
      </div>
    </section>
  );
}
