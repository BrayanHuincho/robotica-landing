/** Entradas con scroll y pequeños detalles de cada sección. */
import { gsap, ScrollTrigger } from "./gsap";
import { MQ, matches, qs, qsa } from "@/lib/utils/dom";

const pop = { y: 50, opacity: 0, scale: 0.94, duration: 0.8, ease: "back.out(1.5)" };

/** Qué aprenden: tarjetas que entran con rebote y un icono que reacciona al pasar el mouse. */
export function initSkills() {
  const cards = qsa("[data-skill]");
  ScrollTrigger.batch(cards, {
    start: "top 88%", once: true,
    onEnter: (els) => gsap.from(els, { ...pop, stagger: 0.09 }),
  });

  if (!matches(MQ.finePointer)) return;
  cards.forEach((card) => {
    const gear = card.querySelector("[data-anim='gear']");
    const slide = card.querySelector("[data-anim='slide']");
    const bulb = card.querySelector("[data-anim='bulb']");
    const rays = card.querySelector("[data-anim='rays']");
    const led = card.querySelector("[data-anim='led']");
    const cursor = card.querySelector("[data-anim='cursor']");
    card.addEventListener("pointerenter", () => {
      if (gear) gsap.to(gear, { rotation: "+=90", svgOrigin: "32 31", duration: 0.8, ease: "back.out(2.4)" });
      if (slide) gsap.fromTo(slide, { x: 14 }, { x: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
      if (bulb) gsap.to(bulb, { fill: "#ffcf3f", duration: 0.2 });
      if (rays) gsap.fromTo(rays, { opacity: 0, scale: 0.5, svgOrigin: "23 18" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(3)" });
      if (led) gsap.to(led, { fill: "#1fb27a", duration: 0.15, repeat: 3, yoyo: true });
      if (cursor) gsap.fromTo(cursor, { opacity: 0 }, { opacity: 1, duration: 0.12, repeat: 5, yoyo: true, ease: "steps(1)" });
    });
    card.addEventListener("pointerleave", () => {
      if (bulb) gsap.to(bulb, { fill: "#ff5a3d", duration: 0.3 });
      if (rays) gsap.to(rays, { opacity: 0, duration: 0.3 });
    });
  });
}

/** Niveles: el camino se dibuja con el scroll y los nodos saltan al llegar. */
export function initLevels(mm: gsap.MatchMedia) {
  const root = qs("[data-levels]");
  if (!root) return;
  const nodes = qsa("[data-node]", root);
  const cards = qsa("[data-stop-card]", root);

  mm.add({ desktop: "(min-width: 901px)", mobile: "(max-width: 900px)" }, (ctx) => {
    const line = qs(ctx.conditions?.desktop ? "[data-path-line]" : "[data-path-line-v]", root);
    const path = qs("[data-path]", root);
    gsap.fromTo(line, { drawSVG: "0%" }, {
      drawSVG: "100%", ease: "none",
      scrollTrigger: { trigger: path, start: "top 75%", end: ctx.conditions?.desktop ? "top 25%" : "bottom 70%", scrub: 0.6 },
    });
    nodes.forEach((n, i) => {
      gsap.from(n, {
        scale: 0, rotation: -90, duration: 0.7, ease: "back.out(2.6)",
        scrollTrigger: { trigger: ctx.conditions?.desktop ? path : n, start: ctx.conditions?.desktop ? `top ${72 - i * 14}%` : "top 85%", toggleActions: "play none none reverse" },
      });
    });
  });

  ScrollTrigger.batch(cards, {
    start: "top 90%", once: true,
    onEnter: (els) => gsap.from(els, { ...pop, y: 70, stagger: 0.12 }),
  });
}

/** Kit: la foto se revela, el precio salta y cada ítem se marca como un checklist. */
export function initKit() {
  const root = qs("[data-kit]");
  if (!root) return;
  const photo = qs("[data-kit-photo]", root);
  const price = qs("[data-kit-price]", root);
  const items = qsa("[data-kit-item]", root);

  gsap.timeline({ scrollTrigger: { trigger: root, start: "top 70%", once: true } })
    .fromTo(photo, { clipPath: "inset(0% 0% 100% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.1, ease: "expo.inOut", clearProps: "clipPath" })
    .from(price, { scale: 0, opacity: 0, duration: 0.6, ease: "back.out(2.5)" }, 0.7);

  gsap.timeline({ scrollTrigger: { trigger: items[0], start: "top 85%", once: true } })
    .from(items, { x: -16, opacity: 0, stagger: 0.06, duration: 0.5 })
    .fromTo(qsa("[data-tick]", root), { drawSVG: "0%" }, { drawSVG: "100%", stagger: 0.06, duration: 0.35, ease: "power2.out" }, 0.15);
}

/** Horarios: los bloques entran saltando; los filtros atenúan los otros niveles. */
export function initSchedule(reduce = false) {
  const root = qs("[data-schedule]");
  if (!root) return;
  const slots = qsa("[data-slot]", root);
  const buttons = qsa<HTMLButtonElement>("[data-sched-filter]", root);

  if (!reduce) gsap.from(slots, {
    scale: 0.7, opacity: 0, duration: 0.6, ease: "back.out(2)",
    stagger: { each: 0.04, from: "start" },
    scrollTrigger: { trigger: root.querySelector(".week"), start: "top 85%", once: true },
  });

  buttons.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.schedFilter;
    buttons.forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    slots.forEach((s) => {
      const dim = f !== "all" && s.dataset.level !== f;
      gsap.to(s, { opacity: dim ? 0.22 : 1, scale: dim ? 0.95 : 1, duration: 0.45, ease: dim ? "power2.out" : "back.out(2.4)", overwrite: "auto" });
    });
  }));
}

/** Precios: tarjetas en cascada y el monto cuenta desde cero. */
export function initPricing() {
  const root = qs("[data-pricing]");
  if (!root) return;
  const plans = qsa("[data-plan]", root);
  ScrollTrigger.batch(plans, {
    start: "top 88%", once: true,
    onEnter: (els) => gsap.from(els, { ...pop, y: 70, stagger: 0.12 }),
  });
  qsa("[data-price]", root).forEach((el) => {
    const target = Number(el.dataset.price);
    const o = { v: Math.round(target * 0.4) };
    gsap.to(o, {
      v: target, duration: 1.3, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => { el.textContent = String(Math.round(o.v)); },
    });
  });
}

/** Proyectos y FAQ: aparición simple. */
export function initRevealCards() {
  ScrollTrigger.batch("[data-project]", {
    start: "top 90%", once: true,
    onEnter: (els) => gsap.from(els, { ...pop, stagger: 0.08 }),
  });
  ScrollTrigger.batch("[data-faq]", {
    start: "top 92%", once: true,
    onEnter: (els) => gsap.from(els, { y: 30, opacity: 0, stagger: 0.06, duration: 0.6 }),
  });
}

