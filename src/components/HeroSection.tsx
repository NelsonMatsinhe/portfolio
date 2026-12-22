import { useRef, useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUpRight, FiDownload, FiMapPin, FiMenu, FiX } from "react-icons/fi";
import { siteInfo } from "../data";

const navigation = [
  ["#top", "Início"],
  ["#work", "Projectos"],
  ["#experience", "Experiência"],
  ["#stack", "Tecnologias"],
  ["#about", "Sobre"],
];

const animals = [
  { file: "pantera", name: "Pantera negra" },
  { file: "leao", name: "Leão" },
  { file: "lobo", name: "Lobo" },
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
  const [current, setCurrent] = useState(0);
  const reduced = useReducedMotion();
  const pointer = useMotionValue(0);
  const x = useSpring(pointer, { stiffness: 80, damping: 24 });
  const touchStart = useRef<number | null>(null);
  const change = (step: number) => setCurrent(index => (index + step + animals.length) % animals.length);

  return (
    <section id="top" className="hero" aria-label="Apresentação"
      onPointerMove={event => {
        if (!reduced && event.pointerType === "mouse") pointer.set((event.clientX / window.innerWidth - 0.5) * 22);
      }}
      onPointerLeave={() => pointer.set(0)}>
      <Header />
      <m.div className="wildlife" style={{ x: reduced ? 0 : x }}
        onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          if (touchStart.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(distance) > 48) change(distance < 0 ? 1 : -1);
          touchStart.current = null;
        }}>
        {animals.map(({ file, name }, index) => (
          <img key={file} className={index === current ? "active" : ""} src={`/portfolio/animais/${file}.webp`}
            alt={name} aria-hidden={current !== index} fetchPriority={index === 0 ? "high" : "low"} draggable="false" />
        ))}
        {!reduced && <div className="sparks" aria-hidden="true">
          {Array.from({ length: 34 }, (_, i) => (
            <i key={i} style={{ left: (i * 37 % 100) + "%", top: (i * 63 % 100) + "%",
              animationDelay: -(i * 0.77) + "s", animationDuration: 5 + i % 6 + "s" }} />
          ))}
        </div>}
      </m.div>
      <div className="hero-main wrap">
        <div className="hero-copy">
          <p className="eyebrow">{siteInfo.role}</p>
          <h1>Nelson<br />Matsinhe<span>.</span></h1>
          <p className="intro">Desenvolvo aplicações web e modernizo plataformas com <strong>Laravel</strong>, <strong>React</strong> e <strong>PHP</strong>.</p>
          <div className="actions">
            <a className="button primary" href="#work">Ver projectos <FiArrowDown /></a>
            <a className="button secondary" href="/portfolio/cv/Nelson_Matsinhe_CV.pdf" download>Baixar CV <FiDownload /></a>
          </div>
        </div>
      </div>
      <div className="hero-bottom wrap">
        <div className="socials">
          <a href={siteInfo.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={siteInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <a href={siteInfo.social.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          <span className="location"><FiMapPin />{siteInfo.location}</span>
        </div>
        <div className="carousel" role="group" aria-label="Escolher animal">
          <span className="slide-count" aria-live="polite" aria-atomic="true">
            <span className="sr-only">{animals[current].name}, </span>
            <b>0{current + 1}</b>
            <span className="track"><i style={{ width: `${100 / animals.length}%`, transform: `translateX(${current * 100}%)` }} /></span>
            <span className="sr-only">de </span>0{animals.length}
          </span>
          <button type="button" aria-label="Animal anterior" onClick={() => change(-1)}><FiArrowLeft /></button>
          <button type="button" aria-label="Animal seguinte" onClick={() => change(1)}><FiArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
