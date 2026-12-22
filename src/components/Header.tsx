import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const navigation = [
  ["#top", "Início"],
  ["#about", "Sobre mim"],
  ["#work", "Projectos"],
  ["#experience", "Experiência"],
  ["#stack", "Tecnologias"],
];

export default function Header() {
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
