import Reveal from "./Reveal";
import { siteInfo } from "../data";

export default function About() {
  return (
    <section id="about" className="about-section wrap">
      <Reveal effect="left">
        <img src="/portfolio/Nelson%20Matsinhe%20Programador.webp" alt={siteInfo.fullName} width="4162" height="3264" loading="lazy" />
      </Reveal>
      <Reveal effect="right" className="about-detail">
        <p className="eyebrow">04 — Sobre mim</p>
        <h2>Nelson Matsinhe<span>.</span></h2>
        <p>Sou desenvolvedor full-stack em Maputo, Moçambique. Trabalho em portais de informação, lojas online e aplicações móveis.</p>
        <p>Antes de alterar uma plataforma, procuro entender como as pessoas a usam e como a equipa a mantém. É assim que decido onde começar.</p>
        <a href="#contact" className="text-link">Falar sobre um projecto ↗</a>
      </Reveal>
    </section>
  );
}
