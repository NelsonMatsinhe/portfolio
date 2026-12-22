import { useEffect, useRef, useState } from "react";
import Portrait from "./Portrait";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { FiArrowDown, FiCode, FiTerminal, FiLayout, FiServer, FiSmartphone, FiArrowUpRight, FiDownload, FiMapPin, FiMenu, FiX } from "react-icons/fi";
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
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 0);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <header className={`site-header wrap${scrolled ? " is-scrolled" : ""}`} onKeyDown={(event) => {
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
          <dl className="hero-skills" aria-label="Competências principais">
            <div>
              <dt><FiLayout aria-hidden="true" />Frontend</dt>
              <dd>React · TypeScript · Vue.js</dd>
            </div>
            <div>
              <dt><FiServer aria-hidden="true" />Backend</dt>
              <dd>PHP · Laravel · APIs REST</dd>
            </div>
            <div>
              <dt><FiSmartphone aria-hidden="true" />Mobile</dt>
              <dd>React Native</dd>
            </div>
          </dl>
          <div className="actions">
            <a className="button primary" href="#work">Ver projectos <FiArrowDown /></a>
            <a className="button secondary" href={siteInfo.cv} download>Baixar CV <FiDownload /></a>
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
