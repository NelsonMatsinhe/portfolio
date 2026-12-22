import { useState } from "react";
import { FiArrowUpRight, FiCode, FiTerminal } from "react-icons/fi";
import { SiTypescript } from "react-icons/si";
import { siteInfo } from "../data";
import Reveal from "./Reveal";

const files = [
  {
    name: "perfil",
    properties: {
      nome: siteInfo.fullName,
      cidade: siteInfo.location,
      especialidade: "Desenvolvimento full-stack",
      curso: "Informática na UEM",
      idiomas: ["Português", "Changana", "Inglês"],
    },
  },
  {
    name: "tecnologias",
    properties: {
      frontend: ["React", "TypeScript", "Vue.js"],
      backend: ["Laravel", "PHP", "Java"],
      dados: ["PostgreSQL", "MySQL"],
      mobile: "React Native",
      automacao: ["Python", "Selenium"],
    },
  },
];

function ProfileCode() {
  const [active, setActive] = useState(0);
  const file = files[active];
  return (
    <div className="editor">
      <div className="editor-files" role="group" aria-label="Ficheiros do perfil">
        {files.map(({ name }, index) => (
          <button key={name} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            <SiTypescript /> {name}.ts
          </button>
        ))}
      </div>
      <code aria-live="polite">
        <span><b>const</b> <em>{file.name}</em> = {"{"}</span>
        {Object.entries(file.properties).map(([key, value]) => (
          <span key={key}>{"  "}{key}: <i>{JSON.stringify(value).replace(/","/g, '", "')}</i>,</span>
        ))}
        <span>{"}"}</span>
      </code>
      <div className="editor-status"><FiTerminal /> TypeScript <FiCode /></div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="about-section wrap">
      <Reveal effect="left" className="about-detail">
        <p className="eyebrow">01 — Perfil</p>
        <h2>Sobre mim<span>.</span></h2>
        <p>Sou o Nelson Alexandre Matsinhe. Estudo Informática na Universidade Eduardo Mondlane e trabalho em desenvolvimento web há mais de três anos.</p>
        <p>Comecei por criar páginas em WordPress. Mais tarde, ajudei a migrar um portal de notícias para Laravel e React. Também escrevi scripts em Python para recolher legislação e em PHP para ligar cada diploma aos que ele cita.</p>
        <p>Fora do trabalho, criei o VersalMovie em React Native para pesquisar filmes e séries e guardar os meus favoritos.</p>
        <a href={siteInfo.social.github} target="_blank" rel="noreferrer" className="text-link">Ver o meu GitHub <FiArrowUpRight /></a>
      </Reveal>
      <Reveal effect="right"><ProfileCode /></Reveal>
    </section>
  );
}
