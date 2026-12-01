/**
 * Comportamiento compartido de Tornillo (hero y sección de armado):
 * pupilas que siguen al mouse, parpadeo ocasional y saludo con el brazo.
 */
import { gsap } from "./gsap";
import { MQ, matches, qsa } from "@/lib/utils/dom";

type Mover = { x: (v: number) => void; y: (v: number) => void; eye: Element };

const MAX = 6; // desplazamiento máximo de la pupila, en unidades del SVG
const movers: Mover[] = [];
let listening = false;

/** Mira hacia un punto de la pantalla (o al frente si no hay punto). */
function lookAt(clientX: number | null, clientY: number | null) {
  movers.forEach((m) => {
    if (clientX === null || clientY === null) { m.x(0); m.y(0); return; }
    const r = m.eye.getBoundingClientRect();
    if (r.width === 0) return;
    const dx = clientX - (r.left + r.width / 2);
    const dy = clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, dist / 260) * MAX;
    m.x((dx / dist) * k);
    m.y((dy / dist) * k);
  });
}

function listen() {
  if (listening) return;
  listening = true;

  let idle: gsap.core.Tween | null = null;
  // Sin mouse (táctil), o con el mouse quieto, mira a su alrededor de vez en cuando.
  const wander = () => {
    idle = gsap.delayedCall(gsap.utils.random(1.8, 3.6), () => {
      const a = Math.random() * Math.PI * 2;
      movers.forEach((m) => { m.x(Math.cos(a) * MAX * 0.8); m.y(Math.sin(a) * MAX * 0.6); });
      wander();
    });
  };

  if (matches(MQ.finePointer)) {
    window.addEventListener("pointermove", (e) => {
      idle?.kill();
      lookAt(e.clientX, e.clientY);
      idle = gsap.delayedCall(4, wander);
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => lookAt(null, null));
  }
  wander();
}

function blinkLoop(eyes: Element[]) {
  gsap.delayedCall(gsap.utils.random(2.4, 5.2), () => {
    const twice = Math.random() < 0.25;
    gsap.timeline()
      .to(eyes, { scaleY: 0.1, duration: 0.07, ease: "power2.in", transformOrigin: "50% 50%" })
      .to(eyes, { scaleY: 1, duration: 0.12, ease: "power2.out" })
      .add(() => { if (twice) gsap.to(eyes, { scaleY: 0.1, duration: 0.07, yoyo: true, repeat: 1, transformOrigin: "50% 50%" }); }, "+=0.08");
    blinkLoop(eyes);
  });
}

/** Activa ojos vivos en un robot: seguimiento del puntero + parpadeo. */
export function bringToLife(svg: SVGSVGElement) {
  qsa<SVGGElement>("[data-pupil]", svg).forEach((p) => {
    const eye = p.parentElement?.querySelector("[data-eye-white]");
    if (!eye) return;
    movers.push({
      x: gsap.quickTo(p, "x", { duration: 0.45, ease: "power3.out" }),
      y: gsap.quickTo(p, "y", { duration: 0.45, ease: "power3.out" }),
      eye,
    });
  });
  blinkLoop(qsa("[data-eye]", svg));
  listen();
}

/** Saludo: el brazo derecho sube desde el hombro, se agita y vuelve con un rebote. */
export function wave(svg: SVGSVGElement, times = 2) {
  const arm = svg.querySelector("[data-wave]");
  if (!arm) return gsap.timeline();
  gsap.killTweensOf(arm);
  return gsap.timeline()
    .to(arm, { rotation: -150, svgOrigin: "324 250", duration: 0.55, ease: "back.out(1.6)" })
    .to(arm, { rotation: -122, svgOrigin: "324 250", duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: times * 2 - 1 })
    .to(arm, { rotation: 0, svgOrigin: "324 250", duration: 1.1, ease: "elastic.out(1, 0.45)" }, "+=0.05");
}
