import { useCallback, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import { projects, type Project } from "../data";
import { motionEase } from "../motionSystem";
import ProjectModal from "./ProjectModal";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";

const number = (n: number) => String(n).padStart(2, "0");

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  const close = useCallback(() => setSelected(null), []);
  const current = projects[index];
  const step = (offset: number) => {
    if (!offset) return;
    setDirection(Math.sign(offset));
    setIndex(value => (value + offset + projects.length) % projects.length);
  };

  return (
    <section id="work" className="section-shell" aria-labelledby="work-title">
      <div className="showcase" role="group" aria-label="Galeria de projectos"
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const delta = event.key === "ArrowRight" ? 1 : -1;
          step(delta);
          if ((event.target as HTMLElement).closest(".project-index")) {
            const target = (index + delta + projects.length) % projects.length;
            event.currentTarget.querySelectorAll<HTMLButtonElement>(".project-index button")[target]?.focus();
          }
        }}>
        <div className="work-heading">
          <Reveal effect="left">
            <p className="eyebrow">02 — Trabalho seleccionado</p>
            <h2 id="work-title">Projectos<span>.</span></h2>
          </Reveal>
          <div className="project-controls">
            <span className="project-count"><b>{number(index + 1)}</b> / {number(projects.length)}</span>
            <button type="button" aria-label="Projecto anterior" onClick={() => step(-1)}><FiArrowLeft /></button>
            <button type="button" aria-label="Projecto seguinte" onClick={() => step(1)}><FiArrowRight /></button>
          </div>
        </div>
        <Reveal className="project-stage">
          <ProjectVisual project={current} direction={direction} onStep={step} onOpen={() => setSelected(current)} />
          <div className="project-copy">
            <div aria-live="polite" aria-atomic="true">
              <m.div key={current.id}
                initial={reduced ? false : { y: 26, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }} transition={{ duration: .42, ease: motionEase }}>
                <p className="project-type">{current.type}</p>
                <h3>{current.title}</h3>
                <p className="project-story">{current.short}</p>
                <ul className="project-tools" aria-label="Tecnologias do projecto">
                  {current.tech.map((tech, i) => (
                    <m.li key={tech} initial={reduced ? false : { opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduced ? 0 : .12 + i * .06 }}>{tech}</m.li>
                  ))}
                </ul>
              </m.div>
            </div>
            <div className="project-actions">
              <button type="button" className="button primary" aria-haspopup="dialog" onClick={() => setSelected(current)}>
                Ver projecto <FiArrowUpRight />
              </button>
              {current.url && <a href={current.url} target="_blank" rel="noreferrer">Ver site <FiExternalLink /></a>}
            </div>
          </div>
        </Reveal>
        <div className="project-index" role="group" aria-label="Escolher projecto">
          {projects.map((project, i) => (
            <button key={project.id} type="button" aria-pressed={i === index}
              aria-label={project.title} onClick={() => step(i - index)}>
              <span>{number(i + 1)}</span><strong>{project.label}</strong>
            </button>
          ))}
          <m.i aria-hidden="true" style={{ width: (100 / projects.length) + "%" }}
            animate={{ x: (index * 100) + "%" }} transition={{ duration: reduced ? 0 : .45, ease: motionEase }} />
        </div>
      </div>
      <AnimatePresence>
        {selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
