import { useRef } from "react";
import { m, useReducedMotion, useSpring } from "motion/react";
import { FiMaximize2, FiMapPin, FiGrid, FiBox, FiUser, FiBarChart2, FiFileText, FiLayers } from "react-icons/fi";
import type { Project } from "../data";
import { motionEase } from "../motionSystem";

interface ProjectVisualProps {
  project: Project;
  direction: number;
  onStep: (delta: number) => void;
  onOpen: () => void;
}

// Illustrations for work without a public screenshot.
function ProjectArt({ id }: { id: string }) {
  if (id === "lugarcerto") return (
    <span className="map-art"><FiMapPin /><i /><i /><i /></span>
  );
  if (id === "sistema-estaleiro") return (
    <span className="brick-art">{Array.from({ length: 6 }, (_, i) => <FiBox key={i} />)}</span>
  );
  return (
    <span className="hub-art">
      <FiGrid />
      {[FiUser, FiBarChart2, FiLayers, FiFileText].map((Icon, i) => <i key={i}><Icon /></i>)}
    </span>
  );
}

export default function ProjectVisual({ project, direction, onStep, onOpen }: ProjectVisualProps) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 130, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 130, damping: 20 });
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const screens = project.previews ?? project.images?.slice(0, 3) ?? [];

  return (
    <button className="project-visual" type="button" aria-haspopup="dialog" aria-label={`Abrir detalhes de ${project.title}`}
      onPointerDown={event => {
        start.current = { x: event.clientX, y: event.clientY };
        swiped.current = false;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        rotateX.set((.5 - (event.clientY - rect.top) / rect.height) * 12);
        rotateY.set(((event.clientX - rect.left) / rect.width - .5) * 16);
      }}
      onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}
      onPointerCancel={() => { start.current = null; }}
      onPointerUp={event => {
        if (!start.current) return;
        const dx = event.clientX - start.current.x;
        const dy = event.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
          swiped.current = true;
          onStep(dx < 0 ? 1 : -1);
        }
      }}
      onClick={event => { if (!swiped.current || event.detail === 0) onOpen(); }}>
      <m.span key={project.id} aria-hidden="true" className={`project-scene scene-${project.id}`}
        initial={reduced ? false : { clipPath: direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0 0 0)" }} transition={{ duration: .48, ease: motionEase }}>
        <m.span className="scene-object" style={reduced ? {} : { rotateX, rotateY }}>
          {screens.length ? screens.map((src, i) => (
            <m.span className="screen" key={src} style={{ zIndex: screens.length - i }}
              initial={reduced ? false : { opacity: 0, x: direction * 90, y: 35, rotate: direction * 8 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ duration: .68, delay: reduced ? 0 : .06 * (screens.length - i), ease: motionEase }}>
              <span className="screen-bar"><i /><i /><i /></span>
              <img src={src} alt="" draggable="false" loading={i === 0 ? "eager" : "lazy"} decoding={i === 0 ? "sync" : "async"} fetchPriority="low" />
            </m.span>
          )) : <ProjectArt id={project.id} />}
        </m.span>
      </m.span>
      <span className="expand-visual"><FiMaximize2 /></span>
    </button>
  );
}
