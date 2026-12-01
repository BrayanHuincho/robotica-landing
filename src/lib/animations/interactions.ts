/** Componentes interactivos: galería con Flip, carrusel arrastrable y preguntas frecuentes. */
import { Draggable, Flip, gsap, ScrollTrigger } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

/** Proyectos filtrados por edad: Flip anima el reacomodo de la grilla. */
export function initProjects() {
  const root = qs("[data-projects]");
  if (!root) return;
  const buttons = qsa<HTMLButtonElement>("[data-filter]", root);
  const items = qsa("[data-project]", root);

  buttons.forEach((btn) => btn.addEventListener("click", () => {
    if (btn.classList.contains("is-active")) return;
    const filter = btn.dataset.filter;
    buttons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });

    const state = Flip.getState(items, { props: "opacity" });
    items.forEach((it) => it.classList.toggle("is-hidden", filter !== "all" && it.dataset.level !== filter));
    Flip.from(state, {
      duration: 0.7, ease: "back.out(1.1)", absolute: true, scale: true, stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.8, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)", delay: 0.1 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.8, duration: 0.3, ease: "power2.in" }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }));
}

/** Testimonios: carrusel que se arrastra con inercia y se ajusta a cada tarjeta. */
export function initTestimonials(reduce = false) {
  const root = qs("[data-testimonials]");
  const viewport = qs("[data-t-viewport]", root ?? document);
  const track = qs("[data-t-track]", root ?? document);
  if (!root || !viewport || !track) return;
  const cards = qsa("[data-t-card]", track);

  let snaps: number[] = [];
  let minX = 0;
  const measure = () => {
    const vw = viewport.clientWidth;
    minX = Math.min(0, vw - track.scrollWidth);
    snaps = cards.map((c) => Math.max(minX, -c.offsetLeft));
    drag.applyBounds({ minX, maxX: 0 });
  };

  const drag = Draggable.create(track, {
    type: "x",
    inertia: true,
    edgeResistance: 0.85,
    bounds: { minX: 0, maxX: 0 },
    snap: { x: (v: number) => gsap.utils.snap(snaps, v) },
    dragClickables: true,
  })[0];

  const go = (dir: 1 | -1) => {
    const x = Number(gsap.getProperty(track, "x"));
    const i = snaps.findIndex((s) => s <= x + 2);
    const idx = gsap.utils.clamp(0, snaps.length - 1, (i === -1 ? snaps.length - 1 : i) + dir);
    gsap.to(track, { x: snaps[idx], duration: 0.7, ease: "back.out(1.2)", onUpdate: () => drag.update() });
  };
  qs("[data-t-next]", root)?.addEventListener("click", () => go(1));
  qs("[data-t-prev]", root)?.addEventListener("click", () => go(-1));

  measure();
  window.addEventListener("resize", measure);
  document.fonts?.ready.then(measure);

  if (!reduce) gsap.from(cards, {
    x: 120, opacity: 0, stagger: 0.08, duration: 0.9, ease: "back.out(1.3)",
    scrollTrigger: { trigger: viewport, start: "top 85%", once: true },
  });
}

/** FAQ: acordeón con altura animada; solo una abierta a la vez. */
export function initFaq() {
  const items = qsa<HTMLDetailsElement>("[data-faq]");
  items.forEach((d) => {
    const summary = qs("summary", d);
    const body = qs(".body", d);
    if (!summary || !body) return;

    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if (d.open) {
        gsap.to(body, { height: 0, duration: 0.4, ease: "power3.inOut", onComplete: () => { d.open = false; gsap.set(body, { clearProps: "height" }); ScrollTrigger.refresh(); } });
      } else {
        items.forEach((other) => { if (other !== d && other.open) qs("summary", other)?.click(); });
        d.open = true;
        gsap.fromTo(body, { height: 0 }, { height: "auto", duration: 0.55, ease: "back.out(1.2)", onComplete: () => ScrollTrigger.refresh() });
        gsap.from(qs("p", body), { y: 12, opacity: 0, duration: 0.5, delay: 0.08 });
      }
    });
  });
}
