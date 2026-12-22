import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useSpring } from "motion/react";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;
  return <m.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />;
}

function App() {
  return (
    <LazyMotion features={domAnimation}>
      <div id="page">
        <ScrollProgress />
        <a className="skip-link" href="#main-content">Avançar para o conteúdo</a>
        <Header />
        <main id="main-content">
          <HeroSection />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </LazyMotion>
  );
}

export default App;
