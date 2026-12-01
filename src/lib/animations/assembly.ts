/**
 * Efecto estrella: Tornillo empieza como vista explotada (piezas sueltas, giradas y con etiqueta)
 * y se arma con el scroll en una sección fija. Al final se le encienden los ojos y saluda.
 */
import { gsap, ScrollTrigger } from "./gsap";
import { bringToLife, wave } from "./robot";
import { qs, qsa } from "@/lib/utils/dom";
import type { BuildStep } from "@/types";

/** Desplazamiento de cada pieza en la vista explotada (unidades del SVG) y su giro inicial. */
const EXPLODED: Record<string, { x: number; y: number; r: number }> = {
  orugas: { x: 10, y: 112, r: 4 },
  chasis: { x: -262, y: 104, r: -9 },
  torso: { x: -8, y: 14, r: -5 },
  placa: { x: 292, y: -34, r: 9 },
  sensor: { x: 282, y: 92, r: -7 },
  "servo-l": { x: -238, y: -86, r: 24 },
  "servo-r": { x: 236, y: -176, r: -20 },
  "brazo-l": { x: -240, y: 6, r: -16 },
  "brazo-r": { x: 252, y: 186, r: 22 },
  cabeza: { x: 4, y: -142, r: -5 },
  antena: { x: -150, y: -40, r: -26 },
  cables: { x: -190, y: -150, r: -14 },
  "screw-1": { x: -296, y: -326, r: 0 },
  "screw-2": { x: 266, y: -338, r: 0 },
  "screw-3": { x: -318, y: 178, r: 0 },
  "screw-4": { x: 296, y: 226, r: 0 },
};

/** Qué piezas entran en cada paso. */
const STEP_PIECES: Record<string, string[]> = {
  orugas: ["orugas"],
  chasis: ["chasis"],
  torso: ["torso"],
  placa: ["placa"],
  sensor: ["sensor"],
  servos: ["servo-l", "servo-r"],
  brazos: ["brazo-l", "brazo-r"],
  cabeza: ["cabeza"],
  antena: ["antena"],
  cables: ["cables"],
  tornillos: ["screw-1", "screw-2", "screw-3", "screw-4"],
};

const OFF = { eye: "#3a3d48", antenna: "#8f95a3", led: "#8f95a3" };
const ON = { eye: "#ffcf3f", antenna: "#ff5a3d", led: "#1fb27a" };

/** Ajusta el ancho de cada píldora al largo de su texto. */
function sizeLabels(svg: SVGSVGElement) {
  qsa<SVGGElement>(".lbl", svg).forEach((g) => {
    const text = g.querySelector<SVGTextElement>("text");
    const rect = g.querySelector<SVGRectElement>("rect");
    if (!text || !rect) return;
    const w = Math.ceil(text.getComputedTextLength()) + 30;
    rect.setAttribute("x", String(-w / 2));
    rect.setAttribute("width", String(w));
  });
}

