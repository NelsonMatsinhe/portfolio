import { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { FiArrowUpRight, FiDatabase, FiLayers } from "react-icons/fi";
import {
  SiAxios, SiBootstrap, SiCss3, SiDocker, SiGit, SiHibernate, SiHtml5, SiJavascript,
  SiLaravel, SiLinux, SiMysql, SiNginx, SiOpenjdk, SiOracle, SiPhp, SiPostgresql,
  SiPostman, SiPython, SiQuasar, SiReact, SiSelenium, SiTailwindcss, SiTypescript,
  SiVuedotjs, SiWoo, SiWordpress,
} from "react-icons/si";
import { motionEase } from "../motionSystem";
import Reveal from "./Reveal";

const groups = [
  {
    title: "Frontend e mobile",
    summary: "Criei a interface do VersalMovie em React Native e as páginas de consulta de informação pública em React.",
    tools: [
      ["React", SiReact, "#62dcfa", "Interfaces web"],
      ["TypeScript", SiTypescript, "#58a6ff", "Tipagem estática"],
      ["JavaScript", SiJavascript, "#f7df1e", "Interacções"],
      ["Vue.js", SiVuedotjs, "#43d095", "Componentes"],
      ["Quasar", SiQuasar, "#52b8ff", "Interfaces Vue"],
      ["React Native", SiReact, "#62dcfa", "Aplicações móveis"],
      ["Axios", SiAxios, "#ad8dff", "Pedidos HTTP"],
    ],
  },
  {
    title: "Backend e automação",
    summary: "Liguei quatro plataformas a um painel em Laravel e automatizei a recolha de legislação com Python e Selenium.",
    tools: [
      ["Laravel", SiLaravel, "#ff5346", "APIs e serviços"],
      ["PHP", SiPhp, "#a9afff", "Lógica de negócio"],
      ["Python", SiPython, "#f8d562", "Automação"],
      ["Selenium", SiSelenium, "#74c982", "Automação web"],
      ["Java", SiOpenjdk, "#ff9861", "Aplicações desktop"],
      ["Hibernate", SiHibernate, "#dec88a", "Persistência Java"],
    ],
  },
  {
    title: "Design de interfaces",
    summary: "Transformo layouts em páginas que se adaptam ao ecrã. No portal de informação pública, usei Tailwind CSS.",
    tools: [
      ["HTML5", SiHtml5, "#ff744d", "Estrutura"],
      ["CSS3", SiCss3, "#5daaff", "Estilos e movimento"],
      ["Tailwind CSS", SiTailwindcss, "#50d8ff", "Design responsivo"],
      ["Bootstrap", SiBootstrap, "#b491ff", "Grelhas e componentes"],
    ],
  },
  {
    title: "Bases de dados",
    summary: "Organizo dados para pesquisa e gestão, desde os artigos de um portal até ao stock de um estaleiro.",
    tools: [
      ["PostgreSQL", SiPostgresql, "#76bbf7", "Dados relacionais"],
      ["MySQL", SiMysql, "#68c7e7", "Bases de dados web"],
      ["SQL", FiDatabase, "#ffc371", "Consultas"],
      ["Oracle", SiOracle, "#ff6154", "Gestão de dados"],
    ],
  },
  {
    title: "Infraestrutura e ferramentas",
    summary: "Uso Git para trabalhar em equipa, Postman para testar APIs e Docker para preparar ambientes de desenvolvimento.",
    tools: [
      ["Git", SiGit, "#ff674c", "Controlo de versões"],
      ["Docker", SiDocker, "#48adff", "Contentores"],
      ["Linux", SiLinux, "#ffda56", "Sistema operativo"],
      ["Nginx", SiNginx, "#42ca78", "Servidor web"],
      ["Postman", SiPostman, "#ff8159", "Testes de APIs"],
    ],
  },
  {
    title: "CMS e comércio electrónico",
    summary: "Personalizei o LugarCerto em WordPress e geri o catálogo de produtos da loja Preços Baixos em WooCommerce.",
    tools: [
      ["WordPress", SiWordpress, "#85ccee", "Gestão de conteúdos"],
      ["WooCommerce", SiWoo, "#bd8aff", "Lojas online"],
      ["SharePoint", FiLayers, "#50d1cb", "Intranets Microsoft"],
    ],
  },
] as const;

export default function Skills() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [toolIndex, setToolIndex] = useState(0);
  const reduced = useReducedMotion();
  const group = groups[groupIndex];
  const [name, Icon, color, purpose] = group.tools[toolIndex];

  return (
    <section id="stack" className="skills-shell" aria-labelledby="tools-title">
      <Reveal effect="left">
        <p className="eyebrow">04 — Ferramentas</p>
        <h2 id="tools-title">Tecnologias<span>.</span></h2>
      </Reveal>
      <div className="tech-explorer">
        <Reveal className="tech-groups">
          <div role="group" aria-label="Áreas de trabalho">
            {groups.map(({ title, summary }, index) => (
              <div className="tech-category" key={title}>
                <button type="button" aria-pressed={index === groupIndex} aria-controls="tech-map"
                  onClick={() => { setGroupIndex(index); setToolIndex(0); }}>
                  <span>0{index + 1}</span>{title}<FiArrowUpRight />
                </button>
                {index === groupIndex && <p>{summary}</p>}
              </div>
            ))}
          </div>
        </Reveal>
        <div id="tech-map" className="tech-map" role="group" aria-label={group.title}>
          <div className="tech-centre" aria-live="polite" aria-atomic="true">
            <m.div key={name} initial={reduced ? false : { scale: .65, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: .35, ease: motionEase }}>
              <Icon color={color} /><strong>{name}</strong><span>{purpose}</span>
            </m.div>
          </div>
          {group.tools.map(([tool, Logo, colour], index) => {
            const angle = index * Math.PI * 2 / group.tools.length - Math.PI / 2;
            return (
              <m.button key={tool} type="button" aria-pressed={toolIndex === index}
                className="tech-node" onClick={() => setToolIndex(index)}
                style={{ left: (50 + 39 * Math.cos(angle)) + "%", top: (50 + 39 * Math.sin(angle)) + "%" }}
                initial={reduced ? false : { scale: 0, opacity: 0, y: 16 }}
                whileInView={{ scale: 1, opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: reduced ? 0 : .46, delay: reduced ? 0 : index * .055, ease: motionEase }}>
                <span style={{ color: colour }}><Logo aria-hidden="true" /></span>{tool}
              </m.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
