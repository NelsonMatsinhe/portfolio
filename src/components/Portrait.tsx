import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { SiLaravel, SiReact, SiTypescript, SiPhp } from "react-icons/si";
import { siteInfo } from "../data";

const tools = [
  { name: "React", Icon: SiReact },
  { name: "Laravel", Icon: SiLaravel },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "PHP", Icon: SiPhp },
];

export default function Portrait() {
  const reduced = useReducedMotion();
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const x = useSpring(dx, { stiffness: 110, damping: 20 });
  const y = useSpring(dy, { stiffness: 110, damping: 20 });

  return (
    <figure className="portrait" onPointerMove={event => {
      if (reduced || event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      dx.set(((event.clientX - rect.left) / rect.width - .5) * 26);
      dy.set(((event.clientY - rect.top) / rect.height - .5) * 26);
    }} onPointerLeave={() => { dx.set(0); dy.set(0); }}>
      <div className="portrait-disc" aria-hidden="true" />
      <svg className="portrait-photo" viewBox="80 80 800 674" role="img" aria-label={siteInfo.fullName}>
        <defs>
          {/* Contorno da fotografia original no sistema de coordenadas de 960 × 754. */}
          <clipPath id="portrait-outline">
            <path d="M86 754 C125 651 133 607 202 560 L256 545 Q300 524 358 516
              L373 499 L387 484 Q391 469 400 462 L400 436 Q393 409 388 383
              C374 396 359 380 358 358 L358 321 Q357 296 384 307
              C377 213 400 193 438 158 Q497 105 563 156
              C607 185 621 219 617 304 Q643 291 642 319 L644 354
              C644 378 630 394 614 379 Q610 410 597 442 L594 469
              Q610 485 617 510 L632 533 Q704 560 775 589
              C822 625 838 695 858 754 Z" />
          </clipPath>
        </defs>
        <image href="/portfolio/nelson-matsinhe.webp" width="960" height="754" clipPath="url(#portrait-outline)" />
      </svg>
      <m.ul className="orbit-tools" aria-label="Tecnologias que utilizo" style={{ x, y }}>
        {tools.map(({ name, Icon }) => (
          <li key={name}><Icon aria-hidden="true" /><span className="sr-only">{name}</span></li>
        ))}
      </m.ul>
    </figure>
  );
}