export function initAssembly(reduce: boolean) {
  const section = qs("[data-assembly]");
  const svg = section?.querySelector<SVGSVGElement>("svg[data-robot='build']");
  if (!section || !svg) return;

  const steps: BuildStep[] = JSON.parse(qs("[data-steps]", section)?.textContent ?? "[]");
  const num = qs("[data-step-num]", section);
  const title = qs("[data-step-title]", section);
  const text = qs("[data-step-text]", section);
  const body = qs("[data-step-body]", section);
  const bar = qs("[data-step-bar]", section);
  const hint = qs("[data-step-hint]", section);
  const say = qs("[data-say]", section);
  gsap.set(say, { scale: 0 });

  sizeLabels(svg);
  document.fonts?.ready.then(() => sizeLabels(svg));
  bringToLife(svg);

  // Movimiento reducido: el robot se muestra armado y encendido, sin sección fija.
  if (reduce) {
    qsa(".lbl", svg).forEach((l) => (l.style.display = "none"));
    if (num) num.textContent = String(steps.length);
    if (title) title.textContent = steps[steps.length - 1]?.title ?? "";
    if (text) text.textContent = steps[steps.length - 1]?.text ?? "";
    gsap.set(bar, { scaleX: 1 });
    return;
  }

  const piece = (id: string) => svg.querySelector<SVGGElement>(`[data-piece="${id}"]`);
  const robot = svg.querySelector("[data-robot-body]");
  const eyes = qsa("[data-eye-white]", svg);
  const pupils = qsa("[data-pupil]", svg);
  const mouth = svg.querySelector("[data-mouth]");
  const cheeks = qsa("[data-cheek]", svg);
  const antenna = svg.querySelector("[data-antenna]");
  const led = svg.querySelector("[data-led]");
  const wheels = qsa("[data-wheel]", svg);

  // En pantallas angostas la vista explotada se reparte más en vertical y el lienzo se recorta,
  // así las piezas se ven más grandes.
  const narrowMq = window.matchMedia("(max-width: 900px)");
  const narrow = narrowMq.matches;
  const wideBox = svg.getAttribute("viewBox") ?? "-230 -130 860 760";
  narrowMq.addEventListener("change", (e) => svg.setAttribute("viewBox", e.matches ? "-125 -150 650 820" : wideBox));
  const kx = narrow ? 0.68 : 1;
  const ky = narrow ? 1.15 : 1;
  if (narrow) svg.setAttribute("viewBox", "-125 -150 650 820");

  // Estado inicial: vista explotada y robot apagado.
  Object.entries(EXPLODED).forEach(([id, o]) => {
    const p = piece(id);
    if (!p) return;
    gsap.set(p, { x: o.x * kx, y: o.y * ky });
    const b = p.querySelector(".body");
    const isScrew = id.startsWith("screw");
    gsap.set(b, { rotation: isScrew ? 540 : o.r, transformOrigin: "50% 50%" });
  });
  gsap.set(eyes, { fill: OFF.eye });
  gsap.set(pupils, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" });
  gsap.set(mouth, { drawSVG: "50% 50%" });
  gsap.set(cheeks, { opacity: 0 });
  gsap.set(antenna, { fill: OFF.antenna });
  gsap.set(led, { fill: OFF.led });

  const tl = gsap.timeline({ defaults: { duration: 1 } });

  steps.forEach((s, i) => {
    const ids = STEP_PIECES[s.part];
    if (!ids) return;
    ids.forEach((id, k) => {
      const p = piece(id);
      if (!p) return;
      const b = p.querySelector(".body");
      const lbl = p.querySelector(".lbl");
      const at = i + k * 0.12;
      if (lbl) tl.to(lbl, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.25, ease: "power2.in" }, at);
      tl.to(p, { x: 0, y: 0, duration: 0.85, ease: "back.out(1.25)" }, at)
        .to(b, { rotation: 0, duration: 0.85, ease: id.startsWith("screw") ? "power2.out" : "back.out(2)" }, at);
    });
    if (s.part === "orugas") tl.to(wheels, { rotation: 360, transformOrigin: "50% 50%", duration: 0.85, ease: "power2.out" }, i);
  });

  // Encendido: ojos, boca, antena y LED; el robot se acerca un poco.
  const on = steps.length - 1;
  tl.to(robot, { scale: 1.16, svgOrigin: "200 300", duration: 1, ease: "power2.inOut" }, on - 0.15)
    .to(eyes, { fill: ON.eye, duration: 0.25, ease: "none" }, on + 0.1)
    .to(pupils, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(3)" }, on + 0.25)
    .to(antenna, { fill: ON.antenna, duration: 0.2, ease: "none" }, on + 0.15)
    .to(led, { fill: ON.led, duration: 0.2, ease: "none" }, on + 0.2)
    .to(mouth, { drawSVG: "0% 100%", duration: 0.45, ease: "power2.out" }, on + 0.4)
    .to(cheeks, { opacity: 0.85, duration: 0.3 }, on + 0.5)
    .to({}, { duration: 0.6 });

  let current = -1;
  let waved = false;

  const showStep = (i: number) => {
    if (i === current || !steps[i]) return;
    const dir = i > current ? 1 : -1;
    current = i;
    if (num) num.textContent = String(i + 1);
    gsap.timeline()
      .to(body, { yPercent: -18 * dir, opacity: 0, duration: 0.14, ease: "power2.in" })
      .add(() => {
        if (title) title.textContent = steps[i].title;
        if (text) text.textContent = steps[i].text;
      })
      .fromTo(body, { yPercent: 18 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, ease: "back.out(1.8)" });
  };

  // La interfaz sigue a la línea de tiempo (ya suavizada por el scrub), no al scroll crudo.
  tl.eventCallback("onUpdate", () => {
    const p = tl.progress();
    gsap.set(bar, { scaleX: p });
    showStep(Math.min(steps.length - 1, Math.floor(tl.time() + 0.05)));
    gsap.set(hint, { opacity: p > 0.92 ? 0 : 1 });
    if (p > 0.97 && !waved) {
      waved = true;
      wave(svg, 2);
      gsap.to(say, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(2.6)", delay: 0.25, overwrite: true });
    }
    if (p < 0.9 && waved) {
      waved = false;
      gsap.to(say, { scale: 0, opacity: 0, duration: 0.25, ease: "power2.in", overwrite: true });
    }
  });

  const mm = gsap.matchMedia();
  mm.add({ desktop: "(min-width: 901px)", mobile: "(max-width: 900px)" }, (ctx) => {
    const perStep = ctx.conditions?.desktop ? 300 : 230;
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${steps.length * perStep}`,
      pin: true,
      scrub: 0.7,
      animation: tl,
      anticipatePin: 1,
    });
  });

  // Click en el robot armado: vuelve a saludar.
  svg.addEventListener("click", () => { if (tl.progress() > 0.97) wave(svg, 1); });
}
