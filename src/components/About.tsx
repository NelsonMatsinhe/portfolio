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
        <p>Ajudo empresas a transformar necessidades reais em produtos digitais úteis. Como programador full-stack, desenvolvo plataformas web e aplicações móveis, integro sistemas e automatizo tarefas para simplificar o trabalho das equipas.</p>
        <p>Ao longo de mais de três anos, trabalhei em portais, marketplaces e ferramentas internas. Entre os desafios que resolvi estão a migração de um portal editorial para Laravel e React, um painel que reúne quatro plataformas e a recolha automática de legislação com Python.</p>
        <p>Também criei o VersalMovie, uma aplicação móvel em React Native para pesquisar filmes e séries e guardar favoritos. Estudo Informática na Universidade Eduardo Mondlane, o que complementa a experiência prática que trago aos projectos.</p>
        <a href={siteInfo.social.github} target="_blank" rel="noreferrer" className="text-link">Ver o meu GitHub <FiArrowUpRight /></a>
      </Reveal>
      <Reveal effect="right"><ProfileCode /></Reveal>
    </section>
  );
}
