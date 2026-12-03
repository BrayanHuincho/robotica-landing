import { gsap, ScrollTrigger } from "./gsap";
import { initTheme } from "./theme";
import { runPreloader } from "./preloader";
import { initSmoothScroll } from "./smooth-scroll";
import { initNav } from "./nav";
import { playHeroIntro, initTitleReveals } from "./text";
import { initAssembly } from "./assembly";
import { initSkills, initLevels, initKit, initSchedule, initPricing, initRevealCards } from "./sections";
import { initProjects, initTestimonials, initFaq } from "./interactions";
import { initForm } from "./form";

/** Ejecuta cada módulo aislado: si uno falla, el resto de la página sigue funcionando. */
function safe(name: string, fn: () => void) {
  try { fn(); } catch (err) { console.error(`[animations] ${name}`, err); }
}

export async function initApp() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  safe("theme", initTheme);
  // La entrada del hero arranca mientras el telón del preloader sube.
  await runPreloader(reduce, () => safe("hero", () => { if (!reduce && !window.matchMedia("(pointer: coarse)").matches) playHeroIntro(); }));

  const lenis = initSmoothScroll(reduce);
  safe("nav", () => initNav(lenis));
  // Primero la sección fija: los triggers de más abajo se calculan con su espacio ya reservado.
  safe("assembly", () => initAssembly(reduce));
  safe("form", initForm);
  safe("faq", initFaq);
  safe("projects", initProjects);
  safe("schedule", () => initSchedule(reduce));
  safe("testimonials", () => initTestimonials(reduce));

  if (reduce) { ScrollTrigger.refresh(); return; }

  const mm = gsap.matchMedia();
  safe("titles", initTitleReveals);
  safe("skills", initSkills);
  safe("levels", () => initLevels(mm));
  safe("kit", initKit);
  safe("pricing", initPricing);
  safe("cards", initRevealCards);

  ScrollTrigger.refresh();
}
