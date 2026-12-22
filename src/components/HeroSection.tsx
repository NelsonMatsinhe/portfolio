import Portrait from "./Portrait";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { FiArrowDown, FiCode, FiTerminal, FiLayout, FiServer, FiSmartphone, FiDownload, FiMapPin } from "react-icons/fi";
import { siteInfo } from "../data";

export default function HeroSection() {
  return (
    <section id="top" className="hero" aria-label="Apresentação">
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
