import { useState } from "react";
import { FiArrowRight, FiBriefcase, FiDownload } from "react-icons/fi";
import { experience, siteInfo } from "../data";
import Reveal from "./Reveal";

export default function Experience() {
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <div className="experience-shell">
        <Reveal className="career-heading">
          <div>
            <p className="eyebrow">03 — Percurso</p>
            <h2 id="experience-title">Experiência<span>.</span></h2>
          </div>
          <a href={siteInfo.cv} download>Baixar CV <FiDownload /></a>
        </Reveal>
        <Reveal className="career">
          {experience.map((item, index) => {
            const selected = index === active;
            return (
              <div className="career-entry" key={item.company + item.period}>
                <button type="button" className="career-choice" aria-pressed={selected}
                  aria-controls={selected ? "career-detail" : undefined}
                  onClick={event => {
                    const choice = event.currentTarget;
                    setActive(index);
                    requestAnimationFrame(() => {
                      if (choice.getBoundingClientRect().top < 0) choice.scrollIntoView({ block: "start" });
                    });
                  }}>
                  <span><small>{item.period}</small>{item.company}</span>
                  <FiArrowRight aria-hidden="true" />
                </button>
                {selected && (
                  <article className="career-detail" id="career-detail" aria-label={item.company}>
                    <header>
                      <span className="job-icon"><FiBriefcase /></span>
                      <div>
                        <h3>{item.role}</h3>
                        <p>{item.company}</p>
                      </div>
                    </header>
                    <ul className="job-work">
                      {item.work.map(point => <li key={point}>{point}</li>)}
                    </ul>
                    <ul className="job-tools" aria-label="Tecnologias e competências">
                      {item.tools.map(tool => <li key={tool}>{tool}</li>)}
                    </ul>
                  </article>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
